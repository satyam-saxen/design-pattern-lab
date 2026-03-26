"use client";

import { motion } from "framer-motion";
import { Button } from "@mui/material";
import { publisherIdle, publisherPulse } from "../animations/animations";

type Props = {
  onTrigger: () => void;
  isNotifying: boolean;
};

export default function Publisher({ onTrigger, isNotifying }: Props) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
      <motion.div
        animate={isNotifying ? publisherPulse.animate : publisherIdle.animate}
        transition={isNotifying ? publisherPulse.transition : publisherIdle.transition}
        style={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #818cf8, #4f46e5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "default",
          userSelect: "none",
          boxShadow: "0 0 24px #6366f1aa",
        }}
      >
        <span style={{ color: "white", fontWeight: 800, fontSize: 13, letterSpacing: 0.5 }}>
          PUBLISHER
        </span>
      </motion.div>

      <Button
        variant="contained"
        onClick={onTrigger}
        sx={{
          background: "linear-gradient(135deg, #6366f1, #a855f7)",
          borderRadius: 3,
          fontWeight: 700,
          px: 3,
          textTransform: "none",
          fontSize: 15,
          boxShadow: "0 4px 20px #6366f155",
          "&:hover": { transform: "scale(1.05)", boxShadow: "0 6px 28px #a855f788" },
          transition: "transform 0.15s, box-shadow 0.15s",
        }}
      >
        ⚡ Trigger Event
      </Button>
    </div>
  );
}
