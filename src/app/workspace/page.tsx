import { Box, Container } from "@mui/material";
import { AppHeader } from "@/components/AppHeader";
import { RouteGuard } from "@/features/auth/components/RouteGuard";
import { DriverWorkspaceView } from "@/features/driver/components/DriverWorkspaceView";

export default function WorkspacePage() {
  return (
    <RouteGuard mode="protected" allowedRole="user">
      <AppHeader />
      <Box component="main" sx={{ minHeight: "calc(100vh - 68px)", py: 4 }}>
        <Container maxWidth="lg">
          <DriverWorkspaceView />
        </Container>
      </Box>
    </RouteGuard>
  );
}
