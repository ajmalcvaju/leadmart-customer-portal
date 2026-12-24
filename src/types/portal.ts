export type Locale = "en" | "ml";

export type CategorySlug =
  | "cctv-surveillance"
  | "access-control"
  | "biometric-systems"
  | "video-door-phones"
  | "networking-wifi"
  | "fire-alarm-systems"
  | "public-address"
  | "audio-visual"
  | "smart-home"
  | "solar-cctv";

export interface SolutionCategory {
  slug: CategorySlug;
  name: string;
  nameMl: string;
  shortDesc: string;
  accentColor: string;
  dotColor: string;
  illustrationType: CategorySlug;
  installBasePaise: number;
}

export interface ProductVariant {
  id: string;
  label: string;
  sku: string;
  pricePaise: number;
  mrpPaise: number;
}

export interface SellerOffer {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerCity: string;
  gstin: string;
  rating: number;
  verified: boolean;
  variantId: string;
  pricePaise: number;
  deliveryChargePaise: number;
  estDeliveryLabel: string;
  stock: number;
  warrantyLabel: string;
  badge?: "Lowest Total Price" | "Fastest Delivery" | "Extended Warranty";
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  modelCode: string;
  category: CategorySlug;
  badge?: string;
  shortSpecs: string[];
  capabilities: string[];
  rating: number;
  reviewCount: number;
  warrantySummary: string;
  installAvailable: boolean;
  installFeePaise: number | null; // null => "Estimate pending" (custom site survey quote)
  overview: string;
  specs: Record<string, string>;
  compatibility: string[];
  boxContents: string[];
  variants: ProductVariant[];
  offers: SellerOffer[];
  reviews: ProductReview[];
  accessoryIds: string[];
  illustrationType: CategorySlug;
}

export type PurchaseMode = "product-only" | "product-plus-install";

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  offerId: string;
  quantity: number;
  purchaseMode: PurchaseMode;
  installationSlot?: string;
  installationNotes?: string;
  installQuotedPaise: number | null; // null => Estimate pending (excluded from payable total)
}

export interface Address {
  id: string;
  label: "Home" | "Office" | "Business" | "Installation Site";
  recipientName: string;
  phone: string;
  line1: string;
  landmark?: string;
  city: string;
  district: string;
  state: string;
  pinCode: string;
  isDefault: boolean;
  gstVerified?: boolean;
  gstin?: string;
  companyName?: string;
  coords?: { lat: number; lng: number };
}

export interface BusinessProfile {
  companyName: string;
  category: string;
  contactPerson: string;
  gstin: string;
  gstinVerified: boolean;
  businessEmail: string;
  businessMobile: string;
  registeredAddress: string;
  district: string;
  city: string;
  pinCode: string;
  autoApplyGstin: boolean;
}

export interface ActiveDevice {
  id: string;
  name: string;
  browserOrApp: string;
  location: string;
  ipMasked: string;
  lastActive: string;
  isCurrent: boolean;
  verified: boolean;
}

export interface CustomerProfile {
  id: string;
  fullName: string;
  initials: string;
  mobile: string; // 10-digit Indian mobile
  email: string;
  customerType: "personal" | "business" | "both";
  tier: "Prime Member" | "Verified Customer";
  preferredLanguage: Locale;
  profileCompletion: number;
  mobileVerified: boolean;
  emailVerified: boolean;
  twoFactorEnabled: boolean;
  businessProfile?: BusinessProfile;
}

export type OrderStatus =
  | "Processing"
  | "Confirmed"
  | "Packed"
  | "Shipped"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled"
  | "Returned";

export interface ShipmentEvent {
  title: string;
  timestamp: string;
  detail: string;
  completed: boolean;
  active?: boolean;
}

export interface OrderLine {
  id: string;
  productId: string;
  productName: string;
  variantLabel: string;
  modelCode: string;
  quantity: number;
  unitPricePaise: number;
  purchaseMode: PurchaseMode;
  cancelledQty: number;
  returnedQty: number;
  illustrationType: CategorySlug;
}

export interface OrderShipment {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerGstin: string;
  courierName: string;
  awb: string;
  status: OrderStatus;
  etaLabel: string;
  deliveryChargePaise: number;
  riderName?: string;
  riderPhone?: string;
  distanceKm?: number;
  lines: OrderLine[];
  history: ShipmentEvent[];
}

export type PaymentStatus =
  | "paid"
  | "pending"
  | "failed"
  | "cancelled"
  | "processing";

export interface Order {
  id: string;
  customerId: string;
  placedAt: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  razorpayRef: string;
  idempotencyKey: string;
  deliveryAddress: Address;
  billingAddress: Address;
  businessGst?: { companyName: string; gstin: string };
  subtotalPaise: number;
  installationPaise: number;
  deliveryPaise: number;
  discountPaise: number;
  couponCode?: string;
  gstPaise: number;
  totalPayablePaise: number;
  linkedServiceRequestId?: string;
  shipments: OrderShipment[];
}

export type ServiceRequestStatus =
  | "Pending Assignment"
  | "Installer Assigned"
  | "Site Visit Scheduled"
  | "Quotation Received"
  | "Quotation Approved"
  | "Installation In Progress"
  | "Completed"
  | "Cancelled";

export interface AssignedInstaller {
  id: string;
  name: string;
  initials: string;
  company: string;
  city: string;
  rating: number;
  completedInstalls: number;
  expertise: string[];
  verified: boolean;
  phoneMasked: string;
}

export interface ServiceRequest {
  id: string;
  customerId: string;
  category: CategorySlug;
  title: string;
  serviceType: "New Installation" | "Upgrade" | "Repair & Maintenance";
  equipmentOwnership: "purchased-on-leadmart" | "already-owned" | "need-recommendation";
  propertyType: string;
  siteDetails: Record<string, string>;
  address: string;
  pinCode: string;
  city: string;
  notes: string;
  photoNames: string[];
  status: ServiceRequestStatus;
  stepIndex: number; // 1..8
  submittedAt: string;
  linkedOrderId?: string;
  linkedQuotationId?: string;
  installer?: AssignedInstaller;
  requestedSlot?: string;
  confirmedSlot?: string;
  estimatedQuotePaise: number | null;
  prePaidInstallPaise?: number;
  warrantyLabel?: string;
  completionSummary?: string;
  completedAt?: string;
  installerRated?: boolean;
  history: { timestamp: string; text: string }[];
}

export type QuotationStatus = "Pending" | "Accepted" | "Revision Requested" | "Declined" | "Expired";

export interface QuotationLine {
  id: string;
  description: string;
  subtext?: string;
  qty: number;
  unitPricePaise: number;
  excludedPrePaid?: boolean;
}

export interface Quotation {
  id: string;
  serviceRequestId: string;
  customerId: string;
  title: string;
  installerCompany: string;
  installerGstin: string;
  issuedAt: string;
  validUntil: string;
  status: QuotationStatus;
  revisionCount: number;
  revisionNote?: string;
  doubleChargeProtected: boolean;
  lines: QuotationLine[];
  loyaltyDiscountPaise: number;
  gstPaise: number;
  grandTotalPaise: number;
  warrantyTerms: string;
  escrowTerms: string;
}

export interface Appointment {
  id: string;
  serviceRequestId: string;
  customerId: string;
  title: string;
  installerName: string;
  installerCompany: string;
  address: string;
  dateLabel: string;
  timeWindow: string;
  status: "Requested" | "Confirmed" | "Technician En Route" | "Rescheduled" | "Cancelled";
  instructions: string;
}

export interface InstallationComplaint {
  id: string;
  serviceRequestId: string;
  customerId: string;
  category: string;
  description: string;
  attachmentName?: string;
  status: "Under Review" | "Supervisor Assigned" | "Escalated" | "Resolved";
  createdAt: string;
  updateNote: string;
}

export interface TicketMessage {
  id: string;
  sender: "customer" | "support";
  senderName: string;
  timestamp: string;
  body: string;
  attachmentName?: string;
}

export interface SupportTicket {
  id: string;
  customerId: string;
  category: "Technical Support" | "Orders & Delivery" | "Installation Issue" | "Payments & GST" | "Product Assistance";
  subject: string;
  relatedOrderId?: string;
  relatedRequestId?: string;
  relatedProductName?: string;
  status: "Open" | "In Progress" | "Awaiting Response" | "Resolved" | "Closed";
  unreadCount: number;
  assignedAgent: string;
  createdAt: string;
  updatedAt: string;
  messages: TicketMessage[];
}

export interface WarrantyRecord {
  id: string;
  customerId: string;
  productName: string;
  modelCode: string;
  serialNumber: string;
  orderId: string;
  invoiceId: string;
  source: "Manufacturer Warranty" | "Seller Warranty" | "Installation Workmanship";
  provider: string;
  purchaseDate: string;
  startDate: string;
  expiryDate: string;
  daysRemaining: number;
  percentRemaining: number;
  status: "Active" | "Expiring Soon" | "Expired";
  coverageSummary: string;
  illustrationType: CategorySlug;
}

export interface WarrantyClaim {
  id: string;
  warrantyId: string;
  customerId: string;
  productName: string;
  provider: string;
  serialNumber: string;
  issueDescription: string;
  status: "Submitted" | "Under Review" | "Additional Info Requested" | "Approved" | "Service Scheduled" | "Rejected" | "Completed";
  stepIndex: number; // 1..7
  appointmentInfo?: string;
  engineerInfo?: string;
  documents: string[];
  reviewerNote?: string;
  createdAt: string;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  customerId: string;
  productName: string;
  sellerName: string;
  quantity: number;
  resolution: "Replacement" | "Refund";
  reason: string;
  description: string;
  status: "Submitted" | "Review" | "Approved" | "Pickup Set" | "Collected" | "Quality Verification" | "Refund Initiated" | "Completed" | "Rejected";
  stepIndex: number; // 1..8
  amountPaise: number;
  createdAt: string;
  rejectionReason?: string;
}

export interface RefundRecord {
  id: string;
  orderId: string;
  returnId?: string;
  customerId: string;
  title: string;
  originalMethod: string;
  razorpayRef?: string;
  status: "Pending" | "Processing" | "Partial Refund" | "Completed" | "Failed";
  stepIndex: number; // 1..4
  amountPaise: number;
  basePaise?: number;
  gstPaise?: number;
  initiatedAt: string;
  creditedAt?: string;
  failureReason?: string;
}

export interface NotificationItem {
  id: string;
  customerId: string;
  category: "Orders" | "Installation" | "Service Requests" | "Quotations" | "Appointments" | "Payments" | "Offers" | "Support";
  badgeLabel: string;
  title: string;
  subtitle: string;
  group: "Today" | "Yesterday" | "Earlier";
  unread: boolean;
  actionLabel: string;
  actionHref: string;
  highlight?: "orange" | "green" | "blue";
}

export interface NotificationPreferences {
  channels: Record<string, { push: boolean; email: boolean; sms: boolean; whatsapp: boolean }>;
  quietHoursEnabled: boolean;
  quietStart: string;
  quietEnd: string;
}

export interface ReviewRecord {
  id: string;
  customerId: string;
  targetType: "Products" | "Sellers" | "Installers" | "Installation Experience" | "Customer Support";
  targetRef: string;
  targetName: string;
  productQuality: number;
  serviceQuality: number;
  professionalism: number;
  comment: string;
  createdAt: string;
}

export interface ServiceabilityResult {
  pinCode: string;
  city: string;
  district: string;
  deliveryAvailable: boolean;
  installationAvailable: boolean;
  estDeliveryDays: string;
  installersNearby: number;
  message: string;
}

export interface ServiceRequestDraft {
  step: number;
  category: CategorySlug | "";
  needHelpChoosing: boolean;
  serviceType: "New Installation" | "Upgrade" | "Repair & Maintenance";
  equipmentOwnership: "purchased-on-leadmart" | "already-owned" | "need-recommendation";
  linkedProductName?: string;
  propertyType: string;
  cameraOrDoorCount: string;
  wiringState: string;
  notes: string;
  photoNames: string[];
  addressId: string;
  manualAddress: string;
  city: string;
  district: string;
  pinCode: string;
  contactName: string;
  contactPhone: string;
  preferredDate: string;
  preferredSlot: string;
}
