"use client";

import { motion, AnimatePresence } from "framer-motion";
import { IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import LinkOffIcon from "@mui/icons-material/LinkOff";
import { subscriberReact } from "../animations/animations";
import type { Subscriber } from "../logic/useObserver";

type Props = {
  subscriber: Subscriber;
  index: number;
  isNotifying: boolean;
  isDisconnecting: boolean;
  onRemove: (id: string) => void;
};

export default function SubscriberCard({ subscriber, index, isNotifying, isDisconnecting, onRemove }: Props) {
  const anim = subscriberReact(index);

  return (
    <motion.div
      animate={
        isDisconnecting
          ? { opacity: [1, 0.4, 0.6, 0.3], x: [0, -6, 6, -4, 0], filter: ["saturate(1)", "saturate(0)"] }
          : isNotifying
          ? anim.animate
          : {}
      }
      transition={
        isDisconnecting
          ? { duration: 0.7, ease: "easeInOut" }
          : anim.transition
      }
      whileHover={isDisconnecting ? {} : { scale: 1.06 }}
      style={{
        padding: "14px 18px",
        borderRadius: 16,
        background: isDisconnecting
          ? "linear-gradient(135deg, #1a1a2e, #16213e)"
          : "linear-gradient(135deg, #1e1b4b, #2e1065)",
        border: isDisconnecting ? "1.5px dashed #ffffff22" : "1.5px solid #6366f155",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        minWidth: 160,
        boxShadow: isDisconnecting ? "none" : "0 4px 16px #0005",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Disconnecting: animated slash line across the card */}
      <AnimatePresence>
        {isDisconnecting && (
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              width: "100%",
              height: 1.5,
              background: "linear-gradient(90deg, transparent, #ef444488, #ef4444, #ef444488, transparent)",
              transformOrigin: "left center",
              pointerEvents: "none",
            }}
          />
        )}
      </AnimatePresence>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {/* Status dot */}
        <motion.div
          animate={
            isDisconnecting
              ? { backgroundColor: ["#a855f7", "#ef4444", "#555"], boxShadow: ["0 0 8px #a855f7", "0 0 12px #ef4444", "0 0 0px transparent"] }
              : {}
          }
          transition={{ duration: 0.5 }}
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: isDisconnecting ? "#555" : "linear-gradient(135deg, #a855f7, #ec4899)",
            boxShadow: isDisconnecting ? "none" : "0 0 8px #a855f7",
          }}
        />
        <span
          style={{
            color: isDisconnecting ? "#ffffff44" : "#e2e8f0",
            fontWeight: 600,
            fontSize: 13,
            transition: "color 0.3s",
          }}
        >
          {subscriber.name}
        </span>
      </div>

      {/* Icon: show LinkOff when disconnecting, Close otherwise */}
      <AnimatePresence mode="wait">
        {isDisconnecting ? (
          <motion.div
            key="linkoff"
            initial={{ opacity: 0, rotate: -20, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <LinkOffIcon sx={{ fontSize: 16, color: "#ef4444" }} />
          </motion.div>
        ) : (
          <motion.div key="close" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <IconButton
              size="small"
              onClick={() => onRemove(subscriber.id)}
              sx={{ color: "#6366f1", "&:hover": { color: "#ec4899" }, p: 0.5 }}
            >
              <CloseIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
