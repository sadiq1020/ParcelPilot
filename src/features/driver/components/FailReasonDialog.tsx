"use client";

import { useState, type FormEvent } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

interface FailReasonDialogProps {
  open: boolean;
  trackingId: string | null;
  recipientName: string | null;
  onClose: () => void;
  onConfirm: (trackingId: string, reason: string) => void;
}

export function FailReasonDialog({
  open,
  trackingId,
  recipientName,
  onClose,
  onConfirm,
}: FailReasonDialogProps) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleClose = () => {
    setReason("");
    setError(null);
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = reason.trim();
    if (!trimmed) {
      setError("Please enter a failure reason before saving.");
      return;
    }
    if (!trackingId) return;

    onConfirm(trackingId, trimmed);
    setReason("");
    setError(null);
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
      aria-labelledby="fail-reason-dialog-title"
    >
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle id="fail-reason-dialog-title">
          Report Failed Delivery ({trackingId ?? ""})
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {recipientName && (
              <Typography variant="body2" color="text.secondary">
                Recipient: {recipientName}
              </Typography>
            )}
            <TextField
              autoFocus
              label="Failure reason"
              placeholder="e.g., Customer unavailable, gate locked..."
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                if (error) setError(null);
              }}
              error={Boolean(error)}
              helperText={error}
              multiline
              minRows={3}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button type="button" variant="text" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" color="error">
            Save Failure Note
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
