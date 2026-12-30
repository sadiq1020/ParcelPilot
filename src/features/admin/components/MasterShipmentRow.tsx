"use client";

import type { MouseEvent } from "react";
import {
  Box,
  Button,
  Collapse,
  MenuItem,
  Select,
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
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "@/features/shipments/types/shipment.types";
import { forestGoldColors } from "@/theme";

interface MasterShipmentRowProps {
  shipment: Shipment;
  expanded: boolean;
  onToggleExpand: (trackingId: string) => void;
  onOpenPopover: (
    event: MouseEvent<HTMLElement>,
    shipment: Shipment
  ) => void;
  onPriorityChange: (trackingId: string, priority: ShipmentPriority) => void;
  onStatusChange: (trackingId: string, status: ShipmentStatus) => void;
}

const PRIORITIES: ShipmentPriority[] = ["Standard", "Express", "Fragile"];
const STATUSES: ShipmentStatus[] = [
  "Unassigned",
  "Out for Delivery",
  "Delivered",
  "Failed",
];

function getStatusTextColor(status: ShipmentStatus): string {
  switch (status) {
    case "Delivered":
      return forestGoldColors.success;
    case "Out for Delivery":
      return forestGoldColors.info;
    case "Failed":
      return forestGoldColors.error;
    default:
      return forestGoldColors.textSecondary;
  }
}

function getPriorityTextColor(priority: ShipmentPriority): string {
  switch (priority) {
    case "Express":
      return forestGoldColors.goldHighlight;
    case "Fragile":
      return forestGoldColors.warning;
    default:
      return forestGoldColors.textPrimary;
  }
}

export function MasterShipmentRow({
  shipment,
  expanded,
  onToggleExpand,
  onOpenPopover,
  onPriorityChange,
  onStatusChange,
}: MasterShipmentRowProps) {
  const cityPostal = `${shipment.recipient.city}${
    shipment.recipient.state ? `, ${shipment.recipient.state}` : ""
  } ${shipment.recipient.postalCode}`.trim();

  const manifestSummary = `${shipment.products.length} ${
    shipment.products.length === 1 ? "item" : "items"
  }: ${shipment.products.map((p) => p.title).join(", ")}`;

  return (
    <>
      <TableRow
        sx={{
          "&:hover .sticky-body-cell": {
            bgcolor: forestGoldColors.insetSurface,
          },
        }}
      >
        {/* Pinned Left: Tracking ID */}
        <TableCell
          className="sticky-body-cell"
          sx={{
            position: "sticky",
            left: 0,
            zIndex: 2,
            bgcolor: forestGoldColors.cardSurface,
            borderRight: `1px solid ${forestGoldColors.border}`,
            fontWeight: 700,
            color: forestGoldColors.goldHighlight,
            whiteSpace: "nowrap",
          }}
        >
          {shipment.trackingId}
        </TableCell>

        {/* Recipient */}
        <TableCell sx={{ maxWidth: 185 }}>
          <Tooltip
            title={`${shipment.recipient.fullName} — ${shipment.recipient.companyName}`}
            placement="top-start"
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
                {shipment.recipient.fullName}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                noWrap
                sx={{ display: "block" }}
              >
                {shipment.recipient.companyName}
              </Typography>
            </Box>
          </Tooltip>
        </TableCell>

        {/* Phone */}
        <TableCell sx={{ whiteSpace: "nowrap" }}>
          <Typography variant="body2" color="text.secondary" noWrap>
            {shipment.recipient.phone}
          </Typography>
        </TableCell>

        {/* Full Street Address */}
        <TableCell sx={{ maxWidth: 210 }}>
          <Tooltip title={shipment.recipient.streetAddress} placement="top-start">
            <Typography variant="body2" noWrap>
              {shipment.recipient.streetAddress}
            </Typography>
          </Tooltip>
        </TableCell>

        {/* City / Postal Code */}
        <TableCell sx={{ maxWidth: 170 }}>
          <Tooltip title={cityPostal} placement="top-start">
            <Typography variant="body2" color="text.secondary" noWrap>
              {cityPostal}
            </Typography>
          </Tooltip>
        </TableCell>

        {/* Manifest Summary (Popover trigger) */}
        <TableCell sx={{ maxWidth: 230 }}>
          <Tooltip title="Click to preview parcel items" placement="top-start">
            <Box
              component="button"
              type="button"
              onClick={(e) => onOpenPopover(e, shipment)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.75,
                width: "100%",
                px: 0.5,
                py: 0.25,
                border: 0,
                borderRadius: 1,
                background: "none",
                color: "text.primary",
                cursor: "pointer",
                textAlign: "left",
                fontFamily: "inherit",
                "&:hover": {
                  color: "primary.light",
                },
              }}
            >
              <ReceiptLongOutlinedIcon
                sx={{ fontSize: 16, color: "primary.main", flexShrink: 0 }}
              />
              <Typography variant="body2" noWrap sx={{ minWidth: 0 }}>
                {manifestSummary}
              </Typography>
            </Box>
          </Tooltip>
        </TableCell>

        {/* COD Total */}
        <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
          <Typography
            variant="body2"
            color="primary.light"
            sx={{ fontWeight: 600 }}
          >
            ${shipment.codTotal.toFixed(2)}
          </Typography>
        </TableCell>

        {/* Inline Priority Select */}
        <TableCell>
          <Select
            size="small"
            value={shipment.priority}
            aria-label={`Priority for ${shipment.trackingId}`}
            onChange={(e) =>
              onPriorityChange(
                shipment.trackingId,
                e.target.value as ShipmentPriority
              )
            }
            sx={{
              minWidth: 118,
              fontSize: "0.875rem",
              color: getPriorityTextColor(shipment.priority),
            }}
          >
            {PRIORITIES.map((priority) => (
              <MenuItem key={priority} value={priority}>
                {priority}
              </MenuItem>
            ))}
          </Select>
        </TableCell>

        {/* Inline Status Select */}
        <TableCell>
          <Select
            size="small"
            value={shipment.status}
            aria-label={`Status for ${shipment.trackingId}`}
            onChange={(e) =>
              onStatusChange(
                shipment.trackingId,
                e.target.value as ShipmentStatus
              )
            }
            sx={{
              minWidth: 160,
              fontSize: "0.875rem",
              color: getStatusTextColor(shipment.status),
            }}
          >
            {STATUSES.map((statusOption) => (
              <MenuItem key={statusOption} value={statusOption}>
                {statusOption}
              </MenuItem>
            ))}
          </Select>
        </TableCell>

        {/* Pinned Right: Actions */}
        <TableCell
          className="sticky-body-cell"
          align="right"
          sx={{
            position: "sticky",
            right: 0,
            zIndex: 2,
            bgcolor: forestGoldColors.cardSurface,
            borderLeft: `1px solid ${forestGoldColors.border}`,
            whiteSpace: "nowrap",
          }}
        >
          <Button
            size="small"
            variant={expanded ? "contained" : "outlined"}
            color={expanded ? "primary" : "inherit"}
            onClick={() => onToggleExpand(shipment.trackingId)}
            endIcon={
              expanded ? (
                <ExpandLessRoundedIcon fontSize="small" />
              ) : (
                <ExpandMoreRoundedIcon fontSize="small" />
              )
            }
          >
            View Cart
          </Button>
        </TableCell>
      </TableRow>

      {/* Expandable Nested Manifest Row */}
      <TableRow>
        <TableCell
          colSpan={10}
          sx={{
            p: 0,
            borderBottom: expanded
              ? `1px solid ${forestGoldColors.border}`
              : 0,
            bgcolor: forestGoldColors.background,
          }}
        >
          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <Box sx={{ p: 2.5 }}>
              <Stack spacing={1.5}>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1}
                  sx={{
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                  }}
                >
                  <Typography variant="subtitle2" color="primary.light">
                    Parcel Manifest — {shipment.trackingId} (
                    {shipment.recipient.fullName})
                  </Typography>
                  {shipment.status === "Failed" && shipment.driverNote && (
                    <Typography variant="body2" color="error.main">
                      Failure Note: {shipment.driverNote}
                    </Typography>
                  )}
                </Stack>

                <TableContainer
                  sx={{
                    bgcolor: forestGoldColors.insetSurface,
                    borderRadius: 2,
                  }}
                >
                  <Table
                    size="small"
                    aria-label={`Nested manifest for ${shipment.trackingId}`}
                  >
                    <TableHead>
                      <TableRow>
                        <TableCell>Product Title</TableCell>
                        <TableCell align="right">Qty</TableCell>
                        <TableCell align="right">Unit Price</TableCell>
                        <TableCell align="right">Subtotal</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {shipment.products.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>{item.title}</TableCell>
                          <TableCell align="right">{item.quantity}</TableCell>
                          <TableCell align="right">
                            ${item.price.toFixed(2)}
                          </TableCell>
                          <TableCell align="right">
                            ${item.subtotal.toFixed(2)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}
