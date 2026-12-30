import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
import type {
  DriverKpis,
  ShipmentTableFilters,
} from "../types/shipment.types";
import { DEFAULT_DRIVER_UID } from "./shipments.seed";
import { shipmentsAdapter } from "./shipments.slice";

const adapterSelectors = shipmentsAdapter.getSelectors<RootState>(
  (state) => state.shipments
);

export const selectAllShipments = adapterSelectors.selectAll;
export const selectShipmentById = adapterSelectors.selectById;
export const selectShipmentsTotal = adapterSelectors.selectTotal;

export const selectShipmentsStatus = (state: RootState) =>
  state.shipments.status;
export const selectShipmentsError = (state: RootState) => state.shipments.error;
export const selectShipmentsHydrated = (state: RootState) =>
  state.shipments.hydrated;

export const selectDriverRoute = createSelector(
  [
    selectAllShipments,
    (_state: RootState, driverId: string = DEFAULT_DRIVER_UID) => driverId,
  ],
  (shipments, driverId) =>
    shipments
      .filter(
        (s) => s.assignedDriverId === driverId && s.status !== "Unassigned"
      )
      .sort((a, b) => a.routeOrder - b.routeOrder)
);

export const selectUnassignedPool = createSelector(
  [selectAllShipments],
  (shipments) =>
    shipments.filter(
      (s) => s.status === "Unassigned" || s.assignedDriverId === null
    )
);

export const selectDriverKpis = createSelector(
  [selectDriverRoute],
  (driverRoute): DriverKpis => {
    let completedDeliveriesCount = 0;
    let remainingCodTotal = 0;

    for (const stop of driverRoute) {
      if (stop.status === "Delivered") {
        completedDeliveriesCount += 1;
      } else if (stop.status === "Out for Delivery") {
        remainingCodTotal += stop.codTotal;
      }
    }

    return {
      assignedStopsCount: driverRoute.length,
      completedDeliveriesCount,
      remainingCodTotal: Number(remainingCodTotal.toFixed(2)),
    };
  }
);

export const selectUniqueCities = createSelector(
  [selectAllShipments],
  (shipments) => {
    const cities = new Set<string>();
    for (const s of shipments) {
      if (s.recipient.city) {
        cities.add(s.recipient.city);
      }
    }
    return Array.from(cities).sort((a, b) => a.localeCompare(b));
  }
);

export const selectFilteredShipments = createSelector(
  [
    selectAllShipments,
    (_state: RootState, filters: ShipmentTableFilters) => filters,
  ],
  (shipments, filters) => {
    const query = filters.search.trim().toLowerCase();

    return shipments.filter((s) => {
      if (filters.status !== "All" && s.status !== filters.status) {
        return false;
      }
      if (filters.priority !== "All" && s.priority !== filters.priority) {
        return false;
      }
      if (filters.city !== "All" && s.recipient.city !== filters.city) {
        return false;
      }
      if (query) {
        const matchesTracking = s.trackingId.toLowerCase().includes(query);
        const matchesRecipient = s.recipient.fullName
          .toLowerCase()
          .includes(query);
        if (!matchesTracking && !matchesRecipient) {
          return false;
        }
      }
      return true;
    });
  }
);
