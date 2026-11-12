"use client";
import React from "react";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { LampContainer } from "../ui/lamp";

interface AuthSplitLayoutProps {
  children: React.ReactNode;
  onNavigate: (path: string) => void;
  title?: React.ReactNode;
}

export const AuthSplitLayout: React.FC<AuthSplitLayoutProps> = ({
  children,
  onNavigate,
  title,
}) => {
  return (
    <LampContainer className="min-h-screen py-10" childrenClassName="-translate-y-40 sm:-translate-y-52 md:-translate-y-64 pb-20">
      {/* Minimal Top Navigation */}
      <header className="w-full max-w-md flex items-center justify-between mb-4">
        <button
          onClick={() => onNavigate("/")}
          className="group flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400 hover:text-cyan-400 font-semibold transition-colors cursor-pointer"
          aria-label="Back to home"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Home</span>
        </button>
      </header>

      {/* Lamp Animated Heading */}
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-4 mb-8 bg-gradient-to-br from-slate-200 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
      >
        {title || (
          <>
            Build lamps <br /> the right way
          </>
        )}
      </motion.h1>

      {/* Centered Minimal Authentication Card */}
      <main className="w-full max-w-md flex justify-center">
        {children}
      </main>

      {/* Minimal Footer */}
      <footer className="w-full max-w-md mt-8 pt-4 text-center text-xs text-slate-500 flex justify-center items-center gap-4 border-t border-slate-800/80">
        <a
          href="/terms"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/terms");
          }}
          className="hover:text-cyan-400 transition-colors cursor-pointer font-medium"
        >
          Terms &amp; Conditions
        </a>
        <span className="text-slate-700">•</span>
        <a
          href="/privacy-policy"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/privacy-policy");
          }}
          className="hover:text-cyan-400 transition-colors cursor-pointer font-medium"
        >
          Privacy Policy
        </a>
      </footer>
    </LampContainer>
  );
};

export const AuthLayout = AuthSplitLayout;
