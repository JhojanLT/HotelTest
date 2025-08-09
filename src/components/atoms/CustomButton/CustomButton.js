import React from "react";
import styles from "./CustomButton.module.sass";

const Button = ({ children, variant = "primary", onClick, disabled }) => {
  let baseStyles = "px-4 py-2 font-semibold focus:outline-none transition w-full cursor-pointer";

  let variantStyles = "";

  if (variant === "primary") {
    variantStyles = "bg-black text-white px-6 py-3 hover:bg-gray-800 transition";
  } else if (variant === "secondary") {
    baseStyles = false;
    variantStyles = `${styles.item} `;
  } else if (variant === "danger") {
    variantStyles = "bg-red-500 text-white hover:bg-red-600";
  }

  let disabledStyles = disabled ? "opacity-50 cursor-not-allowed" : "";

  let finalClassName = `${baseStyles} ${variantStyles} ${disabledStyles}`;

  return (
    <button className={finalClassName} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
