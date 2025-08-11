import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

const button = cva(["flex items-center gap-2 cursor-pointer"], {
  variants: {
    variant: {
      primary: [],
      secondary: [],
      ghost: [],
      icon: ["p-1"],
    },
    size: {
      small: ["text-sm"],
      medium: ["text-base"],
      large: ["text-xl"],
    },
    disabled: {
      false: null,
      true: ["opacity-50", "cursor-not-allowed"],
    },
  },
  defaultVariants: {
    disabled: false,
    variant: "primary",
    size: "medium",
  },
});

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "disabled">,
    VariantProps<typeof button> {}

export const Button = ({
  className,
  variant,
  size,
  disabled = false,
  ...props
}: ButtonProps) => (
  <button
    className={button({ variant, size, disabled, className })}
    disabled={disabled ?? undefined}
    {...props}
  />
);
