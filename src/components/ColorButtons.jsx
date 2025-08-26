import React, { useEffect, useState } from "react";
import "./ColorButtonStyle.css";

const ColorButtons = () => {
  const [selectColor, setSelectColor] = useState(null);
  const colors = [
    { id: 1, name: "Black", value: "#000000" },
    { id: 2, name: "Red", value: "#ff0000" },
    { id: 3, name: "Deep Oak", value: "#492111" },
    { id: 4, name: "Ronchi", value: "#f0b752" },
    { id: 5, name: "Hinterland", value: "#243e42" },
    { id: 6, name: "Denim", value: "#147dba" },
    { id: 7, name: "Cherub", value: "#f6c8ee" },
    { id: 8, name: "Zest", value: "#e87b2b" },
    { id: 9, name: "Jade", value: "#00a97b" },
    { id: 10, name: "Blue Ribbon", value: "#004cff" },
  ];
  useEffect(() => {
    let timeoutId;
    if (selectColor) {
      timeoutId = setTimeout(() => {
        setSelectColor(null);
      }, 10000);
    }
    return () => clearTimeout(timeoutId);
  }, [selectColor]);

  const handleButtonClick = (color) => {
    setSelectColor(color);
  };
  return (
    <div className="Container">
      <div className="Btn_Container">
        {colors?.map((color) => (
          <button
            key={color.id}
            style={{ backgroundColor: color.value }}
            onClick={() => handleButtonClick(color.value)}
          >
            {color.name}
          </button>
        ))}
      </div>
      {selectColor && (
        <div
          className="color_Box"
          style={{ backgroundColor: selectColor}}
        >
        </div>
      )}
    </div>
  );
};

export default ColorButtons;
