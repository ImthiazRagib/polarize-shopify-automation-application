import { Page } from "@shopify/polaris";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { ProtectedRoute } from "app/components/auth/ProtectedRoute";
import type { HeadersFunction } from "react-router";
import { useRouteError } from "react-router";

export default function MarketPlace() {
  return (
    <ProtectedRoute>
      <Page fullWidth title="Market Place">
        <div className="flex justify-center items-center p-4 rounded-md">
          <div className="text-3xl">Coming Soon</div>
        </div>
      </Page>
    </ProtectedRoute>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
