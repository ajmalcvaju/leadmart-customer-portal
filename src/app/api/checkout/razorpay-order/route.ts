import { NextResponse } from "next/server";
import { SEED_PRODUCTS } from "@/lib/seed";
import { calculateCartTotals } from "@/lib/money";

interface OrderLineRequest {
  productId: string;
  variantId: string;
  offerId: string;
  quantity: number;
  purchaseMode: "product-only" | "product-plus-install";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      items?: OrderLineRequest[];
      couponCode?: string;
      idempotencyKey?: string;
    };

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
    }

    // Validate every line against trusted server-side catalogue data
    const seenSellerDelivery = new Set<string>();
    const validatedLines = [];

    for (const item of body.items) {
      const product = SEED_PRODUCTS.find((p) => p.id === item.productId);
      if (!product) {
        return NextResponse.json({ error: `Unknown product: ${item.productId}` }, { status: 400 });
      }
      const offer = product.offers.find((o) => o.id === item.offerId && o.variantId === item.variantId);
      if (!offer) {
        return NextResponse.json({ error: `Invalid offer for ${product.name}` }, { status: 400 });
      }
      if (offer.stock < item.quantity || item.quantity < 1) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name} from ${offer.sellerName}.` },
          { status: 409 }
        );
      }

      const deliveryChargePaise = seenSellerDelivery.has(offer.sellerId) ? 0 : offer.deliveryChargePaise;
      seenSellerDelivery.add(offer.sellerId);

      validatedLines.push({
        unitPricePaise: offer.pricePaise,
        quantity: item.quantity,
        deliveryChargePaise,
        purchaseMode: item.purchaseMode,
        installQuotedPaise: item.purchaseMode === "product-plus-install" ? product.installFeePaise : null,
      });
    }

    const totals = calculateCartTotals({
      lines: validatedLines,
      couponCode: body.couponCode,
    });

    const isLiveConfigured = Boolean(process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);

    return NextResponse.json({
      mode: isLiveConfigured ? "razorpay-sandbox" : "demo",
      razorpayOrderId: `order_lm360_${Date.now()}`,
      amountPaise: totals.totalPayablePaise,
      currency: "INR",
      idempotencyKey: body.idempotencyKey || `idem_${Date.now()}`,
      totals,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
