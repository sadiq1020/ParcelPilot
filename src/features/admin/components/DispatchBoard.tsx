"use client";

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
  Chip,
  Grid,
  IconButton,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import DragIndicatorRoundedIcon from "@mui/icons-material/DragIndicatorRounded";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectDriverRoute,
  selectShipmentsError,
  selectShipmentsHydrated,
  selectShipmentsStatus,
  selectUnassignedPool,
} from "@/features/shipments/logic/shipments.selectors";
import { DEFAULT_DRIVER_UID } from "@/features/shipments/logic/shipments.seed";
import {
  assignShipment,
  reorderDriverRoute,
  seedShipments,
  unassignShipment,
} from "@/features/shipments/logic/shipments.slice";
import { forestGoldColors } from "@/theme";
import { DispatchCard } from "./DispatchCard";

const DRIVER_EMAIL =
  process.env.NEXT_PUBLIC_DRIVER_EMAIL ?? "driver@dispatch.demo";

export function DispatchBoard() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectShipmentsStatus);
  const error = useAppSelector(selectShipmentsError);
  const hydrated = useAppSelector(selectShipmentsHydrated);
  const unassignedPool = useAppSelector(selectUnassignedPool);
  const driverQueue = useAppSelector((state) =>
    selectDriverRoute(state, DEFAULT_DRIVER_UID)
  );

  const isLoading = !hydrated || status === "loading";

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;

    if (
      source.droppableId === "unassigned-pool" &&
      destination.droppableId === "driver-queue"
    ) {
      dispatch(
        assignShipment({
          trackingId: draggableId,
          driverId: DEFAULT_DRIVER_UID,
          targetIndex: destination.index,
        })
      );
      return;
    }

    if (
      source.droppableId === "driver-queue" &&
      destination.droppableId === "driver-queue"
    ) {
      if (source.index === destination.index) return;
      dispatch(
        reorderDriverRoute({
          driverId: DEFAULT_DRIVER_UID,
          sourceIndex: source.index,
          destinationIndex: destination.index,
        })
      );
      return;
    }

    if (
      source.droppableId === "driver-queue" &&
      destination.droppableId === "unassigned-pool"
    ) {
      const target = driverQueue.find((s) => s.trackingId === draggableId);
      if (target && target.status === "Out for Delivery") {
        dispatch(unassignShipment({ trackingId: draggableId }));
      }
    }
  };

  const handleAssignButton = (trackingId: string) => {
    dispatch(
      assignShipment({
        trackingId,
        driverId: DEFAULT_DRIVER_UID,
      })
    );
  };

  const handleUnassignButton = (trackingId: string) => {
    dispatch(unassignShipment({ trackingId }));
  };

  const handleRetry = () => {
    void dispatch(seedShipments());
  };

  if (status === "failed" && error) {
    return (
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
    );
  }

  return (
    <Stack spacing={1.5}>
      <Typography variant="h5">
        Split-Screen Drag-and-Drop Dispatch Board
      </Typography>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Grid container spacing={2.5}>
          {/* Left Column: Unassigned Shipments Pool */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
                <Stack spacing={2}>
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="h6">
                      Unassigned Shipments Pool
                    </Typography>
                    <Chip
                      label={unassignedPool.length}
                      size="small"
                      color="default"
                    />
                  </Stack>

                  {isLoading ? (
                    <Stack spacing={1.5}>
                      {[0, 1, 2].map((i) => (
                        <Skeleton key={i} variant="rounded" height={68} />
                      ))}
                    </Stack>
                  ) : (
                    <Droppable droppableId="unassigned-pool">
                      {(droppableProvided, snapshot) => (
                        <Box
                          ref={droppableProvided.innerRef}
                          {...droppableProvided.droppableProps}
                          sx={{
                            minHeight: 220,
                            maxHeight: { xs: 360, md: 420 },
                            overflowY: "auto",
                            p: 1.25,
                            borderRadius: 2,
                            bgcolor: snapshot.isDraggingOver
                              ? forestGoldColors.goldTint
                              : forestGoldColors.background,
                            border: `1px dashed ${
                              snapshot.isDraggingOver
                                ? forestGoldColors.gold
                                : forestGoldColors.border
                            }`,
                            transition:
                              "border-color 150ms ease, background-color 150ms ease",
                          }}
                        >
                          {unassignedPool.length === 0 ? (
                            <Stack
                              spacing={1}
                              sx={{
                                py: 6,
                                alignItems: "center",
                                textAlign: "center",
                              }}
                            >
                              <Inventory2OutlinedIcon
                                sx={{ color: "text.secondary", fontSize: 32 }}
                              />
                              <Typography variant="body2" color="text.secondary">
                                All parcels are assigned. Drag an Out for
                                Delivery stop here to unassign it.
                              </Typography>
                            </Stack>
                          ) : (
                            unassignedPool.map((shipment, index) => (
                              <Draggable
                                key={shipment.trackingId}
                                draggableId={shipment.trackingId}
                                index={index}
                              >
                                {(draggableProvided, dragSnapshot) => (
                                  <Box
                                    ref={draggableProvided.innerRef}
                                    {...draggableProvided.draggableProps}
                                    sx={{ mb: 1.25 }}
                                  >
                                    <DispatchCard
                                      shipment={shipment}
                                      variant="pool"
                                      isDragging={dragSnapshot.isDragging}
                                      onAssign={handleAssignButton}
                                      dragHandle={
                                        <Tooltip title="Drag to assign to driver queue">
                                          <IconButton
                                            size="small"
                                            aria-label={`Drag ${shipment.trackingId}`}
                                            {...draggableProvided.dragHandleProps}
                                            sx={{
                                              cursor: "grab",
                                              "&:active": {
                                                cursor: "grabbing",
                                              },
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
                            ))
                          )}
                          {droppableProvided.placeholder}
                        </Box>
                      )}
                    </Droppable>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* Right Column: Active Driver Queue */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
                <Stack spacing={2}>
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="h6" noWrap>
                        Active Driver Queue
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {DRIVER_EMAIL}
                      </Typography>
                    </Box>
                    <Chip
                      label={driverQueue.length}
                      size="small"
                      color="primary"
                    />
                  </Stack>

                  {isLoading ? (
                    <Stack spacing={1.5}>
                      {[0, 1, 2].map((i) => (
                        <Skeleton key={i} variant="rounded" height={68} />
                      ))}
                    </Stack>
                  ) : (
                    <Droppable droppableId="driver-queue">
                      {(droppableProvided, snapshot) => (
                        <Box
                          ref={droppableProvided.innerRef}
                          {...droppableProvided.droppableProps}
                          sx={{
                            minHeight: 220,
                            maxHeight: { xs: 360, md: 420 },
                            overflowY: "auto",
                            p: 1.25,
                            borderRadius: 2,
                            bgcolor: snapshot.isDraggingOver
                              ? forestGoldColors.goldTint
                              : forestGoldColors.background,
                            border: `1px dashed ${
                              snapshot.isDraggingOver
                                ? forestGoldColors.gold
                                : forestGoldColors.border
                            }`,
                            transition:
                              "border-color 150ms ease, background-color 150ms ease",
                          }}
                        >
                          {driverQueue.length === 0 ? (
                            <Stack
                              spacing={1}
                              sx={{
                                py: 6,
                                alignItems: "center",
                                textAlign: "center",
                              }}
                            >
                              <LocalShippingOutlinedIcon
                                sx={{ color: "text.secondary", fontSize: 32 }}
                              />
                              <Typography variant="body2" color="text.secondary">
                                Driver queue is empty. Drag a parcel from the
                                pool or click Assign to dispatch it.
                              </Typography>
                            </Stack>
                          ) : (
                            driverQueue.map((shipment, index) => (
                              <Draggable
                                key={shipment.trackingId}
                                draggableId={shipment.trackingId}
                                index={index}
                              >
                                {(draggableProvided, dragSnapshot) => (
                                  <Box
                                    ref={draggableProvided.innerRef}
                                    {...draggableProvided.draggableProps}
                                    sx={{ mb: 1.25 }}
                                  >
                                    <DispatchCard
                                      shipment={shipment}
                                      variant="queue"
                                      isDragging={dragSnapshot.isDragging}
                                      onUnassign={handleUnassignButton}
                                      dragHandle={
                                        <Tooltip title="Drag to reorder or unassign">
                                          <IconButton
                                            size="small"
                                            aria-label={`Drag ${shipment.trackingId}`}
                                            {...draggableProvided.dragHandleProps}
                                            sx={{
                                              cursor: "grab",
                                              "&:active": {
                                                cursor: "grabbing",
                                              },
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
                            ))
                          )}
                          {droppableProvided.placeholder}
                        </Box>
                      )}
                    </Droppable>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </DragDropContext>
    </Stack>
  );
}
