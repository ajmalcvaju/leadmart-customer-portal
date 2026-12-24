import { describe, expect, it } from "vitest";
import { calculateCartTotals, validateCoupon } from "../money";
import { checkPinServiceability } from "../serviceability";
import {
  SEED_APPOINTMENTS,
  SEED_CUSTOMERS,
  SEED_NOTIFICATIONS,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_QUOTATIONS,
  SEED_REFUNDS,
  SEED_RETURNS,
  SEED_SERVICE_REQUESTS,
  SEED_TICKETS,
  SEED_WARRANTIES,
  SEED_WARRANTY_CLAIMS,
} from "../seed";

describe("24 Customer Portal Journeys — Business Logic & Fixture Integrity", () => {
  it("Journeys 1-3: supports returning, secondary, and isolated customer profiles", () => {
    expect(SEED_CUSTOMERS["9847055120"].id).toBe("LM-CUS-88412");
    expect(SEED_CUSTOMERS["9847011223"].id).toBe("LM-CUS-91004");
    const ajmalOrders = SEED_ORDERS.filter((o) => o.customerId === "LM-CUS-88412");
    const meeraOrders = SEED_ORDERS.filter((o) => o.customerId === "LM-CUS-91004");
    expect(ajmalOrders.length).toBeGreaterThan(0);
    expect(meeraOrders.length).toBe(0); // Strict account data isolation
  });

  it("Journeys 4-6: distinguishes product-only, product+install, and standalone install requests", () => {
    const productOnlyOrder = SEED_ORDERS.find((o) => !o.linkedServiceRequestId);
    const linkedOrder = SEED_ORDERS.find((o) => Boolean(o.linkedServiceRequestId));
    const standaloneOwnedReq = SEED_SERVICE_REQUESTS.find((r) => r.equipmentOwnership === "already-owned");
    expect(productOnlyOrder).toBeDefined();
    expect(linkedOrder?.linkedServiceRequestId).toBe("REQ-5048");
    expect(standaloneOwnedReq?.id).toBe("REQ-5039");
  });

  it("Journeys 7-9: supports multi-variant, multi-seller switching, out-of-stock guard & split shipments", () => {
    const nvr = SEED_PRODUCTS.find((p) => p.id === "prod-hik-nvr-8ch")!;
    expect(nvr.variants.length).toBe(3);
    expect(nvr.offers.filter((o) => o.variantId === "var-8ch-4tb").length).toBe(3);

    const yale = SEED_PRODUCTS.find((p) => p.id === "prod-yale-zuri")!;
    const outOfStockOffer = yale.offers.find((o) => o.stock === 0);
    expect(outOfStockOffer).toBeDefined();

    const splitOrder = SEED_ORDERS.find((o) => o.shipments.length === 2);
    expect(splitOrder?.id).toBe("LM-ORD-99241");
  });

  it("Journeys 10-12: quotation double-charge protection, expired renewal fixture & completion rating eligibility", () => {
    const pendingQuote = SEED_QUOTATIONS.find((q) => q.status === "Pending")!;
    const expiredQuote = SEED_QUOTATIONS.find((q) => q.status === "Expired")!;
    expect(pendingQuote.doubleChargeProtected).toBe(true);
    expect(pendingQuote.lines.some((l) => l.excludedPrePaid && l.unitPricePaise === 0)).toBe(true);
    expect(expiredQuote).toBeDefined();

    const completedReq = SEED_SERVICE_REQUESTS.find((r) => r.status === "Completed");
    expect(completedReq?.id).toBe("REQ-4982");
  });

  it("Journeys 13-16: B2B GSTIN preservation, payment idempotency key & separate appointments", () => {
    const b2bOrder = SEED_ORDERS.find((o) => Boolean(o.businessGst));
    expect(b2bOrder?.businessGst?.gstin).toBe("32AAECS4412M1Z9");
    expect(b2bOrder?.idempotencyKey).toBeTruthy();

    const confirmedAppt = SEED_APPOINTMENTS.find((a) => a.status === "Confirmed");
    const requestedAppt = SEED_APPOINTMENTS.find((a) => a.status === "Requested");
    expect(confirmedAppt).toBeDefined();
    expect(requestedAppt).toBeDefined();
  });

  it("Journeys 17-24: returns, partial/failed refunds, rejected warranty claim, tickets, notifications & error fixtures", () => {
    expect(SEED_RETURNS.some((r) => r.resolution === "Replacement")).toBe(true);
    expect(SEED_RETURNS.some((r) => r.resolution === "Refund")).toBe(true);
    expect(SEED_REFUNDS.some((r) => r.status === "Partial Refund")).toBe(true);
    expect(SEED_REFUNDS.some((r) => r.status === "Failed")).toBe(true);
    expect(SEED_WARRANTIES.some((w) => w.status === "Expired")).toBe(true);
    expect(SEED_WARRANTY_CLAIMS.some((c) => c.status === "Additional Info Requested")).toBe(true);
    expect(SEED_WARRANTY_CLAIMS.some((c) => c.status === "Rejected")).toBe(true);
    expect(SEED_TICKETS[0].messages.length).toBeGreaterThanOrEqual(2);
    expect(SEED_NOTIFICATIONS.every((n) => n.actionHref.startsWith("/"))).toBe(true);

    // Invalid coupon + unserviceable PIN + pending install estimate
    expect(validateCoupon("EXPIRED20", 20000_00).valid).toBe(false);
    expect(checkPinServiceability("999999").deliveryAvailable).toBe(false);
    const pendingInstallTotals = calculateCartTotals({
      lines: [{ unitPricePaise: 12499_00, quantity: 1, deliveryChargePaise: 0, purchaseMode: "product-plus-install", installQuotedPaise: null }],
    });
    expect(pendingInstallTotals.hasPendingInstallEstimate).toBe(true);
    expect(pendingInstallTotals.totalPayablePaise).toBe(12499_00);
  });
});
