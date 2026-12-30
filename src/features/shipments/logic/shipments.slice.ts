import {
  createAsyncThunk,
  createEntityAdapter,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "../types/shipment.types";
import {
  DEFAULT_DRIVER_UID,
  fetchSeedShipments,
  normalizeDriverRouteOrders,
} from "./shipments.seed";
import { clearShipmentsStorage } from "./shipments.storage";

export const shipmentsAdapter = createEntityAdapter<Shipment, string>({
  selectId: (shipment) => shipment.trackingId,
});

export interface ShipmentsExtraState {
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  hydrated: boolean;
}

const initialState = shipmentsAdapter.getInitialState<ShipmentsExtraState>({
  status: "idle",
  error: null,
  hydrated: false,
});

export const seedShipments = createAsyncThunk<
  Shipment[],
  void,
  { state: { shipments: typeof initialState } }
>(
  "shipments/seedShipments",
  async () => {
    return await fetchSeedShipments();
  },
  {
    condition: (_, { getState }) => {
      const { shipments } = getState();
      if (shipments.status === "loading") return false;
      if (shipments.ids.length > 0) return false;
      return true;
    },
  }
);

function getAllEntities(state: typeof initialState): Shipment[] {
  return state.ids
    .map((id) => state.entities[id])
    .filter((item): item is Shipment => Boolean(item));
}

export const shipmentsSlice = createSlice({
  name: "shipments",
  initialState,
  reducers: {
    hydrateFromStorage(state, action: PayloadAction<Shipment[]>) {
      shipmentsAdapter.setAll(state, action.payload);
      state.status = "succeeded";
      state.error = null;
      state.hydrated = true;
    },
    markHydrated(state) {
      state.hydrated = true;
    },
    assignShipment(
      state,
      action: PayloadAction<{
        trackingId: string;
        driverId?: string;
        targetIndex?: number;
      }>
    ) {
      const { trackingId, driverId = DEFAULT_DRIVER_UID, targetIndex } =
        action.payload;
      const target = state.entities[trackingId];
      if (!target) return;

      const all = getAllEntities(state);
      const driverQueue = all
        .filter(
          (s) =>
            s.assignedDriverId === driverId &&
            s.status !== "Unassigned" &&
            s.trackingId !== trackingId
        )
        .sort((a, b) => a.routeOrder - b.routeOrder);

      const updatedTarget: Shipment = {
        ...target,
        assignedDriverId: driverId,
        status:
          target.status === "Unassigned" ? "Out for Delivery" : target.status,
      };

      const insertAt =
        typeof targetIndex === "number"
          ? Math.max(0, Math.min(targetIndex, driverQueue.length))
          : driverQueue.length;

      driverQueue.splice(insertAt, 0, updatedTarget);

      const orderMap = new Map<string, number>();
      driverQueue.forEach((item, index) => {
        orderMap.set(item.trackingId, index + 1);
      });

      const nextAll = all.map((s) => {
        if (s.trackingId === trackingId) {
          return {
            ...updatedTarget,
            routeOrder: orderMap.get(trackingId) ?? 1,
          };
        }
        if (orderMap.has(s.trackingId)) {
          return {
            ...s,
            routeOrder: orderMap.get(s.trackingId) ?? s.routeOrder,
          };
        }
        return s;
      });

      shipmentsAdapter.setAll(state, nextAll);
    },
    unassignShipment(state, action: PayloadAction<{ trackingId: string }>) {
      const { trackingId } = action.payload;
      const target = state.entities[trackingId];
      if (!target) return;

      const prevDriverId = target.assignedDriverId ?? DEFAULT_DRIVER_UID;
      const all = getAllEntities(state).map((s) =>
        s.trackingId === trackingId
          ? {
              ...s,
              assignedDriverId: null,
              status: "Unassigned" as ShipmentStatus,
              routeOrder: 0,
              driverNote: "",
            }
          : s
      );

      shipmentsAdapter.setAll(
        state,
        normalizeDriverRouteOrders(all, prevDriverId)
      );
    },
    reorderDriverRoute(
      state,
      action: PayloadAction<{
        driverId?: string;
        sourceIndex: number;
        destinationIndex: number;
      }>
    ) {
      const {
        driverId = DEFAULT_DRIVER_UID,
        sourceIndex,
        destinationIndex,
      } = action.payload;
      if (sourceIndex === destinationIndex) return;

      const all = getAllEntities(state);
      const driverQueue = all
        .filter(
          (s) => s.assignedDriverId === driverId && s.status !== "Unassigned"
        )
        .sort((a, b) => a.routeOrder - b.routeOrder);

      if (
        sourceIndex < 0 ||
        sourceIndex >= driverQueue.length ||
        destinationIndex < 0 ||
        destinationIndex >= driverQueue.length
      ) {
        return;
      }

      const [moved] = driverQueue.splice(sourceIndex, 1);
      driverQueue.splice(destinationIndex, 0, moved);

      const orderMap = new Map<string, number>();
      driverQueue.forEach((item, index) => {
        orderMap.set(item.trackingId, index + 1);
      });

      const nextAll = all.map((s) =>
        orderMap.has(s.trackingId)
          ? { ...s, routeOrder: orderMap.get(s.trackingId) ?? s.routeOrder }
          : s
      );

      shipmentsAdapter.setAll(state, nextAll);
    },
    setShipmentStatus(
      state,
      action: PayloadAction<{
        trackingId: string;
        status: ShipmentStatus;
        note?: string;
        driverId?: string;
      }>
    ) {
      const {
        trackingId,
        status,
        note,
        driverId = DEFAULT_DRIVER_UID,
      } = action.payload;
      const target = state.entities[trackingId];
      if (!target) return;

      const trimmedNote = note?.trim() ?? "";
      if (status === "Failed" && !trimmedNote) {
        // Business rule: "Failed" requires a non-empty failure note
        return;
      }

      const all = getAllEntities(state);

      if (status === "Unassigned") {
        const prevDriverId = target.assignedDriverId ?? driverId;
        const updated = all.map((s) =>
          s.trackingId === trackingId
            ? {
                ...s,
                assignedDriverId: null,
                status: "Unassigned" as ShipmentStatus,
                routeOrder: 0,
                driverNote: "",
              }
            : s
        );
        shipmentsAdapter.setAll(
          state,
          normalizeDriverRouteOrders(updated, prevDriverId)
        );
        return;
      }

      const effectiveDriverId = target.assignedDriverId ?? driverId;
      const wasUnassigned = target.assignedDriverId === null;
      const currentQueueCount = all.filter(
        (s) =>
          s.assignedDriverId === effectiveDriverId && s.status !== "Unassigned"
      ).length;

      const updated = all.map((s) =>
        s.trackingId === trackingId
          ? {
              ...s,
              assignedDriverId: effectiveDriverId,
              status,
              routeOrder: wasUnassigned ? currentQueueCount + 1 : s.routeOrder,
              driverNote: status === "Failed" ? trimmedNote : "",
            }
          : s
      );

      shipmentsAdapter.setAll(
        state,
        normalizeDriverRouteOrders(updated, effectiveDriverId)
      );
    },
    setShipmentPriority(
      state,
      action: PayloadAction<{
        trackingId: string;
        priority: ShipmentPriority;
      }>
    ) {
      const { trackingId, priority } = action.payload;
      shipmentsAdapter.updateOne(state, {
        id: trackingId,
        changes: { priority },
      });
    },
    resetDemoData(state) {
      clearShipmentsStorage();
      shipmentsAdapter.removeAll(state);
      state.status = "idle";
      state.error = null;
      state.hydrated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(seedShipments.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(seedShipments.fulfilled, (state, action) => {
        shipmentsAdapter.setAll(state, action.payload);
        state.status = "succeeded";
        state.error = null;
        state.hydrated = true;
      })
      .addCase(seedShipments.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.error.message ?? "Unable to seed shipments from DummyJSON.";
        state.hydrated = true;
      });
  },
});

export const {
  hydrateFromStorage,
  markHydrated,
  assignShipment,
  unassignShipment,
  reorderDriverRoute,
  setShipmentStatus,
  setShipmentPriority,
  resetDemoData,
} = shipmentsSlice.actions;

export const shipmentsReducer = shipmentsSlice.reducer;
