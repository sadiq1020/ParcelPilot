"use client";

import { useState } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectShipmentsStatus } from "@/features/shipments/logic/shipments.selectors";
import {
  resetDemoData,
  seedShipments,
} from "@/features/shipments/logic/shipments.slice";
import { AdminSidebar, type AdminSection } from "./AdminSidebar";
import { DispatchBoard } from "./DispatchBoard";
import { MasterShipmentTable } from "./MasterShipmentTable";
import { ResetDemoDialog } from "./ResetDemoDialog";

export function AdminConsoleView() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectShipmentsStatus);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<AdminSection>("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleConfirmReset = () => {
    setResetDialogOpen(false);
    dispatch(resetDemoData());
    void dispatch(seedShipments());
  };

  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ minWidth: 0 }}>
      <AdminSidebar
        activeSection={activeSection}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        onSelectSection={setActiveSection}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Stack spacing={3.5} sx={{ minWidth: 0 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
            }}
          >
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
                Dispatch Console
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ pl: 2 }}>
                Assign unassigned parcels to the active driver queue, reorder
                stops, and monitor live last-mile execution.
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1.25} sx={{ flexShrink: 0 }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<MenuRoundedIcon fontSize="small" />}
                onClick={() => setMobileMenuOpen(true)}
                sx={{ display: { xs: "inline-flex", md: "none" } }}
              >
                Views
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<RestartAltRoundedIcon fontSize="small" />}
                onClick={() => setResetDialogOpen(true)}
                disabled={status === "loading"}
              >
                Reset Demo Data
              </Button>
            </Stack>
          </Stack>

          {(activeSection === "overview" || activeSection === "board") && (
            <DispatchBoard />
          )}

          {(activeSection === "overview" || activeSection === "table") && (
            <MasterShipmentTable />
          )}
        </Stack>
      </Box>

      <ResetDemoDialog
        open={resetDialogOpen}
        onClose={() => setResetDialogOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </Stack>
  );
}
