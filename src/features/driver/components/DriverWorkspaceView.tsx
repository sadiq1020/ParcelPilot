"use client";

import { useState } from "react";
import {
  DragDropContext,
  Draggable,
  Droppable,
  type DropResult,
} from "@hello-pangea/dnd";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import DragIndicatorRoundedIcon from "@mui/icons-material/DragIndicatorRounded";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectDriverKpis,
  selectDriverRoute,
  selectShipmentsError,
  selectShipmentsHydrated,
  selectShipmentsStatus,
} from "@/features/shipments/logic/shipments.selectors";
import { DEFAULT_DRIVER_UID } from "@/features/shipments/logic/shipments.seed";
import {
  reorderDriverRoute,
  seedShipments,
  setShipmentStatus,
} from "@/features/shipments/logic/shipments.slice";
import type { Shipment } from "@/features/shipments/types/shipment.types";
import { DriverKpiCards } from "./DriverKpiCards";
import { DriverStopCard } from "./DriverStopCard";
import { FailReasonDialog } from "./FailReasonDialog";

export function DriverWorkspaceView() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectShipmentsStatus);
  const error = useAppSelector(selectShipmentsError);
  const hydrated = useAppSelector(selectShipmentsHydrated);
  const driverRoute = useAppSelector((state) =>
    selectDriverRoute(state, DEFAULT_DRIVER_UID)
  );
  const driverKpis = useAppSelector((state) =>
    selectDriverKpis(state, DEFAULT_DRIVER_UID)
  );

  const [failTarget, setFailTarget] = useState<Shipment | null>(null);

  const isLoading = !hydrated || status === "loading";

  const handleDragEnd = (result: DropResult) => {
    const { destination, source } = result;
    if (!destination || destination.index === source.index) {
      return;
    }

    dispatch(
      reorderDriverRoute({
        driverId: DEFAULT_DRIVER_UID,
        sourceIndex: source.index,
        destinationIndex: destination.index,
      })
    );
  };

  const handleDeliver = (trackingId: string) => {
    dispatch(
      setShipmentStatus({
        trackingId,
        status: "Delivered",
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

  const handleUndo = (trackingId: string) => {
    dispatch(
      setShipmentStatus({
        trackingId,
        status: "Out for Delivery",
        driverId: DEFAULT_DRIVER_UID,
      })
    );
  };

  const handleRetry = () => {
    void dispatch(seedShipments());
  };

  return (
    <Stack spacing={3}>
      <Stack spacing={0.5}>
        <Typography
          variant="h2"
          color="primary.light"
          sx={{
            pl: 1.75,
            borderLeft: "3px solid",
            borderColor: "primary.main",
          }}
        >
          My Delivery Route
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ pl: 2 }}>
          Drag stops using the handle to reorder your route sequence, inspect
          parcel manifests, and record delivery outcomes.
        </Typography>
      </Stack>

      <DriverKpiCards kpis={driverKpis} loading={isLoading} />

      {status === "failed" && error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={handleRetry}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      <Stack spacing={1.5}>
        <Stack
          direction="row"
          spacing={1.25}
          sx={{ alignItems: "center" }}
        >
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
            Assigned Stops ({driverRoute.length})
          </Typography>
        </Stack>

        {isLoading ? (
          <Stack spacing={1.5}>
            {[0, 1, 2].map((item) => (
              <Card key={item}>
                <CardContent>
                  <Stack spacing={1}>
                    <Skeleton variant="text" width="45%" height={28} />
                    <Skeleton variant="text" width="75%" height={20} />
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        ) : driverRoute.length === 0 ? (
          <Card>
            <CardContent sx={{ py: 6, textAlign: "center" }}>
              <Stack spacing={1.5} sx={{ alignItems: "center" }}>
                <RouteRoundedIcon
                  sx={{ fontSize: 40, color: "text.secondary" }}
                />
                <Typography variant="h5">No stops assigned yet</Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ maxWidth: 420 }}
                >
                  Your delivery queue is currently empty. When a dispatch
                  manager assigns parcels to your queue on /admin, they will
                  appear here automatically.
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        ) : (
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="driver-route-list">
              {(droppableProvided) => (
                <Box
                  ref={droppableProvided.innerRef}
                  {...droppableProvided.droppableProps}
                >
                  {driverRoute.map((stop, index) => (
                    <Draggable
                      key={stop.trackingId}
                      draggableId={stop.trackingId}
                      index={index}
                    >
                      {(draggableProvided, snapshot) => (
                        <Box
                          ref={draggableProvided.innerRef}
                          {...draggableProvided.draggableProps}
                          sx={{ mb: 1.5 }}
                        >
                          <DriverStopCard
                            stop={stop}
                            isDragging={snapshot.isDragging}
                            onDeliver={handleDeliver}
                            onOpenFailDialog={setFailTarget}
                            onUndo={handleUndo}
                            dragHandle={
                              <Tooltip title="Drag to reorder stop">
                                <IconButton
                                  size="small"
                                  aria-label={`Reorder stop ${stop.trackingId}`}
                                  {...draggableProvided.dragHandleProps}
                                  sx={{
                                    mt: 0.25,
                                    cursor: "grab",
                                    "&:active": { cursor: "grabbing" },
                                  }}
                                >
                                  <DragIndicatorRoundedIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            }
                          />
                        </Box>
                      )}
                    </Draggable>
                  ))}
                  {droppableProvided.placeholder}
                </Box>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </Stack>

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
