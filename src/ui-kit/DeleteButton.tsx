'use client';
import React, { useState } from 'react';

interface ButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
  className?: string;
  isRowHovered?: boolean;
}

const IMAGES = {
  default: 'Button/Default.png',
  hover: 'Button/Hover.png',
  disabled: 'Button/Disabled.png',
};

const Button: React.FC<ButtonProps> = ({
  onClick,
  disabled = false,
  children,
  className = '',
  isRowHovered,
}) => {
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  let currentImage = IMAGES.disabled;
  if (disabled) {
    currentImage = IMAGES.disabled;
  } else if (isButtonHovered) {
    currentImage = IMAGES.hover;
  } else if (isRowHovered) {
    currentImage = IMAGES.default;
  } else {
    currentImage = IMAGES.disabled;
  }

  const handleClick = () => {
    if (!disabled) onClick();
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className="border-none bg-transparent p-0 cursor-pointer focus:outline-none"
      style={{ background: 'none' }}
      onMouseEnter={() => setIsButtonHovered(true)}
      onMouseLeave={() => setIsButtonHovered(false)}
    >
      <img src={currentImage} alt="button" />
      {children && <span className="sr-only">{children}</span>}
    </button>
  );
};

export default Button;
