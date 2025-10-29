import { Page } from "@shopify/polaris";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "app/shopify.server";
import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { useRouteError } from "react-router";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  // Authenticate the request
  await authenticate.admin(request);

  return {};
};

export default function MarketPlace() {
  return (
    <Page fullWidth title="Market Place">
      <div className="flex justify-center items-center p-4 rounded-md">
        <div className="text-3xl">Coming Soon</div>
      </div>
    </Page>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
