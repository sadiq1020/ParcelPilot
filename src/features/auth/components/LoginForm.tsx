"use client";

import { useState, type FormEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import DirectionsCarRoundedIcon from "@mui/icons-material/DirectionsCarRounded";
import { AnimatePresence, motion } from "motion/react";
import { forestGoldShadows } from "@/theme";
import { useAuth } from "../hooks/useAuth";
import { getDemoCredentials, validateLoginFields } from "../logic/auth.logic";
import type { UserRole } from "../types/auth.types";

export function LoginForm() {
  const { loginWithEmail, authError, clearAuthError } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    emailError: string | null;
    passwordError: string | null;
  }>({ emailError: null, passwordError: null });

  const handleFillDemo = async (targetRole: UserRole) => {
    const creds = getDemoCredentials(targetRole);
    setEmail(creds.email);
    setPassword(creds.password);
    clearAuthError();

    const validation = validateLoginFields(creds.email, creds.password);
    setFieldErrors(validation);
    if (validation.emailError || validation.passwordError) {
      return;
    }

    setSubmitting(true);
    try {
      await loginWithEmail(creds.email, creds.password);
    } catch {
      // Error state is handled in AuthProvider via authError
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearAuthError();

    const validation = validateLoginFields(email, password);
    setFieldErrors(validation);
    if (validation.emailError || validation.passwordError) {
      return;
    }

    setSubmitting(true);
    try {
      await loginWithEmail(email, password);
    } catch {
      // Error state is handled in AuthProvider via authError
    } finally {
      setSubmitting(false);
    }
  };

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
          <Stack spacing={3.5}>
            <Stack spacing={1.25}>
              <Stack
                direction="row"
                spacing={1.25}
                sx={{ alignItems: "center" }}
              >
                <Box
                  sx={{
                    width: 38,
                    height: 38,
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
                <Chip
                  label="Route Dispatch Console"
                  color="primary"
                  size="small"
                />
              </Stack>

              <Typography variant="h1" color="primary.main">
                ParcelPilot
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Sign in to manage last-mile parcel dispatch or execute your
                assigned delivery route.
              </Typography>
            </Stack>

            <AnimatePresence initial={false}>
              {authError && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <Alert severity="error" onClose={clearAuthError}>
                    {authError}
                  </Alert>
                </motion.div>
              )}
            </AnimatePresence>

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack spacing={2.5}>
                <TextField
                  label="Email address"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.emailError) {
                      setFieldErrors((prev) => ({ ...prev, emailError: null }));
                    }
                  }}
                  error={Boolean(fieldErrors.emailError)}
                  helperText={fieldErrors.emailError}
                  disabled={submitting}
                  fullWidth
                  autoComplete="email"
                  placeholder="admin@dispatch.demo"
                />

                <TextField
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.passwordError) {
                      setFieldErrors((prev) => ({
                        ...prev,
                        passwordError: null,
                      }));
                    }
                  }}
                  error={Boolean(fieldErrors.passwordError)}
                  helperText={fieldErrors.passwordError}
                  disabled={submitting}
                  fullWidth
                  autoComplete="current-password"
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            onClick={() => setShowPassword((prev) => !prev)}
                            edge="end"
                            size="small"
                          >
                            {showPassword ? (
                              <VisibilityOffRoundedIcon fontSize="small" />
                            ) : (
                              <VisibilityRoundedIcon fontSize="small" />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <motion.div whileTap={{ scale: 0.99 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    fullWidth
                    disabled={submitting}
                    startIcon={
                      submitting ? (
                        <CircularProgress size={18} color="inherit" />
                      ) : undefined
                    }
                  >
                    {submitting ? "Signing in..." : "Sign in"}
                  </Button>
                </motion.div>
              </Stack>
            </Box>

            <Divider>
              <Typography variant="caption" color="text.secondary">
                Quick demo sign-in
              </Typography>
            </Divider>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{ width: "100%" }}
            >
              <motion.div style={{ flex: 1 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="button"
                  variant="outlined"
                  fullWidth
                  disabled={submitting}
                  startIcon={<AdminPanelSettingsRoundedIcon fontSize="small" />}
                  onClick={() => handleFillDemo("admin")}
                >
                  Admin Demo
                </Button>
              </motion.div>
              <motion.div style={{ flex: 1 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="button"
                  variant="outlined"
                  fullWidth
                  disabled={submitting}
                  startIcon={<DirectionsCarRoundedIcon fontSize="small" />}
                  onClick={() => handleFillDemo("user")}
                >
                  Driver Demo
                </Button>
              </motion.div>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
