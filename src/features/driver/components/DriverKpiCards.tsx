"use client";

import {
  Box,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import type { DriverKpis } from "@/features/shipments/types/shipment.types";
import { forestGoldColors } from "@/theme";
import { AnimatedNumber } from "./AnimatedNumber";

interface DriverKpiCardsProps {
  kpis: DriverKpis;
  loading: boolean;
}

export function DriverKpiCards({ kpis, loading }: DriverKpiCardsProps) {
  const progressPercent =
    kpis.assignedStopsCount > 0
      ? Math.round(
          (kpis.completedDeliveriesCount / kpis.assignedStopsCount) * 100
        )
      : 0;

  if (loading) {
    return (
      <Stack spacing={2}>
        <Grid container spacing={2}>
          {[0, 1, 2].map((item) => (
            <Grid key={item} size={{ xs: 12, sm: 4 }}>
              <Card>
                <CardContent>
                  <Skeleton variant="text" width="55%" height={22} />
                  <Skeleton variant="text" width="40%" height={48} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Skeleton variant="rounded" height={10} />
      </Stack>
    );
  }

  return (
    <Stack spacing={2}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: forestGoldColors.infoTint,
                    color: "info.main",
                  }}
                >
                  <LocalShippingRoundedIcon fontSize="small" />
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Assigned Stops
                  </Typography>
                  <Typography variant="h2" color="primary.light">
                    <AnimatedNumber value={kpis.assignedStopsCount} />
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: forestGoldColors.successTint,
                    color: "success.main",
                  }}
                >
                  <CheckCircleRoundedIcon fontSize="small" />
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Completed Deliveries
                  </Typography>
                  <Typography variant="h2" color="success.main">
                    <AnimatedNumber value={kpis.completedDeliveriesCount} />
                    <Typography
                      component="span"
                      variant="h5"
                      color="text.secondary"
                      sx={{ ml: 0.75 }}
                    >
                      / {kpis.assignedStopsCount}
                    </Typography>
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: forestGoldColors.goldTint,
                    color: "primary.main",
                  }}
                >
                  <PaymentsRoundedIcon fontSize="small" />
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Remaining COD Cash
                  </Typography>
                  <Typography variant="h2" color="primary.light">
                    <AnimatedNumber
                      value={kpis.remainingCodTotal}
                      decimals={2}
                      prefix="$"
                    />
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card>
        <CardContent sx={{ py: 1.75, "&:last-child": { pb: 1.75 } }}>
          <Stack spacing={1}>
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", alignItems: "center" }}
            >
              <Typography variant="body2" color="text.secondary">
                Route Completion Progress
              </Typography>
              <Typography
                variant="body2"
                color="primary.light"
                sx={{ fontWeight: 600 }}
              >
                {progressPercent}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={progressPercent}
              sx={{
                height: 8,
                borderRadius: 9999,
                bgcolor: forestGoldColors.insetSurface,
                "& .MuiLinearProgress-bar": {
                  borderRadius: 9999,
                  bgcolor:
                    progressPercent === 100
                      ? forestGoldColors.success
                      : forestGoldColors.gold,
                },
              }}
            />
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}
