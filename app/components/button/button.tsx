import { PropsWithChildren } from "react";
import styles from "./button.module.css";

interface ButtonProps extends PropsWithChildren {
  variant: "primary" | "secondary"; //type union
  size: "md" | "lg";
}

export function Button(props: ButtonProps) {
  const { variant, size, children } = props;

  return (
    <button className={`${styles.button} ${styles[variant]} ${styles[size]}`}>
      {children}
    </button>
  );
}
