# QuickDropX Authentication Integration

This document explains the QuickDropX authentication system integrated into the Shopify app.

## Overview

The app uses a dual authentication system:
1. **Shopify OAuth** - For embedded app authentication (handled by Shopify App Bridge)
2. **QuickDropX Token** - For accessing QuickDropX platform APIs and data

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│  User opens app in Shopify Admin                            │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│  Shopify authenticates via OAuth (automatic)                │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│  App checks for access_token in query params                │
└────────────────┬────────────────────────────────────────────┘
                 │
         ┌───────┴────────┐
         │                │
    TOKEN IN URL      NO TOKEN IN URL
         │                │
         ▼                ▼
┌──────────────────┐  ┌──────────────────────────────────┐
│ Store in Cookie  │  │ Check for access_token cookie    │
│ Remove from URL  │  └──────┬───────────────────────────┘
└──────┬───────────┘         │
       │              ┌──────┴──────┐
       │              │             │
       │         NO TOKEN      TOKEN EXISTS
       │              │             │
       └──────────────┴─────────────┘
                      │
              ┌───────┴────────┐
              ▼                ▼
      ┌──────────────┐  ┌──────────────────┐
      │ Show Login   │  │ Show Dashboard/  │
      │ Button       │  │ Content          │
      └──────┬───────┘  └──────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────┐
│ Open new tab to:                                         │
│ http://localhost:3000/login (dev)                       │
│ https://platform.quickdropx.com/login (prod)            │
│ ?shopify-redirect={current_url}                         │
└──────┬───────────────────────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────┐
│ User logs in on QuickDropX platform      │
└──────┬───────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────┐
│ QuickDropX redirects back with token:    │
│ {shopify_url}?access_token={token}       │
└──────┬───────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────────┐
│ App detects token in query param         │
│ Stores in cookie                          │
│ Removes from URL (security)              │
│ Shows dashboard/content                  │
└──────────────────────────────────────────┘
```

## File Structure

### Core Files

```
app/
├── utils/
│   ├── apiClient.ts              # Axios instance with token interceptor
│   ├── storage.ts                # Cookie management utilities
│   └── hooks/
│       └── useQuickDropXAuth.ts  # Authentication hook
├── components/
│   ├── QuickDropXAuthGate.tsx    # Reusable auth gate component
│   └── dashboard/
│       ├── LoginPrompt.tsx       # Login screen component
│       └── DashboardContent.tsx  # Dashboard analytics component
└── routes/
    ├── app._index.tsx            # Dashboard with query param handling
    ├── app.products.tsx          # Products page with auth gate
    └── app.drafts.tsx            # Drafts page with auth gate
```

## Implementation Details

### 1. API Client (`app/utils/apiClient.ts`)

**Purpose:** Centralized HTTP client with automatic token injection

**Features:**
- Automatically adds `Authorization: Bearer {token}` header to all requests
- Reads token from `access_token` cookie
- Handles 401 errors by clearing invalid tokens and redirecting to login
- Provides global error handling for common HTTP status codes

**Usage:**
```typescript
import apiClient from "app/utils/apiClient";

// Token is automatically added to headers
const response = await apiClient.get("/v1/shopify/products");
```

### 2. Storage Utilities (`app/utils/storage.ts`)

**Purpose:** Cookie management for authentication tokens

**Key Functions:**
- `setAccessTokenCookie(token)` - Store access token (7-day expiry)
- `getAccessTokenFromCookie()` - Retrieve access token
- `removeAccessTokenCookie()` - Clear access token
- Similar functions for refresh tokens and user data

**Cookie Configuration:**
- Name: `access_token`
- Path: `/`
- Expiry: 7 days
- Secure: `true` in production
- HttpOnly: `false` (needs client-side access)

### 3. Auth Hook (`app/utils/hooks/useQuickDropXAuth.ts`)

**Purpose:** Reusable hook for checking authentication status

**Returns:**
```typescript
{
  hasToken: boolean,        // Whether valid token exists
  isChecking: boolean,      // Loading state
  handleLoginRedirect: () => void  // Function to redirect to login
}
```

**Features:**
- Checks token on mount
- Re-checks token when window gains focus (for returning from login)
- Automatic cleanup of event listeners

**Usage:**
```typescript
const { hasToken, isChecking, handleLoginRedirect } = useQuickDropXAuth();

if (isChecking) return <Loading />;
if (!hasToken) return <LoginButton onClick={handleLoginRedirect} />;
return <DashboardContent />;
```

### 4. Auth Gate Component (`app/components/QuickDropXAuthGate.tsx`)

**Purpose:** Wrapper component that enforces authentication

**Props:**
```typescript
{
  children: ReactNode,
  pageTitle?: string,
  showBanner?: boolean,
  bannerMessage?: string,
  fullWidth?: boolean
}
```

**Features:**
- Shows loading state while checking token
- Displays styled login prompt if no token
- Renders children if authenticated
- Customizable banner and messages

**Usage:**
```typescript
<QuickDropXAuthGate
  pageTitle="Products"
  showBanner={true}
  bannerMessage="Authentication required to view products"
>
  <YourProductsContent />
</QuickDropXAuthGate>
```

## Routes Implementation

### Dashboard (`app._index.tsx`)

**Authentication Pattern:** Query param detection + inline check with conditional rendering

```typescript
const [searchParams, setSearchParams] = useSearchParams();

useEffect(() => {
  // 1. Check for token in query params
  const accessTokenFromQuery = searchParams.get("access_token");

  if (accessTokenFromQuery) {
    // 2. Store token in cookies
    setAccessTokenCookie(accessTokenFromQuery);
    setHasToken(true);

    // 3. Remove token from URL for security
    searchParams.delete("access_token");
    setSearchParams(searchParams, { replace: true });
  } else {
    // 4. Check cookies if not in query params
    checkToken();
  }
}, [searchParams, setSearchParams]);

if (isChecking) return <Loading />;
if (!hasToken) return <LoginPrompt onLoginClick={handleLoginClick} />;
return <DashboardContent {...props} />;
```

**Why:** Dashboard is the entry point and needs to:
1. Handle token from QuickDropX redirect
2. Store token securely in cookies
3. Clean URL after storing token
4. Show appropriate UI based on auth state

### Login Component (`app/components/dashboard/LoginPrompt.tsx`)

**Purpose:** Reusable login screen with styled UI

**Props:**
```typescript
{
  onLoginClick: () => void  // Handler for login button click
}
```

**Features:**
- Styled card with lock icon
- Clear call-to-action button
- Link to registration page
- Polaris design system

### Dashboard Component (`app/components/dashboard/DashboardContent.tsx`)

**Purpose:** Reusable dashboard content with analytics

**Props:**
```typescript
{
  currencyCode?: string;
  statsData: Array<{...}>;
  topSellingTags: Array<{...}>;
  topSellingProducts: Array<{...}>;
}
```

**Features:**
- Summary statistics cards
- Sales analytics chart
- Top selling tags and products
- Responsive layout

### Products & Drafts (`app.products.tsx`, `app.drafts.tsx`)

**Authentication Pattern:** Can use either inline checks or `QuickDropXAuthGate`

**Current Implementation:** Inline checks (same pattern as dashboard)

**Alternative (with AuthGate):**
```typescript
export default function Products() {
  return (
    <QuickDropXAuthGate pageTitle="Products" showBanner>
      <div className="p-5">
        <Table />
      </div>
    </QuickDropXAuthGate>
  );
}
```

## Security Considerations

### Token Storage

**Why Cookies (not localStorage)?**
- Works across subdomains
- Can be set by external login page
- Automatic expiry handling
- Better security with HttpOnly flag (when needed)

**Security Measures:**
- 7-day expiration
- Secure flag in production (HTTPS only)
- Path restriction to `/`
- Token validation on API requests

### Error Handling

**401 Unauthorized:**
1. API client automatically catches
2. Clears invalid token from cookies
3. Redirects to QuickDropX login
4. Preserves redirect URL for seamless return

**Network Errors:**
- Logged to console
- User-friendly error messages
- Graceful degradation (show empty states)

## API Integration

### Making Authenticated Requests

**Client-Side (React Components):**
```typescript
import apiClient from "app/utils/apiClient";

// Token automatically included
const { data } = await apiClient.get("/v1/shopify/products");
```

**Server-Side (Loaders/Actions):**
```typescript
// Note: Server-side should use Shopify session token
// QuickDropX token is for client-side only
export const loader = async ({ request }: LoaderFunctionArgs) => {
  await authenticate.admin(request); // Shopify auth
  // Don't use QuickDropX token here
  return {};
};
```

### API Endpoints

**Base URL:** `process.env.ENDPOINT_URL` or `https://api.quickdropx.com/platform`

**Common Endpoints:**
- `GET /v1/shopify/products` - List products
- `POST /shopify-o-auth/create` - Store shop OAuth data
- More endpoints as needed

## Testing Authentication

### Test Flow

1. **Clear Token:**
   ```javascript
   // In browser console
   document.cookie = "access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
   ```

2. **Reload App:** Should show login prompt

3. **Click "Login with QuickDropX":** Redirects to platform

4. **After Login:** Returns to app with token set

5. **Verify Token:**
   ```javascript
   // In browser console
   document.cookie.split(';').find(c => c.includes('access_token'))
   ```

### Manual Token Setting (Development)

```javascript
// Set test token
document.cookie = "access_token=your_test_token; path=/; max-age=604800";
location.reload();
```

## Troubleshooting

### Token Not Persisting

**Problem:** Token is set but app still shows login

**Solutions:**
- Check cookie name matches exactly: `access_token`
- Verify cookie path is `/`
- Check browser cookie settings (3rd-party cookies)
- Verify HTTPS in production

### Infinite Redirect Loop

**Problem:** App keeps redirecting to login

**Solutions:**
- Check if QuickDropX platform is setting cookie correctly
- Verify redirect URL is properly encoded
- Check for cookie domain mismatches
- Verify token expiry

### API 401 Errors

**Problem:** Requests fail with 401 despite having token

**Solutions:**
- Check token validity on QuickDropX platform
- Verify token format (should be JWT)
- Check Authorization header format: `Bearer {token}`
- Verify API endpoint permissions

## Future Enhancements

### Token Refresh

Currently tokens expire after 7 days. Consider implementing:
- Refresh token mechanism
- Silent token refresh before expiry
- Automatic re-authentication

### Server-Side Token Access

For better security, consider:
- Storing tokens server-side (session storage)
- Using secure HttpOnly cookies
- Token encryption at rest

### Multi-Tab Synchronization

Improve UX across tabs:
- Broadcast channel for token updates
- Synchronized logout
- Shared authentication state

## Related Files

- `app/shopify.server.ts` - Shopify OAuth configuration
- `app/routes/auth.$.tsx` - Shopify OAuth callback
- `app/routes/api/shop-info.ts` - Shop info API endpoint
- `shopify.app.toml` - App configuration and scopes

## Support

For issues or questions:
- Check API client logs in browser console
- Verify token in browser cookies
- Check QuickDropX platform documentation
- Contact QuickDropX support for platform issues
