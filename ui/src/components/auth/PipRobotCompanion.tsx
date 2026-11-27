"use client";
import React, { useEffect, useRef } from "react";
import { bitmap, drawLED, free, SCREEN, type Expr } from "../../lib/led";
import { cl, sm } from "../../lib/math";
import s from "./PipRobotCompanion.module.css";

export interface PipRobotCompanionProps {
  focusedField: "email" | "password" | "confirm_password" | "name" | "phone" | null;
  emailLength?: number;
  hasError?: boolean;
  isLoading?: boolean;
  isSuccess?: boolean;
  isHoveringSubmit?: boolean;
  className?: string;
}

const RED = {
  glow: "radial-gradient(circle at 36% 32%, #fff1ef 0 16%, #ff7a6e 52%, #e5484d 100%)",
  halo: "radial-gradient(circle, rgba(255, 110, 100, 0.55), rgba(255, 110, 100, 0) 70%)",
  ear: "#ff6b61",
  earGreen: "#8ff0c2",
};

export const PipRobotCompanion: React.FC<PipRobotCompanionProps> = ({
  focusedField,
  emailLength = 0,
  hasError = false,
  isLoading = false,
  isSuccess = false,
  isHoveringSubmit = false,
  className = "",
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const pipRef = useRef<HTMLDivElement>(null);
  const antennaRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const earLightLRef = useRef<HTMLElement>(null);
  const earLightRRef = useRef<HTMLElement>(null);
  const canvasLedRef = useRef<HTMLCanvasElement>(null);
  const canvasGlowRef = useRef<HTMLCanvasElement>(null);
  const handLRef = useRef<HTMLDivElement>(null);
  const handRRef = useRef<HTMLDivElement>(null);

  // Mutable refs to track states across render loops
  const stateRef = useRef({
    mouseX: 0,
    mouseY: 0,
    lastMoveTime: performance.now() / 1000,
    expr: "idle" as Expr,
    prevExpr: "idle" as Expr,
    exprChangeTime: performance.now() / 1000,
    errorStartTime: 0,
    successStartTime: 0,
  });

  // Track error triggers
  useEffect(() => {
    if (hasError) {
      stateRef.current.errorStartTime = performance.now() / 1000;
    }
  }, [hasError]);

  // Track success triggers
  useEffect(() => {
    if (isSuccess) {
      stateRef.current.successStartTime = performance.now() / 1000;
    }
  }, [isSuccess]);

  // Global mouse position tracking
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      stateRef.current.mouseX = e.clientX;
      stateRef.current.mouseY = e.clientY;
      stateRef.current.lastMoveTime = performance.now() / 1000;
    };
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  // Main animation frame loop
  useEffect(() => {
    const canvasLed = canvasLedRef.current;
    const canvasGlow = canvasGlowRef.current;
    if (!canvasLed || !canvasGlow) return;

    const ctxLed = canvasLed.getContext("2d");
    const ctxGlow = canvasGlow.getContext("2d");
    if (!ctxLed || !ctxGlow) return;

    let rafId: number;

    const tick = () => {
      const now = performance.now() / 1000;
      const state = stateRef.current;

      // Determine eye center in viewport
      let eyeCenterX = window.innerWidth / 2;
      let eyeCenterY = 300;
      if (rootRef.current) {
        const rect = rootRef.current.getBoundingClientRect();
        eyeCenterX = rect.left + 100;
        eyeCenterY = rect.top + 80;
      }

      // Calculate gaze
      const dx = state.mouseX - eyeCenterX;
      const dy = state.mouseY - eyeCenterY;
      const dist = Math.hypot(dx, dy);
      let gx = (dx / Math.max(dist, 1)) * Math.min(1, dist / 220) * 2.4;
      let gy = (dy / Math.max(dist, 1)) * Math.min(1, dist / 220) * 2.4;

      const isPasswordActive = focusedField === "password" || focusedField === "confirm_password";
      const isEmailActive = focusedField === "email";
      const timeSinceError = now - state.errorStartTime;
      const isShowingError = hasError || timeSinceError < 1.6;

      // Email reading gaze
      if (isEmailActive) {
        gx = -2 + Math.min(1, emailLength / 18) * 3.4;
        gy = 2;
      }

      // Determine desired expression
      let wantExpr: Expr = "idle";
      if (isShowingError) {
        wantExpr = "cross";
      } else if (isLoading) {
        wantExpr = "load";
      } else if (isSuccess) {
        wantExpr = "heart";
      } else if (isPasswordActive) {
        wantExpr = "shy";
      } else if (isEmailActive) {
        wantExpr = "read";
      } else if (isHoveringSubmit) {
        wantExpr = "star";
      } else if (now - state.lastMoveTime > 5.5) {
        wantExpr = "sleepy";
      } else if (Math.floor(now * 10) % 43 === 0) {
        wantExpr = "blink";
      } else {
        wantExpr = "idle";
      }

      // Handle expression change
      if (wantExpr !== state.expr) {
        state.prevExpr = state.expr;
        state.expr = wantExpr;
        state.exprChangeTime = now;
      }

      const sinceChange = now - state.exprChangeTime;
      const crossfadeK = wantExpr === "blink" ? 1 : cl(sinceChange / 0.32);

      const R = (ex: Expr): [number, number] => (free(ex) ? [Math.round(gx), Math.round(gy)] : [0, 0]);
      const matA = bitmap(state.prevExpr, ...R(state.prevExpr), now);
      const matB = bitmap(state.expr, ...R(state.expr), now);

      drawLED(ctxLed, ctxGlow, matA, matB, crossfadeK);

      // Head position and physics
      let ty = 2 * Math.sin((now * Math.PI * 2) / 2.2);
      let rot = Math.max(-1, Math.min(1, dx / 450)) * 4.5;

      // Reactions
      if (isHoveringSubmit) {
        ty -= 14;
      }
      if (isPasswordActive) {
        ty += 6;
      }
      if (isShowingError && timeSinceError < 1.2) {
        rot += 9 * Math.sin(timeSinceError * Math.PI * 2 * 2.2) * Math.exp(-2.2 * timeSinceError);
      }
      if (isSuccess) {
        const u = Math.min(1, (now - state.successStartTime) / 0.8);
        ty -= 32 * Math.sin(Math.PI * u);
      }
      if (wantExpr === "sleepy") {
        ty += 20 * sm(cl(sinceChange / 0.6));
      }

      // Apply head transform
      if (pipRef.current) {
        pipRef.current.style.transform = `translateY(${ty}px) rotate(${rot}deg)`;
      }

      // Antenna lag
      if (antennaRef.current) {
        antennaRef.current.style.transform = `rotate(${-rot * 1.5 + 2 * Math.sin(now * 3)}deg)`;
      }

      // Antenna & Ear lights
      const isRed = isShowingError;
      const isGreen = isHoveringSubmit || isLoading || isSuccess;
      const lightActive = isRed || isGreen;

      if (glowRef.current) {
        glowRef.current.style.opacity = lightActive ? "1" : "0";
        glowRef.current.style.background = isRed ? RED.glow : "";
      }
      if (haloRef.current) {
        haloRef.current.style.opacity = lightActive ? "0.9" : "0";
        haloRef.current.style.background = isRed ? RED.halo : "";
      }
      if (earLightLRef.current) {
        earLightLRef.current.style.opacity = lightActive ? "1" : "0";
        earLightLRef.current.style.background = isRed ? RED.ear : RED.earGreen;
      }
      if (earLightRRef.current) {
        earLightRRef.current.style.opacity = lightActive ? "1" : "0";
        earLightRRef.current.style.background = isRed ? RED.ear : RED.earGreen;
      }

      // Hands: rest on the card's top edge, or rise to cover eyes when password is active
      const cover = isPasswordActive ? 1 : 0;
      // Rest positions relative to companion root:
      // Left hand at (8, 128), Right hand at (144, 128)
      // Cover positions:
      // Left hand at (44, 60), Right hand at (108, 60)
      const leftX = 8 + (44 - 8) * cover;
      const leftY = 128 + (60 - 128) * cover + (cover ? ty : 0);

      const rightX = 144 + (108 - 144) * cover;
      const rightY = 128 + (60 - 128) * cover + (cover ? ty : 0);

      if (handLRef.current) {
        handLRef.current.style.transform = `translate(${leftX}px, ${leftY}px) rotate(${-14 * cover}deg) scale(${1 + 0.3 * cover})`;
      }
      if (handRRef.current) {
        handRRef.current.style.transform = `translate(${rightX}px, ${rightY}px) rotate(${14 * cover}deg) scale(${1 + 0.3 * cover})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [focusedField, emailLength, hasError, isLoading, isSuccess, isHoveringSubmit]);

  return (
    <div className={`${s.companionRoot} ${className}`} ref={rootRef} aria-hidden="true">
      {/* Pip Body & Head */}
      <div className={s.pip} ref={pipRef}>
        {/* Left Ear */}
        <div className={`${s.ear} ${s.earLeft}`}>
          <i className={s.earSlot} />
          <b className={s.earLight} ref={earLightLRef} />
        </div>
        {/* Right Ear */}
        <div className={`${s.ear} ${s.earRight}`}>
          <i className={s.earSlot} />
          <b className={s.earLight} ref={earLightRRef} />
        </div>
        {/* Antenna */}
        <div className={s.antenna} ref={antennaRef}>
          <div className={s.stem} />
          <div className={s.halo} ref={haloRef} />
          <div className={s.ball} />
          <div className={s.glow} ref={glowRef} />
        </div>
        {/* Head */}
        <div className={s.head}>
          <div className={s.spec} />
          <div className={s.bezel} />
          <div className={s.screen}>
            <canvas
              className={s.ledGlow}
              ref={canvasGlowRef}
              width={SCREEN.w * SCREEN.dpr}
              height={SCREEN.h * SCREEN.dpr}
            />
            <canvas
              className={s.led}
              ref={canvasLedRef}
              width={SCREEN.w * SCREEN.dpr}
              height={SCREEN.h * SCREEN.dpr}
            />
            <div className={s.glass} />
            <div className={s.arc} />
          </div>
        </div>
      </div>

      {/* Hand Left */}
      <div className={s.hand} ref={handLRef}>
        <div className={s.palm} />
        <div className={s.finger} style={{ left: 16 }} />
        <div className={s.finger} style={{ left: 24 }} />
        <div className={s.finger} style={{ left: 32 }} />
      </div>

      {/* Hand Right */}
      <div className={s.hand} ref={handRRef}>
        <div className={s.palm} />
        <div className={s.finger} style={{ left: 16 }} />
        <div className={s.finger} style={{ left: 24 }} />
        <div className={s.finger} style={{ left: 32 }} />
      </div>
    </div>
  );
};
