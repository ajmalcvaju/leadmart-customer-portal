import { describe, expect, it } from "vitest";
import { calculateCartTotals, extractInclusiveGstPaise, formatINR, splitCgstSgst, validateCoupon } from "../money";
import { checkPinServiceability } from "../serviceability";
import { t } from "../i18n";
import { SEED_PRODUCTS, SOLUTION_CATEGORIES } from "../seed";

describe("LeadMart360 Monetary & GST Engine", () => {
  it("formats Indian Rupee amounts accurately from integer paise", () => {
    expect(formatINR(28490_00)).toBe("₹28,490");
    expect(formatINR(48688_00)).toBe("₹48,688");
    expect(formatINR(199_50)).toBe("₹199.50");
  });

  it("excludes unquoted ('Estimate pending') installation from total payable", () => {
    const totals = calculateCartTotals({
      lines: [
        {
          unitPricePaise: 12499_00,
          quantity: 1,
          deliveryChargePaise: 0,
          purchaseMode: "product-plus-install",
          installQuotedPaise: null,
        },
      ],
    });
    expect(totals.hasPendingInstallEstimate).toBe(true);
    expect(totals.quotedInstallationPaise).toBe(0);
    expect(totals.totalPayablePaise).toBe(12499_00);
  });

  it("computes multi-seller cart totals with coupon and 9% CGST + 9% SGST accurately", () => {
    const totals = calculateCartTotals({
      lines: [
        { unitPricePaise: 28490_00, quantity: 1, deliveryChargePaise: 0, purchaseMode: "product-plus-install", installQuotedPaise: 3500_00 },
        { unitPricePaise: 18999_00, quantity: 1, deliveryChargePaise: 199_00, purchaseMode: "product-only", installQuotedPaise: null },
      ],
      couponCode: "LEADMART10",
    });
    expect(totals.hardwareSubtotalPaise).toBe(47489_00);
    expect(totals.quotedInstallationPaise).toBe(3500_00);
    expect(totals.deliveryChargesPaise).toBe(199_00);
    expect(totals.discountPaise).toBe(2500_00); // capped at ₹2,500
    expect(totals.totalPayablePaise).toBe(48688_00);
    expect(totals.cgstPaise + totals.sgstPaise).toBe(totals.includedGstPaise);
    expect(extractInclusiveGstPaise(48688_00, 18)).toBe(totals.includedGstPaise);
    expect(splitCgstSgst(totals.includedGstPaise).cgstPaise).toBeGreaterThan(0);
  });

  it("handles valid, expired, and invalid coupons cleanly", () => {
    expect(validateCoupon("LEADMART10", 30000_00).valid).toBe(true);
    expect(validateCoupon("EXPIRED20", 30000_00).valid).toBe(false);
    expect(validateCoupon("UNKNOWN", 30000_00).valid).toBe(false);
  });
});

describe("Kerala PIN Serviceability (Delivery vs Installation)", () => {
  it("confirms both delivery and installation in Kochi 682018", () => {
    const res = checkPinServiceability("682018");
    expect(res.deliveryAvailable).toBe(true);
    expect(res.installationAvailable).toBe(true);
  });

  it("supports delivery-only PIN 685501 where installation is not yet active", () => {
    const res = checkPinServiceability("685501");
    expect(res.deliveryAvailable).toBe(true);
    expect(res.installationAvailable).toBe(false);
  });

  it("rejects unserviceable PIN 999999 and malformed PINs", () => {
    expect(checkPinServiceability("999999").deliveryAvailable).toBe(false);
    expect(checkPinServiceability("123").deliveryAvailable).toBe(false);
  });
});

describe("Catalogue & Malayalam i18n Coverage", () => {
  it("includes all 10 core security solution domains and multi-seller offers", () => {
    expect(SOLUTION_CATEGORIES).toHaveLength(10);
    const multiSeller = SEED_PRODUCTS.find((p) => p.id === "prod-hik-nvr-8ch");
    expect(multiSeller?.offers.length).toBeGreaterThanOrEqual(3);
  });

  it("provides verified Malayalam translations for required test strings", () => {
    expect(t("ml", "nav.orders")).toBe("എന്റെ ഓർഡറുകൾ");
    expect(t("ml", "action.rescheduleInstall")).toBe("ഇൻസ്റ്റലേഷൻ തീയതി മാറ്റുക");
    expect(t("ml", "status.warrantyRejected")).toBe("വാറന്റി അപേക്ഷ നിരസിച്ചു");
    expect(t("ml", "hero.ctaInstall")).toBe("ഇൻസ്റ്റലേഷൻ ആവശ്യപ്പെടുക");
    expect(t("ml", "hero.ctaShop")).toBe("ഉൽപ്പന്നങ്ങൾ കാണുക");
    expect(t("ml", "hero.ctaBuyWithInstall")).toBe("ഉപകരണവും ഇൻസ്റ്റലേഷനും");
    expect(t("ml", "action.compareSellers")).toBe("വിൽപ്പനക്കാരെ താരതമ്യം ചെയ്യുക");
    expect(t("ml", "motion.pause")).toBe("ആനിമേഷൻ നിർത്തുക");
    expect(t("ml", "motion.resume")).toBe("ആനിമേഷൻ തുടരുക");
    expect(t("ml", "showroom.cameras")).toBe("ക്യാമറകൾ");
    expect(t("ml", "showroom.access")).toBe("ആക്സസ്");
    expect(t("ml", "showroom.intercom")).toBe("വീഡിയോ ഡോർ ഫോണുകൾ");
    expect(t("ml", "showroom.exploreCategory")).toBe("ഈ വിഭാഗം കാണുക");
  });
});
