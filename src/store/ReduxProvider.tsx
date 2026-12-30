"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { selectAllShipments } from "@/features/shipments/logic/shipments.selectors";
import {
  hydrateFromStorage,
  markHydrated,
  seedShipments,
} from "@/features/shipments/logic/shipments.slice";
import {
  loadShipmentsFromStorage,
  saveShipmentsToStorage,
  SHIPMENTS_STORAGE_KEY,
} from "@/features/shipments/logic/shipments.storage";
import { makeStore } from "./store";

interface ReduxProviderProps {
  children: ReactNode;
}

export function ReduxProvider({ children }: ReduxProviderProps) {
  const [store] = useState(() => makeStore());

  useEffect(() => {
    const saved = loadShipmentsFromStorage();
    if (saved && saved.length > 0) {
      store.dispatch(hydrateFromStorage(saved));
    } else {
      store.dispatch(markHydrated());
      void store.dispatch(seedShipments());
    }

    let lastEntities = store.getState().shipments.entities;
    let isSyncingFromStorageEvent = false;

    const unsubscribe = store.subscribe(() => {
      if (isSyncingFromStorageEvent) return;
      const state = store.getState();
      if (!state.shipments.hydrated || state.shipments.status !== "succeeded") {
        return;
      }
      if (state.shipments.entities !== lastEntities) {
        lastEntities = state.shipments.entities;
        saveShipmentsToStorage(selectAllShipments(state));
      }
    });

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== SHIPMENTS_STORAGE_KEY) return;
      const updated = loadShipmentsFromStorage();
      if (updated && updated.length > 0) {
        isSyncingFromStorageEvent = true;
        try {
          store.dispatch(hydrateFromStorage(updated));
          lastEntities = store.getState().shipments.entities;
        } finally {
          isSyncingFromStorageEvent = false;
        }
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      unsubscribe();
      window.removeEventListener("storage", handleStorage);
    };
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
