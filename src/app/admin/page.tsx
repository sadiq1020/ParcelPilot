import {
  Box,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { AppHeader } from "@/components/AppHeader";
import { RouteGuard } from "@/features/auth/components/RouteGuard";

export default function AdminPage() {
  return (
    <RouteGuard mode="protected" allowedRole="admin">
      <AppHeader />
      <Box component="main" sx={{ minHeight: "calc(100vh - 68px)", py: 4 }}>
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <Typography variant="h2">Dispatch Console</Typography>

            <Card>
              <CardContent>
                <Typography variant="body1" color="text.secondary">
                  Dispatch board and master shipment table placeholder. Ready
                  for Redux store and DummyJSON seeding in upcoming steps.
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        </Container>
      </Box>
    </RouteGuard>
  );
}
