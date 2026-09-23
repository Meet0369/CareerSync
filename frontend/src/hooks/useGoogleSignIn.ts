"use client";

import { useCallback, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { GOOGLE_CLIENT_ID } from "@/lib/config";

declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (response: { access_token?: string; error?: string; error_description?: string }) => void;
            error_callback?: (error: { type?: string; message?: string }) => void;
          }) => {
            requestAccessToken: () => void;
          };
        };
      };
    };
  }
}

/**
 * Opens the Google OAuth popup and exchanges the access token with the backend,
 * which verifies it with Google before issuing a CareerSync session.
 */
export function useGoogleSignIn({ onSuccess, onError }: { onSuccess: () => void; onError: (message: string) => void }) {
  const { googleLogin } = useAuth();
  const [googleLoading, setGoogleLoading] = useState(false);

  const signInWithGoogle = useCallback(() => {
    if (!window.google?.accounts?.oauth2) {
      onError("Google Sign-In is still loading or was blocked by your browser. Please try again or use email.");
      return;
    }

    setGoogleLoading(true);
    try {
      const tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: "openid email profile",
        callback: async (tokenResponse) => {
          if (tokenResponse.error || !tokenResponse.access_token) {
            setGoogleLoading(false);
            if (tokenResponse.error !== "popup_closed_by_user") {
              onError(`Google Sign-In failed: ${tokenResponse.error_description || tokenResponse.error || "no token returned"}`);
            }
            return;
          }
          try {
            await googleLogin({ access_token: tokenResponse.access_token });
            onSuccess();
          } catch (err: unknown) {
            onError(err instanceof Error ? err.message : "Google sign-in failed. Please try again.");
          } finally {
            setGoogleLoading(false);
          }
        },
        error_callback: (err) => {
          setGoogleLoading(false);
          if (err.type !== "popup_closed") {
            onError(err.message || "Could not open the Google sign-in window.");
          }
        },
      });
      tokenClient.requestAccessToken();
    } catch (err: unknown) {
      setGoogleLoading(false);
      onError(err instanceof Error ? err.message : "Could not open the Google sign-in window.");
    }
  }, [googleLogin, onSuccess, onError]);

  return { signInWithGoogle, googleLoading };
}
