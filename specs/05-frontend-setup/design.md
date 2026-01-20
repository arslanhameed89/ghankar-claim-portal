# 05 - Frontend Setup - Design

## Approach
Create a Next.js application with modular architecture. Set up shadcn/ui components and create a base layout with navigation.

## Module Structure
```
/frontend
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── components.json (shadcn config)
├── .env.local
├── /app
│   ├── layout.tsx
│   ├── page.tsx (landing page)
│   ├── globals.css
│   ├── /submit-claim
│   │   └── page.tsx
│   └── /admin
│       └── page.tsx
├── /components
│   ├── /ui (shadcn - auto-generated)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── textarea.tsx
│   │   ├── card.tsx
│   │   ├── table.tsx
│   │   ├── badge.tsx
│   │   └── toast.tsx
│   └── /common
│       ├── Header.tsx
│       └── Footer.tsx
├── /modules
│   ├── /claims (for customer)
│   │   ├── /screens
│   │   ├── /components
│   │   ├── /hooks
│   │   ├── /services
│   │   └── /types
│   └── /admin (for admin)
│       ├── /screens
│       ├── /components
│       ├── /hooks
│       ├── /services
│       └── /types
├── /lib
│   ├── utils.ts (cn utility)
│   └── api-client.ts
└── /types
    └── common.types.ts
```

## shadcn/ui Components to Install
- button
- input
- select
- textarea
- card
- table
- badge
- toast (sonner)
- label
- dropdown-menu

## Theme Configuration
```css
/* Neutral professional palette */
--primary: 222.2 47.4% 11.2%;      /* Dark blue */
--secondary: 210 40% 96.1%;         /* Light gray */
--accent: 210 40% 96.1%;
--destructive: 0 84.2% 60.2%;       /* Red */
--success: 142 76% 36%;             /* Green */
--warning: 38 92% 50%;              /* Yellow/Orange */
```

## Landing Page Wireframe
```
┌─────────────────────────────────────────────────────┐
│  🏢 Ghankar Insurance        [Submit Claim] [Admin] │
├─────────────────────────────────────────────────────┤
│                                                     │
│              Insurance Claims Portal                │
│         Submit and track your claims easily         │
│                                                     │
│         [Submit a Claim]    [Admin Portal]          │
│                                                     │
├─────────────────────────────────────────────────────┤
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ │
│  │   📝 Easy    │ │   ⚡ Fast    │ │   🔒 Secure  │ │
│  │  Submission  │ │  Processing  │ │    Portal    │ │
│  │ Submit your  │ │ Track status │ │  Your data   │ │
│  │ claim in     │ │ in real-time │ │  is safe     │ │
│  │ minutes      │ │              │ │  with us     │ │
│  └──────────────┘ └──────────────┘ └──────────────┘ │
├─────────────────────────────────────────────────────┤
│           © 2024 Ghankar Insurance                  │
└─────────────────────────────────────────────────────┘
```

## API Client Configuration
```typescript
// lib/api-client.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const apiClient = {
  get: <T>(url: string) => fetch(`${API_BASE_URL}${url}`).then(res => res.json() as T),
  post: <T>(url: string, data: unknown) => fetch(`${API_BASE_URL}${url}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json() as T),
  patch: <T>(url: string, data: unknown) => fetch(`${API_BASE_URL}${url}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json() as T),
};
```

## Environment Variables
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```
