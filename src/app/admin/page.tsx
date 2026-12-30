import { Box, Container } from "@mui/material";
import { AppHeader } from "@/components/AppHeader";
import { RouteGuard } from "@/features/auth/components/RouteGuard";
import { AdminConsoleView } from "@/features/admin/components/AdminConsoleView";

export default function AdminPage() {
  return (
    <RouteGuard mode="protected" allowedRole="admin">
      <AppHeader />
      <Box component="main" sx={{ minHeight: "calc(100vh - 68px)", py: 4 }}>
        <Container maxWidth="xl">
          <AdminConsoleView />
        </Container>
      </Box>
    </RouteGuard>
  );
}
