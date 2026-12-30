import type { Shipment } from "../types/shipment.types";

export const SHIPMENTS_STORAGE_KEY = "parcelpilot_shipments_v1";
const STORAGE_SCHEMA_VERSION = 1;

interface StoredShipmentsPayload {
  version: number;
  shipments: Shipment[];
}

function isValidShipmentRecord(item: unknown): item is Shipment {
  if (typeof item !== "object" || item === null) return false;
  const record = item as Partial<Shipment>;
  return (
    typeof record.trackingId === "string" &&
    typeof record.codTotal === "number" &&
    typeof record.routeOrder === "number" &&
    typeof record.status === "string" &&
    typeof record.priority === "string" &&
    typeof record.driverNote === "string" &&
    Array.isArray(record.products) &&
    typeof record.recipient === "object" &&
    record.recipient !== null
  );
}

export function loadShipmentsFromStorage(): Shipment[] | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(SHIPMENTS_STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      window.localStorage.removeItem(SHIPMENTS_STORAGE_KEY);
      return null;
    }

    const payload = parsed as Partial<StoredShipmentsPayload>;
    if (
      payload.version !== STORAGE_SCHEMA_VERSION ||
      !Array.isArray(payload.shipments) ||
      payload.shipments.length === 0 ||
      !payload.shipments.every(isValidShipmentRecord)
    ) {
      window.localStorage.removeItem(SHIPMENTS_STORAGE_KEY);
      return null;
    }

    return payload.shipments;
  } catch {
    try {
      window.localStorage.removeItem(SHIPMENTS_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    return null;
  }
}

export function saveShipmentsToStorage(shipments: Shipment[]): void {
  if (typeof window === "undefined") return;

  try {
    const payload: StoredShipmentsPayload = {
      version: STORAGE_SCHEMA_VERSION,
      shipments,
    };
    window.localStorage.setItem(SHIPMENTS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota or storage errors
  }
}

export function clearShipmentsStorage(): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(SHIPMENTS_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
