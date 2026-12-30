"use client";

import { useState, type MouseEvent } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import InventoryOutlinedIcon from "@mui/icons-material/InventoryOutlined";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectFilteredShipments,
  selectShipmentsHydrated,
  selectShipmentsStatus,
  selectShipmentsTotal,
  selectUniqueCities,
} from "@/features/shipments/logic/shipments.selectors";
import { DEFAULT_DRIVER_UID } from "@/features/shipments/logic/shipments.seed";
import {
  setShipmentPriority,
  setShipmentStatus,
} from "@/features/shipments/logic/shipments.slice";
import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
  ShipmentTableFilters,
} from "@/features/shipments/types/shipment.types";
import { FailReasonDialog } from "@/features/driver/components/FailReasonDialog";
import { forestGoldColors } from "@/theme";
import { ManifestPopover } from "./ManifestPopover";
import { MasterShipmentRow } from "./MasterShipmentRow";
import { TableFilterBar } from "./TableFilterBar";

const INITIAL_FILTERS: ShipmentTableFilters = {
  search: "",
  status: "All",
  priority: "All",
  city: "All",
};

export function MasterShipmentTable() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectShipmentsStatus);
  const hydrated = useAppSelector(selectShipmentsHydrated);
  const totalCount = useAppSelector(selectShipmentsTotal);
  const cities = useAppSelector(selectUniqueCities);

  const [filters, setFilters] = useState<ShipmentTableFilters>(INITIAL_FILTERS);
  const filteredShipments = useAppSelector((state) =>
    selectFilteredShipments(state, filters)
  );

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [popoverState, setPopoverState] = useState<{
    anchorEl: HTMLElement | null;
    shipment: Shipment | null;
  }>({ anchorEl: null, shipment: null });
  const [failTarget, setFailTarget] = useState<Shipment | null>(null);

  const isLoading = !hydrated || status === "loading";

  const handleToggleExpand = (trackingId: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [trackingId]: !prev[trackingId],
    }));
  };

  const handleOpenPopover = (
    event: MouseEvent<HTMLElement>,
    shipment: Shipment
  ) => {
    setPopoverState({
      anchorEl: event.currentTarget,
      shipment,
    });
  };

  const handleClosePopover = () => {
    setPopoverState({ anchorEl: null, shipment: null });
  };

  const handlePriorityChange = (
    trackingId: string,
    priority: ShipmentPriority
  ) => {
    dispatch(setShipmentPriority({ trackingId, priority }));
  };

  const handleStatusChange = (
    trackingId: string,
    nextStatus: ShipmentStatus
  ) => {
    if (nextStatus === "Failed") {
      const target =
        filteredShipments.find((s) => s.trackingId === trackingId) ?? null;
      setFailTarget(target);
      return;
    }

    dispatch(
      setShipmentStatus({
        trackingId,
        status: nextStatus,
        driverId: DEFAULT_DRIVER_UID,
      })
    );
  };

  const handleConfirmFail = (trackingId: string, reason: string) => {
    dispatch(
      setShipmentStatus({
        trackingId,
        status: "Failed",
        note: reason,
        driverId: DEFAULT_DRIVER_UID,
      })
    );
    setFailTarget(null);
  };

  return (
    <Stack spacing={1.5}>
      <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            width: 4,
            height: 20,
            borderRadius: 9999,
            bgcolor: "primary.main",
          }}
        />
        <Typography
          variant="h5"
          sx={{ fontWeight: 700, letterSpacing: "0.01em" }}
        >
          Master Shipment Table
        </Typography>
      </Stack>

      <Card>
        <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
          <Stack spacing={2}>
            <TableFilterBar
              filters={filters}
              cities={cities}
              filteredCount={filteredShipments.length}
              totalCount={totalCount}
              onChange={setFilters}
              onClear={() => setFilters(INITIAL_FILTERS)}
            />

            {isLoading ? (
              <Stack spacing={1}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} variant="rounded" height={48} />
                ))}
              </Stack>
            ) : (
              <TableContainer
                sx={{
                  width: "100%",
                  maxWidth: "100%",
                  overflowX: "auto",
                  maxHeight: 560,
                }}
              >
                <Table
                  stickyHeader
                  size="small"
                  aria-label="Master Shipment Table"
                  sx={{
                    tableLayout: "fixed",
                    minWidth: 1480,
                  }}
                >
                  <TableHead>
                    <TableRow>
                      <TableCell
                        sx={{
                          width: 120,
                          position: "sticky",
                          left: 0,
                          zIndex: 4,
                          bgcolor: forestGoldColors.insetSurface,
                          borderRight: `1px solid ${forestGoldColors.border}`,
                        }}
                      >
                        Tracking ID
                      </TableCell>
                      <TableCell sx={{ width: 185 }}>Recipient</TableCell>
                      <TableCell sx={{ width: 150 }}>Phone</TableCell>
                      <TableCell sx={{ width: 210 }}>
                        Full Street Address
                      </TableCell>
                      <TableCell sx={{ width: 170 }}>
                        City / Postal Code
                      </TableCell>
                      <TableCell sx={{ width: 230 }}>
                        Manifest Summary
                      </TableCell>
                      <TableCell align="right" sx={{ width: 110 }}>
                        COD Total
                      </TableCell>
                      <TableCell sx={{ width: 135 }}>Priority</TableCell>
                      <TableCell sx={{ width: 175 }}>Status</TableCell>
                      <TableCell
                        align="right"
                        sx={{
                          width: 130,
                          position: "sticky",
                          right: 0,
                          zIndex: 4,
                          bgcolor: forestGoldColors.insetSurface,
                          borderLeft: `1px solid ${forestGoldColors.border}`,
                        }}
                      >
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {filteredShipments.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={10} sx={{ py: 6 }}>
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              textAlign: "center",
                              gap: 1,
                            }}
                          >
                            <InventoryOutlinedIcon
                              sx={{ fontSize: 36, color: "text.secondary" }}
                            />
                            <Typography variant="h6">
                              No shipments match your filters
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Try adjusting your search query or clearing the
                              active filters.
                            </Typography>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => setFilters(INITIAL_FILTERS)}
                              sx={{ mt: 0.5 }}
                            >
                              Clear Filters
                            </Button>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredShipments.map((shipment) => (
                        <MasterShipmentRow
                          key={shipment.trackingId}
                          shipment={shipment}
                          expanded={Boolean(expandedIds[shipment.trackingId])}
                          onToggleExpand={handleToggleExpand}
                          onOpenPopover={handleOpenPopover}
                          onPriorityChange={handlePriorityChange}
                          onStatusChange={handleStatusChange}
                        />
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Stack>
        </CardContent>
      </Card>

      <ManifestPopover
        anchorEl={popoverState.anchorEl}
        shipment={popoverState.shipment}
        onClose={handleClosePopover}
      />

      <FailReasonDialog
        open={Boolean(failTarget)}
        trackingId={failTarget?.trackingId ?? null}
        recipientName={failTarget?.recipient.fullName ?? null}
        onClose={() => setFailTarget(null)}
        onConfirm={handleConfirmFail}
      />
    </Stack>
  );
}
