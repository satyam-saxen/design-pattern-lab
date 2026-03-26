"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Box, Button, Typography } from "@mui/material";
import Publisher from "./components/Publisher";
import SubscriberCard from "./components/Subscriber";
import { useObserver } from "./logic/useObserver";
import { signalDot } from "./animations/animations";

export default function ObserverScene() {
  const { subscribers, isNotifying, lastPayload, disconnectingIds, addSubscriber, removeSubscriber, notifySubscribers } =
    useObserver();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at 50% 0%, #1e1b4b 0%, #0a0a14 60%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
        p: 4,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient background orbs */}
      <div style={{ position: "absolute", top: "10%", left: "15%", width: 300, height: 300, borderRadius: "50%", background: "#6366f108", filter: "blur(80px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "15%", width: 250, height: 250, borderRadius: "50%", background: "#a855f708", filter: "blur(80px)", pointerEvents: "none" }} />

      {/* Title */}
      <div style={{ textAlign: "center" }}>
        <Typography variant="h4" sx={{ color: "white", fontWeight: 800, letterSpacing: -0.5 }}>
          Observer Pattern
        </Typography>
        <Typography sx={{ color: "#6366f1", fontSize: 13, mt: 0.5 }}>
          A mini simulation — watch the signal flow
        </Typography>
      </div>

      {/* Publisher */}
      <Publisher onTrigger={notifySubscribers} isNotifying={isNotifying} />

      {/* Signal + feedback */}
      <Box sx={{ width: "100%", maxWidth: 560, height: 32, position: "relative", display: "flex", alignItems: "center" }}>
        {/* Track line */}
        <div style={{ position: "absolute", width: "100%", height: 1, background: "linear-gradient(90deg, transparent, #6366f133, transparent)" }} />

        <AnimatePresence>
          {isNotifying && subscribers.length > 0 && (
            <motion.div
              key="signal"
              initial={signalDot.initial}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1.2, 1, 0.4], x: ["0%", "100%"] }}
              transition={signalDot.transition}
              style={{
                position: "absolute",
                left: 0,
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "radial-gradient(circle, #facc15, #f97316)",
                boxShadow: "0 0 16px #facc15",
              }}
            />
          )}
        </AnimatePresence>

        {/* Feedback toast */}
        <AnimatePresence>
          {isNotifying && lastPayload && (
            <motion.div
              key="toast"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              style={{
                position: "absolute",
                right: 0,
                background: "#6366f122",
                border: "1px solid #6366f144",
                borderRadius: 8,
                padding: "4px 12px",
                color: "#a5b4fc",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              ✦ Event emitted
            </motion.div>
          )}
        </AnimatePresence>
      </Box>

      {/* Subscribers */}
      <Box display="flex" flexWrap="wrap" gap={2} justifyContent="center" sx={{ maxWidth: 700 }}>
        <AnimatePresence>
          {subscribers.map((sub, i) => (
            <motion.div
              key={sub.id}
              initial={{ opacity: 0, scale: 0.7, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <SubscriberCard
                subscriber={sub}
                index={i}
                isNotifying={isNotifying && !disconnectingIds.has(sub.id)}
                isDisconnecting={disconnectingIds.has(sub.id)}
                onRemove={removeSubscriber}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {subscribers.length === 0 && (
          <Typography sx={{ color: "#ffffff33", fontSize: 13, fontStyle: "italic" }}>
            No subscribers yet — add one below
          </Typography>
        )}
      </Box>

      {/* Add subscriber */}
      <Button
        variant="outlined"
        onClick={addSubscriber}
        sx={{
          color: "#a5b4fc",
          borderColor: "#6366f155",
          borderRadius: 3,
          fontWeight: 700,
          textTransform: "none",
          fontSize: 14,
          px: 3,
          "&:hover": { borderColor: "#a855f7", color: "#e879f9", transform: "scale(1.04)", background: "#a855f708" },
          transition: "transform 0.15s, border-color 0.15s, color 0.15s",
        }}
      >
        + Add Subscriber
      </Button>
    </Box>
  );
}
