"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AppBar,
  Box,
  Button,
  Chip,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import { motion } from "motion/react";
import { useAuth } from "@/features/auth/hooks/useAuth";

export function AppHeader() {
  const router = useRouter();
  const { user, role, logout } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await logout();
      router.replace("/login");
    } finally {
      setSigningOut(false);
    }
  };

  const roleLabel =
    role === "admin" ? "Admin · Dispatch Manager" : "Driver · Delivery Route";

  return (
    <AppBar position="sticky">
      <Toolbar
        sx={{
          justifyContent: "space-between",
          gap: 2,
          minHeight: { xs: 64, sm: 68 },
          px: { xs: 2, sm: 3 },
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            <LocalShippingRoundedIcon fontSize="small" />
          </Box>
          <Typography
            variant="h3"
            component="span"
            color="primary.main"
            sx={{ lineHeight: 1 }}
          >
            ParcelPilot
          </Typography>
          {role && (
            <Chip
              label={roleLabel}
              color={role === "admin" ? "primary" : "info"}
              size="small"
              sx={{ display: { xs: "none", sm: "inline-flex" } }}
            />
          )}
        </Stack>

        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          {user?.email && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ display: { xs: "none", md: "block" } }}
            >
              {user.email}
            </Typography>
          )}
          <motion.div whileTap={{ scale: 0.97 }}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<LogoutRoundedIcon fontSize="small" />}
              onClick={handleLogout}
              disabled={signingOut}
            >
              {signingOut ? "Signing out..." : "Logout"}
            </Button>
          </motion.div>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
