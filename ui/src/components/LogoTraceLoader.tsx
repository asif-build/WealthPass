"use client";

import React, { useEffect, useRef, useState } from "react";

export type LogoTraceLoaderProps = {
  loading?: boolean;
  isComplete?: boolean;
  size?: number;
  strokeWidth?: number;
  loopDurationSeconds?: number;
  fillFadeSeconds?: number;
  className?: string;
  ariaLabel?: string;
  onDone?: () => void;
};

export type LoaderPhase = "loop" | "closingOutline" | "fadingFill" | "done";

const LOGO_VIEW_BOX = "0 0 100 100";

const TRACE_PATH =
  "M 28.5 0 L 33.7 38.5 L 57.5 31.2 L 34.0 54.0 L 28.5 98.0 L 23.5 59.5 L 0 67.5 L 23.5 43.5 Z M 69.5 0 L 74.5 38.5 L 99.5 31.2 L 74.5 54.0 L 69.5 98.0 L 64.5 59.5 L 41.5 67.5 L 64.5 43.5 Z";

const FILL_PATHS = [
  "M 28.5 0 L 33.7 38.5 L 57.5 31.2 L 34.0 54.0 L 28.5 98.0 L 23.5 59.5 L 0 67.5 L 23.5 43.5 Z",
  "M 69.5 0 L 74.5 38.5 L 99.5 31.2 L 74.5 54.0 L 69.5 98.0 L 64.5 59.5 L 41.5 67.5 L 64.5 43.5 Z",
] as const;

export const LogoTraceLoader: React.FC<LogoTraceLoaderProps> = ({
  loading = true,
  isComplete = false,
  size = 48,
  strokeWidth = 2.5,
  loopDurationSeconds = 1.8,
  fillFadeSeconds = 0.35,
  className = "",
  ariaLabel = "Loading",
  onDone,
}) => {
  const [phase, setPhase] = useState<LoaderPhase>(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return "done";
    }
    return loading && !isComplete ? "loop" : "closingOutline";
  });

  const onDoneCalledRef = useRef(false);
  const onDonePropRef = useRef(onDone);
  onDonePropRef.current = onDone;

  // Handle prefers-reduced-motion check dynamically and onDone trigger
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase("done");
      if (!onDoneCalledRef.current) {
        onDoneCalledRef.current = true;
        onDonePropRef.current?.();
      }
    }
  }, []);

  // State machine transitions: loop -> closingOutline -> fadingFill -> done
  useEffect(() => {
    // If reduced motion is requested, do nothing further
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (phase === "loop" && (!loading || isComplete)) {
      setPhase("closingOutline");
    }
  }, [loading, isComplete, phase]);

  useEffect(() => {
    if (phase === "closingOutline") {
      const closingDurationMs = 380;
      const timeout = setTimeout(() => {
        setPhase("fadingFill");
      }, closingDurationMs);
      return () => clearTimeout(timeout);
    }

    if (phase === "fadingFill") {
      const fadeDurationMs = Math.max(100, fillFadeSeconds * 1000);
      const timeout = setTimeout(() => {
        setPhase("done");
      }, fadeDurationMs);
      return () => clearTimeout(timeout);
    }

    if (phase === "done") {
      if (!onDoneCalledRef.current) {
        onDoneCalledRef.current = true;
        onDonePropRef.current?.();
      }
    }
  }, [phase, fillFadeSeconds]);

  return (
    <svg
      role="status"
      aria-label={ariaLabel}
      viewBox={LOGO_VIEW_BOX}
      width={size}
      height={size}
      className={className}
      style={{
        width: size,
        height: size,
        display: "inline-block",
        verticalAlign: "middle",
        flexShrink: 0,
      }}
    >
      <style>
        {`
          @keyframes logo-trace-loader-loop {
            to {
              stroke-dashoffset: -1;
            }
          }
          @keyframes logo-trace-loader-close {
            from {
              stroke-dasharray: 0.16 0.84;
              stroke-dashoffset: 0;
            }
            to {
              stroke-dasharray: 1 0;
              stroke-dashoffset: 0;
            }
          }
          @keyframes logo-trace-loader-fill-fade {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
        `}
      </style>

      {/* Dim track / background outline guide */}
      <g opacity="0.18">
        <path
          d={TRACE_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth={Math.max(1, strokeWidth / 2)}
          strokeLinejoin="round"
        />
      </g>

      {/* Active looping stroke segment while loading */}
      {phase === "loop" ? (
        <path
          d={TRACE_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="0.16 0.84"
          style={{
            animation: `logo-trace-loader-loop ${loopDurationSeconds}s linear infinite`,
          }}
        />
      ) : null}

      {/* Closing stroke to complete outline when done loading */}
      {phase === "closingOutline" || phase === "fadingFill" ? (
        <path
          d={TRACE_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          style={{
            strokeDasharray: "1 0",
            animation:
              phase === "closingOutline"
                ? "logo-trace-loader-close 0.38s ease-out forwards"
                : undefined,
          }}
        />
      ) : null}

      {/* Resolved filled logo marks */}
      {phase === "fadingFill" || phase === "done"
        ? FILL_PATHS.map((path, idx) => (
            <path
              key={idx}
              d={path}
              fill="currentColor"
              style={{
                animation:
                  phase === "fadingFill"
                    ? `logo-trace-loader-fill-fade ${fillFadeSeconds}s ease-in forwards`
                    : undefined,
              }}
            />
          ))
        : null}
    </svg>
  );
};

export default LogoTraceLoader;
