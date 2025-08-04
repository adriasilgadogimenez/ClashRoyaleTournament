import React from "react";

export default function Journeys({ jornadas, equipos, onSelect }) {
  const byJ = jornadas.reduce((acc, p) => {
    (acc[p.Jornada] ||= []).push(p);
    return acc;
  }, {});

  return (
    <div style={{ display: "grid", rowGap: "32px" }}>
      {Object.entries(byJ).map(([j, partidos]) => (
        <section
          key={j}
          style={{
            background: "#1A202C",
            borderRadius: "8px",
            padding: "24px",
          }}
        >
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              color: "#fae16a",
              textAlign: "center",
              marginBottom: "16px",
            }}
          >
            Jornada {j}
          </h2>
          <div style={{ display: "grid", rowGap: "8px" }}>
            {partidos.map((p, i) => {
              const teamA = equipos.find(e => e["Nombre Equipo"] === p["Equipo A"]);
              const teamB = equipos.find(e => e["Nombre Equipo"] === p["Equipo B"]);
              return (
                <div
                  key={i}
                  onClick={() => onSelect(teamA)}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto 1fr",
                    alignItems: "center",
                    background: "#2D3748",
                    borderRadius: "6px",
                    padding: "8px 16px",
                    cursor: "pointer",
                  }}
                >
                  <div
                    onClick={() => onSelect(teamA)}
                    style={{ color: "#fae16a", textAlign: "left", fontWeight: 500 }}
                  >
                    {p["Equipo A"]}
                  </div>
                  <div style={{ color: "#fae16a", textAlign: "center", fontWeight: 700 }}>
                    {p["Resultado A"] || "-"} – {p["Resultado B"] || "-"}
                  </div>
                  <div
                    onClick={() => onSelect(teamB)}
                    style={{ color: "#fae16a", textAlign: "right", fontWeight: 500 }}
                  >
                    {p["Equipo B"]}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
