"use client";

import { useMemo } from "react";
import {
  Box,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import DashboardCustomizeRoundedIcon from "@mui/icons-material/DashboardCustomizeRounded";
import ViewColumnRoundedIcon from "@mui/icons-material/ViewColumnRounded";
import TableChartRoundedIcon from "@mui/icons-material/TableChartRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { useAppSelector } from "@/store/hooks";
import { selectAllShipments } from "@/features/shipments/logic/shipments.selectors";
import { forestGoldColors } from "@/theme";

export type AdminSection = "overview" | "board" | "table";

interface AdminSidebarProps {
  activeSection: AdminSection;
  collapsed: boolean;
  mobileOpen: boolean;
  onSelectSection: (section: AdminSection) => void;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: AdminSection;
  label: string;
  icon: typeof DashboardCustomizeRoundedIcon;
}> = [
  { id: "overview", label: "Overview", icon: DashboardCustomizeRoundedIcon },
  { id: "board", label: "Dispatch Board", icon: ViewColumnRoundedIcon },
  { id: "table", label: "Master Table", icon: TableChartRoundedIcon },
];

export function AdminSidebar({
  activeSection,
  collapsed,
  mobileOpen,
  onSelectSection,
  onToggleCollapse,
  onCloseMobile,
}: AdminSidebarProps) {
  const shipments = useAppSelector(selectAllShipments);

  const counts = useMemo(() => {
    let unassigned = 0;
    let outForDelivery = 0;
    let delivered = 0;
    let failed = 0;
    for (const s of shipments) {
      if (s.status === "Unassigned") unassigned += 1;
      else if (s.status === "Out for Delivery") outForDelivery += 1;
      else if (s.status === "Delivered") delivered += 1;
      else if (s.status === "Failed") failed += 1;
    }
    return { unassigned, outForDelivery, delivered, failed };
  }, [shipments]);

  const renderContent = (isCollapsed: boolean, isMobile: boolean) => (
    <Stack spacing={1.5} sx={{ p: 1.5, height: "100%" }}>
      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          justifyContent: isCollapsed ? "center" : "space-between",
          px: isCollapsed ? 0 : 1,
          minHeight: 36,
        }}
      >
        {!isCollapsed && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}
          >
            Console Views
          </Typography>
        )}
        {!isMobile && (
          <Tooltip title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}>
            <IconButton
              size="small"
              onClick={onToggleCollapse}
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCollapsed ? (
                <ChevronRightRoundedIcon fontSize="small" />
              ) : (
                <ChevronLeftRoundedIcon fontSize="small" />
              )}
            </IconButton>
          </Tooltip>
        )}
      </Stack>

      <List disablePadding sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const selected = activeSection === item.id;

          const button = (
            <ListItemButton
              key={item.id}
              selected={selected}
              onClick={() => {
                onSelectSection(item.id);
                if (isMobile) onCloseMobile();
              }}
              sx={{
                borderRadius: 2.5,
                px: isCollapsed ? 1.5 : 1.75,
                py: 1,
                justifyContent: isCollapsed ? "center" : "flex-start",
                border: `1px solid ${
                  selected ? forestGoldColors.gold : "transparent"
                }`,
                bgcolor: selected ? forestGoldColors.goldTint : "transparent",
                "&.Mui-selected": {
                  bgcolor: forestGoldColors.goldTint,
                  "&:hover": {
                    bgcolor: forestGoldColors.goldTint,
                  },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: isCollapsed ? 0 : 34,
                  color: selected ? "primary.light" : "text.secondary",
                }}
              >
                <Icon fontSize="small" />
              </ListItemIcon>
              {!isCollapsed && (
                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: {
                      variant: "body2",
                      sx: {
                        fontWeight: selected ? 600 : 500,
                        color: selected ? "primary.light" : "text.primary",
                      },
                    },
                  }}
                />
              )}
            </ListItemButton>
          );

          return isCollapsed ? (
            <Tooltip key={item.id} title={item.label} placement="right">
              {button}
            </Tooltip>
          ) : (
            button
          );
        })}
      </List>

      {!isCollapsed && (
        <>
          <Divider sx={{ my: 0.5 }} />
          <Stack spacing={1} sx={{ px: 1 }}>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              Live Status
            </Typography>
            <Stack spacing={0.75}>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="caption" color="text.secondary">
                  Unassigned
                </Typography>
                <Chip label={counts.unassigned} size="small" />
              </Stack>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="caption" color="text.secondary">
                  Out for Delivery
                </Typography>
                <Chip label={counts.outForDelivery} size="small" color="info" />
              </Stack>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="caption" color="text.secondary">
                  Delivered
                </Typography>
                <Chip label={counts.delivered} size="small" color="success" />
              </Stack>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="caption" color="text.secondary">
                  Failed
                </Typography>
                <Chip label={counts.failed} size="small" color="error" />
              </Stack>
            </Stack>
          </Stack>
        </>
      )}
    </Stack>
  );

  return (
    <>
      {/* Desktop collapsible rail */}
      <Paper
        component="aside"
        sx={{
          display: { xs: "none", md: "block" },
          width: collapsed ? 68 : 228,
          flexShrink: 0,
          alignSelf: "flex-start",
          position: "sticky",
          top: 88,
          transition: "width 150ms ease",
          overflow: "hidden",
        }}
      >
        {renderContent(collapsed, false)}
      </Paper>

      {/* Mobile drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={onCloseMobile}
        sx={{ display: { xs: "block", md: "none" } }}
        slotProps={{
          paper: {
            sx: {
              width: 248,
              bgcolor: forestGoldColors.cardSurface,
              borderRight: `1px solid ${forestGoldColors.border}`,
              borderRadius: 0,
            },
          },
        }}
      >
        <Box sx={{ pt: 1 }}>{renderContent(false, true)}</Box>
      </Drawer>
    </>
  );
}
