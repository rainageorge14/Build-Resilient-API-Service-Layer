# AUDIT REPORT

## Problems Found

### ProductsPage.jsx
- Number of fetch calls:
- Hardcoded URLs:
- Token retrievals:

### ProductDetailPage.jsx
- Number of fetch calls:
- Hardcoded URLs:
- Token retrievals:

### CartPage.jsx
- Number of fetch calls:
- Hardcoded URLs:
- Token retrievals:

### ProfilePage.jsx
- Number of fetch calls:
- Hardcoded URLs:
- Token retrievals:

---

# Architectural Problems

## 1. Hardcoded URLs
The API base URL appears in multiple files. If the backend URL changes, every file must be manually updated.

## 2. Repeated Token Retrieval
Authentication tokens are fetched manually in multiple components, causing duplicated logic.

## 3. Inconsistent Error Handling
Some components use alert(), some use console.error(), and others silently fail.

## 4. No Centralized API Layer
Every component directly talks to the server, making the app difficult to maintain and scale.

---

# Deployment URL

https://build-resilient-api-service-layer-phi.vercel.app/
Submission branch update

