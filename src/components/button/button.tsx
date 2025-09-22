import React from "react";
import "./button.css";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary";
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
    const classes = ["btn", variant === "primary" ? "btn--primary" : "btn--secondary", className]
    .filter(Boolean)
    .join(" ");
  return <button className={classes} {...props} />;
}