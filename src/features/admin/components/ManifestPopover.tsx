"use client";

import {
  Box,
  Divider,
  Popover,
  Stack,
  Typography,
} from "@mui/material";
import type { Shipment } from "@/features/shipments/types/shipment.types";
import { forestGoldColors } from "@/theme";

interface ManifestPopoverProps {
  anchorEl: HTMLElement | null;
  shipment: Shipment | null;
  onClose: () => void;
}

export function ManifestPopover({
  anchorEl,
  shipment,
  onClose,
}: ManifestPopoverProps) {
  const open = Boolean(anchorEl && shipment);

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      transformOrigin={{ vertical: "top", horizontal: "left" }}
      slotProps={{
        paper: {
          sx: {
            width: 340,
            maxWidth: "90vw",
            p: 2,
            bgcolor: forestGoldColors.cardSurface,
            border: `1px solid ${forestGoldColors.border}`,
          },
        },
      }}
    >
      {shipment && (
        <Stack spacing={1.25}>
          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", alignItems: "center" }}
          >
            <Typography variant="subtitle2" color="primary.light">
              {shipment.trackingId} Manifest
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {shipment.products.length} items
            </Typography>
          </Stack>

          <Divider />

          <Stack spacing={1} sx={{ maxHeight: 240, overflowY: "auto" }}>
            {shipment.products.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 1.5,
                }}
              >
                <Typography variant="body2" sx={{ flex: 1 }}>
                  {item.title} × {item.quantity}
                </Typography>
                <Typography
                  variant="body2"
                  color="primary.light"
                  sx={{ fontWeight: 600, flexShrink: 0 }}
                >
                  ${item.subtotal.toFixed(2)}
                </Typography>
              </Box>
            ))}
          </Stack>

          <Divider />

          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", alignItems: "center" }}
          >
            <Typography variant="body2" color="text.secondary">
              COD Total
            </Typography>
            <Typography
              variant="body2"
              color="primary.light"
              sx={{ fontWeight: 700 }}
            >
              ${shipment.codTotal.toFixed(2)}
            </Typography>
          </Stack>
        </Stack>
      )}
    </Popover>
  );
}
