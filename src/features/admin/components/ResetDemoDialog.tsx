"use client";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

interface ResetDemoDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function ResetDemoDialog({
  open,
  onClose,
  onConfirm,
}: ResetDemoDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      aria-labelledby="reset-demo-dialog-title"
    >
      <DialogTitle id="reset-demo-dialog-title">
        Reset Demo Shipments?
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary">
          This will clear your saved route assignments, statuses, and failure
          notes from local storage and re-seed fresh demo parcels from
          DummyJSON.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button type="button" variant="text" onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="button"
          variant="contained"
          color="primary"
          onClick={onConfirm}
        >
          Reset Data
        </Button>
      </DialogActions>
    </Dialog>
  );
}
