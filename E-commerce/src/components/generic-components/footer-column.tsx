import React from "react";

const FooterColumn = ({ title, items }: { title: string; items: string[] }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="hover:underline cursor-pointer">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterColumn;
