# Protected Routes System

## Overview

This application uses a **ProtectedRoute** wrapper component to enforce authentication across all protected pages. When a user doesn't have a valid `access_token` in cookies, a login modal is displayed instead of redirecting to a separate login page.

## Architecture

### Components

```
app/components/auth/
├── ProtectedRoute.tsx    # Wrapper component for protected pages
└── LoginModal.tsx        # Modal dialog for authentication
```

### Flow Diagram

```
┌─────────────────────────────────────┐
│ User Visits Protected Route         │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ ProtectedRoute Component            │
└────────────┬────────────────────────┘
             │
      ┌──────┴──────┐
      │             │
   Checking      Has Token?
      │             │
      ▼             ▼
┌──────────┐   ┌─────────┐
│ Loading  │   │   NO    │
│ Spinner  │   └────┬────┘
└──────────┘        │
                    ▼
            ┌──────────────────┐
            │ Show Login Modal │
            │ + Blurred Content│
            └────────┬─────────┘
                     │
              User Clicks Login
                     │
                     ▼
            ┌──────────────────┐
            │ Redirect to      │
            │ QuickDropX Login │
            └────────┬─────────┘
                     │
           User Logs In Successfully
                     │
                     ▼
            ┌──────────────────┐
            │ Redirected Back  │
            │ with access_token│
            └────────┬─────────┘
                     │
                     ▼
            ┌──────────────────┐
            │ Token Stored in  │
            │ Cookies          │
            └────────┬─────────┘
                     │
                     ▼
            ┌──────────────────┐
            │ Modal Closes     │
            │ Content Visible  │
            └──────────────────┘
```

## Implementation

### ProtectedRoute Component

**Location:** `app/components/auth/ProtectedRoute.tsx`

**Features:**
- Checks for `access_token` in cookies on mount
- Re-checks token when window regains focus
- Shows loading spinner while checking
- Displays login modal if no token found
- Blurs page content when unauthenticated
- Renders children normally when authenticated

**Usage:**

```tsx
import { ProtectedRoute } from "app/components/auth/ProtectedRoute";

export default function MyProtectedPage() {
  return (
    <ProtectedRoute>
      <Page title="My Protected Content">
        {/* Your protected content here */}
      </Page>
    </ProtectedRoute>
  );
}
```

**Props:**

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `children` | `ReactNode` | Yes | The protected content to render |
| `redirectUrl` | `string` | No | Custom redirect URL (defaults to current location) |

### LoginModal Component

**Location:** `app/components/auth/LoginModal.tsx`

**Features:**
- Modal dialog with authentication message
- Lock icon for visual clarity
- Primary action button to trigger login
- Cannot be dismissed (user must login)

**Props:**

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `isOpen` | `boolean` | Yes | Whether modal is visible |
| `onLoginClick` | `() => void` | Yes | Handler for login button click |

## Protected Routes

The following routes are currently protected:

| Route | File | Description |
|-------|------|-------------|
| `/app/products` | `app/routes/app.products.tsx` | Products page with API integration |
| `/app/drafts` | `app/routes/app.drafts.tsx` | Draft products management |
| `/app/marketplace` | `app/routes/app.marketplace.tsx` | Marketplace (coming soon) |

## Authentication Flow

### 1. Initial Token Check

```typescript
useEffect(() => {
  const checkToken = () => {
    const token = getAccessTokenFromCookie();
    setHasToken(!!token);
    setIsChecking(false);
  };

  checkToken();
}, []);
```

### 2. Window Focus Listener

```typescript
window.addEventListener("focus", handleFocus);
```

This ensures the token is re-checked when:
- User switches back to the app tab
- User returns from login page
- User completes authentication in another window

### 3. Login Redirect

```typescript
const handleLoginClick = () => {
  const currentUrl = redirectUrl || window.location.href;
  const loginUrl = `https://platform.quickdropx.com/login?redirect=${encodeURIComponent(currentUrl)}`;
  window.location.href = loginUrl;
};
```

### 4. Token Storage

After successful login, QuickDropX redirects back with `access_token` in the URL query parameters. The token is automatically stored in cookies by the app.

## Visual States

### Loading State

```
┌─────────────────────────────────┐
│                                 │
│        ⌛ Loading Spinner       │
│                                 │
└─────────────────────────────────┘
```

### Unauthenticated State

```
┌─────────────────────────────────┐
│     🔒 Authentication Required  │
│                                 │
│  Please log in with your        │
│  QuickDropX account to access   │
│  this page.                     │
│                                 │
│  [Login with QuickDropX]        │
└─────────────────────────────────┘
         ↓ (Modal overlay)
┌─────────────────────────────────┐
│  ░░░ Blurred Page Content ░░░   │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
└─────────────────────────────────┘
```

### Authenticated State

```
┌─────────────────────────────────┐
│  Products Page                  │
│                                 │
│  [Table with product data]      │
│  [Pagination controls]          │
│                                 │
└─────────────────────────────────┘
```

## Security Features

### 1. Cookie-Based Authentication

- Token stored securely in cookies
- `sameSite: "none"` for cross-domain support
- `secure: true` for HTTPS-only transmission
- `httpOnly: false` to allow JavaScript access

### 2. Automatic Token Validation

- API interceptor automatically adds token to requests
- 401 responses trigger automatic re-authentication
- Invalid tokens are cleared from cookies

### 3. State Synchronization

- Window focus event re-checks token validity
- Ensures consistent auth state across tabs
- Prevents stale authentication state

## Customization

### Custom Redirect URL

Pass a custom redirect URL to the ProtectedRoute:

```tsx
<ProtectedRoute redirectUrl="https://example.com/custom-redirect">
  <Page>...</Page>
</ProtectedRoute>
```

### Custom Login Behavior

To customize the login flow, modify the `handleLoginClick` function in `ProtectedRoute.tsx`:

```typescript
const handleLoginClick = () => {
  // Custom login logic here
  const loginUrl = `${customLoginUrl}?redirect=${encodeURIComponent(currentUrl)}`;
  window.location.href = loginUrl;
};
```

## Troubleshooting

### Issue: Modal Doesn't Appear

**Possible Causes:**
1. ProtectedRoute not wrapping the content
2. Token check failing silently

**Solution:**
- Verify ProtectedRoute is the parent component
- Check browser console for errors
- Verify `getAccessTokenFromCookie()` is working

### Issue: Token Not Persisting

**Possible Causes:**
1. Cookie settings incorrect
2. Cross-domain cookie issues
3. Token not being stored properly

**Solution:**
- Check cookie settings in `storage.ts`
- Ensure `sameSite: "none"` and `secure: true` are set
- Verify token is present in query params after redirect

### Issue: Modal Keeps Appearing After Login

**Possible Causes:**
1. Token not being saved to cookies
2. Cookie domain mismatch
3. Focus event not triggering re-check

**Solution:**
- Check if token is in cookies: `document.cookie`
- Verify redirect URL includes `access_token` parameter
- Manually trigger token check: `window.dispatchEvent(new Event('focus'))`

### Issue: Content Visible Behind Modal

**Expected Behavior:**
- Content should be blurred with `filter: blur(4px)`
- Content should not be clickable with `pointerEvents: "none"`

**If Not Working:**
- Check CSS styles are being applied
- Verify browser supports CSS filters

## Testing

### Manual Testing Steps

1. **Test Unauthenticated Access:**
   ```bash
   # Clear cookies
   document.cookie = "access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
   # Navigate to /app/products
   # Expected: Login modal appears
   ```

2. **Test Login Flow:**
   ```bash
   # Click "Login with QuickDropX"
   # Expected: Redirected to QuickDropX login
   # After login, redirected back with token
   # Expected: Modal closes, content visible
   ```

3. **Test Token Persistence:**
   ```bash
   # Login successfully
   # Refresh page
   # Expected: No modal, content immediately visible
   ```

4. **Test Window Focus:**
   ```bash
   # Login in another tab
   # Switch back to app tab
   # Expected: Token re-checked, modal closes
   ```

### Automated Testing (Future)

```typescript
describe("ProtectedRoute", () => {
  it("shows login modal when no token", () => {
    // Mock no token
    render(<ProtectedRoute><div>Protected</div></ProtectedRoute>);
    expect(screen.getByText("Authentication Required")).toBeInTheDocument();
  });

  it("shows content when token exists", () => {
    // Mock token exists
    render(<ProtectedRoute><div>Protected</div></ProtectedRoute>);
    expect(screen.getByText("Protected")).toBeVisible();
  });

  it("redirects to login on button click", () => {
    // Test login button behavior
  });
});
```

## Best Practices

### 1. Always Wrap Protected Content

```tsx
// ✅ GOOD
export default function ProtectedPage() {
  return (
    <ProtectedRoute>
      <Page>...</Page>
    </ProtectedRoute>
  );
}

// ❌ BAD
export default function ProtectedPage() {
  return <Page>...</Page>; // No protection!
}
```

### 2. Keep Business Logic Separate

```tsx
// ✅ GOOD
export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  return (
    <ProtectedRoute>
      <Page>
        <ProductsList products={products} />
      </Page>
    </ProtectedRoute>
  );
}

// ❌ BAD - Don't add business logic to ProtectedRoute
```

### 3. Use Loader Authentication

Even though client-side protection exists, always authenticate in the loader:

```tsx
export const loader = async ({ request }: LoaderFunctionArgs) => {
  await authenticate.admin(request); // Shopify auth
  return {};
};
```

This provides **defense in depth** - both server-side and client-side protection.

## Migration Guide

### Before (Old Pattern)

```tsx
export default function MyPage() {
  const [hasToken, setHasToken] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const token = getAccessTokenFromCookie();
    setHasToken(!!token);
    setIsChecking(false);
  }, []);

  if (isChecking) return <Spinner />;
  if (!hasToken) return <LoginPrompt />;

  return <Page>Content</Page>;
}
```

### After (New Pattern)

```tsx
import { ProtectedRoute } from "app/components/auth/ProtectedRoute";

export default function MyPage() {
  return (
    <ProtectedRoute>
      <Page>Content</Page>
    </ProtectedRoute>
  );
}
```

**Benefits:**
- 90% less code
- Consistent authentication UX
- Automatic token re-checking
- Better error handling
- Reusable across all routes

## Related Documentation

- [QUICKDROPX_AUTH.md](./QUICKDROPX_AUTH.md) - Complete authentication system
- [CLAUDE.md](./CLAUDE.md) - Project overview and architecture
- [app/utils/storage.ts](./app/utils/storage.ts) - Cookie management utilities
- [app/utils/apiClient.ts](./app/utils/apiClient.ts) - API interceptor configuration
