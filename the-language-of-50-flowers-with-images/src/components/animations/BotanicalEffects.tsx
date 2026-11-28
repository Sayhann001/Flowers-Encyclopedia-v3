"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  rotateEnd: number;
  color: string;
  opacity: number;
}

const PETALS: PetalSpec[] = [
  { id: 1, left: "7%", size: 15, duration: 15, delay: 0, driftX: 46, rotateEnd: 240, color: "#E9C5CB", opacity: 0.45 },
  { id: 2, left: "16%", size: 11, duration: 18, delay: 2.4, driftX: -35, rotateEnd: -190, color: "#F4DCE0", opacity: 0.5 },
  { id: 3, left: "27%", size: 17, duration: 16, delay: 5.1, driftX: 54, rotateEnd: 290, color: "#D6A3AD", opacity: 0.35 },
  { id: 4, left: "39%", size: 12, duration: 20, delay: 1.5, driftX: -48, rotateEnd: 170, color: "#DDD2EA", opacity: 0.4 },
  { id: 5, left: "53%", size: 14, duration: 17, delay: 3.8, driftX: 40, rotateEnd: -220, color: "#F7E7DF", opacity: 0.48 },
  { id: 6, left: "66%", size: 16, duration: 19, delay: 0.9, driftX: -52, rotateEnd: 260, color: "#E6B8C2", opacity: 0.38 },
  { id: 7, left: "78%", size: 11, duration: 14.5, delay: 4.5, driftX: 32, rotateEnd: -160, color: "#D5CADF", opacity: 0.42 },
  { id: 8, left: "89%", size: 15, duration: 18.5, delay: 2.1, driftX: -42, rotateEnd: 210, color: "#F4DCE0", opacity: 0.45 },
  { id: 9, left: "94%", size: 12, duration: 16.5, delay: 6.2, driftX: -28, rotateEnd: -250, color: "#C9D3C2", opacity: 0.35 },
];

export function FloatingPetals({ className = "" }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -40, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ["0%", "105vh"],
            x: [0, petal.driftX, -petal.driftX * 0.45, petal.driftX * 0.7],
            rotate: [0, petal.rotateEnd * 0.5, petal.rotateEnd],
            opacity: [0, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: petal.left,
            top: -30,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.25}
            viewBox="0 0 24 30"
            fill="none"
          >
            <path
              d="M12 1C18.2 5.5 22.5 12.6 20.8 19.6C19.5 25.1 15.2 28.4 11.4 28.8C7.1 29.2 2.4 25.4 1.6 19.3C0.8 13.1 5.6 5.8 12 1Z"
              fill={petal.color}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 20,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function BotanicalDivider({ label }: { label?: string }) {
  return (
    <div className="my-10 flex items-center justify-center gap-4 px-4">
      <div className="h-px flex-1 max-w-[180px] bg-gradient-to-r from-transparent to-[#D6CBBF]" />
      <div className="flex items-center gap-2.5 text-[#8A9B83]">
        <svg
          width="24"
          height="24"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="animate-breeze-slow"
        >
          <path
            d="M16 28C16 20 16 12 16 5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M16 19C11 19 8 15 8 11C12 11 16 14 16 19Z"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="#DCE4DA"
            fillOpacity="0.45"
          />
          <path
            d="M16 15C21 15 24 11 24 7C20 7 16 10 16 15Z"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="#F4DCE0"
            fillOpacity="0.55"
          />
          <circle cx="16" cy="5" r="2.2" fill="#C07A84" />
        </svg>
        {label ? (
          <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#6E7D70]">
            {label}
          </span>
        ) : null}
      </div>
      <div className="h-px flex-1 max-w-[180px] bg-gradient-to-l from-transparent to-[#D6CBBF]" />
    </div>
  );
}

interface InteractiveFlowerSpec {
  id: string;
  name: string;
  whisper: string;
  petalColor: string;
  centerColor: string;
  stemHeight?: number;
}

export function InteractiveBreezeFlower({
  flower,
  className = "",
  variant = "light",
}: {
  flower: InteractiveFlowerSpec;
  className?: string;
  variant?: "light" | "dark";
}) {
  const [bloomCount, setBloomCount] = useState(0);
  const [showWhisper, setShowWhisper] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleInteract = () => {
    setBloomCount((c) => c + 1);
    setShowWhisper(true);
    setTimeout(() => {
      setShowWhisper(false);
    }, 3600);
  };

  const stemStroke = variant === "dark" ? "#D5E2D0" : "#6F8268";
  const tipBg =
    variant === "dark"
      ? "bg-[#1F3026]/95 text-[#FAF7F2] border-[#8A9B83]/45"
      : "bg-[#FFFDF9]/95 text-[#1F3026] border-[#DFC9CC]";

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <AnimatePresence>
        {showWhisper && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: -4, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className={`pointer-events-none absolute -top-20 z-30 w-52 rounded-2xl border px-3.5 py-2.5 text-center shadow-lg backdrop-blur-md ${tipBg}`}
          >
            <p className="font-serif-display text-sm font-semibold tracking-wide">
              {flower.name}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug opacity-85">
              “{flower.whisper}”
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleInteract}
        aria-label={`Touch ${flower.name} blossom to see its whispered meaning`}
        whileHover={prefersReduced ? undefined : { scale: 1.08, rotate: 4 }}
        whileTap={prefersReduced ? undefined : { scale: 0.94, rotate: -6 }}
        animate={
          prefersReduced
            ? undefined
            : {
                rotate: bloomCount > 0 ? [0, 7, -5, 3, 0] : [-1.8, 2.2, -1.8],
              }
        }
        transition={
          bloomCount > 0
            ? { duration: 0.7, ease: "easeOut" }
            : { duration: 6.2, repeat: Infinity, ease: "easeInOut" }
        }
        className="group relative cursor-pointer rounded-full p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A84]"
        style={{ transformOrigin: "bottom center" }}
      >
        {/* Subtle burst shimmer when clicked */}
        <AnimatePresence>
          {bloomCount > 0 && !prefersReduced && (
            <motion.span
              key={bloomCount}
              initial={{ opacity: 0.75, scale: 0.6 }}
              animate={{ opacity: 0, scale: 1.9 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75 }}
              className="pointer-events-none absolute inset-1 rounded-full"
              style={{
                background: `radial-gradient(circle, ${flower.petalColor}66 0%, transparent 70%)`,
              }}
            />
          )}
        </AnimatePresence>

        <svg
          width="48"
          height={flower.stemHeight ?? 68}
          viewBox="0 0 48 68"
          fill="none"
          className="drop-shadow-sm transition-transform duration-500"
        >
          {/* Stem and leaves */}
          <path
            d="M24 66C24 50 22.5 38 24 24"
            stroke={stemStroke}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M24 49C17 48 13 43 13 38C18 39 22 43 24 49Z"
            fill={stemStroke}
            fillOpacity="0.65"
          />
          <path
            d="M24 43C31 42 35 37 35 32C30 33 26 37 24 43Z"
            fill={stemStroke}
            fillOpacity="0.55"
          />
          {/* Five delicate blossom petals */}
          {[0, 72, 144, 216, 288].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 24 20)`}>
              <path
                d="M24 20C19.5 15 19.5 7 24 4.5C28.5 7 28.5 15 24 20Z"
                fill={flower.petalColor}
                fillOpacity="0.92"
                stroke="#FFFDF9"
                strokeWidth="0.6"
              />
            </g>
          ))}
          <circle cx="24" cy="20" r="4.1" fill={flower.centerColor} />
          <circle cx="24" cy="20" r="1.6" fill="#FFFDF9" fillOpacity="0.85" />
        </svg>
      </motion.button>
    </div>
  );
}

export function FloralCursorAura() {
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
      onMouseLeave={() => setPos(null)}
      className="absolute inset-0 z-10 hidden md:block"
    >
      {pos && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
          style={{
            left: pos.x,
            top: pos.y,
            width: 340,
            height: 340,
            background:
              "radial-gradient(circle, rgba(244,220,224,0.22) 0%, rgba(182,166,201,0.10) 42%, transparent 72%)",
          }}
        />
      )}
    </div>
  );
}
