"""Outgoing email over SMTP (password reset links)."""

import logging
import smtplib
from email.message import EmailMessage

from app.config import get_settings

logger = logging.getLogger(__name__)


def email_configured() -> bool:
    return bool(get_settings().SMTP_HOST)


def send_email(to: str, subject: str, text: str) -> bool:
    """Send a plain-text email. Returns False (and logs) instead of raising when sending fails."""
    settings = get_settings()
    if not settings.SMTP_HOST:
        return False
    message = EmailMessage()
    message["From"] = settings.SMTP_FROM
    message["To"] = to
    message["Subject"] = subject
    message.set_content(text)
    try:
        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=15) as smtp:
            smtp.starttls()
            if settings.SMTP_USER:
                smtp.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            smtp.send_message(message)
        return True
    except (smtplib.SMTPException, OSError):
        logger.exception("Could not send email to %s", to)
        return False
