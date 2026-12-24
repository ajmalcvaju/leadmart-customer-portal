import type { ServiceabilityResult } from "@/types/portal";

export const KERALA_DISTRICTS = [
  "Ernakulam",
  "Thiruvananthapuram",
  "Kozhikode",
  "Thrissur",
  "Kottayam",
  "Alappuzha",
  "Kollam",
  "Palakkad",
  "Malappuram",
  "Kannur",
  "Kasaragod",
  "Pathanamthitta",
  "Idukki",
  "Wayanad",
];

const PIN_DIRECTORY: Record<string, Omit<ServiceabilityResult, "pinCode">> = {
  "682018": {
    city: "Kochi (Marine Drive)",
    district: "Ernakulam",
    deliveryAvailable: true,
    installationAvailable: true,
    estDeliveryDays: "Tomorrow, 11 AM",
    installersNearby: 24,
    message: "Service available in Kochi, Ernakulam (PIN 682018).",
  },
  "682042": {
    city: "Kakkanad (Infopark)",
    district: "Ernakulam",
    deliveryAvailable: true,
    installationAvailable: true,
    estDeliveryDays: "Tomorrow, 1 PM",
    installersNearby: 19,
    message: "Hardware delivery & certified installation active in Kakkanad.",
  },
  "682030": {
    city: "Kakkanad Phase 2",
    district: "Ernakulam",
    deliveryAvailable: true,
    installationAvailable: true,
    estDeliveryDays: "Tomorrow, 2 PM",
    installersNearby: 18,
    message: "Commercial & residential installation active in PIN 682030.",
  },
  "682036": {
    city: "Panampilly Nagar, Kochi",
    district: "Ernakulam",
    deliveryAvailable: true,
    installationAvailable: true,
    estDeliveryDays: "Tomorrow, 11 AM",
    installersNearby: 21,
    message: "Same-day dispatch & installation active in Panampilly Nagar.",
  },
  "695001": {
    city: "Thiruvananthapuram",
    district: "Thiruvananthapuram",
    deliveryAvailable: true,
    installationAvailable: true,
    estDeliveryDays: "2 Days",
    installersNearby: 15,
    message: "Delivery & installation active in Thiruvananthapuram.",
  },
  "673001": {
    city: "Kozhikode",
    district: "Kozhikode",
    deliveryAvailable: true,
    installationAvailable: true,
    estDeliveryDays: "2 Days",
    installersNearby: 12,
    message: "Delivery & installation active in Kozhikode.",
  },
  "685501": {
    city: "Idukki High Range",
    district: "Idukki",
    deliveryAvailable: true,
    installationAvailable: false,
    estDeliveryDays: "3–4 Days",
    installersNearby: 0,
    message: "Courier delivery available; on-site installation is not yet active in PIN 685501.",
  },
};

export function checkPinServiceability(pinRaw: string): ServiceabilityResult {
  const pin = pinRaw.trim();
  if (!/^\d{6}$/.test(pin)) {
    return {
      pinCode: pin,
      city: "Invalid PIN",
      district: "",
      deliveryAvailable: false,
      installationAvailable: false,
      estDeliveryDays: "Unavailable",
      installersNearby: 0,
      message: "Enter a valid 6-digit Indian PIN code.",
    };
  }
  if (PIN_DIRECTORY[pin]) {
    return { pinCode: pin, ...PIN_DIRECTORY[pin] };
  }
  if (pin.startsWith("67") || pin.startsWith("68") || pin.startsWith("69")) {
    return {
      pinCode: pin,
      city: "Kerala Service Zone",
      district: "Kerala",
      deliveryAvailable: true,
      installationAvailable: true,
      estDeliveryDays: "2–3 Days",
      installersNearby: 6,
      message: `Delivery & certified installation available for Kerala PIN ${pin}.`,
    };
  }
  return {
    pinCode: pin,
    city: "Outside Kerala Priority Zone",
    district: "India",
    deliveryAvailable: pin !== "999999",
    installationAvailable: false,
    estDeliveryDays: pin === "999999" ? "Not serviceable" : "4–6 Days",
    installersNearby: 0,
    message:
      pin === "999999"
        ? "Sorry, PIN 999999 is currently outside our delivery and installation network."
        : `Pan-India courier delivery available for PIN ${pin}. On-site installation is currently expanding outside Kerala.`,
  };
}
