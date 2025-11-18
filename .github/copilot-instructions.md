# Copilot Instructions for The Daily Harvest

## Project Overview
This is a TypeScript/React e-commerce demo app ("The Daily Harvest") for learning GitHub Copilot. It's a training lab repository with a working React app in `eCommApp/` and instructional materials in `Instructions/Labs/`.

## Architecture & Key Patterns

### Project Structure
- **Training Repo**: Root contains labs and learning materials; actual app is in `eCommApp/`
- **React SPA**: Vite + React 18 + TypeScript + React Router v6
- **State Management**: React Context API (`CartContext`) - no Redux or external state libraries
- **Data Layer**: Static JSON files in `public/products/` (apple, grapes, orange, pear) - no backend/API
- **Testing**: Vitest + React Testing Library with custom test utilities

### State Management Pattern
Global cart state via `CartContext` (`src/context/CartContext.tsx`):
```tsx
// All components access cart via useContext(CartContext)
const { cartItems, addToCart, clearCart } = useContext(CartContext);
```
- Wrap `<App>` in `<CartProvider>` (see `App.tsx`)
- Cart items extend `Product` type with `quantity` field
- Context must be available or throw error (see pattern in `ProductsPage.tsx`)

### Data Fetching Pattern
Products loaded from static JSON files at runtime:
```tsx
// Fetch from public/products/*.json
const response = await fetch(`products/${file}`);
```
- Files: `apple.json`, `grapes.json`, `orange.json`, `pear.json`
- All products conform to `Product` interface in `src/types/index.ts`
- Images stored in `public/products/productImages/`

### Routing Architecture
All routes defined in `App.tsx` with React Router v6:
- `/` - HomePage
- `/products` - ProductsPage (main shopping page)
- `/cart` - CartPage
- `/login` - LoginPage (gateway to admin)
- `/admin` - AdminPage (sale management)

## Development Workflows

### Build & Test Commands
```bash
cd eCommApp
npm install        # Install dependencies
npm run dev        # Dev server on http://localhost:3000
npm run build      # TypeScript compile + Vite build
npm run test       # Run Vitest in watch mode
npm run test:run   # Single test run (CI mode)
npm run test:coverage  # Coverage report
npm run lint       # ESLint check
```

### Testing Conventions
- **Test files**: Co-located with components (e.g., `CartPage.test.tsx`)
- **Custom render**: Use `customRender` from `src/test/test-utils.tsx` - auto-wraps with `CartProvider` + `BrowserRouter`
- **Mocking pattern**: Mock child components with Vitest `vi.mock()` (see `CartPage.test.tsx`)
- **Setup**: Global test setup in `src/test/setup.ts` imports `@testing-library/jest-dom`

Example test pattern:
```tsx
import { render, screen } from '@testing-library/react'; // Actually imports from test-utils
import { vi } from 'vitest';

vi.mock('./Header', () => ({
  default: () => <div data-testid="header">Header</div>
}));
```

## Code Conventions

### TypeScript Patterns
- **Strict mode enabled**: `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- **Types location**: Centralized in `src/types/index.ts` (`Product`, `User`, `Address`, `Review`)
- **Interface naming**: PascalCase, descriptive (e.g., `CartContextType`, `CartItem`)
- **Type imports**: Import types from `../types` in components

### Component Patterns
- **Functional components**: All use FC pattern with TypeScript
- **Header/Footer**: Shared layout components used in all pages
- **Modal pattern**: Separate modal components (e.g., `CheckoutModal`, `ReviewModal`) with `onConfirm`/`onCancel` props
- **Error handling**: Context usage wrapped in error checks (throw if context undefined)

### Styling
- Global styles in `src/index.css`
- Component styles in `src/App.css`
- Inline styles for dynamic/admin features (see `AdminPage.tsx`)
- CSS classes: kebab-case (e.g., `.app-header`, `.main-content`, `.admin-portal`)

### Utility Functions
Located in `src/utils/helpers.ts`:
- `formatPrice(price)` - Intl.NumberFormat for USD
- `calculateTotal(items)` - Sum price × quantity
- `validateEmail(email)` - Basic regex validation

## Important Constraints & Context

1. **No Real Backend**: Products are static JSON - don't suggest database integrations
2. **Educational Purpose**: This is a Copilot training lab, not production code
3. **Port Configuration**: Dev server runs on port 3000 (Vite default overridden in `vite.config.ts`)
4. **Image Handling**: Product images referenced by filename in JSON, loaded from `public/products/productImages/`
5. **Admin Features**: Admin page manages sales (UI-only, no persistence)

## When Adding Features

- **New components**: Add to `src/components/`, import Header/Footer for layout consistency
- **New routes**: Register in `App.tsx` Routes
- **New types**: Add to `src/types/index.ts`
- **Context changes**: Update `CartContext.tsx` interface and provider
- **Tests**: Create `.test.tsx` co-located with component, use custom render from `test-utils.tsx`
- **Utilities**: Add to `src/utils/helpers.ts` if reusable across components

## security and Privacy
- Ensure no sensitive data (e.g., real user info) is hardcoded in the repo
- Follow best practices for handling user input (e.g., validation in forms)

## testing
- Follow existing test patterns using Vitest and React Testing Library
