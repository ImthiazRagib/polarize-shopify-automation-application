import { Page } from "@shopify/polaris";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { ProtectedRoute } from "app/components/auth";
import Table from "app/components/Table";
import { authenticate } from "app/shopify.server";
import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { useRouteError } from "react-router";

// This loader still authenticates with Shopify (required for embedded app)
// But actual data fetching happens client-side with QuickDropX token
export const loader = async ({ request }: LoaderFunctionArgs) => {
  // Authenticate with Shopify (required for embedded app)
  await authenticate.admin(request);

  return {};
};

export default function Products() {
  return (
    <ProtectedRoute>
      <Page fullWidth title="Products">
        <div className="p-5">
          <Table />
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
