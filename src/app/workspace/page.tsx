import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { AppHeader } from "@/components/AppHeader";
import { RouteGuard } from "@/features/auth/components/RouteGuard";

export default function WorkspacePage() {
  return (
    <RouteGuard mode="protected" allowedRole="user">
      <AppHeader />
      <Box component="main" sx={{ minHeight: "calc(100vh - 68px)", py: 4 }}>
        <Container maxWidth="lg">
          <Stack spacing={3}>
            <Typography variant="h2">My Delivery Route</Typography>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Card>
                  <CardContent>
                    <Typography variant="body2" color="text.secondary">
                      Assigned Stops
                    </Typography>
                    <Typography variant="h2" color="primary.light">
                      0
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Card>
                  <CardContent>
                    <Typography variant="body2" color="text.secondary">
                      Completed Deliveries
                    </Typography>
                    <Typography variant="h2" color="success.main">
                      0
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Card>
                  <CardContent>
                    <Typography variant="body2" color="text.secondary">
                      Remaining COD Cash
                    </Typography>
                    <Typography variant="h2" color="primary.light">
                      $0.00
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Stack>
        </Container>
      </Box>
    </RouteGuard>
  );
}
