# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Next.js 16 (App Router) e-commerce store with Prisma/PostgreSQL, NextAuth v5, Cloudinary image hosting, ePayco payments (Colombian gateway), and Resend transactional email. Package manager: pnpm.

## Commands

```bash
pnpm dev              # dev server (localhost:3000)
pnpm build            # production build
pnpm start            # run production build
pnpm seed             # seed DB via prisma/seed.ts
pnpm prettier         # format all files
pnpm prettier:check   # check formatting only
pnpm dlx prisma migrate dev --name <name>   # create/apply a migration
pnpm dlx prisma generate                    # regenerate client (outputs to src/generated/prisma, not committed)
```

No test scripts exist; `pnpm check` and `pnpm eslint` verify types and lint. There is no `.env` example beyond `.env.example` — required vars: `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXT_PUBLIC_EPAYCO_KEY`, `NEXT_PUBLIC_EPAYCO_PRIVATE_KEY`, `RESEND_API_KEY`, `VERCEL_URL`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.

## Architecture

**Route groups** under `app/` split the site by audience, each with its own `layout.tsx`:

- `(marketing)` — public landing/about/contact
- `(shop)` — product browsing, cart, checkout, payment, order confirmation
- `(auth)` — login/register
- `(user)` — authenticated customer dashboard (profile, addresses, purchases, security)
- `(admin)` — admin dashboard (products, orders, users, contacts)
- `api/auth/[...nextauth]` is the only route handler; everything else is Server Components/Server Actions.

**Source lives in `src/`, not colocated in `app/`.** The only path aliases are `@/*` → `src/*` and `@prisma/*` → `generated/prisma/*`:

- `src/features/{shop,admin,user,auth,contact}/{components,actions}`: UI and server actions of each domain. Mutations and DB writes happen in the actions, not in route files.
- `src/components/ui`: shadcn/ui primitives. `src/components/shared`: header, footer, asides and pieces used by several features.
- `src/schema`: Zod schemas shared between forms and actions. `src/store`: Zustand stores (cart, addresses).
- `src/config/site.ts` (`SITE`): identity, SEO and contact.
- `src/{libs,utils,consts,data,providers,email,types}`: the rest. `@/components` and `@/actions` are barrels.

**Auth**: `src/auth.config.ts` holds the NextAuth v5 config; role is `admin`/`user` on the `User` model and gates the `(admin)` route group.

**Data model** (`prisma/schema.prisma`): `User` → `UserAddress`/`Order`/`ContactMessage`; `Product` → `Category`, `ProductImage`, `OrderItem`; `Order` → `OrderItem`, `OrderAddress` (1:1), `OrderTracking` (1:1). Soft deletes via `isProductDeleted`/`isUserDeleted` booleans rather than row deletion. `Location` holds department/city data for Colombian shipping addresses. `OrderStatus` enum: `pending → processing → approved → shipped → delivered` (or `cancelled`).

**Import discipline**: components must import UI primitives from `@/components/ui/<component>` rather than the `@/components` barrel, to avoid circular deps. Import order and Tailwind class sorting are enforced by Prettier plugins (`@trivago/prettier-plugin-sort-imports`, `prettier-plugin-tailwindcss`) — run `pnpm prettier` rather than hand-ordering imports.

## Formatting

No semicolons, double quotes, no trailing commas, 80-col width — see `.prettierrc`. Always run `pnpm prettier` (not manual formatting) since import order and Tailwind class order are plugin-driven and hard to replicate by hand.
