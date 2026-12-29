"use client";

import Link from "next/link";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export default function WorkspacePage() {
  return (
    <Box component="main" sx={{ minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">
        <Stack spacing={3}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
            }}
          >
            <Stack spacing={0.5}>
              <Chip
                label="Driver Workspace"
                color="info"
                size="small"
                sx={{ alignSelf: "flex-start" }}
              />
              <Typography variant="h2">My Delivery Route</Typography>
            </Stack>

            <Button component={Link} href="/login" variant="outlined">
              Back to Login
            </Button>
          </Stack>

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
  );
}
