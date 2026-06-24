"use client";

import React from "react";

const Button = ({
  children,
  variant = "yellowGrad",
  onClick,
  className = "",
  type = "button",
  showArrow = true,
  customArrow = null
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-3 rounded-full text-sm md:text-base md:px-[30px] px-5 py-2.5 md:py-[15px] leading-none transition-all duration-300 active:scale-95 select-none cursor-pointer group";

  const variants = {
    yellowGrad: "bg-gradient-to-br from-[#E6FFA6] to-[#C6FF34] text-[#0F0F0F] hover:shadow-[0_8px_25px_rgba(198,255,52,0.3)] hover:-translate-y-0.5",
    purpleGrad: "bg-gradient-to-br from-[#B080FF] to-[#4A189D] text-white hover:shadow-[0_8px_25px_rgba(74,24,157,0.3)] hover:-translate-y-0.5",
    outlinePurple: "border border-[#7E3BED] bg-transparent text-[#7E3BED] hover:bg-gradient-to-br hover:from-[#B080FF] hover:to-[#4A189D] hover:text-white hover:border-transparent hover:shadow-[0_8px_25px_rgba(126,59,237,0.2)] hover:-translate-y-0.5"
  };

  const renderArrow = () => {
    if (!showArrow) return null;
    if (customArrow) return customArrow;

    if (variant === "yellowGrad") {
      return (
        <span className="h-[30px] w-[30px] rounded-full bg-white flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1">
          <img src="/blackarrow.svg" className="h-[12px] w-[12px] object-contain brightness-0" alt="black arrow" />
        </span>
      );
    }

    if (variant === "purpleGrad") {
      return (
        <span className="h-[30px] w-[30px] rounded-full bg-white flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1">
          <img src="/white-arrow.svg" className="h-[12px] w-[12px] object-contain brightness-0" alt="white arrow" />
        </span>
      );
    }

    if (variant === "outlinePurple") {
      return (
        <span className="h-[30px] w-[30px] rounded-full bg-[#7E3BED] group-hover:bg-white flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:translate-x-1">
          <img
            src="/white-arrow.svg"
            className="h-[12px] w-[12px] object-contain [filter:brightness(0)_invert(1)] group-hover:[filter:none] transition-all duration-300"
            alt="white arrow"
          />
        </span>
      );
    }

    return null;
  };

  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${variants[variant] || ""} ${className}`}>
      <span>{children}</span>
      {renderArrow()}
    </button>
  );
};

export default Button;
