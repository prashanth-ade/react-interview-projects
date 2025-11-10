import { useEffect, useState } from "react";

const RandomColor = () => {
  const [typeOfColor, setTypeOfColor] = useState("hex");
  const [color, setColor] = useState("#000000");

  const colorUtility = (length) => {
    return Math.floor(Math.random() * length);
  };

  const handleRandomHEXColor = () => {
    const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    let hexaColor = "#";

    for (let i = 0; i < 6; i++) {
      hexaColor += hex[colorUtility(hex.length)];
    }
    setColor(hexaColor);
  };

  const handleRandomRGBColor = () => {
    const r = colorUtility(256);
    const g = colorUtility(256);
    const b = colorUtility(256);

    setColor(`rgb${r},${g},${b}`);
  };

  useEffect(() => {
    if (typeOfColor === "rgb") handleRandomRGBColor();
    else handleRandomHEXColor();
  }, [typeOfColor]);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: color,
      }}
    >
      <button onClick={() => setTypeOfColor("hex")}>Create HEX Color</button>
      <button onClick={() => setColor("rgb")}>Creare RGB Color</button>
      <button
        onClick={
          typeOfColor === "hex" ? handleRandomHEXColor : handleRandomRGBColor
        }
      >
        Generate Random Color
      </button>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          fontSize: "60px",
          marginTop: "20px",
          flexDirection: 'column',
        }}
      >
        <h4>{typeOfColor === "rbg" ? "RGB Color " : "HEX Color"}</h4>
        <h2>{color}</h2>
      </div>
    </div>
  );
};

export default RandomColor;
