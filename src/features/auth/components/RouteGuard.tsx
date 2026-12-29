"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import { useAuth } from "../hooks/useAuth";
import { getDefaultRouteForRole } from "../logic/auth.logic";
import type { UserRole } from "../types/auth.types";

interface RouteGuardProps {
  mode: "protected" | "guest";
  allowedRole?: UserRole;
  children: ReactNode;
}

export function RouteGuard({ mode, allowedRole, children }: RouteGuardProps) {
  const router = useRouter();
  const { user, role, loading } = useAuth();

  const isAuthorized =
    mode === "guest"
      ? !loading && !user
      : !loading &&
        Boolean(user) &&
        Boolean(role) &&
        (!allowedRole || role === allowedRole);

  useEffect(() => {
    if (loading) return;

    if (mode === "guest") {
      if (user && role) {
        router.replace(getDefaultRouteForRole(role));
      }
      return;
    }

    if (!user || !role) {
      router.replace("/login");
      return;
    }

    if (allowedRole && role !== allowedRole) {
      router.replace(getDefaultRouteForRole(role));
    }
  }, [loading, mode, allowedRole, user, role, router]);

  if (!isAuthorized) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <CircularProgress size={32} color="primary" />
          <Typography variant="body2" color="text.secondary">
            {loading ? "Verifying session..." : "Redirecting..."}
          </Typography>
        </Stack>
      </Box>
    );
  }

  return <>{children}</>;
}
