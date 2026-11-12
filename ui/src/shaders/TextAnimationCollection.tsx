import React from "react";
import {
  ThreeUIIntro,
  type NeuformIsolatedEffectProps,
} from "./neuform-isolated/NeuformIsolatedEffects";

export interface TextAnimationCollectionProps extends NeuformIsolatedEffectProps {
  variant?: "threeui-intro" | string;
}

export const TextAnimationCollection: React.FC<TextAnimationCollectionProps> = ({
  variant = "threeui-intro",
  ...props
}) => {
  if (variant === "threeui-intro") {
    return <ThreeUIIntro {...props} />;
  }
  return <ThreeUIIntro {...props} />;
};

export default TextAnimationCollection;
