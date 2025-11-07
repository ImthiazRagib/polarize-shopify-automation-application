# Centralized Shop Data Architecture

## Overview

Shop data is now fetched **once** in the parent layout route (`app.tsx`) and shared with all child routes via React Router's outlet context. This eliminates code duplication and improves performance.

## Architecture Diagram

```
┌─────────────────────────────────────────────┐
│         app.tsx (Parent Layout)             │
│                                             │
│  1. Authenticate with Shopify               │
│  2. Get session data                        │
│  3. Extract shop information                │
│  4. Pass via <Outlet context={{ shop }} /> │
└──────────────────┬──────────────────────────┘
                   │
          ┌────────┴────────┐
          │                 │
     Child Routes     ProtectedRoute
          │                 │
          │        ┌────────┴────────┐
          │        │                 │
          │   useOutletContext()     │
          │   Gets shop data         │
          └────────┬─────────────────┘
                   │
            Uses shop for:
            • Login redirects
            • API calls
            • Display info
```

## Implementation

### 1. Parent Layout (`app/routes/app.tsx`)

**Fetches shop data once:**

```typescript
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);

  return {
    apiKey: process.env.SHOPIFY_API_KEY || "",
    shop: {
      myshopifyDomain: session.shop,
      id: session.id,
    },
  };
};
```

**Passes via outlet context:**

```typescript
export default function App() {
  const { apiKey, shop } = useLoaderData<typeof loader>();

  return (
    <ShopifyAppProvider apiKey={apiKey} embedded>
      <PolarisProvider i18n={enTranslations}>
        <s-app-nav>
          {/* Navigation links */}
        </s-app-nav>
        <Outlet context={{ shop }} />  {/* ← Passes shop to children */}
      </PolarisProvider>
    </ShopifyAppProvider>
  );
}
```

### 2. ProtectedRoute Component

**Automatically gets shop from outlet context:**

```typescript
interface OutletContext {
  shop: {
    myshopifyDomain: string;
    id: string;
  };
}

export function ProtectedRoute({ children, shop: shopProp }: ProtectedRouteProps) {
  // Try prop first, then outlet context
  const outletContext = useOutletContext<OutletContext>();
  const shop = shopProp || outletContext?.shop;

  if (!shop) {
    throw new Error(
      "ProtectedRoute requires shop data. Make sure parent route passes shop via outlet context."
    );
  }

  // Rest of authentication logic...
}
```

### 3. Child Routes (Simplified)

**Before (Duplicated Code):**

```typescript
// app/routes/app.products.tsx
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);  // ❌ Duplicated
  return {
    shop: {
      myshopifyDomain: session.shop,  // ❌ Duplicated
      id: session.id,
    },
  };
};

export default function Products() {
  const { shop } = useLoaderData<typeof loader>();  // ❌ Manual
  return (
    <ProtectedRoute shop={shop}>  {/* ❌ Manual prop */}
      <Page>...</Page>
    </ProtectedRoute>
  );
}
```

**After (Simplified):**

```typescript
// app/routes/app.products.tsx
// ✅ No loader needed!

export default function Products() {
  // ✅ No useLoaderData needed!
  return (
    <ProtectedRoute>  {/* ✅ Automatically gets shop from context */}
      <Page>...</Page>
    </ProtectedRoute>
  );
}
```

## Benefits

### ✅ Less Code

**Before:** Each route had ~10 lines of boilerplate
```typescript
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  return {
    shop: {
      myshopifyDomain: session.shop,
      id: session.id,
    },
  };
};

const { shop } = useLoaderData<typeof loader>();
<ProtectedRoute shop={shop}>
```

**After:** No boilerplate needed
```typescript
<ProtectedRoute>
```

**Savings:** ~10 lines per route × 3 routes = **30 lines removed**

### ✅ Single Source of Truth

- Shop data fetched **once** in parent
- All children use same data
- No synchronization issues
- Consistent across app

### ✅ Better Performance

- Only **1 Shopify authentication** call (parent)
- Child routes don't need separate auth
- Faster page loads
- Less server load

### ✅ Easier Maintenance

- Update shop data logic in **one place**
- Add new fields? Update parent only
- Change authentication? Update parent only
- No need to touch child routes

### ✅ Type Safety

TypeScript knows the shape of outlet context:

```typescript
interface OutletContext {
  shop: {
    myshopifyDomain: string;
    id: string;
  };
}

const context = useOutletContext<OutletContext>();
// TypeScript autocompletes: context.shop.myshopifyDomain ✓
```

## How It Works

### Data Flow

```
1. User navigates to /app/products
   ↓
2. Parent loader runs (app.tsx)
   - Authenticates with Shopify
   - Gets session data
   - Returns shop data
   ↓
3. Parent renders with shop data
   - Passes shop via <Outlet context={{ shop }} />
   ↓
4. Child route renders (app.products.tsx)
   ↓
5. ProtectedRoute gets shop from outlet context
   - useOutletContext<OutletContext>()
   ↓
6. Authentication check happens
   - Uses shop.myshopifyDomain for redirects
   ↓
7. Content renders
```

### Accessing Shop Data

#### In ProtectedRoute (Automatic)

```typescript
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const outletContext = useOutletContext<OutletContext>();
  const shop = outletContext?.shop;  // ✅ Automatically available

  // Use shop for login redirect
  const shopifyRedirectUrl = getShopifyRedirectUrl(shop.myshopifyDomain, "app");
}
```

#### In Any Child Route (Manual)

If you need shop data in your component logic:

```typescript
import { useOutletContext } from "react-router";

interface OutletContext {
  shop: {
    myshopifyDomain: string;
    id: string;
  };
}

export default function MyPage() {
  const { shop } = useOutletContext<OutletContext>();

  console.log(shop.myshopifyDomain); // "myshop.myshopify.com"
  console.log(shop.id); // "offline_myshop.myshopify.com"

  return <Page>...</Page>;
}
```

## All Protected Routes

### Products Page (`app/routes/app.products.tsx`)

```typescript
export default function Products() {
  // ... state and logic

  return (
    <ProtectedRoute>  {/* ✅ No prop needed */}
      <Page title="Products">
        {/* Products table */}
      </Page>
    </ProtectedRoute>
  );
}
```

### Drafts Page (`app/routes/app.drafts.tsx`)

```typescript
export default function DraftsPage() {
  // ... state and logic

  return (
    <ProtectedRoute>  {/* ✅ No prop needed */}
      <Page title="Drafts">
        {/* Drafts list */}
      </Page>
    </ProtectedRoute>
  );
}
```

### Marketplace Page (`app/routes/app.marketplace.tsx`)

```typescript
export default function MarketPlace() {
  return (
    <ProtectedRoute>  {/* ✅ No prop needed */}
      <Page fullWidth title="Market Place">
        <div className="text-3xl">Coming Soon</div>
      </Page>
    </ProtectedRoute>
  );
}
```

## Adding New Protected Routes

### Step 1: Create Route File

```typescript
// app/routes/app.mypage.tsx
import { ProtectedRoute } from "app/components/auth";
import { Page } from "@shopify/polaris";

export default function MyPage() {
  return (
    <ProtectedRoute>
      <Page title="My Page">
        {/* Your content */}
      </Page>
    </ProtectedRoute>
  );
}
```

### Step 2: Done!

That's it. No loader needed, no useLoaderData, no shop prop. The ProtectedRoute automatically gets shop from parent context.

## Optional: Override Shop Data

If you need to pass custom shop data (rare), you can still provide the shop prop:

```typescript
<ProtectedRoute shop={{ myshopifyDomain: "custom.myshopify.com", id: "123" }}>
  <Page>...</Page>
</ProtectedRoute>
```

The prop takes precedence over outlet context.

## Error Handling

### Missing Outlet Context

If you forget to wrap with a parent that provides shop:

```typescript
// ❌ This will throw an error
function StandaloneComponent() {
  return (
    <ProtectedRoute>  {/* No parent with shop context! */}
      <Page>...</Page>
    </ProtectedRoute>
  );
}
```

**Error:**
```
Error: ProtectedRoute requires shop data. Make sure parent route passes shop via outlet context.
```

**Solution:** Ensure component is rendered within app.tsx layout or provide shop prop.

## Testing

### Test Shop Data Flow

```typescript
// 1. Check parent loader returns shop data
const loaderData = await loader({ request });
expect(loaderData.shop).toBeDefined();
expect(loaderData.shop.myshopifyDomain).toBe("test.myshopify.com");

// 2. Check outlet context receives shop
const { shop } = useOutletContext<OutletContext>();
expect(shop.myshopifyDomain).toBe("test.myshopify.com");

// 3. Check ProtectedRoute gets shop
// Renders without error = shop data received
render(
  <ProtectedRoute>
    <div>Protected Content</div>
  </ProtectedRoute>
);
```

## Migration From Old Pattern

### Before (Each Route)

```typescript
// app/routes/app.products.tsx
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  return { shop: { myshopifyDomain: session.shop, id: session.id } };
};

export default function Products() {
  const { shop } = useLoaderData<typeof loader>();
  return (
    <ProtectedRoute shop={shop}>
      <Page>...</Page>
    </ProtectedRoute>
  );
}

// app/routes/app.drafts.tsx
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  return { shop: { myshopifyDomain: session.shop, id: session.id } };
};

export default function DraftsPage() {
  const { shop } = useLoaderData<typeof loader>();
  return (
    <ProtectedRoute shop={shop}>
      <Page>...</Page>
    </ProtectedRoute>
  );
}

// ... repeated for every route
```

### After (Parent Only)

```typescript
// app/routes/app.tsx (ONCE)
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  return {
    apiKey: process.env.SHOPIFY_API_KEY || "",
    shop: { myshopifyDomain: session.shop, id: session.id },
  };
};

// app/routes/app.products.tsx
export default function Products() {
  return (
    <ProtectedRoute>
      <Page>...</Page>
    </ProtectedRoute>
  );
}

// app/routes/app.drafts.tsx
export default function DraftsPage() {
  return (
    <ProtectedRoute>
      <Page>...</Page>
    </ProtectedRoute>
  );
}

// ... simple and clean for all routes
```

## Comparison

| Aspect | Before (Duplicated) | After (Centralized) |
|--------|---------------------|---------------------|
| **Lines of Code** | ~10 per route | 0 per route |
| **Loaders Needed** | Every route | Only parent |
| **Auth Calls** | Every route | Only parent |
| **Maintenance** | Update all routes | Update parent only |
| **Type Safety** | Manual types per route | Single type definition |
| **Performance** | Multiple auth calls | Single auth call |
| **Consistency** | Can drift apart | Always in sync |

## Best Practices

### ✅ Do

1. Let parent route handle shop data
2. Use ProtectedRoute without props
3. Use useOutletContext if you need shop in component logic
4. Define OutletContext interface for type safety

### ❌ Don't

1. Don't create loaders in child routes just for shop data
2. Don't manually fetch session in every route
3. Don't pass shop prop unless you have a specific reason
4. Don't duplicate authentication logic

## Advanced: Adding More Context

You can easily add more data to outlet context:

```typescript
// app/routes/app.tsx
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);

  return {
    apiKey: process.env.SHOPIFY_API_KEY || "",
    shop: {
      myshopifyDomain: session.shop,
      id: session.id,
    },
    // Add more shared data
    user: {
      name: "John Doe",
      email: "john@example.com",
    },
    settings: {
      theme: "dark",
      language: "en",
    },
  };
};

// Pass all data via context
<Outlet context={{ shop, user, settings }} />

// Access in child routes
const { shop, user, settings } = useOutletContext<OutletContext>();
```

## Related Documentation

- [ROUTING_AND_PROTECTED_ROUTES.md](./ROUTING_AND_PROTECTED_ROUTES.md) - Routing overview
- [PROTECTED_ROUTES.md](./PROTECTED_ROUTES.md) - Protected route details
- [CLAUDE.md](./CLAUDE.md) - Project architecture
- [React Router Outlet Context](https://reactrouter.com/en/main/hooks/use-outlet-context) - Official docs
