import React from "react";
import { WealthPassLogo } from "../brand/WealthPassLogo";

interface LogoIconProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  isDark?: boolean;
}

/**
 * Backwards-compatible LogoIcon wrapper that delegates to WealthPassLogo.
 */
export const LogoIcon: React.FC<LogoIconProps> = ({
  className = "flex items-center gap-3",
  iconClassName = "w-8 h-8",
  textClassName = "text-2xl font-normal",
  isDark = false,
}) => {
  return (
    <WealthPassLogo
      variant={isDark ? "dark" : "navbar"}
      className={className}
      emblemClassName={iconClassName}
      textClassName={textClassName}
      isDark={isDark}
    />
  );
};
