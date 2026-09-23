"""Simple in-memory sliding-window rate limiter.

Suitable for a single API process. For multiple workers or instances, swap the
storage for Redis so limits are shared.
"""

import time
from collections import defaultdict, deque
from threading import Lock
from fastapi import HTTPException, Request, status


class RateLimiter:
    def __init__(self, max_requests: int, window_seconds: int, scope: str):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self.scope = scope
        self._hits: dict[str, deque[float]] = defaultdict(deque)
        self._lock = Lock()

    def _key(self, request: Request) -> str:
        auth = request.headers.get("authorization", "")
        if auth.lower().startswith("bearer "):
            return f"{self.scope}:token:{auth[7:]}"
        forwarded = request.headers.get("x-forwarded-for", "")
        client_ip = forwarded.split(",")[0].strip() or (request.client.host if request.client else "unknown")
        return f"{self.scope}:ip:{client_ip}"

    def __call__(self, request: Request) -> None:
        now = time.monotonic()
        key = self._key(request)
        with self._lock:
            hits = self._hits[key]
            while hits and now - hits[0] > self.window_seconds:
                hits.popleft()
            if len(hits) >= self.max_requests:
                retry_after = int(self.window_seconds - (now - hits[0])) + 1
                raise HTTPException(
                    status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                    detail="Too many requests. Please wait a moment and try again.",
                    headers={"Retry-After": str(retry_after)},
                )
            hits.append(now)


# Login/register attempts: 10 per minute per client
auth_rate_limit = RateLimiter(max_requests=10, window_seconds=60, scope="auth")
# Gemini-backed endpoints: 20 per minute per user
ai_rate_limit = RateLimiter(max_requests=20, window_seconds=60, scope="ai")
