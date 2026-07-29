import { ButtonHTMLAttributes, forwardRef } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "danger";
};

const MenuButton = forwardRef<HTMLButtonElement, Props>(
  ({ variant = "default", className = "", children, ...rest }, ref) => (
    <button
      ref={ref}
      className={`mc-btn ${variant === "danger" ? "mc-btn-danger" : ""} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
);
MenuButton.displayName = "MenuButton";
export default MenuButton;
