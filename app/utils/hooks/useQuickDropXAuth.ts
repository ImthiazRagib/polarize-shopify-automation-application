import { useState, useEffect } from "react";
import { getAccessTokenFromCookie } from "../storage";

/**
 * Custom hook to check QuickDropX authentication status
 * Monitors access_token cookie and updates on window focus
 *
 * @returns {object} Authentication state
 * @returns {boolean} hasToken - Whether a valid token exists
 * @returns {boolean} isChecking - Whether the token check is in progress
 * @returns {function} handleLoginRedirect - Function to redirect to login page
 */
export function useQuickDropXAuth() {
  const [hasToken, setHasToken] = useState<boolean>(false);
  const [isChecking, setIsChecking] = useState<boolean>(true);

  useEffect(() => {
    const checkToken = () => {
      const token = getAccessTokenFromCookie();
      setHasToken(!!token);
      setIsChecking(false);
    };

    // Initial check
    checkToken();

    // Re-check on window focus (for when user returns from login)
    const handleFocus = () => {
      checkToken();
    };

    window.addEventListener("focus", handleFocus);

    // Cleanup
    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  const handleLoginRedirect = () => {
    const currentUrl = window.location.href;
    const redirectUrl = `https://platform.quickdropx.com/login?redirect=${encodeURIComponent(currentUrl)}`;
    window.location.href = redirectUrl;
  };

  return {
    hasToken,
    isChecking,
    handleLoginRedirect,
  };
}
