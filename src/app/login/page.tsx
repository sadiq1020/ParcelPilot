"use client";

import Link from "next/link";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import { forestGoldShadows } from "@/theme";

export default function LoginPage() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 6,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 460,
          boxShadow: forestGoldShadows.loginCardGlow,
        }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
          <Stack spacing={3}>
            <Stack spacing={1}>
              <Chip
                label="Last-Mile Dispatch"
                color="primary"
                size="small"
                sx={{ alignSelf: "flex-start" }}
              />
              <Typography variant="h1" color="primary.main">
                ParcelPilot
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Sign-in placeholder. Authentication will be wired in the next
                step.
              </Typography>
            </Stack>

            <Stack
              direction="row"
              spacing={1.5}
              useFlexGap
              sx={{ flexWrap: "wrap" }}
            >
              <Button
                component={Link}
                href="/workspace"
                variant="contained"
                color="primary"
              >
                Driver Workspace
              </Button>
              <Button
                component={Link}
                href="/admin"
                variant="outlined"
                color="primary"
              >
                Admin Console
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
