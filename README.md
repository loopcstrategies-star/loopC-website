# LoopC Business Strategies — Public Website

Repository for the **public marketing website** (`www.loopcstrategies.com`) of LoopC Business Strategies.

The **Admin Control Panel, BCS Customer Portal, Billing & Website CMS** live in a **separate private repository**: [`loopcstrategies-star/loopc-admin`](https://github.com/loopcstrategies-star/loopc-admin) (deployed at `https://loopc-admin.vercel.app`).

The LoopC BCS application itself is also a separate external deployment (`ERP_APP_URL`).

| App | Local | Repo / Path | Purpose |
|---|---|---|---|
| Marketing | http://localhost:3000 | [`site/`](site/) (this repo) | Public website (`www.loopcstrategies.com`) |
| Portal + Admin + CMS | http://localhost:3001 | [`loopcstrategies-star/loopc-admin`](https://github.com/loopcstrategies-star/loopc-admin) | Signup, checkout, customer account portal, Super Admin `/admin`, Website CMS |
| Postgres | Railway (`loopc-admin`) | Separate Railway project | Portal & CMS database |
| External BCS | `ERP_APP_URL` | Separate deploy | Product customers open after subscribing |

## Architecture

```
www.loopcstrategies.com (site/)  --api/public/*-->  loopc-admin (:3001)  -->  Postgres (Railway)
        |                                                  ^
   pricing / contact                                Super Admin /admin
        |                                           (loopc-admin.vercel.app)
        +---- signup?plan= ---> checkout --> webhook --> Subscription ACTIVE
                                                              |
                                                              v
                                                     ERP_APP_URL (external product)
```

## Quick start

```bash
# Marketing site
cd site
cp env.example .env.local   # ERP_API_URL=http://localhost:3001 (or https://loopc-admin.vercel.app)
npm install
npm run dev                 # site on :3000
```

For local Portal + Admin + database setup, see the [`loopcstrategies-star/loopc-admin`](https://github.com/loopcstrategies-star/loopc-admin) repository.

## Key flows

1. **Purchase:** `site/pricing` → `loopc-admin` `/signup` → `/checkout` → Razorpay → webhook → ACTIVE → Open BCS (`ERP_APP_URL`)
2. **CMS:** Admin → Website → edits → `site/` via public APIs (~30s revalidate)
3. **Plans:** Admin → Sales → Plans → reflected on `site/pricing`
4. **Enquiries:** Contact form → `loopc-admin` `/api/public/contact` → Admin → Contacts

## Domains

| Host | App |
|---|---|
| `www.loopcstrategies.com` | Marketing (`site/`, Vercel `loopc-website`) |
| `loopc-admin.vercel.app` | Admin, customer portal, billing & CMS (Vercel `loopc-admin`) |
| `ERP_APP_URL` | External LoopC BCS product |

## Environment

- `site/env.example` — `ERP_API_URL` / `NEXT_PUBLIC_ERP_URL` (pointing to `loopc-admin`)
