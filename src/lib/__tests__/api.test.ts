import { describe, expect, it } from "vitest";
import { POST as createRazorpayOrder } from "../../app/api/checkout/razorpay-order/route";
import { POST as verifyPayment } from "../../app/api/checkout/verify-payment/route";
import { GET as checkServiceability } from "../../app/api/serviceability/route";
import { POST as submitContact } from "../../app/api/contact/route";

describe("Server-Side API Route Handlers", () => {
  it("POST /api/checkout/razorpay-order validates catalogue prices & rejects out-of-stock offers", async () => {
    const validReq = new Request("http://localhost:3000/api/checkout/razorpay-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          {
            productId: "prod-hik-nvr-8ch",
            variantId: "var-8ch-4tb",
            offerId: "off-hik-1",
            quantity: 1,
            purchaseMode: "product-plus-install",
          },
          {
            productId: "prod-yale-zuri",
            variantId: "var-yale-black",
            offerId: "off-yale-1",
            quantity: 1,
            purchaseMode: "product-only",
          },
        ],
        couponCode: "LEADMART10",
        idempotencyKey: "idem_api_test_1",
      }),
    });

    const res = await createRazorpayOrder(validReq);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.amountPaise).toBe(48688_00);
    expect(data.currency).toBe("INR");

    // Out-of-stock offer must be rejected with 409 Conflict
    const oosReq = new Request("http://localhost:3000/api/checkout/razorpay-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          {
            productId: "prod-yale-zuri",
            variantId: "var-yale-bronze",
            offerId: "off-yale-3",
            quantity: 1,
            purchaseMode: "product-only",
          },
        ],
      }),
    });
    const oosRes = await createRazorpayOrder(oosReq);
    expect(oosRes.status).toBe(409);
  });

  it("POST /api/checkout/verify-payment handles repeated callbacks idempotently", async () => {
    const payload = {
      razorpayOrderId: "order_lm360_1",
      razorpayPaymentId: "pay_test_123",
      idempotencyKey: `idem_verify_${Date.now()}`,
    };

    const first = await verifyPayment(
      new Request("http://localhost:3000/api/checkout/verify-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    );
    const firstData = await first.json();
    expect(firstData.verified).toBe(true);
    expect(firstData.duplicateCallback).toBe(false);

    const second = await verifyPayment(
      new Request("http://localhost:3000/api/checkout/verify-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    );
    const secondData = await second.json();
    expect(secondData.verified).toBe(true);
    expect(secondData.duplicateCallback).toBe(true);
  });

  it("GET /api/serviceability distinguishes delivery-only vs full-service Kerala PINs", async () => {
    const res = await checkServiceability(new Request("http://localhost:3000/api/serviceability?pin=685501"));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.deliveryAvailable).toBe(true);
    expect(data.installationAvailable).toBe(false);
  });

  it("POST /api/contact validates required Indian mobile and returns reference ID", async () => {
    const bad = await submitContact(
      new Request("http://localhost:3000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Ajmal", mobile: "123", email: "bad", category: "", message: "" }),
      })
    );
    expect(bad.status).toBe(400);

    const good = await submitContact(
      new Request("http://localhost:3000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Ajmal Khan",
          mobile: "9847055120",
          email: "ajmal.khan@skylinebay.in",
          category: "Product Guidance",
          message: "Need quote for 8 cameras in Kochi.",
        }),
      })
    );
    expect(good.status).toBe(200);
    const data = await good.json();
    expect(data.ok).toBe(true);
    expect(data.referenceId).toMatch(/^ENQ-2026-/);
  });
});
