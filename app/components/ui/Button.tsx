import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: Props) {
  return (
    <button
      className={
        variant === "primary"
          ? "btn-primary"
          : "btn-secondary"
      }
    >
      {children}
    </button>
  );
}