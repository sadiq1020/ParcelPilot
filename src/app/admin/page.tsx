import { Box, Container, Stack, Typography } from "@mui/material";
import { AppHeader } from "@/components/AppHeader";
import { RouteGuard } from "@/features/auth/components/RouteGuard";
import { ShipmentsSeedStatus } from "@/features/shipments/components/ShipmentsSeedStatus";

export default function AdminPage() {
  return (
    <RouteGuard mode="protected" allowedRole="admin">
      <AppHeader />
      <Box component="main" sx={{ minHeight: "calc(100vh - 68px)", py: 4 }}>
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <Typography variant="h2">Dispatch Console</Typography>
            <ShipmentsSeedStatus />
          </Stack>
        </Container>
      </Box>
    </RouteGuard>
  );
}
