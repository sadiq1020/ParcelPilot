"use client";

import Link from "next/link";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Stack,
  Typography,
} from "@mui/material";

export default function AdminPage() {
  return (
    <Box component="main" sx={{ minHeight: "100vh", py: 4 }}>
      <Container maxWidth="xl">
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
                label="Dispatch Manager"
                color="primary"
                size="small"
                sx={{ alignSelf: "flex-start" }}
              />
              <Typography variant="h2">Dispatch Console</Typography>
            </Stack>

            <Button component={Link} href="/login" variant="outlined">
              Back to Login
            </Button>
          </Stack>

          <Card>
            <CardContent>
              <Typography variant="body1" color="text.secondary">
                Dispatch board and master shipment table placeholder. Ready for
                Redux store and DummyJSON seeding in upcoming steps.
              </Typography>
            </CardContent>
          </Card>
        </Stack>
      </Container>
    </Box>
  );
}
