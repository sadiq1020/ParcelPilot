"use client";

import {
  Alert,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectDriverKpis,
  selectShipmentsError,
  selectShipmentsStatus,
  selectShipmentsTotal,
  selectUnassignedPool,
} from "../logic/shipments.selectors";
import { resetDemoData, seedShipments } from "../logic/shipments.slice";

export function ShipmentsSeedStatus() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectShipmentsStatus);
  const error = useAppSelector(selectShipmentsError);
  const total = useAppSelector(selectShipmentsTotal);
  const unassigned = useAppSelector(selectUnassignedPool);
  const driverKpis = useAppSelector((state) => selectDriverKpis(state));

  const handleRetry = () => {
    void dispatch(seedShipments());
  };

  const handleReset = () => {
    dispatch(resetDemoData());
    void dispatch(seedShipments());
  };

  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <Typography variant="h5">Redux Store Seed Status</Typography>
              <Chip
                label={status}
                size="small"
                color={
                  status === "succeeded"
                    ? "success"
                    : status === "failed"
                      ? "error"
                      : "info"
                }
              />
            </Stack>

            <Button
              variant="outlined"
              size="small"
              onClick={handleReset}
              disabled={status === "loading"}
            >
              Reset Demo Data
            </Button>
          </Stack>

          {status === "loading" && (
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <CircularProgress size={18} color="primary" />
              <Typography variant="body2" color="text.secondary">
                Seeding shipments from DummyJSON...
              </Typography>
            </Stack>
          )}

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

          <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap" }}>
            <Chip label={`Total Shipments: ${total}`} color="primary" />
            <Chip
              label={`Driver Assigned: ${driverKpis.assignedStopsCount}`}
              color="info"
            />
            <Chip label={`Unassigned Pool: ${unassigned.length}`} />
            <Chip
              label={`Remaining COD: $${driverKpis.remainingCodTotal.toFixed(2)}`}
              color="warning"
            />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
