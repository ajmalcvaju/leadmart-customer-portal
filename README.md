# LeadMart360 Technologies — Customer Portal

A complete, responsive Next.js App Router Customer Portal for **LeadMart360 Technologies** (Kerala, India) covering hardware discovery, multi-seller comparison, certified installation requests, quotations with double-charge protection, Razorpay checkout sandbox, split-shipment tracking, warranties, returns, refunds, and support tickets.

## Quick Start

```bash
npm install
npm run dev
```

Or run the production build locally:

```bash
npm run build
npm run start -- -p 3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Mode & Test Accounts

The portal runs in **persistent local Demo Mode** (`NEXT_PUBLIC_PORTAL_MODE=demo`) backed by an isolated storage adapter (`src/lib/storageAdapter.ts`). No real payments, SMS, or external API calls are made.

- **Returning B2B + Household Customer:** Mobile `9847055120` (Ajmal Khan, `LM-CUS-88412`, GSTIN `32AAECS4412M1Z9`)
- **Second Personal Account (Account Isolation Test):** Mobile `9847011223` (Meera Nair, `LM-CUS-91004`)
- **Demo OTP Code:** `482916` (or click **Simulate SMS Autofill**; enter `000000` to test invalid/rate-limited OTP, `999999` for expired OTP)
- **Coupons:** `LEADMART10` (10% off up to ₹2,500), `KERALA500` (₹500 off), `EXPIRED20` (expired fixture)
- **Kerala PIN Fixtures:** `682018` / `682042` (Delivery + Installation), `685501` (Delivery only, installation not yet active), `999999` (Unserviceable)
- **Language Toggle:** Switch between English (`EN`) and Malayalam (`മലയാളം`) from the header or Account Settings.

## Verification Commands

```bash
npm run typecheck   # TypeScript strict check
npm test            # Vitest unit tests (money/GST, serviceability, catalogue, Malayalam i18n)
npm run build       # Next.js production build across all 60 routes
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure credentials before connecting live providers (Razorpay, SMS/WhatsApp OTP, Maps, Object Storage, Database). Keep `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `OTP_PROVIDER_API_KEY`, and `SESSION_SECRET` strictly server-side.

## Coverage & Architecture

See [docs/customer-coverage.md](./docs/customer-coverage.md) for the complete 69-feature-group coverage matrix.
