import GiftIcon from "@mui/icons-material/CardGiftcard";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import StarIcon from "@mui/icons-material/Star";
import { motion, AnimatePresence } from "framer-motion";
import { Box } from "@mui/material";
import { useRef, useEffect } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";

export default function StampCard({ count }: { count: number }) {
  const prev = useRef(count);
  useEffect(() => {
    prev.current = count;
  }, [count]);

  const circles = Array.from({ length: 8 }, (_, i) => i);
  const justFilled = count - 1; // index ที่เพิ่งเติม
  const rewardBurst = prev.current === 7 && count === 0; // ครบ 8 แล้วรีเซ็ต

  return (
    <Box
      sx={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: "repeat(4, 80px)",
        gap: 2,
        justifyContent: "center",
      }}
    >
      {circles.map((i) => {
        const filled = i < count; // 0..7
        const isGift = i === 7;
        const highlight = i === justFilled && count > (prev.current ?? 0);

        return (
          <Box
            key={i}
            component={motion.div}
            initial={false}
            animate={highlight ? { scale: [1, 1.2, 0.96, 1] } : { scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              border: "3px solid",
              borderColor: filled ? "primary.main" : "divider",
              bgcolor: filled ? "primary.main" : "transparent",
              color: filled ? "primary.contrastText" : "text.secondary",
              position: "relative",
              overflow: "hidden",
              ...(isGift && filled
                ? {
                    background:
                      "linear-gradient(135deg, #F7D358 0%, #C9A227 50%, #FDE7A9 100%)",
                    color: "#5C4600",
                    borderColor: "#C9A227",
                    boxShadow:
                      "0 0 0 4px rgba(201,162,39,0.2) inset, 0 8px 24px rgba(201,162,39,0.3)",
                  }
                : {}),
            }}
          >
            <AnimatePresence initial={false}>
              {isGift ? (
                filled ? (
                  <motion.div
                    key="gift-filled"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <GiftIcon fontSize="large" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="gift"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <Icon icon="solar:gift-bold-duotone" color="#C9A227" width="50" height="50" />
                  </motion.div>
                )
              ) : filled ? (
                <motion.div
                  key={`filled-${i}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  ✓
                </motion.div>
              ) : (
                <motion.div
                  key={`empty-${i}`}
                  initial={{ opacity: 0.5 }}
                  animate={{ opacity: 1 }}
                >
                  ○
                </motion.div>
              )}
            </AnimatePresence>
          </Box>
        );
      })}
      <AnimatePresence>
        {rewardBurst && (
          <Box
            component={motion.div}
            key="burst"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            sx={{
              position: "absolute",
              inset: -10,
              pointerEvents: "none",
              display: "grid",
              placeItems: "center",
            }}
          >
            <motion.div
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 1.4, opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              style={{
                width: 260,
                height: 260,
                borderRadius: "50%",
                border: "6px solid rgba(233,30,99,0.6)",
              }}
            />
            {[...Array(14)].map((_, idx) => (
              <motion.span
                key={idx}
                style={{ position: "absolute" }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0.2],
                  x: Math.cos((idx / 14) * Math.PI * 2) * 140,
                  y: Math.sin((idx / 14) * Math.PI * 2) * 140,
                  rotate: 180,
                }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              >
                <AutoAwesomeIcon
                  sx={{ color: idx % 2 ? "#E91E63" : "#C9A227" }}
                />
              </motion.span>
            ))}
            {[...Array(10)].map((_, idx) => (
              <motion.span
                key={`s-${idx}`}
                style={{ position: "absolute" }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 0.8, 0],
                  x: Math.cos((idx / 10) * Math.PI * 2) * 90,
                  y: Math.sin((idx / 10) * Math.PI * 2) * 90,
                }}
                transition={{ duration: 0.9, ease: "easeOut", delay: 0.05 }}
              >
                <StarIcon
                  sx={{ fontSize: 16, color: idx % 2 ? "#FFC107" : "#F48FB1" }}
                />
              </motion.span>
            ))}
          </Box>
        )}
      </AnimatePresence>
    </Box>
  );
}
