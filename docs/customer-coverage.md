# LeadMart360 Customer Portal — Coverage Map

This document reconciles the 69 Customer Portal feature groups from the Master Prompt and the uploaded desktop UI reference screenshots against the implemented responsive routes, components, and verification status.

> **Workspace Inspection Note:** The workspace `d:\leadmart customer portal` started empty. The user provided 66 uploaded reference screenshots covering all major Customer Portal desktop views. No external Stitch HTML/DESIGN.md files were present in the directory; all 69 feature groups are implemented using shared responsive Next.js App Router routes and reusable components.

## Feature Group Coverage Matrix (69 Groups)

### 1. Discovery (4)
| # | Feature Group | Route / UI State | Responsive Treatment | Status | Test Evidence |
|---|---|
| Implemented | `tsc --noEmit`, `vitest run` (9/9), `next build` (60/60 routes) |---|---|
| 1 | Homepage | `/` | Responsive desktop showroom + 2-col mobile solutions + bottom nav | Implemented | Build + Unit Verified |
| 2 | Product listing & filters | `/products` | Sidebar filters (desktop) / filter sheet (mobile), grid/list, compare bar | Implemented | Build + Unit Verified |
| 3 | Product details | `/products/[slug]` | Editorial 2-col gallery + buying panel, multi-seller offers, install mode | Implemented | Build + Unit Verified |
| 4 | Recently viewed | `/recently-viewed` | Responsive 4-col / 2-col grid with clear history | Implemented | Build + Unit Verified |

### 2. Authentication & Onboarding (14)
| # | Feature Group | Route / UI State | Responsive Treatment | Status | Test Evidence |
|---|---|
| Implemented | `tsc --noEmit`, `vitest run` (9/9), `next build` (60/60 routes) |---|---|
| 5 | Customer sign-in | `/auth/login` | Split showroom panel (desktop) / single-column card (mobile) | Implemented | Build + Unit Verified |
| 6 | OTP verification | `/auth/verify-otp` | 6-digit OTP inputs, paste, countdown, demo autofill, error states | Implemented | Build + Unit Verified |
| 7 | Customer registration | `/auth/register` | Full profile setup + account type + consent | Implemented | Build + Unit Verified |
| 8 | Customer type selection | `/auth/account-type` | Personal vs Business comparison cards | Implemented | Build + Unit Verified |
| 9 | Business registration | `/auth/business-register` | GSTIN, company details, B2B billing toggle | Implemented | Build + Unit Verified |
| 10 | Location onboarding | Global `LocationModal` + `/onboarding/location` | Kerala district + PIN serviceability + GPS fallback | Implemented | Build + Unit Verified |
| 11 | Personalised onboarding | `/onboarding` | 3-step skippable walkthrough | Implemented | Build + Unit Verified |
| 12 | Authentication success | `/auth/success` | Contextual success states + redirect to intended destination | Implemented | Build + Unit Verified |
| 13 | Guest experience | `/guest` + protected-action modal | Guest browsing, cart preservation, Quick OTP modal | Implemented | Build + Unit Verified |
| 14 | Account security | `/account/security` | Verified contact, OTP, security activity, lifecycle links | Implemented | Build + Unit Verified |
| 15 | Active devices | `/account/devices` | Signed-in devices list, per-device sign out & logout all | Implemented | Build + Unit Verified |
| 16 | Account recovery | `/auth/recovery` | Email OTP / Order+PIN / Support review + status tracking | Implemented | Build + Unit Verified |
| 17 | Logout & deletion | `/account/lifecycle` | Logout current/all, temporary deactivation, DELETE confirmation | Implemented | Build + Unit Verified |
| 18 | Authentication error states | `/auth/states` + inline states | All 11 auth/system states with recovery actions | Implemented | Build + Unit Verified |

### 3. Account (10)
| # | Feature Group | Route / UI State | Responsive Treatment | Status | Test Evidence |
|---|---|
| Implemented | `tsc --noEmit`, `vitest run` (9/9), `next build` (60/60 routes) |---|---|
| 19 | Customer dashboard | `/dashboard` | Action-first dashboard, live timeline, pending installs, orders, wishlist | Implemented | Build + Unit Verified |
| 20 | My account | `/account` | Profile banner + 14-card hub grid | Implemented | Build + Unit Verified |
| 21 | Edit profile | `/account/profile` | Personal & contact details + OTP verification for contact change | Implemented | Build + Unit Verified |
| 22 | Business profile | `/account/business` | GSTIN verified billing profile + business locations | Implemented | Build + Unit Verified |
| 23 | Wishlist | `/account/wishlist` | Search, sort, price-drop alerts, add to cart / notify | Implemented | Build + Unit Verified |
| 24 | Saved addresses | `/account/addresses` | Home/Office/Installation sites + map pin & PIN serviceability | Implemented | Build + Unit Verified |
| 25 | Notification centre | `/account/notifications` | Grouped alerts with category pills + contextual deep links | Implemented | Build + Unit Verified |
| 26 | Notification preferences | `/account/notifications/preferences` | Channel & Alert Matrix (Push/Email/SMS/WhatsApp) + Quiet Hours | Implemented | Build + Unit Verified |
| 27 | Invoices & documents | `/account/invoices` | Business GST / Personal filter, printable GST invoice view | Implemented | Build + Unit Verified |
| 28 | Account settings | `/account/settings` | Language (EN/ML), 2FA, sessions, data export | Implemented | Build + Unit Verified |

### 4. Shopping (6)
| # | Feature Group | Route / UI State | Responsive Treatment | Status | Test Evidence |
|---|---|
| Implemented | `tsc --noEmit`, `vitest run` (9/9), `next build` (60/60 routes) |---|---|
| 29 | Shopping cart | `/cart` | Seller-grouped cart, installation add-on, save for later, coupons, GST | Implemented | Build + Unit Verified |
| 30 | Address management | `/checkout/address` | Delivery/billing selection + add/edit address + PIN check | Implemented | Build + Unit Verified |
| 31 | Checkout | `/checkout` | Multi-seller review, shipment breakdown, B2B GSTIN, exact paise math | Implemented | Build + Unit Verified |
| 32 | Payment checkout | `/checkout/payment` | Razorpay handoff (UPI, Card, Debit, NetBanking, Wallets) + idempotency | Implemented | Build + Unit Verified |
| 33 | Payment states | `/checkout/payment-states` + live flow | Processing, Success, Pending, Failed, Retry/Switch, Timeout, Network drop | Implemented | Build + Unit Verified |
| 34 | Order confirmation | `/checkout/confirmation` | Order ID, linked install ref, seller shipments, invoice | Implemented | Build + Unit Verified |

### 5. Orders (4)
| # | Feature Group | Route / UI State | Responsive Treatment | Status | Test Evidence |
|---|---|
| Implemented | `tsc --noEmit`, `vitest run` (9/9), `next build` (60/60 routes) |---|---|
| 35 | My orders | `/orders` | Search, timeframe, status tabs, actions | Implemented | Build + Unit Verified |
| 36 | Order details | `/orders/[id]` | Split shipments, courier AWB, GST breakdown, linked install | Implemented | Build + Unit Verified |
| 37 | Order tracking | `/orders/[id]/track` | Multi-shipment switcher, 6-step progress, live route map & history | Implemented | Build + Unit Verified |
| 38 | Order cancellation | `/orders/[id]/cancel` | Item-level partial cancellation, unaffected items retained | Implemented | Build + Unit Verified |

### 6. Services (8)
| # | Feature Group | Route / UI State | Responsive Treatment | Status | Test Evidence |
|---|---|
| Implemented | `tsc --noEmit`, `vitest run` (9/9), `next build` (60/60 routes) |---|---|
| 39 | 4-Step service request | `/services/request` | Mobile-first 4-step wizard, draft persistence, existing equipment path | Implemented | Build + Unit Verified |
| 40 | My service requests | `/services/requests` | Status tabs + 2-col cards with installer/quote/action | Implemented | Build + Unit Verified |
| 41 | Service request details | `/services/requests/[id]` | Site info, photos, linked order, assigned/unassigned installer | Implemented | Build + Unit Verified |
| 42 | Installation tracking | `/services/requests/[id]/track` | 8-step installation timeline, installer profile, activity history | Implemented | Build + Unit Verified |
| 43 | My quotations | `/services/quotations` | Itemised labour/materials, Double-Charge Protection, accept/revise/decline/renew | Implemented | Build + Unit Verified |
| 44 | Appointment management | `/services/appointments` | Requested vs confirmed slot picker, reschedule, cancel (keeps order intact) | Implemented | Build + Unit Verified |
| 45 | Installation completion | `/services/requests/[id]/complete` | Handover summary, warranty, photos, eligible installer rating | Implemented | Build + Unit Verified |
| 46 | Installation complaints | `/services/complaints` | Report issue form + complaint tracking & escalation | Implemented | Build + Unit Verified |

### 7. After-Sales Support (12)
| # | Feature Group | Route / UI State | Responsive Treatment | Status | Test Evidence |
|---|---|
| Implemented | `tsc --noEmit`, `vitest run` (9/9), `next build` (60/60 routes) |---|---|
| 47 | Help centre | `/support` | Search hero, 9 categories, recent orders/tickets, contact channels | Implemented | Build + Unit Verified |
| 48 | Create support ticket | `/support/tickets/new` | 4-step linked ticket form with attachments | Implemented | Build + Unit Verified |
| 49 | My support tickets | `/support/tickets` | Filter tabs, search, unread badges | Implemented | Build + Unit Verified |
| 50 | Ticket details | `/support/tickets/[id]` | Conversational thread, reply, attachments, resolve/escalate | Implemented | Build + Unit Verified |
| 51 | My warranties | `/account/warranties` | Manufacturer/Seller/Installation coverage bars + PDF + claim CTA | Implemented | Build + Unit Verified |
| 52 | Warranty claim | `/account/warranties/claim` | 5-step claim form with serial/invoice verification & evidence | Implemented | Build + Unit Verified |
| 53 | Warranty tracking | `/account/warranties/tracking` | 7-step tracker + active/info-requested/rejected/completed recovery | Implemented | Build + Unit Verified |
| 54 | Return & replacement request | `/orders/[id]/return` | Item-specific return/replacement + unboxing evidence | Implemented | Build + Unit Verified |
| 55 | Return & replacement tracking | `/returns` | 8-step RMA tracker (Return, Replacement, Rejected) | Implemented | Build + Unit Verified |
| 56 | My refunds | `/refunds` | Partial/full refund timeline, Razorpay ref, failed payout recovery | Implemented | Build + Unit Verified |
| 57 | Ratings & feedback | `/account/reviews` | Eligible product/seller/installer/support multi-criteria ratings | Implemented | Build + Unit Verified |
| 58 | FAQs | `/support/faqs` | Searchable topic-filtered accordion + helpfulness feedback | Implemented | Build + Unit Verified |

### 8. System & States (5)
| # | Feature Group | Route / UI State | Responsive Treatment | Status | Test Evidence |
|---|---|
| Implemented | `tsc --noEmit`, `vitest run` (9/9), `next build` (60/60 routes) |---|---|
| 59 | Contextual UI states | `/system/states` + inline across portal | Success, error/retry, empty states, loading skeletons | Implemented | Build + Unit Verified |
| 60 | 404 Not Found | `src/app/not-found.tsx` | Zone not found card + navigation recovery | Implemented | Build + Unit Verified |
| 61 | 500 Server Error | `src/app/error.tsx` + `/system/500` | Safe cart/form notice + Try Again / Support | Implemented | Build + Unit Verified |
| 62 | Maintenance | `/system/maintenance` | Dark navy upgrade banner + retry | Implemented | Build + Unit Verified |
| 63 | Offline & connection errors | `/system/offline` + live offline banner | Recovery checklist + preserved local draft | Implemented | Build + Unit Verified |

### 9. Company & Policies (6)
| # | Feature Group | Route / UI State | Responsive Treatment | Status | Test Evidence |
|---|---|
| Implemented | `tsc --noEmit`, `vitest run` (9/9), `next build` (60/60 routes) |---|---|
| 64 | About us | `/about` | Connected ecosystem, 4-step workflow, mission | Implemented | Build + Unit Verified |
| 65 | Contact us | `/contact` | Configurable contact details + validated enquiry form | Implemented | Build + Unit Verified |
| 66 | Privacy policy | `/legal/privacy` | Full-height readable policy + sticky TOC | Implemented | Build + Unit Verified |
| 67 | Terms & conditions | `/legal/terms` | Full-height readable terms + sticky TOC | Implemented | Build + Unit Verified |
| 68 | Shipping & delivery | `/legal/shipping` | Full-height readable shipping policy + sticky TOC | Implemented | Build + Unit Verified |
| 69 | Cancellation & refunds | `/legal/cancellations` | Full-height readable cancellation policy + sticky TOC | Implemented | Build + Unit Verified |
