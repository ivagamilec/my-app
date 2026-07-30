import { PropsWithChildren } from "react";
import styles from "./button.module.css";

interface ButtonProps extends PropsWithChildren {
  variant?: "primary" | "secondary"; //type union
  size?: "md" | "lg";
  disabled: boolean;
}

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "lg", children, disabled } = props;

  return (
    <button
      className={`${styles.button} ${styles[variant]} ${styles[size]}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
