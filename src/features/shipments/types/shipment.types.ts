export type ShipmentStatus =
  | "Unassigned"
  | "Out for Delivery"
  | "Delivered"
  | "Failed";

export type ShipmentPriority = "Standard" | "Express" | "Fragile";

export interface ShipmentProduct {
  id: number;
  title: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface ShipmentRecipient {
  userId: number;
  firstName: string;
  lastName: string;
  fullName: string;
  phone: string;
  companyName: string;
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface Shipment {
  trackingId: string;
  recipient: ShipmentRecipient;
  products: ShipmentProduct[];
  codTotal: number;
  assignedDriverId: string | null;
  routeOrder: number;
  status: ShipmentStatus;
  priority: ShipmentPriority;
  driverNote: string;
}

export interface ShipmentTableFilters {
  search: string;
  status: "All" | ShipmentStatus;
  priority: "All" | ShipmentPriority;
  city: "All" | string;
}

export interface DriverKpis {
  assignedStopsCount: number;
  completedDeliveriesCount: number;
  remainingCodTotal: number;
}
