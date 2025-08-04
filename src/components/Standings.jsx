// src/components/Standings.jsx
import React from "react";

export default function Standings({ jornadas, equipos, onSelect }) {
  // 1) Inicializamos estadísticas
  const stats = {};
  equipos.forEach((e) => {
    stats[e["Nombre Equipo"]] = {
      pj: 0,
      pg: 0,
      pp: 0,
      pts: 0,
      eg: 0,
      ep: 0,
    };
  });

  // 2) Procesamos cada jornada aplicando la regla bo3
  jornadas.forEach((p) => {
    const ra = +p["Resultado A"],
      rb = +p["Resultado B"];
    const valid = (ra === 2 && rb < 2) || (rb === 2 && ra < 2);
    if (!valid) return;

    const a = p["Equipo A"],
      b = p["Equipo B"];
    stats[a].pj++;
    stats[b].pj++;

    stats[a].eg += ra;
    stats[a].ep += rb;
    stats[b].eg += rb;
    stats[b].ep += ra;

    if (ra > rb) {
      stats[a].pg++;
      stats[b].pp++;
      stats[a].pts += 3;
    } else {
      stats[b].pg++;
      stats[a].pp++;
      stats[b].pts += 3;
    }
  });

  // 3) Helper de enfrentamiento directo
  const head2head = (t1, t2) => {
    const m = jornadas.find(
      (p) =>
        (p["Equipo A"] === t1 && p["Equipo B"] === t2) ||
        (p["Equipo A"] === t2 && p["Equipo B"] === t1)
    );
    if (!m) return 0;
    const ra = +m["Resultado A"],
      rb = +m["Resultado B"];
    if (ra === rb) return 0;
    if (m["Equipo A"] === t1) return ra > rb ? 1 : -1;
    return rb > ra ? 1 : -1;
  };

  // 4) Construimos array para ordenar
  const table = Object.entries(stats).map(([eq, d]) => ({ eq, ...d }));

  // 5) Ordenamos según los criterios definidos
  table.sort((t1, t2) => {
    if (t2.pts !== t1.pts) return t2.pts - t1.pts;
    const diffP1 = t1.pg - t1.pp,
      diffP2 = t2.pg - t2.pp;
    if (diffP2 !== diffP1) return diffP2 - diffP1;
    if (t2.pg !== t1.pg) return t2.pg - t1.pg;
    if (t1.pp !== t2.pp) return t1.pp - t2.pp;
    const diffG1 = t1.eg - t1.ep,
      diffG2 = t2.eg - t2.ep;
    if (diffG2 !== diffG1) return diffG2 - diffG1;
    if (t2.eg !== t1.eg) return t2.eg - t1.eg;
    if (t1.ep !== t2.ep) return t1.ep - t2.ep;
    const hh = head2head(t1.eq, t2.eq);
    return -hh;
  });

  // 6) Renderizamos
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          maxWidth: "900px",
          margin: "0 auto",
          borderCollapse: "collapse",
          background: "#1A202C",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <thead>
          <tr>
            {["Equipo", "PJ", "PG", "PP", "EG", "EP", "Pts"].map((h, i) => (
              <th
                key={i}
                style={{
                  padding: "12px 16px",
                  color: "#fae16a",
                  textAlign: "center",
                  background: "#2D3748",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.map((t) => {
            const teamObj = equipos.find((e) => e["Nombre Equipo"] === t.eq);
            return (
              <tr
                key={t.eq}
                onClick={() => onSelect(teamObj)}
                style={{ cursor: "pointer", transition: "background .2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#2D3748")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                <td style={{ padding: "8px 16px", color: "#fae16a", textAlign: "left" }}>
                  {t.eq}
                </td>
                {["pj", "pg", "pp", "eg", "ep", "pts"].map((key) => (
                  <td
                    key={key}
                    style={{
                      padding: "8px 16px",
                      color: "#fae16a",
                      textAlign: "center",
                    }}
                  >
                    {t[key]}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
