import { useState } from "react";
import "./App.css";

// ✏️ שנה את הכתובת הזו לURL שלך
const MAP_URL = "https://script.google.com/a/macros/unite.co.il/s/AKfycbwsyJmp2z8Ur47no9Cl9MuaNcWWrLTnvjR1tzK-zCQExIdD-PK9uMTpAuM9FeC0UhlX/exec";

export default function App() {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 300);
    window.open(MAP_URL, "_blank");
  };

  return (
    <div className="container">
      <button
        className={`map-card ${clicked ? "clicked" : ""}`}
        onClick={handleClick}
      >
        <svg className="pin-icon" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
            fill="currentColor"
          />
          <circle cx="12" cy="9" r="2.5" fill="white" opacity="0.85" />
        </svg>
        <span className="label">מפה</span>
      </button>
    </div>
  );
}
