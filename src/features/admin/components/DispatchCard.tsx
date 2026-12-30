"use client";

import type { ReactNode } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "@/features/shipments/types/shipment.types";
import { forestGoldColors } from "@/theme";

interface DispatchCardProps {
  shipment: Shipment;
  variant: "pool" | "queue";
  dragHandle: ReactNode;
  isDragging: boolean;
  onAssign?: (trackingId: string) => void;
  onUnassign?: (trackingId: string) => void;
}

function getPriorityColor(
  priority: ShipmentPriority
): "primary" | "warning" | "default" {
  switch (priority) {
    case "Express":
      return "primary";
    case "Fragile":
      return "warning";
    default:
      return "default";
  }
}

function getStatusColor(
  status: ShipmentStatus
): "info" | "success" | "error" | "default" {
  switch (status) {
    case "Out for Delivery":
      return "info";
    case "Delivered":
      return "success";
    case "Failed":
      return "error";
    default:
      return "default";
  }
}

export function DispatchCard({
  shipment,
  variant,
  dragHandle,
  isDragging,
  onAssign,
  onUnassign,
}: DispatchCardProps) {
  const fullAddress = `${shipment.recipient.streetAddress}, ${shipment.recipient.city}${
    shipment.recipient.state ? `, ${shipment.recipient.state}` : ""
  } ${shipment.recipient.postalCode}`.trim();

  const canUnassign =
    variant === "queue" && shipment.status === "Out for Delivery";

  return (
    <Card
      sx={{
        borderColor: isDragging
          ? forestGoldColors.gold
          : forestGoldColors.border,
        bgcolor: isDragging
          ? forestGoldColors.insetSurface
          : forestGoldColors.cardSurface,
        transition: "border-color 150ms ease, background-color 150ms ease",
      }}
    >
      <CardContent sx={{ p: 1.75, "&:last-child": { pb: 1.75 } }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.25}
          sx={{
            alignItems: { xs: "stretch", sm: "center" },
            justifyContent: "space-between",
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", minWidth: 0, flex: 1 }}
          >
            {dragHandle}

            {variant === "queue" && (
              <Box
                sx={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: forestGoldColors.goldTint,
                  border: `1px solid ${forestGoldColors.gold}`,
                  color: "primary.light",
                  fontSize: "0.8125rem",
                  fontWeight: 700,
                }}
              >
                {shipment.routeOrder}
              </Box>
            )}

            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Stack
                direction="row"
                spacing={0.75}
                useFlexGap
                sx={{ alignItems: "center", flexWrap: "wrap" }}
              >
                <Typography
                  variant="body2"
                  color="primary.light"
                  sx={{ fontWeight: 700 }}
                >
                  {shipment.trackingId}
                </Typography>
                <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
                  {shipment.recipient.fullName}
                </Typography>
                <Chip
                  label={shipment.priority}
                  color={getPriorityColor(shipment.priority)}
                  size="small"
                />
                {variant === "queue" && (
                  <Chip
                    label={shipment.status}
                    color={getStatusColor(shipment.status)}
                    size="small"
                  />
                )}
              </Stack>

              <Tooltip title={fullAddress} placement="top-start">
                <Typography
                  variant="caption"
                  color="text.secondary"
                  noWrap
                  sx={{ display: "block", mt: 0.25 }}
                >
                  {fullAddress}
                </Typography>
              </Tooltip>
            </Box>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{
              alignItems: "center",
              justifyContent: { xs: "space-between", sm: "flex-end" },
              flexShrink: 0,
            }}
          >
            <Typography
              variant="body2"
              color="primary.light"
              sx={{ fontWeight: 600 }}
            >
              ${shipment.codTotal.toFixed(2)}
            </Typography>

            {variant === "pool" && onAssign && (
              <Button
                size="small"
                variant="outlined"
                color="primary"
                startIcon={<AddRoundedIcon fontSize="small" />}
                onClick={() => onAssign(shipment.trackingId)}
                aria-label={`Assign ${shipment.trackingId} to driver queue`}
              >
                Assign
              </Button>
            )}

            {variant === "queue" && onUnassign && (
              <Tooltip
                title={
                  canUnassign
                    ? "Return parcel to unassigned pool"
                    : "Only Out for Delivery parcels can be unassigned"
                }
              >
                <span>
                  <Button
                    size="small"
                    variant="outlined"
                    disabled={!canUnassign}
                    startIcon={<RemoveRoundedIcon fontSize="small" />}
                    onClick={() => onUnassign(shipment.trackingId)}
                    aria-label={`Remove ${shipment.trackingId} from driver queue`}
                  >
                    Remove
                  </Button>
                </span>
              </Tooltip>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
