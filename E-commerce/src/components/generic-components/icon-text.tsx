import React from "react";

interface IconTextProps {
  icon: React.ReactNode;
  label: string;
  className?: string;
}

const IconText: React.FC<IconTextProps> = ({ icon, label, className }) => {
  return (
    <div
      className={`flex gap-2 items-center text-text font-semibold ${
        className || ""
      }`}
    >
      {icon}
      {label}
    </div>
  );
};

export default IconText;
