import { ReactNode, useState, useEffect } from "react";
import { Page, Spinner } from "@shopify/polaris";
import {
  getAccessTokenFromCookie,
  setAccessTokenCookie,
} from "app/utils/storage";
import { LoginModal } from "./LoginModal";
import { PLATFORM_URL } from "app/utils/constants";
import { getShopifyRedirectUrl } from "app/utils/getShopifyRedirectUrl";
import { useLoaderData, useSearchParams } from "react-router";
import { loader } from "app/routes/app._index";

interface ProtectedRouteProps {
  children: ReactNode;
  redirectUrl?: string;
}

/**
 * ProtectedRoute wrapper component
 *
 * Checks for access_token in cookies:
 * - If token exists: renders children
 * - If no token: shows login modal
 * - While checking: shows loading spinner
 *
 * @example
 * ```tsx
 * export default function MyProtectedPage() {
 *   return (
 *     <ProtectedRoute>
 *       <Page>Your protected content</Page>
 *     </ProtectedRoute>
 *   );
 * }
 * ```
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { shop } = useLoaderData<typeof loader>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [hasToken, setHasToken] = useState<boolean>(false);
  const [isChecking, setIsChecking] = useState<boolean>(true);

  const checkToken = () => {
    const token = getAccessTokenFromCookie();
    setHasToken(!!token);
    setIsChecking(false);
  };

  useEffect(() => {
    // Check for access token in query params
    const accessTokenFromQuery = searchParams.get("access_token");

    if (accessTokenFromQuery) {
      // Store token in cookies
      setAccessTokenCookie(accessTokenFromQuery);
      setHasToken(true);
      setIsChecking(false);

      // Remove token from URL for security
      searchParams.delete("access_token");
      setSearchParams(searchParams, { replace: true });
    } else {
      // If not in query params, check cookies
      checkToken();
    }
  }, [searchParams, setSearchParams]);

  const handleLoginClick = () => {
    // Get clean Shopify admin URL for redirect (not Cloudflare URL)
    const shopifyRedirectUrl = getShopifyRedirectUrl(
      shop.myshopifyDomain,
      "app",
    );

    // Use local development URL or production URL based on environment

    const loginUrl = `${PLATFORM_URL}/login?shopify_redirect=${encodeURIComponent(shopifyRedirectUrl)}`;

    // Open in new tab
    window.open(loginUrl, "_blank");
  };

  // Show loading state while checking token
  if (isChecking) {
    return (
      <Page fullWidth>
        <div className="flex justify-center items-center min-h-[400px]">
          <span>
            <Spinner />
            Loading...
          </span>
        </div>
      </Page>
    );
  }
  // Show login modal if no token
  if (!hasToken) {
    return (
      <>
        <LoginModal isOpen={true} onLoginClick={handleLoginClick} />
        {/* Render children but with a blur/disabled overlay */}
        <div style={{ filter: "blur(4px)", pointerEvents: "none" }}>
          {children}
        </div>
      </>
    );
  }

  // Render protected content if authenticated
  return <>{children}</>;
}
