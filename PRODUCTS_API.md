# Products API Documentation

## Overview

The Products API service provides a clean interface for fetching, searching, and managing products from the QuickDropX API. It handles pagination, search, and proper error handling automatically.

## File Location

```
app/
├── services/
│   └── products.api.ts        # Products API service
├── api/
│   └── ApiEndpoints.ts        # API endpoint constants
└── routes/
    └── app.products.tsx       # Products page using the API
```

## API Service

### Interface: `Product`

```typescript
interface Product {
  _id: string;
  title: string;
  description?: string;
  price?: number;
  compareAtPrice?: number;
  images?: Array<{
    src: string;
    altText?: string;
  }>;
  status?: string;
  vendor?: string;
  productType?: string;
  tags?: string[];
  variants?: Array<{
    id: string;
    title: string;
    price: string;
    sku?: string;
  }>;
  published?: {
    createdAt: string;
    updatedAt: string;
  };
}
```

### Interface: `ProductsResponse`

```typescript
interface ProductsResponse {
  products: Product[];
  total: number;           // Total number of products
  page: number;            // Current page number
  limit: number;           // Items per page
  totalPages: number;      // Total number of pages
}
```

### Interface: `ProductsQueryParams`

```typescript
interface ProductsQueryParams {
  page?: number;           // Page number (default: 1)
  limit?: number;          // Items per page (default: 10)
  sortOrder?: -1 | 1;      // Sort order: -1 (desc), 1 (asc)
  sortBy?: string;         // Field to sort by (default: "published.createdAt")
  expired?: boolean;       // Include expired products (default: true)
  search?: string;         // Search term
  status?: string;         // Filter by status
}
```

## Functions

### `getProducts(params?)`

Fetches products with pagination and search capabilities.

**Parameters:**
- `params` (optional): `ProductsQueryParams` object

**Returns:** `Promise<ProductsResponse>`

**Example:**

```typescript
import { getProducts } from "app/services/products.api";

// Basic usage
const products = await getProducts();

// With pagination
const page2 = await getProducts({ page: 2, limit: 25 });

// With search
const searchResults = await getProducts({
  search: "shoes",
  page: 1,
  limit: 10
});

// With custom sort
const sorted = await getProducts({
  sortBy: "price",
  sortOrder: 1, // ascending
  limit: 50
});
```

### `getProductById(productId)`

Fetches a single product by its ID.

**Parameters:**
- `productId`: `string` - The product ID

**Returns:** `Promise<Product>`

**Example:**

```typescript
import { getProductById } from "app/services/products.api";

const product = await getProductById("abc123");
console.log(product.title);
```

### `searchProducts(searchTerm, params?)`

Convenience function for searching products.

**Parameters:**
- `searchTerm`: `string` - The search query
- `params` (optional): `Omit<ProductsQueryParams, 'search'>`

**Returns:** `Promise<ProductsResponse>`

**Example:**

```typescript
import { searchProducts } from "app/services/products.api";

// Basic search
const results = await searchProducts("running shoes");

// Search with pagination
const page2Results = await searchProducts("shoes", {
  page: 2,
  limit: 25
});
```

## API Endpoint

The API uses the following endpoint:

```
GET https://api.quickdropx.com/platform/product/published
```

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | number | 1 | Page number |
| `limit` | number | 10 | Items per page |
| `sortOrder` | -1 \| 1 | -1 | Sort order (desc/asc) |
| `sortBy` | string | "published.createdAt" | Field to sort by |
| `expired` | boolean | true | Include expired products |
| `search` | string | - | Search term (optional) |
| `status` | string | - | Filter by status (optional) |

**Example Request:**

```
GET /product/published?page=1&limit=25&sortOrder=-1&sortBy=published.createdAt&search=shoes
```

**Example Response:**

```json
{
  "products": [
    {
      "_id": "abc123",
      "title": "Running Shoes",
      "description": "Comfortable running shoes",
      "price": 99.99,
      "compareAtPrice": 129.99,
      "images": [
        {
          "src": "https://example.com/image.jpg",
          "altText": "Running Shoes"
        }
      ],
      "status": "ACTIVE",
      "vendor": "Nike",
      "productType": "Footwear",
      "tags": ["shoes", "running"],
      "published": {
        "createdAt": "2024-01-01T00:00:00Z",
        "updatedAt": "2024-01-01T00:00:00Z"
      }
    }
  ],
  "total": 150,
  "page": 1,
  "limit": 25,
  "totalPages": 6
}
```

## Usage in React Components

### Complete Example: Products Page

The products page (`app/routes/app.products.tsx`) demonstrates full usage:

```typescript
import { useState, useEffect, useCallback } from "react";
import { getProducts, type ProductsResponse } from "app/services/products.api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState("10");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch products
  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getProducts({
        page: currentPage,
        limit: parseInt(pageSize),
        search: debouncedSearch || undefined,
      });

      setProducts(response.products || []);
      setTotal(response.total || 0);
      setTotalPages(response.totalPages || 1);
    } catch (err) {
      setError("Failed to load products");
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, pageSize, debouncedSearch]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return (
    // UI components
  );
}
```

## Authentication

The API automatically uses the `access_token` from cookies via the `apiClient` interceptor.

**Automatic Token Injection:**

```typescript
// From app/utils/apiClient.ts
apiClient.interceptors.request.use((config) => {
  const token = cookie.get("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

**No manual token handling needed!** Just call the API functions and the token is automatically added to requests.

## Error Handling

### API Errors

The API service throws errors that can be caught in your components:

```typescript
try {
  const products = await getProducts();
} catch (error) {
  if (error.response?.status === 401) {
    // Token expired or invalid
    // apiClient automatically handles redirect to login
  } else if (error.response?.status === 404) {
    // Resource not found
  } else {
    // General error
    console.error("Failed to fetch products:", error);
  }
}
```

### Automatic 401 Handling

The `apiClient` automatically redirects to QuickDropX login on 401 errors:

```typescript
if (error.response?.status === 401) {
  cookie.remove("access_token", { path: "/" });
  window.location.href = `https://platform.quickdropx.com/login?redirect=${encodeURIComponent(window.location.href)}`;
}
```

## Performance Optimizations

### Debounced Search

The products page implements debounced search to reduce API calls:

```typescript
useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearch(searchQuery);
  }, 500); // Wait 500ms after user stops typing

  return () => clearTimeout(timer);
}, [searchQuery]);
```

### useCallback for Handlers

Handlers are memoized with `useCallback` to prevent unnecessary re-renders:

```typescript
const handleSearchChange = useCallback((value: string) => {
  setSearchQuery(value);
  setCurrentPage(1); // Reset to first page on search
}, []);

const handlePageSizeChange = useCallback((value: string) => {
  setPageSize(value);
  setCurrentPage(1); // Reset to first page
}, []);
```

## UI States

The products page handles all common UI states:

### 1. Loading State

```typescript
{isLoading && (
  <Card>
    <Spinner size="large" />
    <Text>Loading products...</Text>
  </Card>
)}
```

### 2. Error State

```typescript
{error && (
  <Banner tone="critical" onDismiss={() => setError(null)}>
    <p>{error}</p>
  </Banner>
)}
```

### 3. Empty State

```typescript
{!isLoading && products.length === 0 && !error && (
  <EmptyState
    heading={searchQuery ? "No products found" : "No products available"}
    image="..."
  >
    <p>
      {searchQuery
        ? `No products match "${searchQuery}"`
        : "There are no products available"}
    </p>
  </EmptyState>
)}
```

### 4. Success State (Data Table)

```typescript
{!isLoading && products.length > 0 && (
  <DataTable
    columnContentTypes={["text", "text", "text", "text", "numeric", "text"]}
    headings={["Product", "Vendor", "Type", "Status", "Price", "Published"]}
    rows={rows}
    hoverable
  />
)}
```

## Features Implemented

### ✅ Pagination

- Previous/Next navigation
- Page size selector (10, 25, 50, 100)
- Page counter (e.g., "Page 2 of 10")
- Total results display (e.g., "Showing 11-20 of 150")

### ✅ Search

- Debounced input (500ms delay)
- Auto-reset to page 1 on search
- Clear button to reset search
- Search across title and description

### ✅ Sorting

- Default: Sort by published date (newest first)
- Configurable sort field and order
- Can be extended for column-based sorting

### ✅ Authentication

- Protected route with login modal
- Automatic token injection
- 401 error handling with redirect

### ✅ Loading States

- Spinner during API calls
- Loading indicator on Refresh button
- Disabled state during loading

### ✅ Error Handling

- Dismissible error banners
- User-friendly error messages
- Network error detection

### ✅ Responsive Design

- Mobile-friendly layout
- Flexible search bar
- Adaptive table display

## Extending the API

### Adding New Endpoints

1. **Add endpoint to `ApiEndpoints.ts`:**

```typescript
export const PRODUCTS = "/product/published";
export const PRODUCT_DETAILS = "/product"; // New endpoint
```

2. **Add function to `products.api.ts`:**

```typescript
export const updateProduct = async (
  productId: string,
  data: Partial<Product>
): Promise<Product> => {
  const response = await apiClient.put(`/product/${productId}`, data);
  return response.data;
};
```

3. **Use in components:**

```typescript
import { updateProduct } from "app/services/products.api";

const handleUpdate = async () => {
  await updateProduct("abc123", { price: 99.99 });
};
```

## Testing

### Example Test Cases

```typescript
describe("Products API", () => {
  it("should fetch products with default params", async () => {
    const response = await getProducts();
    expect(response.products).toBeDefined();
    expect(response.total).toBeGreaterThan(0);
  });

  it("should handle pagination", async () => {
    const page1 = await getProducts({ page: 1, limit: 10 });
    const page2 = await getProducts({ page: 2, limit: 10 });
    expect(page1.products[0]._id).not.toBe(page2.products[0]._id);
  });

  it("should search products", async () => {
    const results = await searchProducts("shoes");
    expect(results.products.length).toBeGreaterThan(0);
    expect(results.products[0].title.toLowerCase()).toContain("shoes");
  });

  it("should handle errors gracefully", async () => {
    await expect(getProductById("invalid-id")).rejects.toThrow();
  });
});
```

## Troubleshooting

### Issue: Products Not Loading

**Check:**
1. Verify `access_token` exists in cookies: `document.cookie`
2. Check browser console for API errors
3. Verify API endpoint URL in `ApiEndpoints.ts`
4. Check network tab for request/response

**Solution:**
```typescript
// Debug API call
try {
  const response = await getProducts();
  console.log("Products:", response);
} catch (error) {
  console.error("API Error:", error.response?.data);
}
```

### Issue: Search Not Working

**Check:**
1. Ensure debounce is working (wait 500ms)
2. Verify search parameter is being sent
3. Check API response for search results

### Issue: Pagination Not Updating

**Check:**
1. Verify `currentPage` state is updating
2. Check `totalPages` from API response
3. Ensure `loadProducts` is called on page change

## Related Documentation

- [PROTECTED_ROUTES.md](./PROTECTED_ROUTES.md) - Protected route system
- [QUICKDROPX_AUTH.md](./QUICKDROPX_AUTH.md) - Authentication system
- [CLAUDE.md](./CLAUDE.md) - Project architecture
- [app/utils/apiClient.ts](./app/utils/apiClient.ts) - API client configuration
