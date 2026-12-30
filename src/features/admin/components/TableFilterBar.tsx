"use client";

import {
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ClearRoundedIcon from "@mui/icons-material/ClearRounded";
import FilterAltOffRoundedIcon from "@mui/icons-material/FilterAltOffRounded";
import type {
  ShipmentPriority,
  ShipmentStatus,
  ShipmentTableFilters,
} from "@/features/shipments/types/shipment.types";

interface TableFilterBarProps {
  filters: ShipmentTableFilters;
  cities: string[];
  filteredCount: number;
  totalCount: number;
  onChange: (next: ShipmentTableFilters) => void;
  onClear: () => void;
}

const STATUS_OPTIONS: Array<"All" | ShipmentStatus> = [
  "All",
  "Unassigned",
  "Out for Delivery",
  "Delivered",
  "Failed",
];

const PRIORITY_OPTIONS: Array<"All" | ShipmentPriority> = [
  "All",
  "Standard",
  "Express",
  "Fragile",
];

export function TableFilterBar({
  filters,
  cities,
  filteredCount,
  totalCount,
  onChange,
  onClear,
}: TableFilterBarProps) {
  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.status !== "All" ||
    filters.priority !== "All" ||
    filters.city !== "All";

  return (
    <Stack spacing={1.5}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={1.5}
        sx={{ alignItems: { xs: "stretch", md: "center" } }}
      >
        <TextField
          size="small"
          placeholder="Search by Tracking ID or Recipient..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          sx={{ flex: 1, minWidth: { xs: "100%", md: 240 } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon
                    fontSize="small"
                    sx={{ color: "text.secondary" }}
                  />
                </InputAdornment>
              ),
              endAdornment: filters.search ? (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    aria-label="Clear table search"
                    onClick={() => onChange({ ...filters, search: "" })}
                  >
                    <ClearRoundedIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
        />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{ alignItems: { xs: "stretch", sm: "center" } }}
        >
          <FormControl size="small" sx={{ minWidth: 155 }}>
            <InputLabel id="filter-status-label">Status</InputLabel>
            <Select
              labelId="filter-status-label"
              label="Status"
              value={filters.status}
              onChange={(e) =>
                onChange({
                  ...filters,
                  status: e.target.value as "All" | ShipmentStatus,
                })
              }
            >
              {STATUS_OPTIONS.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 135 }}>
            <InputLabel id="filter-priority-label">Priority</InputLabel>
            <Select
              labelId="filter-priority-label"
              label="Priority"
              value={filters.priority}
              onChange={(e) =>
                onChange({
                  ...filters,
                  priority: e.target.value as "All" | ShipmentPriority,
                })
              }
            >
              {PRIORITY_OPTIONS.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 155 }}>
            <InputLabel id="filter-city-label">City</InputLabel>
            <Select
              labelId="filter-city-label"
              label="City"
              value={filters.city}
              onChange={(e) => onChange({ ...filters, city: e.target.value })}
            >
              <MenuItem value="All">All</MenuItem>
              {cities.map((city) => (
                <MenuItem key={city} value={city}>
                  {city}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {hasActiveFilters && (
            <Button
              size="small"
              variant="text"
              startIcon={<FilterAltOffRoundedIcon fontSize="small" />}
              onClick={onClear}
              sx={{ flexShrink: 0 }}
            >
              Clear
            </Button>
          )}
        </Stack>
      </Stack>

      <Typography variant="caption" color="text.secondary">
        Showing {filteredCount} of {totalCount} shipments
      </Typography>
    </Stack>
  );
}
