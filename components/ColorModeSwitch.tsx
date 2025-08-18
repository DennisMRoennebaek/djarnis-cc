"use client";
import { Switch, FormControlLabel } from "@mui/material";

export default function ColorModeSwitch({ onToggle, checked }: { onToggle: () => void; checked: boolean }) {
  return (
    <FormControlLabel
      control={<Switch checked={checked} onChange={onToggle} />}
      label={checked ? "Dark Mode" : "Light Mode"}
    />
  );
}
