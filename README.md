<div align="center">

<img src="public/logo.png" width="112" height="112" alt="Business Concept logo">

# Business Concept

### Online store of technology and office products, with its admin panel

[![CI](https://github.com/iangeldm/business-concept/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/iangeldm/business-concept/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-2.1.0-10B981)](CHANGELOG.md)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![License](https://img.shields.io/badge/license-MIT-000000)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-iangeldm-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

[**Visit the site**](https://business-concept.vercel.app) &nbsp;•&nbsp;
[**Getting started**](#getting-started) &nbsp;•&nbsp;
[**Changelog**](CHANGELOG.md) &nbsp;•&nbsp;
[**Contributing**](CONTRIBUTING.md) &nbsp;•&nbsp;
[**Support**](#support-the-project)

<!-- Preview image: add it here, 880 px wide -->

</div>

---

## What it is

A full e-commerce for the Colombian market, from the catalogue to the invoice.
The interface is in Spanish.

- **Store**: catalogue by category, cart, address, checkout and order confirmation.
- **Payments** with [ePayco](https://epayco.com/).
- **Customer account**: profile, addresses, purchases and security.
- **Admin panel**: products with images and discounts, orders with their tracking, users and messages.
- **Emails** with the invoice and the messages to customers.

## Stack

[Next.js](https://nextjs.org/) with the App Router and
[TypeScript](https://www.typescriptlang.org/). The data lives in
[PostgreSQL](https://www.postgresql.org/) through [Prisma](https://www.prisma.io/),
NextAuth handles the sessions, Zustand the cart and Zod the validation. The
interface is [shadcn/ui](https://ui.shadcn.com/) with
[Tailwind CSS](https://tailwindcss.com/); the images go to Cloudinary and the
emails to [Resend](https://resend.com/).

## Getting started

Requirements:

- **Node.js** 26.13.0 or later (the version is in `.nvmrc`)
- **pnpm** 12.30.1 (set in `packageManager`; don't use npm or yarn)

```bash
git clone https://github.com/iangeldm/business-concept.git
cd business-concept
pnpm install
cp .env.example .env
pnpm dev
```

| Command               | What it does                                                    |
| --------------------- | --------------------------------------------------------------- |
| `pnpm dev`            | Development server on `http://localhost:3000`                   |
| `pnpm build`          | Production build                                                |
| `pnpm start`          | Serve the production build                                      |
| `pnpm seed`           | Fill the database with sample data (**replaces what is there**) |
| `pnpm prettier`       | Format the code                                                 |
| `pnpm prettier:check` | Check the formatting without writing                            |
| `pnpm check`          | Type check                                                      |
| `pnpm lint`           | Lint                                                            |
| `pnpm eslint`         | Lint                                                            |
| `pnpm eslint:fix`     | Lint and fix                                                    |

## Structure

```text
app/                     routes: (marketing), (shop), (auth), (user), (admin)
prisma/                  schema, migrations and seed
src/
├── components/          ui and shared pieces
├── config/site.ts       identity, SEO and contact (SITE)
├── features/            shop · admin · user · auth · contact
├── libs/                database, table and class names
├── schema/              Zod schemas
└── store/               cart and addresses (Zustand)
```

`pnpm seed` deletes what is in the database before writing the sample data: use it
only against a development database.

## Documentation

| Document                             | Contents                                           |
| ------------------------------------ | -------------------------------------------------- |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to contribute: bugs, branches, commits and PRs |
| [`SECURITY.md`](SECURITY.md)         | How to report a vulnerability privately            |
| [`CHANGELOG.md`](CHANGELOG.md)       | History of changes                                 |

## Support the project

If Business Concept is useful to you, you can buy me a coffee or give the repo a star ⭐.

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support%20Business%20Concept-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

## License

Code released under the [MIT](LICENSE) license. You can use, copy, modify and
distribute it for anything you like, on one condition: keep the copyright notice.

## Author

**Angel De La Torre**

- GitHub: [@iangeldm](https://github.com/iangeldm)
- LinkedIn: [@iangeldm](https://www.linkedin.com/in/iangeldm)
- X: [@iangeldm](https://x.com/iangeldm)
- Website: [angeldm.dev](https://angeldm.dev)

---

<div align="center">

If anything in this repo helped you, leave a star ⭐

A project by [Angel DM](https://angeldm.dev)

</div>
