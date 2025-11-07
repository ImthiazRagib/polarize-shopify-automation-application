# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Shopify embedded app built with React Router v7, TypeScript, and Shopify Polaris. The app integrates with both Shopify's Admin API and an external backend service for product management and synchronization.

## Common Commands

### Development

```bash
npm run dev              # Start Shopify development server with HMR
npm run typecheck        # Generate types and run TypeScript compiler
npm run lint             # Run ESLint on the codebase
npm run build            # Build for production
```

### Database Operations

```bash
npm run setup            # Run Prisma migrations and generate client (use after git pull)
npx prisma generate      # Generate Prisma client types
npx prisma migrate dev   # Create and apply new migrations
npx prisma studio        # Open database GUI
```

### Shopify CLI

```bash
npm run deploy           # Deploy app to Shopify
npm run config:link      # Link to existing app configuration
npm run config:use       # Switch between app configurations
npm run generate         # Generate extension or other Shopify resources
```

### Docker

```bash
npm run docker-start     # Run setup and start in Docker container
```

## Architecture

### Framework Stack

- **React Router v7.9.3** - SSR framework with file-based routing
- **React 18** - UI library with concurrent features
- **TypeScript** - Strict type checking enabled
- **Vite** - Build tool with HMR support
- **Prisma** - ORM with SQLite for session storage
- **Shopify App Bridge** - Embedded app integration

### Routing System

File-based routing using `@react-router/fs-routes`. Routes are defined in `app/routes/`:

```
app.tsx                    # Protected layout wrapper (requires auth)
├── app._index.tsx         # Dashboard with analytics - /app
├── app.marketplace.tsx    # Marketplace (Coming Soon) - /app/marketplace
├── app.products.tsx       # Products table - /app/products
├── app.shop.tsx           # Shop details & products - /app/shop
├── app.drafts.tsx         # Drafts management - /app/drafts
└── app.additional.tsx     # Additional settings - /app/additional

auth.$.tsx                 # OAuth callback handler - /auth/*
auth.login/route.tsx       # Login form - /auth/login

_index/route.tsx           # Public landing page - /

api/
├── shop-info.ts           # Store shop OAuth to external backend
└── products.api.ts        # Products API endpoint

webhooks.app.uninstalled.tsx      # Webhook handler
webhooks.app.scopes_update.tsx    # Webhook handler
```

**Key Routing Concepts:**

- Loaders: Server-side data fetching before render (prefix with `loader`)
- Actions: Handle form submissions and mutations (prefix with `action`)
- All authenticated routes must call `authenticate.admin(request)` in loader/action
- Auto-generated types in `.react-router/types/` provide type safety
- Navigation: Uses Shopify App Bridge web components (`<s-app-nav>`, `<s-link>`) in `app.tsx`

### Authentication Flow

1. User enters shop domain at `/` (public landing)
2. Form submits to `/auth/login` which calls `login()` from `shopify.server.ts`
3. Shopify redirects to `/auth?code=...&hmac=...`
4. `auth.$.tsx` verifies OAuth and creates session
5. Session stored in Prisma SQLite database via `PrismaSessionStorage`
6. Protected routes validate session via `authenticate.admin(request)`

**Alternative Cookie-Based Auth:**

- Dashboard (`app._index.tsx`) also checks for cookie-based tokens using `universal-cookie`
- Uses `getAccessTokenFromCookie()` from `app/utils/storage.ts`
- Shows login form if no token, dashboard if token exists

**Key Files:**

- `app/shopify.server.ts` - Authentication configuration and exports
- `shopify.app.toml` - OAuth scopes and webhook configuration
- `prisma/schema.prisma` - Session model definition
- `app/utils/storage.ts` - Cookie and session storage utilities

### Data Layer

**Prisma Database:**

- Provider: SQLite (`file:dev.sqlite`)
- Single model: `Session` (Shopify session management)
- Location: `prisma/schema.prisma`

**Data Flow:**

```
React Component
    ↓ (form submission)
Route Action
    ↓ authenticate.admin(request)
Shopify Admin API (GraphQL)
    ↓ admin.graphql(`query { ... }`)
External Backend (REST)
    ↓ axios.post(`${ENDPOINT_URL}/...`)
Response to Client
```

**External Backend Integration:**

- Base URL: `process.env.ENDPOINT_URL`
- Known endpoints:
  - `POST /shopify-o-auth/create` - Store shop OAuth data
  - `GET /v1/shopify/products` - Fetch products
- Used in: `app/routes/api/shop-info.ts`, `app/routes/app.shop.tsx`

### Component Structure

**UI Framework:** Shopify Polaris + Custom Components + Tailwind CSS

**Component Directory:** `app/components/`

**UI Components:**

- `ui/GlobalInput.tsx` - Formik-integrated input with validation, password toggle, clear button
- `ui/GlobalButton.tsx` - Custom button component
- `ui/TextField.tsx` - Text field with Formik integration
- `ui/GlobalSwitch.tsx` - Toggle switch component
- `ui/SummaryCard.tsx` - Dashboard analytics summary card
- `ui/ErrorMessage.tsx` - Error display component

**Feature Components:**

- `Table.tsx` - Data table with sorting, pagination, badges, tooltips
- `ProductTab.tsx` - Product form with policies, monitoring, location
- `DraftProductRow.tsx` - Draft product list item
- `Analytics.tsx` - Dashboard analytics with metrics and chart
- `TopSellingTags.tsx` - Tag sales display
- `TopSellingProducts.tsx` - Product revenue display
- `NivoChart.tsx` - Line chart using `@nivo/line`
- `Tabs.tsx` - Custom tab navigation
- `Checkbox.tsx` - Custom styled checkbox
- `Image.tsx` - Image component

**Tab Components:** `components/tabs/`

- Product details, description, images, variants, specifications

**Assets:**

- `assets/svgs/Logo.tsx` - Logo component
- `assets/images/` - Images and placeholders
- `assets/data/productsData.ts` - Mock product data
- `app/data/draftProducts.ts` - Mock draft products data

**Styling Approach:**

- Tailwind CSS v4 for utilities
- CSS variables in `app/index.css` for theme colors:
  - `--color-primary: #f79a20` (orange)
  - `--color-destructive: #d4183d` (red)
  - `--input-bg: #f3f3f5`
- Polaris components for consistent Shopify UX

**Custom Utilities:**

- `useTableDrag()` - Hook for horizontal table scrolling via mouse drag
- `cn()` - Class name merging utility (clsx + tailwind-merge) in `app/utils/cn.ts`
- `truncateString()` - String truncation helper
- `apiClient.ts` - Axios instance with interceptors for token injection and error handling

### Webhook Handling

Configured in `shopify.app.toml`:

1. **app/uninstalled** → `/webhooks/app/uninstalled`
   - Deletes all session records for the shop
   - Handler: `app/routes/webhooks.app.uninstalled.tsx`

2. **app/scopes_update** → `/webhooks/app/scopes_update`
   - Updates session scope when permissions change
   - Handler: `app/routes/webhooks.app.scopes_update.tsx`

**Webhook Pattern:**

```typescript
export const action = async ({ request }) => {
  const { payload, session, topic, shop } = await authenticate.webhook(request);
  // Handle webhook logic
  return json({ success: true });
};
```

### Environment Configuration

**Required Variables (`.env`):**

```env
SHOPIFY_API_KEY=<your-api-key>
SHOPIFY_API_SECRET=<your-api-secret>
SCOPES=read_products,write_products,read_orders,write_orders,read_customers
SHOPIFY_APP_URL=<auto-set-by-cli>
SHOPIFY_APP_HANDLE=quickdropx-frontend
ENDPOINT_URL=https://your-backend-api.com/api
PLATFORM_URL=https://platform.quickdropx.com
NODE_ENV=dev
```

**Runtime Variables:**

- `SHOPIFY_APP_URL` - Auto-set by `shopify app dev`
- `SHOPIFY_APP_HANDLE` - Your app's handle from Partners dashboard (for redirect URLs)
- `PLATFORM_URL` - QuickDropX platform URL for authentication redirects
- `FRONTEND_PORT` - Used for HMR configuration (default: 8002 for remote)
- `PORT` - Vite dev server port (default: 3000)
- `SHOP_CUSTOM_DOMAIN` - Optional custom shop domain

## Development Workflow

### Starting Development

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Setup database:**

   ```bash
   npm run setup
   ```

3. **Start dev server:**

   ```bash
   npm run dev
   ```

   This runs:
   - `prisma generate` (pre-dev hook)
   - `prisma migrate deploy`
   - `react-router dev` with HMR

4. **Access app:**
   - Shopify CLI will provide a URL (e.g., `https://your-app.partners.shopify.com`)
   - Install on a development store

### Type Generation

React Router auto-generates types in `.react-router/types/` based on your routes.

**Regenerate types:**

```bash
npm run typecheck
```

**Using generated types:**

```typescript
import type { Route } from "./+types/route"; // Auto-generated

export async function loader({ request }: Route.LoaderArgs) {
  // Type-safe loader
}
```

### Making Code Changes

**When adding new routes:**

1. Create file in `app/routes/` following naming convention
2. Run `npm run typecheck` to generate types
3. Import generated types from `./+types/route`

**When modifying Prisma schema:**

1. Edit `prisma/schema.prisma`
2. Run `npx prisma migrate dev --name <migration-name>`
3. Prisma client types auto-update

**When adding components:**

1. Create in `app/components/`
2. Use Polaris components for consistency
3. Apply Tailwind for custom styling
4. Import from `@shopify/polaris` and `@shopify/polaris-icons`

**When calling Shopify APIs:**

```typescript
export async function loader({ request }: Route.LoaderArgs) {
  const { admin, session } = await authenticate.admin(request);

  const response = await admin.graphql(`
    query {
      products(first: 10) {
        edges {
          node { id title }
        }
      }
    }
  `);

  const data = await response.json();
  return data;
}
```

### Testing API Endpoints

**Internal API routes:**

```bash
# Located in app/routes/api/
curl -X POST http://localhost:3000/api/shop-info \
  -H "Content-Type: application/json" \
  -d '{"shop": "test-shop.myshopify.com"}'
```

## Important Patterns

### Server-Side Code

All files with `.server.ts` suffix run only on the server:

- `app/shopify.server.ts` - Shopify authentication
- `app/db.server.ts` - Prisma client singleton
- `auth.login/error.server.tsx` - Error utilities

**Never import server code in client components.**

### Error Handling

Routes use `boundary.error()` from Shopify adapter for error boundaries:

```typescript
import { boundary } from "@shopify/shopify-app-react-router";

export const ErrorBoundary = boundary.error;
```

### Session Access

Always destructure what you need from `authenticate.admin()`:

```typescript
const { admin, session, sessionToken } = await authenticate.admin(request);
```

- `admin` - GraphQL Admin API client
- `session` - Current session data (shop, accessToken, etc.)
- `sessionToken` - JWT for external API authentication

### Form Handling

Use React Router's form actions with Formik for client-side validation:

```typescript
import { Form } from "react-router";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  // Process form data
  return redirect("/success");
}

export default function MyRoute() {
  return <Form method="post">{/* form fields */}</Form>;
}
```

**Form Validation:**

- Formik v2.4.6 + Yup v1.7.1 for client-side validation
- Validation schemas in `app/validations/` (e.g., `auth/schema.ts` for sign-in)
- Formik-integrated inputs in `app/components/ui/` components

## Configuration Files

- `shopify.app.toml` - Shopify app metadata, OAuth scopes, webhooks
- `shopify.web.toml` - Web server config for Shopify CLI
- `vite.config.ts` - Build configuration, HMR setup, CORS
- `tsconfig.json` - TypeScript compiler options (strict mode enabled)
- `prisma/schema.prisma` - Database schema
- `package.json` - Dependencies and scripts
- `.env` - Environment variables (not committed)
- `.graphqlrc.ts` - GraphQL schema introspection config (Admin API October 2025)
- `.eslintrc.cjs` - ESLint configuration
- `Dockerfile` - Docker container setup (Node 20 Alpine with OpenSSL)

## HMR Configuration

The app has custom HMR setup for both local and remote development:

**Localhost:** WebSocket on port 64999
**Remote:** WSS on port from `FRONTEND_PORT` env var (default: 8002), clientPort 443

Configuration in `vite.config.ts` handles this automatically based on `SHOPIFY_APP_URL`.

**Vite Plugins:**

- `reactRouter()` - React Router integration
- `tsconfigPaths()` - TypeScript path mapping
- `tailwindcss()` - Tailwind CSS v4 integration

## Shopify Admin API

**API Version:** October 2025 (configured in `shopify.server.ts`)

**Scopes:** read_products, write_products, read_orders, write_orders, read_customers

**GraphQL Usage:**

```typescript
const response = await admin.graphql(`
  #graphql
  mutation {
    productCreate(input: {...}) {
      product { id }
    }
  }
`);
```

**REST Usage:**

```typescript
const response = await admin.rest.get({
  path: "products.json",
});
```

## Troubleshooting

### Type Errors After Route Changes

```bash
npm run typecheck  # Regenerate route types
```

### Database Issues

```bash
npx prisma migrate reset  # Reset database (destructive)
npx prisma studio         # Inspect database visually
```

### HMR Not Working

- Check `SHOPIFY_APP_URL` is set correctly
- Verify firewall allows WebSocket connections
- Try restarting dev server

### Session Errors

- Ensure `prisma/dev.sqlite` exists
- Run `npm run setup` to migrate database
- Check `SHOPIFY_API_KEY` and `SHOPIFY_API_SECRET` in `.env`

### Build Failures

```bash
rm -rf node_modules .react-router build
npm install
npm run build
```

## Key Dependencies

- `@shopify/shopify-app-react-router` v1.0.0 - Official React Router adapter
- `@shopify/app-bridge-react` v4.2.4 - Embedded app integration
- `@shopify/polaris` v13.9.5 - UI component library
- `@react-router/dev` v7.9.3 - React Router SSR framework
- `prisma` v6.16.3 - Database ORM
- `axios` v1.12.2 - HTTP client for external backend
- `formik` v2.4.6 + `yup` v1.7.1 - Form validation
- `tailwindcss` v4.1.15 - Utility CSS framework
- `@nivo/line` v0.99.0 - Data visualization (charts)
- `universal-cookie` v8.0.1 - Cookie management
- `clsx` + `tailwind-merge` - Class name utilities

## Testing

**No testing infrastructure currently exists in this project.**

- No test files or testing frameworks configured
- No test scripts in `package.json`
- Consider adding Vitest for unit/integration testing

## Notes for AI Assistants

- Always use `authenticate.admin(request)` in protected routes
- Import Polaris components for UI consistency
- Follow file-based routing conventions (underscores, dots)
- Use server-side loaders for data fetching, not useEffect
- Run `npm run typecheck` after route changes
- External backend URL is in `ENDPOINT_URL` env var
- Session is stored in SQLite via Prisma, not in-memory
- All `.server.ts` files run only on the server - never import in client components
- Use `cn()` utility from `app/utils/cn.ts` for merging Tailwind classes
- Form validation schemas should be defined in `app/validations/` using Yup
- Mock data files are in `app/data/` and `app/assets/data/` for development
