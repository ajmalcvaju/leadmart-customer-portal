// Integer paise monetary engine — avoids floating-point rounding drift.
// All prices in the portal are stored in integer paise (₹1 = 100 paise).

export function formatINR(paise: number, options?: { showPaise?: boolean }): string {
  const isNegative = paise < 0;
  const absPaise = Math.abs(Math.round(paise));
  const rupees = absPaise / 100;
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: options?.showPaise ? 2 : absPaise % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(rupees);
  return isNegative ? `-${formatted}` : formatted;
}

export function extractInclusiveGstPaise(inclusiveTotalPaise: number, ratePercent = 18): number {
  // Base = Total / (1 + rate/100); GST = Total - Base
  const base = Math.round((inclusiveTotalPaise * 100) / (100 + ratePercent));
  return inclusiveTotalPaise - base;
}

export function computeExclusiveGstPaise(basePaise: number, ratePercent = 18): number {
  return Math.round((basePaise * ratePercent) / 100);
}

export function splitCgstSgst(gstPaise: number): { cgstPaise: number; sgstPaise: number } {
  const cgstPaise = Math.floor(gstPaise / 2);
  const sgstPaise = gstPaise - cgstPaise;
  return { cgstPaise, sgstPaise };
}

export interface CouponValidationResult {
  valid: boolean;
  code: string;
  discountPaise: number;
  message: string;
}

export function validateCoupon(codeRaw: string, hardwareSubtotalPaise: number): CouponValidationResult {
  const code = codeRaw.trim().toUpperCase();
  if (!code) {
    return { valid: false, code: "", discountPaise: 0, message: "Enter a coupon code to apply." };
  }
  if (code === "LEADMART10") {
    if (hardwareSubtotalPaise < 5000_00) {
      return {
        valid: false,
        code,
        discountPaise: 0,
        message: "LEADMART10 requires a minimum hardware subtotal of ₹5,000.",
      };
    }
    const tenPercent = Math.round(hardwareSubtotalPaise * 0.1);
    const capped = Math.min(tenPercent, 2500_00);
    return {
      valid: true,
      code,
      discountPaise: capped,
      message: `Saved ${formatINR(capped)} with LEADMART10 (10% off up to ₹2,500).`,
    };
  }
  if (code === "KERALA500") {
    return {
      valid: true,
      code,
      discountPaise: Math.min(500_00, hardwareSubtotalPaise),
      message: "Saved ₹500 with KERALA500 welcome offer.",
    };
  }
  if (code === "EXPIRED20") {
    return {
      valid: false,
      code,
      discountPaise: 0,
      message: "Coupon EXPIRED20 has expired. Try LEADMART10 instead.",
    };
  }
  return {
    valid: false,
    code,
    discountPaise: 0,
    message: `Coupon "${code}" is not valid. Try LEADMART10.`,
  };
}

export interface CartTotals {
  hardwareSubtotalPaise: number;
  quotedInstallationPaise: number;
  hasPendingInstallEstimate: boolean;
  deliveryChargesPaise: number;
  discountPaise: number;
  includedGstPaise: number;
  cgstPaise: number;
  sgstPaise: number;
  totalPayablePaise: number;
  itemCount: number;
}

export function calculateCartTotals(params: {
  lines: Array<{
    unitPricePaise: number;
    quantity: number;
    deliveryChargePaise: number;
    purchaseMode: "product-only" | "product-plus-install";
    installQuotedPaise: number | null;
  }>;
  couponCode?: string;
}): CartTotals {
  let hardwareSubtotalPaise = 0;
  let quotedInstallationPaise = 0;
  let hasPendingInstallEstimate = false;
  let deliveryChargesPaise = 0;
  let itemCount = 0;

  for (const line of params.lines) {
    hardwareSubtotalPaise += line.unitPricePaise * line.quantity;
    deliveryChargesPaise += line.deliveryChargePaise;
    itemCount += line.quantity;
    if (line.purchaseMode === "product-plus-install") {
      if (line.installQuotedPaise === null) {
        hasPendingInstallEstimate = true;
      } else {
        quotedInstallationPaise += line.installQuotedPaise;
      }
    }
  }

  const coupon = params.couponCode ? validateCoupon(params.couponCode, hardwareSubtotalPaise) : null;
  const discountPaise = coupon?.valid ? coupon.discountPaise : 0;

  // Unquoted installation ("Estimate pending") stays strictly outside totalPayablePaise
  const totalPayablePaise = Math.max(
    0,
    hardwareSubtotalPaise + quotedInstallationPaise + deliveryChargesPaise - discountPaise
  );

  // Prices are GST-inclusive (18% = 9% CGST + 9% SGST)
  const includedGstPaise = extractInclusiveGstPaise(totalPayablePaise, 18);
  const { cgstPaise, sgstPaise } = splitCgstSgst(includedGstPaise);

  return {
    hardwareSubtotalPaise,
    quotedInstallationPaise,
    hasPendingInstallEstimate,
    deliveryChargesPaise,
    discountPaise,
    includedGstPaise,
    cgstPaise,
    sgstPaise,
    totalPayablePaise,
    itemCount,
  };
}
