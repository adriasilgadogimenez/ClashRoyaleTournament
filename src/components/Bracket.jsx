// src/components/Bracket.jsx
import React, { useEffect, useState } from "react";

export default function Bracket({ onSelect }) {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    fetch("https://opensheet.elk.sh/1TACv3v4xZ0GCN-MHiqm26PZQ9Dlfq1PCr1jqGFEMdw0/Eliminatoria")
      .then(res => res.json())
      .then(setMatches)
      .catch(() => setMatches([]));
  }, []);

  // Extrae o fallback
  const semi1 = matches.find(m => m.Enfrentamiento === "Semifinal 1") || {};
  const semi2 = matches.find(m => m.Enfrentamiento === "Semifinal 2") || {};
  const finalM = matches.find(m => m.Enfrentamiento === "Final") || {};

  const nameOr = (n, d) => n && n.trim() ? n : d;
  const ptsOrX = s => (s!=null && s!=="") ? s : "X";

  // Calcula campeón
  let champion = "";
  if (finalM["Resultado A"]!=null && finalM["Resultado B"]!=null) {
    const a = +finalM["Resultado A"], b = +finalM["Resultado B"];
    if (!isNaN(a) && !isNaN(b)) {
      champion = a > b ? finalM["Equipo A"] : finalM["Equipo B"];
    }
  }

  // Estilos reutilizables
  const wrapperStyle = {
    borderRadius: "8px",
    padding: "24px",
  };
  const cardStyle = {
    background: "#2D3748",
    borderRadius: "6px",
    padding: "8px 16px",
    cursor: "pointer",
    width: "200px",
  };
  const titleStyle = {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#fae16a",
    textAlign: "center",
    marginBottom: "16px",
  };
  const rowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "4px",
  };

  // Líneas de conexión
  const lineContainer = {
    position: "relative",
    width: "40px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };
  const horLine = {
    height: "2px",
    width: "20px",
    backgroundColor: "#fae16a",
  };
  const verLine = {
    width: "2px",
    flex: 1,
    backgroundColor: "#fae16a",
  };

  return (
    <>
      {/* Contenedor principal estilo jornadas */}
      <div style={wrapperStyle}>
        <h2 style={titleStyle}>Eliminatoria</h2>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* Semifinales */}
          <div style={{ display: "flex", flexDirection: "column", rowGap: "16px" }}>
            {/* Semifinal 1 */}
            <div style={cardStyle} onClick={() => onSelect(semi1["Equipo A"] && { "Nombre Equipo": semi1["Equipo A"] })}>
              <div style={rowStyle}>
                <span>{nameOr(semi1["Equipo A"], "Semifinalista 1")}</span>
                <span>{ptsOrX(semi1["Resultado A"])}</span>
              </div>
              <div style={rowStyle}>
                <span>{nameOr(semi1["Equipo B"], "Semifinalista 2")}</span>
                <span>{ptsOrX(semi1["Resultado B"])}</span>
              </div>
            </div>
            {/* Semifinal 2 */}
            <div style={cardStyle} onClick={() => onSelect(semi2["Equipo A"] && { "Nombre Equipo": semi2["Equipo A"] })}>
              <div style={rowStyle}>
                <span>{nameOr(semi2["Equipo A"], "Semifinalista 3")}</span>
                <span>{ptsOrX(semi2["Resultado A"])}</span>
              </div>
              <div style={rowStyle}>
                <span>{nameOr(semi2["Equipo B"], "Semifinalista 4")}</span>
                <span>{ptsOrX(semi2["Resultado B"])}</span>
              </div>
            </div>
          </div>

          {/* Líneas de conexión */}
          <div style={lineContainer}>
            <div style={horLine} />
            <div style={verLine} />
            <div style={horLine} />
          </div>

          {/* Final */}
          <div style={{ marginLeft: "16px" }}>
            <div style={cardStyle} onClick={() => onSelect(finalM["Equipo A"] && { "Nombre Equipo": finalM["Equipo A"] })}>
              <div style={rowStyle}>
                <span>{nameOr(finalM["Equipo A"], "Finalista 1")}</span>
                <span>{ptsOrX(finalM["Resultado A"])}</span>
              </div>
              <div style={rowStyle}>
                <span>{nameOr(finalM["Equipo B"], "Finalista 2")}</span>
                <span>{ptsOrX(finalM["Resultado B"])}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Campeón separado */}
      <div style={{ marginTop: "32px", ...wrapperStyle, padding: "16px" }}>
        <div style={{ textAlign: "center", color: "#fae16a", fontWeight: "bold" }}>
          Campeón: {champion || "Por determinar"}
        </div>
      </div>
    </>
  );
}
