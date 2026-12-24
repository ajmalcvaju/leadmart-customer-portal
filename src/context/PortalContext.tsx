"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type {
  ActiveDevice,
  Address,
  Appointment,
  BusinessProfile,
  CartItem,
  CustomerProfile,
  InstallationComplaint,
  Locale,
  NotificationItem,
  NotificationPreferences,
  Order,
  PaymentStatus,
  Product,
  PurchaseMode,
  Quotation,
  RefundRecord,
  ReturnRequest,
  ReviewRecord,
  ServiceRequest,
  ServiceRequestDraft,
  SupportTicket,
  WarrantyClaim,
  WarrantyRecord,
} from "@/types/portal";
import {
  SEED_ADDRESSES,
  SEED_APPOINTMENTS,
  SEED_COMPLAINTS,
  SEED_CUSTOMERS,
  SEED_DEVICES,
  SEED_NOTIFICATION_PREFS,
  SEED_NOTIFICATIONS,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_QUOTATIONS,
  SEED_REFUNDS,
  SEED_RETURNS,
  SEED_REVIEWS,
  SEED_SERVICE_REQUESTS,
  SEED_TICKETS,
  SEED_WARRANTIES,
  SEED_WARRANTY_CLAIMS,
} from "@/lib/seed";
import { storageAdapter } from "@/lib/storageAdapter";

export interface PortalLocation {
  area: string;
  city: string;
  district: string;
  pinCode: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  tone: "success" | "info" | "warning" | "error";
}

interface PortalStateSnapshot {
  customers: Record<string, CustomerProfile>;
  activeCustomerMobile: string | null;
  locale: Locale;
  location: PortalLocation;
  cart: CartItem[];
  savedForLater: CartItem[];
  couponCode: string;
  wishlistIds: string[];
  recentlyViewedIds: string[];
  compareIds: string[];
  addressesByCustomer: Record<string, Address[]>;
  devicesByCustomer: Record<string, ActiveDevice[]>;
  orders: Order[];
  serviceRequests: ServiceRequest[];
  quotations: Quotation[];
  appointments: Appointment[];
  complaints: InstallationComplaint[];
  tickets: SupportTicket[];
  warranties: WarrantyRecord[];
  warrantyClaims: WarrantyClaim[];
  returns: ReturnRequest[];
  refunds: RefundRecord[];
  notifications: NotificationItem[];
  notificationPrefs: NotificationPreferences;
  reviews: ReviewRecord[];
  serviceDraft: ServiceRequestDraft;
  selectedCheckoutAddressId: string;
  useBusinessGstCheckout: boolean;
  isOfflineSimulated: boolean;
}

const DEFAULT_DRAFT: ServiceRequestDraft = {
  step: 1,
  category: "cctv-surveillance",
  needHelpChoosing: false,
  serviceType: "New Installation",
  equipmentOwnership: "already-owned",
  propertyType: "Independent Villa",
  cameraOrDoorCount: "4–8 Points",
  wiringState: "Concealed PVC Conduit Needed",
  notes: "",
  photoNames: [],
  addressId: "addr-home",
  manualAddress: "",
  city: "Kochi",
  district: "Ernakulam",
  pinCode: "682018",
  contactName: "",
  contactPhone: "",
  preferredDate: "2026-12-26",
  preferredSlot: "10:30 AM – 12:30 PM",
};

const INITIAL_SNAPSHOT: PortalStateSnapshot = {
  customers: SEED_CUSTOMERS,
  activeCustomerMobile: null, // Start as Guest so visitors are never forced to sign in
  locale: "en",
  location: {
    area: "Marine Drive",
    city: "Kochi",
    district: "Ernakulam",
    pinCode: "682018",
  },
  cart: [
    {
      id: "cart-seed-1",
      productId: "prod-hik-nvr-8ch",
      variantId: "var-8ch-4tb",
      offerId: "off-hik-1",
      quantity: 1,
      purchaseMode: "product-plus-install",
      installationSlot: "Dec 26 • 10:30 AM",
      installQuotedPaise: 3500_00,
    },
    {
      id: "cart-seed-2",
      productId: "prod-yale-zuri",
      variantId: "var-yale-black",
      offerId: "off-yale-1",
      quantity: 1,
      purchaseMode: "product-only",
      installQuotedPaise: null,
    },
  ],
  savedForLater: [],
  couponCode: "",
  wishlistIds: ["prod-hik-nvr-8ch", "prod-tplink-poe-8", "prod-essl-face"],
  recentlyViewedIds: ["prod-hik-dome-4k", "prod-yale-zuri", "prod-essl-face", "prod-tplink-poe-8"],
  compareIds: [],
  addressesByCustomer: {
    "LM-CUS-88412": SEED_ADDRESSES,
    "LM-CUS-91004": [
      {
        id: "addr-meera-1",
        label: "Home",
        recipientName: "Meera Nair",
        phone: "+91 98470 11223",
        line1: "TC 14/882, Kowdiar Gardens",
        city: "Thiruvananthapuram",
        district: "Thiruvananthapuram",
        state: "Kerala",
        pinCode: "695001",
        isDefault: true,
      },
    ],
  },
  devicesByCustomer: {
    "LM-CUS-88412": SEED_DEVICES,
    "LM-CUS-91004": [SEED_DEVICES[0]],
  },
  orders: SEED_ORDERS,
  serviceRequests: SEED_SERVICE_REQUESTS,
  quotations: SEED_QUOTATIONS,
  appointments: SEED_APPOINTMENTS,
  complaints: SEED_COMPLAINTS,
  tickets: SEED_TICKETS,
  warranties: SEED_WARRANTIES,
  warrantyClaims: SEED_WARRANTY_CLAIMS,
  returns: SEED_RETURNS,
  refunds: SEED_REFUNDS,
  notifications: SEED_NOTIFICATIONS,
  notificationPrefs: SEED_NOTIFICATION_PREFS,
  reviews: SEED_REVIEWS,
  serviceDraft: DEFAULT_DRAFT,
  selectedCheckoutAddressId: "addr-home",
  useBusinessGstCheckout: false,
  isOfflineSimulated: false,
};

interface PortalContextValue {
  hydrated: boolean;
  products: Product[];
  user: CustomerProfile | null;
  isAuthenticated: boolean;
  locale: Locale;
  setLocale: (l: Locale) => void;
  location: PortalLocation;
  setLocation: (loc: PortalLocation) => void;
  locationModalOpen: boolean;
  setLocationModalOpen: (open: boolean) => void;
  authModalOpen: boolean;
  authModalReason: string;
  openAuthModal: (reason?: string, returnPath?: string) => void;
  closeAuthModal: () => void;
  redirectAfterAuth: string | null;
  setRedirectAfterAuth: (path: string | null) => void;

  // Auth
  signInWithMobile: (mobile: string, newProfile?: Partial<CustomerProfile>) => CustomerProfile;
  logout: () => void;
  updateProfile: (patch: Partial<CustomerProfile>) => void;
  updateBusinessProfile: (bp: BusinessProfile) => void;
  revokeDevice: (deviceId: string) => void;
  logoutOtherDevices: () => void;

  // Cart & Shopping
  cart: CartItem[];
  savedForLater: CartItem[];
  couponCode: string;
  setCouponCode: (code: string) => void;
  addToCart: (item: Omit<CartItem, "id">) => void;
  updateCartQty: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  toggleCartInstall: (cartItemId: string, enabled: boolean, quotedPaise: number | null) => void;
  saveItemForLater: (cartItemId: string) => void;
  moveSavedToCart: (savedItemId: string) => void;
  clearCart: () => void;

  // Wishlist, Compare, Recently Viewed
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  recentlyViewedIds: string[];
  recordProductView: (productId: string) => void;
  clearRecentlyViewed: () => void;
  compareIds: string[];
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;

  // Addresses
  addresses: Address[];
  selectedCheckoutAddressId: string;
  setSelectedCheckoutAddressId: (id: string) => void;
  useBusinessGstCheckout: boolean;
  setUseBusinessGstCheckout: (v: boolean) => void;
  addAddress: (addr: Omit<Address, "id">) => Address;
  updateAddress: (id: string, patch: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  // Orders & Checkout
  orders: Order[];
  placeOrder: (params: {
    paymentMethod: string;
    paymentStatus: PaymentStatus;
    razorpayRef: string;
    idempotencyKey: string;
  }) => Order;
  cancelOrderItem: (orderId: string, lineId: string, qty: number, reason: string) => void;

  // Services, Quotations, Appointments, Complaints
  serviceDraft: ServiceRequestDraft;
  updateServiceDraft: (patch: Partial<ServiceRequestDraft>) => void;
  resetServiceDraft: () => void;
  serviceRequests: ServiceRequest[];
  submitServiceRequest: () => ServiceRequest;
  quotations: Quotation[];
  updateQuotationStatus: (quoteId: string, status: Quotation["status"], note?: string) => void;
  appointments: Appointment[];
  rescheduleAppointment: (apptId: string, dateLabel: string, timeWindow: string, instructions: string) => void;
  cancelAppointment: (apptId: string) => void;
  complaints: InstallationComplaint[];
  submitComplaint: (serviceRequestId: string, category: string, description: string, attachmentName?: string) => InstallationComplaint;
  rateCompletedInstall: (requestId: string, rating: number, comment: string) => void;

  // Support, Warranties, Returns, Refunds, Notifications, Reviews
  tickets: SupportTicket[];
  createTicket: (input: Omit<SupportTicket, "id" | "customerId" | "status" | "unreadCount" | "assignedAgent" | "createdAt" | "updatedAt" | "messages"> & { description: string; attachmentName?: string }) => SupportTicket;
  replyTicket: (ticketId: string, body: string, attachmentName?: string) => void;
  resolveTicket: (ticketId: string) => void;
  warranties: WarrantyRecord[];
  warrantyClaims: WarrantyClaim[];
  submitWarrantyClaim: (warrantyId: string, issueDescription: string, docs: string[]) => WarrantyClaim;
  resubmitWarrantyEvidence: (claimId: string, note: string, docName: string) => void;
  returns: ReturnRequest[];
  createReturnRequest: (input: Omit<ReturnRequest, "id" | "customerId" | "status" | "stepIndex" | "createdAt">) => ReturnRequest;
  refunds: RefundRecord[];
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  notificationPrefs: NotificationPreferences;
  updateNotificationPrefs: (prefs: NotificationPreferences) => void;
  reviews: ReviewRecord[];
  submitReview: (rev: Omit<ReviewRecord, "id" | "customerId" | "createdAt">) => void;
  devices: ActiveDevice[];

  // System & Toasts
  isOfflineSimulated: boolean;
  setIsOfflineSimulated: (v: boolean) => void;
  toasts: ToastMessage[];
  pushToast: (title: string, tone?: ToastMessage["tone"]) => void;
  dismissToast: (id: string) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<PortalStateSnapshot>(INITIAL_SNAPSHOT);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalReason, setAuthModalReason] = useState("Sign in with OTP to continue.");
  const [redirectAfterAuth, setRedirectAfterAuth] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const saved = storageAdapter.get<Partial<PortalStateSnapshot> | null>("snapshot", null);
    if (saved) {
      setState((prev) => ({
        ...prev,
        ...saved,
        customers: { ...SEED_CUSTOMERS, ...(saved.customers ?? {}) },
      }));
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const persist = () => storageAdapter.set("snapshot", state);
    const timer = window.setTimeout(persist, 120);
    window.addEventListener("pagehide", persist);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pagehide", persist);
    };
  }, [hydrated, state]);

  const pushToast = useCallback((title: string, tone: ToastMessage["tone"] = "success") => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, title, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const user = useMemo(
    () => (state.activeCustomerMobile ? state.customers[state.activeCustomerMobile] ?? null : null),
    [state.activeCustomerMobile, state.customers]
  );

  const openAuthModal = useCallback((reason = "Sign in with OTP to continue.", returnPath?: string) => {
    setAuthModalReason(reason);
    if (returnPath && returnPath.startsWith("/")) {
      setRedirectAfterAuth(returnPath);
    }
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => setAuthModalOpen(false), []);

  const signInWithMobile = useCallback(
    (mobileRaw: string, newProfile?: Partial<CustomerProfile>): CustomerProfile => {
      const mobile = mobileRaw.replace(/\D/g, "").slice(-10);
      let resolvedProfile: CustomerProfile | null = null;
      setState((prev) => {
        const existing = prev.customers[mobile];
        if (existing) {
          resolvedProfile = newProfile ? { ...existing, ...newProfile } : existing;
        } else {
          const name = newProfile?.fullName?.trim() || "New Customer";
          const initials = name
            .split(/\s+/)
            .map((w) => w[0]?.toUpperCase() ?? "")
            .join("")
            .slice(0, 2) || "LM";
          resolvedProfile = {
            id: `LM-CUS-${Math.floor(10000 + Math.random() * 89999)}`,
            fullName: name,
            initials,
            mobile,
            email: newProfile?.email || "",
            customerType: newProfile?.customerType || "personal",
            tier: "Verified Customer",
            preferredLanguage: prev.locale,
            profileCompletion: 65,
            mobileVerified: true,
            emailVerified: Boolean(newProfile?.email),
            twoFactorEnabled: true,
            businessProfile: newProfile?.businessProfile,
          };
        }

        // Deduplicate cart on sign-in merge
        const dedupedCart: CartItem[] = [];
        for (const item of prev.cart) {
          const match = dedupedCart.find(
            (c) =>
              c.productId === item.productId &&
              c.variantId === item.variantId &&
              c.offerId === item.offerId &&
              c.purchaseMode === item.purchaseMode
          );
          if (match) {
            match.quantity = Math.max(match.quantity, item.quantity);
          } else {
            dedupedCart.push({ ...item });
          }
        }

        const custAddresses = prev.addressesByCustomer[resolvedProfile.id] ?? [
          {
            id: `addr-${Date.now()}`,
            label: "Home",
            recipientName: resolvedProfile.fullName,
            phone: `+91 ${mobile}`,
            line1: `${prev.location.area}, ${prev.location.city}`,
            city: prev.location.city,
            district: prev.location.district,
            state: "Kerala",
            pinCode: prev.location.pinCode,
            isDefault: true,
          },
        ];

        return {
          ...prev,
          activeCustomerMobile: mobile,
          cart: dedupedCart,
          customers: {
            ...prev.customers,
            [mobile]: resolvedProfile,
          },
          addressesByCustomer: {
            ...prev.addressesByCustomer,
            [resolvedProfile.id]: custAddresses,
          },
          devicesByCustomer: {
            ...prev.devicesByCustomer,
            [resolvedProfile.id]: prev.devicesByCustomer[resolvedProfile.id] ?? [SEED_DEVICES[0]],
          },
          selectedCheckoutAddressId: custAddresses.find((a) => a.isDefault)?.id ?? custAddresses[0]?.id ?? "",
        };
      });
      setAuthModalOpen(false);
      pushToast(`Signed in as ${resolvedProfile!.fullName}`, "success");
      return resolvedProfile!;
    },
    [pushToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeCustomerMobile: null,
      useBusinessGstCheckout: false,
    }));
    pushToast("Signed out safely. Your session has ended.", "info");
  }, [pushToast]);

  const updateProfile = useCallback(
    (patch: Partial<CustomerProfile>) => {
      setState((prev) => {
        if (!prev.activeCustomerMobile) return prev;
        const curr = prev.customers[prev.activeCustomerMobile];
        if (!curr) return prev;
        const updated = { ...curr, ...patch };
        return {
          ...prev,
          customers: { ...prev.customers, [prev.activeCustomerMobile]: updated },
        };
      });
      pushToast("Profile updated successfully.", "success");
    },
    [pushToast]
  );

  const updateBusinessProfile = useCallback(
    (bp: BusinessProfile) => {
      setState((prev) => {
        if (!prev.activeCustomerMobile) return prev;
        const curr = prev.customers[prev.activeCustomerMobile];
        if (!curr) return prev;
        return {
          ...prev,
          customers: {
            ...prev.customers,
            [prev.activeCustomerMobile]: {
              ...curr,
              customerType: curr.customerType === "personal" ? "both" : curr.customerType,
              businessProfile: bp,
            },
          },
        };
      });
      pushToast("Business & GST profile saved.", "success");
    },
    [pushToast]
  );

  const revokeDevice = useCallback(
    (deviceId: string) => {
      setState((prev) => {
        if (!prev.activeCustomerMobile) return prev;
        const cid = prev.customers[prev.activeCustomerMobile]?.id;
        if (!cid) return prev;
        return {
          ...prev,
          devicesByCustomer: {
            ...prev.devicesByCustomer,
            [cid]: (prev.devicesByCustomer[cid] ?? []).filter((d) => d.id !== deviceId),
          },
        };
      });
      pushToast("Device signed out.", "info");
    },
    [pushToast]
  );

  const logoutOtherDevices = useCallback(() => {
    setState((prev) => {
      if (!prev.activeCustomerMobile) return prev;
      const cid = prev.customers[prev.activeCustomerMobile]?.id;
      if (!cid) return prev;
      return {
        ...prev,
        devicesByCustomer: {
          ...prev.devicesByCustomer,
          [cid]: (prev.devicesByCustomer[cid] ?? []).filter((d) => d.isCurrent),
        },
      };
    });
    pushToast("All other devices have been signed out.", "info");
  }, [pushToast]);

  const addToCart = useCallback(
    (item: Omit<CartItem, "id">) => {
      setState((prev) => {
        const existingIdx = prev.cart.findIndex(
          (c) =>
            c.productId === item.productId &&
            c.variantId === item.variantId &&
            c.offerId === item.offerId &&
            c.purchaseMode === item.purchaseMode
        );
        if (existingIdx >= 0) {
          const next = [...prev.cart];
          next[existingIdx] = {
            ...next[existingIdx],
            quantity: next[existingIdx].quantity + item.quantity,
          };
          return { ...prev, cart: next };
        }
        return {
          ...prev,
          cart: [...prev.cart, { ...item, id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 5)}` }],
        };
      });
      pushToast("Added to your cart.", "success");
    },
    [pushToast]
  );

  const updateCartQty = useCallback((cartItemId: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((c) => (c.id === cartItemId ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0),
    }));
  }, []);

  const removeFromCart = useCallback(
    (cartItemId: string) => {
      setState((prev) => ({ ...prev, cart: prev.cart.filter((c) => c.id !== cartItemId) }));
      pushToast("Item removed from cart.", "info");
    },
    [pushToast]
  );

  const toggleCartInstall = useCallback((cartItemId: string, enabled: boolean, quotedPaise: number | null) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) =>
        c.id === cartItemId
          ? {
              ...c,
              purchaseMode: (enabled ? "product-plus-install" : "product-only") as PurchaseMode,
              installQuotedPaise: enabled ? quotedPaise : null,
            }
          : c
      ),
    }));
  }, []);

  const saveItemForLater = useCallback(
    (cartItemId: string) => {
      setState((prev) => {
        const found = prev.cart.find((c) => c.id === cartItemId);
        if (!found) return prev;
        return {
          ...prev,
          cart: prev.cart.filter((c) => c.id !== cartItemId),
          savedForLater: [...prev.savedForLater, found],
        };
      });
      pushToast("Saved for later.", "info");
    },
    [pushToast]
  );

  const moveSavedToCart = useCallback(
    (savedItemId: string) => {
      setState((prev) => {
        const found = prev.savedForLater.find((c) => c.id === savedItemId);
        if (!found) return prev;
        return {
          ...prev,
          savedForLater: prev.savedForLater.filter((c) => c.id !== savedItemId),
          cart: [...prev.cart, found],
        };
      });
      pushToast("Moved back to cart.", "success");
    },
    [pushToast]
  );

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [], couponCode: "" }));
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      let added = false;
      setState((prev) => {
        const exists = prev.wishlistIds.includes(productId);
        added = !exists;
        return {
          ...prev,
          wishlistIds: exists
            ? prev.wishlistIds.filter((id) => id !== productId)
            : [productId, ...prev.wishlistIds],
        };
      });
      pushToast(added ? "Saved to wishlist." : "Removed from wishlist.", "info");
    },
    [pushToast]
  );

  const recordProductView = useCallback((productId: string) => {
    setState((prev) => ({
      ...prev,
      recentlyViewedIds: [productId, ...prev.recentlyViewedIds.filter((id) => id !== productId)].slice(0, 12),
    }));
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    setState((prev) => ({ ...prev, recentlyViewedIds: [] }));
    pushToast("Browsing history cleared.", "info");
  }, [pushToast]);

  const toggleCompare = useCallback(
    (productId: string) => {
      setState((prev) => {
        if (prev.compareIds.includes(productId)) {
          return { ...prev, compareIds: prev.compareIds.filter((id) => id !== productId) };
        }
        if (prev.compareIds.length >= 4) {
          pushToast("You can compare up to 4 products at a time.", "warning");
          return prev;
        }
        return { ...prev, compareIds: [...prev.compareIds, productId] };
      });
    },
    [pushToast]
  );

  const clearCompare = useCallback(() => setState((prev) => ({ ...prev, compareIds: [] })), []);

  const customerAddresses = useMemo(() => {
    if (!user) return [];
    return state.addressesByCustomer[user.id] ?? [];
  }, [user, state.addressesByCustomer]);

  const addAddress = useCallback(
    (addr: Omit<Address, "id">): Address => {
      const created: Address = { ...addr, id: `addr-${Date.now()}` };
      setState((prev) => {
        const cid = prev.activeCustomerMobile ? prev.customers[prev.activeCustomerMobile]?.id : "GUEST";
        if (!cid) return prev;
        const list = prev.addressesByCustomer[cid] ?? [];
        const normalized = created.isDefault ? list.map((a) => ({ ...a, isDefault: false })) : list;
        return {
          ...prev,
          addressesByCustomer: {
            ...prev.addressesByCustomer,
            [cid]: [created, ...normalized],
          },
          selectedCheckoutAddressId: created.id,
        };
      });
      pushToast("Address saved.", "success");
      return created;
    },
    [pushToast]
  );

  const updateAddress = useCallback(
    (id: string, patch: Partial<Address>) => {
      setState((prev) => {
        const cid = prev.activeCustomerMobile ? prev.customers[prev.activeCustomerMobile]?.id : null;
        if (!cid) return prev;
        return {
          ...prev,
          addressesByCustomer: {
            ...prev.addressesByCustomer,
            [cid]: (prev.addressesByCustomer[cid] ?? []).map((a) => (a.id === id ? { ...a, ...patch } : a)),
          },
        };
      });
      pushToast("Address updated.", "success");
    },
    [pushToast]
  );

  const deleteAddress = useCallback(
    (id: string) => {
      setState((prev) => {
        const cid = prev.activeCustomerMobile ? prev.customers[prev.activeCustomerMobile]?.id : null;
        if (!cid) return prev;
        return {
          ...prev,
          addressesByCustomer: {
            ...prev.addressesByCustomer,
            [cid]: (prev.addressesByCustomer[cid] ?? []).filter((a) => a.id !== id),
          },
        };
      });
      pushToast("Address deleted.", "info");
    },
    [pushToast]
  );

  const setDefaultAddress = useCallback(
    (id: string) => {
      setState((prev) => {
        const cid = prev.activeCustomerMobile ? prev.customers[prev.activeCustomerMobile]?.id : null;
        if (!cid) return prev;
        return {
          ...prev,
          addressesByCustomer: {
            ...prev.addressesByCustomer,
            [cid]: (prev.addressesByCustomer[cid] ?? []).map((a) => ({ ...a, isDefault: a.id === id })),
          },
          selectedCheckoutAddressId: id,
        };
      });
      pushToast("Default address updated.", "success");
    },
    [pushToast]
  );

  const placeOrder = useCallback(
    (params: {
      paymentMethod: string;
      paymentStatus: PaymentStatus;
      razorpayRef: string;
      idempotencyKey: string;
    }): Order => {
      // Idempotency check: prevent duplicate orders on repeated payment callback
      const existing = state.orders.find((o) => o.idempotencyKey === params.idempotencyKey);
      if (existing) return existing;

      const cid = user?.id ?? "GUEST";
      const deliveryAddr =
        customerAddresses.find((a) => a.id === state.selectedCheckoutAddressId) ??
        customerAddresses[0] ??
        SEED_ADDRESSES[0];

      // Group cart items by seller
      const sellerMap = new Map<string, { offer: Product["offers"][number]; items: Array<{ cartItem: CartItem; product: Product; variant: Product["variants"][number] }> }>();
      let subtotalPaise = 0;
      let installationPaise = 0;
      let deliveryPaise = 0;
      let hasInstall = false;

      for (const ci of state.cart) {
        const product = SEED_PRODUCTS.find((p) => p.id === ci.productId);
        if (!product) continue;
        const variant = product.variants.find((v) => v.id === ci.variantId) ?? product.variants[0];
        const offer = product.offers.find((o) => o.id === ci.offerId) ?? product.offers[0];
        subtotalPaise += offer.pricePaise * ci.quantity;
        if (ci.purchaseMode === "product-plus-install") {
          hasInstall = true;
          if (ci.installQuotedPaise !== null) {
            installationPaise += ci.installQuotedPaise;
          }
        }
        const entry = sellerMap.get(offer.sellerId) ?? { offer, items: [] };
        entry.items.push({ cartItem: ci, product, variant });
        sellerMap.set(offer.sellerId, entry);
      }

      const orderId = `LM-ORD-${Math.floor(10000 + Math.random() * 89999)}`;
      const shipments: Order["shipments"] = [];
      let shpIdx = 1;
      for (const [, group] of sellerMap) {
        deliveryPaise += group.offer.deliveryChargePaise;
        shipments.push({
          id: `SHP-${orderId.slice(-5)}-${shpIdx++}`,
          sellerId: group.offer.sellerId,
          sellerName: group.offer.sellerName,
          sellerGstin: group.offer.gstin,
          courierName: group.offer.deliveryChargePaise === 0 ? "BlueDart Express" : "Delhivery Surface",
          awb: `BD-${Math.floor(100000000 + Math.random() * 899999999)}KL`,
          status: params.paymentStatus === "paid" ? "Confirmed" : "Processing",
          etaLabel: group.offer.estDeliveryLabel,
          deliveryChargePaise: group.offer.deliveryChargePaise,
          lines: group.items.map(({ cartItem, product, variant }) => ({
            id: `line-${cartItem.id}`,
            productId: product.id,
            productName: product.name,
            variantLabel: variant.label,
            modelCode: product.modelCode,
            quantity: cartItem.quantity,
            unitPricePaise: group.offer.pricePaise,
            purchaseMode: cartItem.purchaseMode,
            cancelledQty: 0,
            returnedQty: 0,
            illustrationType: product.illustrationType,
          })),
          history: [
            {
              title: params.paymentStatus === "paid" ? "Order Confirmed & Sent to Seller" : "Order Created — Payment Verification Pending",
              timestamp: "Just now",
              detail: `Fulfilled by ${group.offer.sellerName}`,
              completed: true,
              active: true,
            },
          ],
        });
      }

      const discountPaise = state.couponCode.toUpperCase() === "LEADMART10" ? Math.min(Math.round(subtotalPaise * 0.1), 2500_00) : 0;
      const totalPayablePaise = Math.max(0, subtotalPaise + installationPaise + deliveryPaise - discountPaise);
      const gstPaise = totalPayablePaise - Math.round((totalPayablePaise * 100) / 118);

      const linkedServiceRequestId = hasInstall ? `REQ-${Math.floor(5100 + Math.random() * 4000)}` : undefined;

      const newOrder: Order = {
        id: orderId,
        customerId: cid,
        placedAt: "Dec 24, 2026",
        status: params.paymentStatus === "paid" ? "Confirmed" : "Processing",
        paymentStatus: params.paymentStatus,
        paymentMethod: params.paymentMethod,
        razorpayRef: params.razorpayRef,
        idempotencyKey: params.idempotencyKey,
        deliveryAddress: deliveryAddr,
        billingAddress: deliveryAddr,
        businessGst:
          state.useBusinessGstCheckout && user?.businessProfile
            ? { companyName: user.businessProfile.companyName, gstin: user.businessProfile.gstin }
            : undefined,
        subtotalPaise,
        installationPaise,
        deliveryPaise,
        discountPaise,
        couponCode: state.couponCode || undefined,
        gstPaise,
        totalPayablePaise,
        linkedServiceRequestId,
        shipments,
      };

      const linkedRequest: ServiceRequest | null = linkedServiceRequestId
        ? {
            id: linkedServiceRequestId,
            customerId: cid,
            category: "cctv-surveillance",
            title: `Installation for Order ${orderId}`,
            serviceType: "New Installation",
            equipmentOwnership: "purchased-on-leadmart",
            propertyType: deliveryAddr.label,
            siteDetails: { "Linked Order": orderId, "Billing Mode": installationPaise > 0 ? "Pre-paid installation" : "Estimate pending" },
            address: `${deliveryAddr.line1}, ${deliveryAddr.city}, ${deliveryAddr.state} ${deliveryAddr.pinCode}`,
            pinCode: deliveryAddr.pinCode,
            city: deliveryAddr.city,
            notes: "Auto-created from Product + Install checkout.",
            photoNames: [],
            status: "Pending Assignment",
            stepIndex: 2,
            submittedAt: "Dec 24, 2026",
            linkedOrderId: orderId,
            estimatedQuotePaise: installationPaise > 0 ? installationPaise : null,
            prePaidInstallPaise: installationPaise > 0 ? installationPaise : undefined,
            history: [
              { timestamp: "Just now", text: `Auto-created from checkout order ${orderId}; matching certified engineer near ${deliveryAddr.city}.` },
            ],
          }
        : null;

      setState((prev) => ({
        ...prev,
        orders: [newOrder, ...prev.orders],
        serviceRequests: linkedRequest ? [linkedRequest, ...prev.serviceRequests] : prev.serviceRequests,
        cart: params.paymentStatus === "paid" ? [] : prev.cart,
        couponCode: params.paymentStatus === "paid" ? "" : prev.couponCode,
      }));

      return newOrder;
    },
    [customerAddresses, state.cart, state.couponCode, state.orders, state.selectedCheckoutAddressId, state.useBusinessGstCheckout, user]
  );

  const cancelOrderItem = useCallback(
    (orderId: string, lineId: string, qty: number, reason: string) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((ord) => {
          if (ord.id !== orderId) return ord;
          const nextShipments = ord.shipments.map((s) => ({
            ...s,
            lines: s.lines.map((l) =>
              l.id === lineId ? { ...l, cancelledQty: Math.min(l.quantity, l.cancelledQty + qty) } : l
            ),
          }));
          const allCancelled = nextShipments.every((s) => s.lines.every((l) => l.cancelledQty >= l.quantity));
          return {
            ...ord,
            status: allCancelled ? "Cancelled" : ord.status,
            shipments: nextShipments,
          };
        }),
      }));
      pushToast(`Cancellation requested (${reason}). Unaffected items remain active.`, "info");
    },
    [pushToast]
  );

  const updateServiceDraft = useCallback((patch: Partial<ServiceRequestDraft>) => {
    setState((prev) => ({ ...prev, serviceDraft: { ...prev.serviceDraft, ...patch } }));
  }, []);

  const resetServiceDraft = useCallback(() => {
    setState((prev) => ({ ...prev, serviceDraft: DEFAULT_DRAFT }));
  }, []);

  const submitServiceRequest = useCallback((): ServiceRequest => {
    const d = state.serviceDraft;
    const cid = user?.id ?? "LM-CUS-88412";
    const id = `REQ-${Math.floor(5100 + Math.random() * 4000)}`;
    const isKochi = d.pinCode.startsWith("682");
    const created: ServiceRequest = {
      id,
      customerId: cid,
      category: (d.category || "cctv-surveillance"),
      title: d.linkedProductName
        ? `${d.serviceType}: ${d.linkedProductName}`
        : `${d.serviceType} — ${d.category || "Security Consultation"}`,
      serviceType: d.serviceType,
      equipmentOwnership: d.equipmentOwnership,
      propertyType: d.propertyType,
      siteDetails: {
        Scope: d.cameraOrDoorCount,
        Wiring: d.wiringState,
        Equipment: d.equipmentOwnership === "already-owned" ? "Customer already owns equipment" : d.equipmentOwnership,
      },
      address: d.manualAddress || `${d.city}, ${d.district}, Kerala ${d.pinCode}`,
      pinCode: d.pinCode,
      city: d.city || "Kochi",
      notes: d.notes || "Standard site survey requested.",
      photoNames: d.photoNames,
      status: isKochi ? "Installer Assigned" : "Pending Assignment",
      stepIndex: isKochi ? 3 : 2,
      submittedAt: "Dec 24, 2026",
      installer: isKochi
        ? {
            id: "inst-arjun",
            name: "Arjun Menon",
            initials: "AM",
            company: "Apex Shield Systems",
            city: "Kochi",
            rating: 4.9,
            completedInstalls: 142,
            expertise: ["CCTV", "Smart Locks", "Networking"],
            verified: true,
            phoneMasked: "+91 98472 •••41",
          }
        : undefined,
      requestedSlot: `${d.preferredDate} • ${d.preferredSlot}`,
      estimatedQuotePaise: null,
      history: [
        {
          timestamp: "Just now",
          text: isKochi
            ? `Service request ${id} submitted. Matched with Apex Shield Systems (Kochi).`
            : `Service request ${id} submitted. Unassigned — searching certified partners for PIN ${d.pinCode}.`,
        },
      ],
    };

    setState((prev) => ({
      ...prev,
      serviceRequests: [created, ...prev.serviceRequests],
      serviceDraft: DEFAULT_DRAFT,
    }));
    pushToast(`Service request ${id} submitted!`, "success");
    return created;
  }, [pushToast, state.serviceDraft, user]);

  const updateQuotationStatus = useCallback(
    (quoteId: string, status: Quotation["status"], note?: string) => {
      setState((prev) => ({
        ...prev,
        quotations: prev.quotations.map((q) =>
          q.id === quoteId
            ? {
                ...q,
                status,
                revisionCount: status === "Revision Requested" ? q.revisionCount + 1 : q.revisionCount,
                revisionNote: note ?? q.revisionNote,
                validUntil: status === "Pending" ? "Jan 05, 2027" : q.validUntil,
              }
            : q
        ),
        serviceRequests: prev.serviceRequests.map((sr) => {
          const linked = prev.quotations.find((q) => q.id === quoteId);
          if (!linked || sr.id !== linked.serviceRequestId) return sr;
          if (status === "Accepted") {
            return { ...sr, status: "Quotation Approved", stepIndex: Math.max(sr.stepIndex, 6) };
          }
          return sr;
        }),
      }));
      pushToast(`Quotation ${quoteId} marked as ${status}.`, "success");
    },
    [pushToast]
  );

  const rescheduleAppointment = useCallback(
    (apptId: string, dateLabel: string, timeWindow: string, instructions: string) => {
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) =>
          a.id === apptId
            ? { ...a, dateLabel, timeWindow, instructions, status: "Requested" }
            : a
        ),
      }));
      pushToast(`Appointment updated to ${dateLabel} (${timeWindow}) — awaiting installer confirmation.`, "success");
    },
    [pushToast]
  );

  const cancelAppointment = useCallback(
    (apptId: string) => {
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) => (a.id === apptId ? { ...a, status: "Cancelled" } : a)),
      }));
      pushToast("Installation appointment cancelled. Any separate hardware order remains unchanged.", "info");
    },
    [pushToast]
  );

  const submitComplaint = useCallback(
    (serviceRequestId: string, category: string, description: string, attachmentName?: string): InstallationComplaint => {
      const created: InstallationComplaint = {
        id: `CMP-2026-${Math.floor(1100 + Math.random() * 8800)}`,
        serviceRequestId,
        customerId: user?.id ?? "LM-CUS-88412",
        category,
        description,
        attachmentName,
        status: "Under Review",
        createdAt: "Dec 24, 2026",
        updateNote: "Logged with LeadMart360 Quality Assurance.",
      };
      setState((prev) => ({ ...prev, complaints: [created, ...prev.complaints] }));
      pushToast(`Complaint ${created.id} logged.`, "warning");
      return created;
    },
    [pushToast, user]
  );

  const rateCompletedInstall = useCallback(
    (requestId: string, rating: number, comment: string) => {
      setState((prev) => {
        const req = prev.serviceRequests.find((r) => r.id === requestId);
        if (!req || req.status !== "Completed") return prev;
        const review: ReviewRecord = {
          id: `srev-${Date.now()}`,
          customerId: user?.id ?? "LM-CUS-88412",
          targetType: "Installers",
          targetRef: requestId,
          targetName: req.installer?.company ?? "Certified Installer",
          productQuality: rating,
          serviceQuality: rating,
          professionalism: rating,
          comment,
          createdAt: "Dec 24, 2026",
        };
        return {
          ...prev,
          serviceRequests: prev.serviceRequests.map((r) => (r.id === requestId ? { ...r, installerRated: true } : r)),
          reviews: [review, ...prev.reviews],
        };
      });
      pushToast("Thank you for rating your installer!", "success");
    },
    [pushToast, user]
  );

  const createTicket: PortalContextValue["createTicket"] = useCallback(
    (input) => {
      const created: SupportTicket = {
        id: `TKT-2026-${Math.floor(4500 + Math.random() * 5000)}`,
        customerId: user?.id ?? "LM-CUS-88412",
        category: input.category,
        subject: input.subject,
        relatedOrderId: input.relatedOrderId,
        relatedRequestId: input.relatedRequestId,
        relatedProductName: input.relatedProductName,
        status: "Open",
        unreadCount: 0,
        assignedAgent: "LeadMart360 Support Queue",
        createdAt: "Dec 24, 2026",
        updatedAt: "Just now",
        messages: [
          {
            id: `msg-${Date.now()}`,
            sender: "customer",
            senderName: `${user?.fullName ?? "Customer"} (You)`,
            timestamp: "Just now",
            body: input.description,
            attachmentName: input.attachmentName,
          },
        ],
      };
      setState((prev) => ({ ...prev, tickets: [created, ...prev.tickets] }));
      pushToast(`Support ticket ${created.id} created.`, "success");
      return created;
    },
    [pushToast, user]
  );

  const replyTicket = useCallback(
    (ticketId: string, body: string, attachmentName?: string) => {
      setState((prev) => ({
        ...prev,
        tickets: prev.tickets.map((tk) =>
          tk.id === ticketId
            ? {
                ...tk,
                updatedAt: "Just now",
                unreadCount: 0,
                messages: [
                  ...tk.messages,
                  {
                    id: `msg-${Date.now()}`,
                    sender: "customer",
                    senderName: `${user?.fullName ?? "Customer"} (You)`,
                    timestamp: "Just now",
                    body,
                    attachmentName,
                  },
                ],
              }
            : tk
        ),
      }));
      pushToast("Reply sent to support.", "success");
    },
    [pushToast, user]
  );

  const resolveTicket = useCallback(
    (ticketId: string) => {
      setState((prev) => ({
        ...prev,
        tickets: prev.tickets.map((tk) => (tk.id === ticketId ? { ...tk, status: "Resolved" } : tk)),
      }));
      pushToast("Ticket marked as resolved.", "success");
    },
    [pushToast]
  );

  const submitWarrantyClaim = useCallback(
    (warrantyId: string, issueDescription: string, docs: string[]): WarrantyClaim => {
      const w = state.warranties.find((x) => x.id === warrantyId) ?? state.warranties[0];
      const created: WarrantyClaim = {
        id: `WCL-2026-${Math.floor(3100 + Math.random() * 6000)}`,
        warrantyId: w.id,
        customerId: user?.id ?? "LM-CUS-88412",
        productName: w.productName,
        provider: w.provider,
        serialNumber: w.serialNumber,
        issueDescription,
        status: "Submitted",
        stepIndex: 1,
        documents: docs,
        createdAt: "Dec 24, 2026",
      };
      setState((prev) => ({ ...prev, warrantyClaims: [created, ...prev.warrantyClaims] }));
      pushToast(`Warranty claim ${created.id} submitted.`, "success");
      return created;
    },
    [pushToast, state.warranties, user]
  );

  const resubmitWarrantyEvidence = useCallback(
    (claimId: string, note: string, docName: string) => {
      setState((prev) => ({
        ...prev,
        warrantyClaims: prev.warrantyClaims.map((c) =>
          c.id === claimId
            ? {
                ...c,
                status: "Under Review",
                stepIndex: Math.max(c.stepIndex, 2),
                documents: [...c.documents, docName],
                reviewerNote: `Customer added evidence: ${note}`,
              }
            : c
        ),
      }));
      pushToast("Additional evidence uploaded. Claim returned to review.", "success");
    },
    [pushToast]
  );

  const createReturnRequest: PortalContextValue["createReturnRequest"] = useCallback(
    (input) => {
      const created: ReturnRequest = {
        ...input,
        id: `RMA-2026-${Math.floor(7800 + Math.random() * 2000)}`,
        customerId: user?.id ?? "LM-CUS-88412",
        status: "Submitted",
        stepIndex: 1,
        createdAt: "Dec 24, 2026",
      };
      setState((prev) => ({ ...prev, returns: [created, ...prev.returns] }));
      pushToast(`Return request ${created.id} submitted.`, "success");
      return created;
    },
    [pushToast, user]
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
    pushToast("All notifications marked as read.", "info");
  }, [pushToast]);

  const clearNotifications = useCallback(() => {
    setState((prev) => ({ ...prev, notifications: [] }));
    pushToast("Notification history cleared.", "info");
  }, [pushToast]);

  const updateNotificationPrefs = useCallback(
    (prefs: NotificationPreferences) => {
      setState((prev) => ({ ...prev, notificationPrefs: prefs }));
      pushToast("Notification preferences saved.", "success");
    },
    [pushToast]
  );

  const submitReview = useCallback(
    (rev: Omit<ReviewRecord, "id" | "customerId" | "createdAt">) => {
      const created: ReviewRecord = {
        ...rev,
        id: `srev-${Date.now()}`,
        customerId: user?.id ?? "LM-CUS-88412",
        createdAt: "Dec 24, 2026",
      };
      setState((prev) => ({ ...prev, reviews: [created, ...prev.reviews] }));
      pushToast("Review submitted. Thank you!", "success");
    },
    [pushToast, user]
  );

  // Scope customer records strictly to the active signed-in customer ID (prevents cross-account leakage!)
  const activeCustomerId = user?.id ?? null;
  const scopedOrders = useMemo(
    () => (activeCustomerId ? state.orders.filter((o) => o.customerId === activeCustomerId) : []),
    [activeCustomerId, state.orders]
  );
  const scopedRequests = useMemo(
    () => (activeCustomerId ? state.serviceRequests.filter((r) => r.customerId === activeCustomerId) : []),
    [activeCustomerId, state.serviceRequests]
  );
  const scopedQuotations = useMemo(
    () => (activeCustomerId ? state.quotations.filter((q) => q.customerId === activeCustomerId) : []),
    [activeCustomerId, state.quotations]
  );
  const scopedAppointments = useMemo(
    () => (activeCustomerId ? state.appointments.filter((a) => a.customerId === activeCustomerId) : []),
    [activeCustomerId, state.appointments]
  );
  const scopedComplaints = useMemo(
    () => (activeCustomerId ? state.complaints.filter((c) => c.customerId === activeCustomerId) : []),
    [activeCustomerId, state.complaints]
  );
  const scopedTickets = useMemo(
    () => (activeCustomerId ? state.tickets.filter((t) => t.customerId === activeCustomerId) : []),
    [activeCustomerId, state.tickets]
  );
  const scopedWarranties = useMemo(
    () => (activeCustomerId ? state.warranties.filter((w) => w.customerId === activeCustomerId) : []),
    [activeCustomerId, state.warranties]
  );
  const scopedClaims = useMemo(
    () => (activeCustomerId ? state.warrantyClaims.filter((c) => c.customerId === activeCustomerId) : []),
    [activeCustomerId, state.warrantyClaims]
  );
  const scopedReturns = useMemo(
    () => (activeCustomerId ? state.returns.filter((r) => r.customerId === activeCustomerId) : []),
    [activeCustomerId, state.returns]
  );
  const scopedRefunds = useMemo(
    () => (activeCustomerId ? state.refunds.filter((r) => r.customerId === activeCustomerId) : []),
    [activeCustomerId, state.refunds]
  );
  const scopedNotifications = useMemo(
    () => (activeCustomerId ? state.notifications.filter((n) => n.customerId === activeCustomerId) : []),
    [activeCustomerId, state.notifications]
  );
  const scopedReviews = useMemo(
    () => (activeCustomerId ? state.reviews.filter((r) => r.customerId === activeCustomerId) : []),
    [activeCustomerId, state.reviews]
  );
  const scopedDevices = useMemo(
    () => (activeCustomerId ? state.devicesByCustomer[activeCustomerId] ?? [] : []),
    [activeCustomerId, state.devicesByCustomer]
  );

  const value: PortalContextValue = {
    hydrated,
    products: SEED_PRODUCTS,
    user,
    isAuthenticated: Boolean(user),
    locale: state.locale,
    setLocale: (locale) => setState((prev) => ({ ...prev, locale })),
    location: state.location,
    setLocation: (location) => {
      setState((prev) => ({ ...prev, location }));
      pushToast(`Service location set to ${location.city} (${location.pinCode})`, "success");
    },
    locationModalOpen,
    setLocationModalOpen,
    authModalOpen,
    authModalReason,
    openAuthModal,
    closeAuthModal,
    redirectAfterAuth,
    setRedirectAfterAuth,
    signInWithMobile,
    logout,
    updateProfile,
    updateBusinessProfile,
    revokeDevice,
    logoutOtherDevices,
    cart: state.cart,
    savedForLater: state.savedForLater,
    couponCode: state.couponCode,
    setCouponCode: (couponCode) => setState((prev) => ({ ...prev, couponCode })),
    addToCart,
    updateCartQty,
    removeFromCart,
    toggleCartInstall,
    saveItemForLater,
    moveSavedToCart,
    clearCart,
    wishlistIds: state.wishlistIds,
    toggleWishlist,
    recentlyViewedIds: state.recentlyViewedIds,
    recordProductView,
    clearRecentlyViewed,
    compareIds: state.compareIds,
    toggleCompare,
    clearCompare,
    addresses: customerAddresses,
    selectedCheckoutAddressId: state.selectedCheckoutAddressId,
    setSelectedCheckoutAddressId: (id) => setState((prev) => ({ ...prev, selectedCheckoutAddressId: id })),
    useBusinessGstCheckout: state.useBusinessGstCheckout,
    setUseBusinessGstCheckout: (v) => setState((prev) => ({ ...prev, useBusinessGstCheckout: v })),
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    orders: scopedOrders,
    placeOrder,
    cancelOrderItem,
    serviceDraft: state.serviceDraft,
    updateServiceDraft,
    resetServiceDraft,
    serviceRequests: scopedRequests,
    submitServiceRequest,
    quotations: scopedQuotations,
    updateQuotationStatus,
    appointments: scopedAppointments,
    rescheduleAppointment,
    cancelAppointment,
    complaints: scopedComplaints,
    submitComplaint,
    rateCompletedInstall,
    tickets: scopedTickets,
    createTicket,
    replyTicket,
    resolveTicket,
    warranties: scopedWarranties,
    warrantyClaims: scopedClaims,
    submitWarrantyClaim,
    resubmitWarrantyEvidence,
    returns: scopedReturns,
    createReturnRequest,
    refunds: scopedRefunds,
    notifications: scopedNotifications,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
    notificationPrefs: state.notificationPrefs,
    updateNotificationPrefs,
    reviews: scopedReviews,
    submitReview,
    devices: scopedDevices,
    isOfflineSimulated: state.isOfflineSimulated,
    setIsOfflineSimulated: (v) => setState((prev) => ({ ...prev, isOfflineSimulated: v })),
    toasts,
    pushToast,
    dismissToast,
  };

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error("usePortal must be used within PortalProvider");
  return ctx;
}
