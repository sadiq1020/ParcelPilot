"use client";

import { useState, type ReactNode } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Collapse,
  Divider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import ExpandLessRoundedIcon from "@mui/icons-material/ExpandLessRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import UndoRoundedIcon from "@mui/icons-material/UndoRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "@/features/shipments/types/shipment.types";
import { forestGoldColors } from "@/theme";

interface DriverStopCardProps {
  stop: Shipment;
  dragHandle: ReactNode;
  isDragging: boolean;
  onDeliver: (trackingId: string) => void;
  onOpenFailDialog: (stop: Shipment) => void;
  onUndo: (trackingId: string) => void;
}

function getStatusChipColor(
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

function getPriorityChipColor(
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

export function DriverStopCard({
  stop,
  dragHandle,
  isDragging,
  onDeliver,
  onOpenFailDialog,
  onUndo,
}: DriverStopCardProps) {
  const [expanded, setExpanded] = useState(false);

  const fullAddress = `${stop.recipient.streetAddress}, ${stop.recipient.city}${
    stop.recipient.state ? `, ${stop.recipient.state}` : ""
  } ${stop.recipient.postalCode}`.trim();

  const isOutForDelivery = stop.status === "Out for Delivery";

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
      <CardContent
        sx={{ p: { xs: 2, sm: 2.5 }, "&:last-child": { pb: { xs: 2, sm: 2.5 } } }}
      >
        <Stack spacing={1.5}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", md: "center" },
            }}
          >
            {/* Left: Drag Handle + Order Badge + Recipient Details */}
            <Stack
              direction="row"
              spacing={1.5}
              sx={{
                alignItems: "flex-start",
                minWidth: 0,
                flex: 1,
                width: "100%",
              }}
            >
              {dragHandle}

                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    flexShrink: 0,
                    mt: 0.25,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor:
                      stop.status === "Delivered"
                        ? forestGoldColors.successTint
                        : stop.status === "Failed"
                          ? forestGoldColors.errorTint
                          : forestGoldColors.goldTint,
                    border: `1px solid ${
                      stop.status === "Delivered"
                        ? forestGoldColors.success
                        : stop.status === "Failed"
                          ? forestGoldColors.error
                          : forestGoldColors.gold
                    }`,
                    color:
                      stop.status === "Delivered"
                        ? "success.main"
                        : stop.status === "Failed"
                          ? "error.main"
                          : "primary.light",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                  }}
                >
                  {stop.routeOrder}
                </Box>

                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    useFlexGap
                    sx={{ flexWrap: "wrap", alignItems: "center", mb: 0.5 }}
                  >
                    <Typography
                      variant="subtitle1"
                      color="primary.light"
                      sx={{ fontWeight: 700 }}
                    >
                      {stop.trackingId}
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {stop.recipient.fullName}
                    </Typography>
                    <Chip
                      label={stop.priority}
                      color={getPriorityChipColor(stop.priority)}
                      size="small"
                    />
                    <Chip
                      label={stop.status}
                      color={getStatusChipColor(stop.status)}
                      size="small"
                    />
                  </Stack>

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={{ xs: 0.5, sm: 2 }}
                    sx={{ alignItems: { xs: "flex-start", sm: "center" }, minWidth: 0 }}
                  >
                    <Tooltip title={fullAddress} placement="top-start">
                      <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{
                          alignItems: "center",
                          minWidth: 0,
                          maxWidth: { xs: "100%", sm: 380 },
                        }}
                      >
                        <LocationOnRoundedIcon
                          sx={{ fontSize: 16, color: "text.secondary", flexShrink: 0 }}
                        />
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          noWrap
                        >
                          {fullAddress}
                        </Typography>
                      </Stack>
                    </Tooltip>

                    <Stack
                      direction="row"
                      spacing={0.5}
                      sx={{ alignItems: "center", flexShrink: 0 }}
                    >
                      <PhoneRoundedIcon
                        sx={{ fontSize: 15, color: "text.secondary" }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {stop.recipient.phone}
                      </Typography>
                    </Stack>

                    <Typography
                      variant="body2"
                      color="primary.light"
                      sx={{ flexShrink: 0, fontWeight: 600 }}
                    >
                      COD: ${stop.codTotal.toFixed(2)}
                    </Typography>
                  </Stack>
                </Box>
              </Stack>

              {/* Right: Manifest Toggle & Delivery Actions */}
              <Stack
                direction="row"
                spacing={1}
                useFlexGap
                sx={{
                  flexWrap: "wrap",
                  alignItems: "center",
                  flexShrink: 0,
                  width: { xs: "100%", md: "auto" },
                  justifyContent: { xs: "flex-end", md: "flex-end" },
                }}
              >
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => setExpanded((prev) => !prev)}
                  endIcon={
                    expanded ? (
                      <ExpandLessRoundedIcon fontSize="small" />
                    ) : (
                      <ExpandMoreRoundedIcon fontSize="small" />
                    )
                  }
                >
                  Manifest ({stop.products.length})
                </Button>

                {isOutForDelivery ? (
                  <>
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      startIcon={<CheckCircleOutlineRoundedIcon fontSize="small" />}
                      onClick={() => onDeliver(stop.trackingId)}
                    >
                      Deliver
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      startIcon={<ErrorOutlineRoundedIcon fontSize="small" />}
                      onClick={() => onOpenFailDialog(stop)}
                    >
                      Fail
                    </Button>
                  </>
                ) : (
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<UndoRoundedIcon fontSize="small" />}
                    onClick={() => onUndo(stop.trackingId)}
                  >
                    Undo
                  </Button>
                )}
              </Stack>
            </Stack>

            {/* Failure Reason Banner */}
            {stop.status === "Failed" && stop.driverNote && (
              <Box
                sx={{
                  px: 1.75,
                  py: 1,
                  borderRadius: 2,
                  bgcolor: forestGoldColors.errorTint,
                  border: `1px solid ${forestGoldColors.error}`,
                }}
              >
                <Typography variant="body2" color="error.main">
                  Failure reason: {stop.driverNote}
                </Typography>
              </Box>
            )}

            {/* Expandable Parcel Manifest */}
            <Collapse in={expanded} timeout="auto" unmountOnExit>
              <Divider sx={{ my: 1 }} />
              <TableContainer
                sx={{
                  bgcolor: forestGoldColors.insetSurface,
                  borderRadius: 2,
                }}
              >
                <Table size="small" aria-label={`Manifest for ${stop.trackingId}`}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Product Title</TableCell>
                      <TableCell align="right">Qty</TableCell>
                      <TableCell align="right">Unit Price</TableCell>
                      <TableCell align="right">Subtotal</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {stop.products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>{product.title}</TableCell>
                        <TableCell align="right">{product.quantity}</TableCell>
                        <TableCell align="right">
                          ${product.price.toFixed(2)}
                        </TableCell>
                        <TableCell align="right">
                          ${product.subtotal.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
          </Collapse>
        </Stack>
      </CardContent>
    </Card>
  );
}
