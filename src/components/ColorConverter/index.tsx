import { useState } from "react";
import "./ColorConverter.css";

const hexToRGB = (hex: string) => {
  const red = parseInt(hex.slice(1, 3), 16);
  const green = parseInt(hex.slice(3, 5), 16);
  const blue = parseInt(hex.slice(5, 7), 16);

  return `rgb(${red}, ${green}, ${blue})`;
};

export default function ColorConverter() {
  const [color, setColor] = useState("#9921ff");
  const [error, setError] = useState("");

  const validateColor = (value: string) => {
    const colorRegex = /^#[\da-f]{6}$/i;

    if (value.length < 7) {
      setError("");
      return;
    }

    if (colorRegex.test(value)) {
      document.body.style.backgroundColor = value;
      setError("");
    } else {
      setError("Ошибка!");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setColor(value);
    validateColor(value);
  };

  return (
    <label className="container">
      <input
        type="text"
        className="input-field"
        id="colorInput"
        placeholder="Введите код цвета..."
        value={color}
        onChange={handleChange}
      />
      <span className={`result ${error ? "error" : ""}`} id="result">
        {error || (color.length === 7 && hexToRGB(color))}
      </span>
    </label>
  );
}
