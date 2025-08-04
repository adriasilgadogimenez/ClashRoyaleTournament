import React from "react";

export default function NavBar({ tab, onChangeTab }) {
  const items = [
    { key: "jornadas", label: "Jornadas" },
    { key: "tabla",    label: "Clasificación" },
    { key: "bracket",  label: "Eliminatoria" },
  ];

  // Estilos inline para cilindro y botones
  const cylinderStyle = {
    backgroundColor: "#fae16a",
    borderRadius: "9999px",
    display: "inline-flex",
    padding: "8px",
    fontFamily: "You Blockhead"
  };

  const buttonStyle = (isActive) => ({
    backgroundColor: "transparent",
    color: isActive ? "#68adf8" : "#FFFFFF",
    padding: "12px 32px",
    fontSize: "1.125rem",    // 18px
    lineHeight: "1.25rem",    // 20px
    cursor: "pointer",
    border: "none",
    transition: "color 0.2s ease-in-out",
    fontFamily: "You Blockhead"
  });

  return (
    <header style={{ padding: "24px 0", backgroundColor: "transparent", textAlign: "center" }}>
      <h1 style={{ fontFamily: "You Blockhead", fontSize: "2.5rem", color: "#FFFFFF", marginBottom: "16px" }}>
        Torneo Clash Royale
      </h1>
      <div style={cylinderStyle}>
        {items.map((it) => {
          const isActive = tab === it.key;
          return (
            <button
              key={it.key}
              onClick={() => onChangeTab(it.key)}
              style={buttonStyle(isActive)}
            >
              {it.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
