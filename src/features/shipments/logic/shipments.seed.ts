import type {
  Shipment,
  ShipmentPriority,
  ShipmentProduct,
  ShipmentStatus,
} from "../types/shipment.types";

interface DummyJsonUser {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  company?: {
    name?: string;
  };
  address?: {
    address?: string;
    city?: string;
    state?: string;
    postalCode?: string;
  };
}

interface DummyJsonCartProduct {
  id: number;
  title: string;
  quantity: number;
  price: number;
  discountedTotal?: number;
  total?: number;
}

interface DummyJsonCart {
  id: number;
  products: DummyJsonCartProduct[];
  discountedTotal: number;
}

const PRIORITY_CYCLE: readonly ShipmentPriority[] = [
  "Express",
  "Standard",
  "Fragile",
  "Standard",
  "Express",
];

const INITIAL_ASSIGNED_COUNT = 5;

export const DEFAULT_DRIVER_UID =
  process.env.NEXT_PUBLIC_DRIVER_UID?.trim() || "driver-demo-uid";

export async function fetchSeedShipments(): Promise<Shipment[]> {
  const [usersRes, cartsRes] = await Promise.all([
    fetch("https://dummyjson.com/users?limit=25"),
    fetch("https://dummyjson.com/carts?limit=20"),
  ]);

  if (!usersRes.ok) {
    throw new Error(`Failed to fetch recipients (HTTP ${usersRes.status}).`);
  }
  if (!cartsRes.ok) {
    throw new Error(`Failed to fetch parcel manifests (HTTP ${cartsRes.status}).`);
  }

  const usersJson = (await usersRes.json()) as { users?: DummyJsonUser[] };
  const cartsJson = (await cartsRes.json()) as { carts?: DummyJsonCart[] };

  const users = usersJson.users ?? [];
  const carts = cartsJson.carts ?? [];
  const count = Math.min(carts.length, users.length, 20);

  if (count === 0) {
    throw new Error("DummyJSON returned no records to seed shipments.");
  }

  const shipments: Shipment[] = [];

  for (let i = 0; i < count; i++) {
    const user = users[i];
    const cart = carts[i];
    const isInitiallyAssigned = i < INITIAL_ASSIGNED_COUNT;

    const products: ShipmentProduct[] = (cart.products ?? []).map((p) => ({
      id: p.id,
      title: p.title,
      quantity: p.quantity,
      price: p.price,
      subtotal: Number(
        (p.discountedTotal ?? p.total ?? p.price * p.quantity).toFixed(2)
      ),
    }));

    const firstName = user.firstName ?? "Recipient";
    const lastName = user.lastName ?? `${i + 1}`;

    shipments.push({
      trackingId: `TRK-${1001 + i}`,
      recipient: {
        userId: user.id,
        firstName,
        lastName,
        fullName: `${firstName} ${lastName}`.trim(),
        phone: user.phone ?? "N/A",
        companyName: user.company?.name ?? "Independent",
        streetAddress: user.address?.address ?? "Address unavailable",
        city: user.address?.city ?? "Unknown",
        state: user.address?.state ?? "",
        postalCode: user.address?.postalCode ?? "",
      },
      products,
      codTotal: Number((cart.discountedTotal ?? 0).toFixed(2)),
      assignedDriverId: isInitiallyAssigned ? DEFAULT_DRIVER_UID : null,
      routeOrder: isInitiallyAssigned ? i + 1 : 0,
      status: isInitiallyAssigned ? "Out for Delivery" : "Unassigned",
      priority: PRIORITY_CYCLE[i % PRIORITY_CYCLE.length],
      driverNote: "",
    });
  }

  return shipments;
}

/**
 * Normalizes routeOrder to 1..n with no gaps for all assigned shipments
 * belonging to the given driver, and ensures unassigned shipments use 0.
 */
export function normalizeDriverRouteOrders(
  shipments: Shipment[],
  driverId: string
): Shipment[] {
  const assigned = shipments
    .filter((s) => s.assignedDriverId === driverId && s.status !== "Unassigned")
    .sort((a, b) => a.routeOrder - b.routeOrder);

  const orderMap = new Map<string, number>();
  assigned.forEach((s, idx) => {
    orderMap.set(s.trackingId, idx + 1);
  });

  return shipments.map((s) => {
    if (s.assignedDriverId === driverId && s.status !== "Unassigned") {
      return { ...s, routeOrder: orderMap.get(s.trackingId) ?? 1 };
    }
    if (s.assignedDriverId === null || s.status === "Unassigned") {
      return { ...s, assignedDriverId: null, status: "Unassigned" as ShipmentStatus, routeOrder: 0 };
    }
    return s;
  });
}
