import React, { useState, useEffect } from "react";
import NavBar from "./components/NavBar.jsx";
import Journeys from "./components/Journeys.jsx";
import Standings from "./components/Standings.jsx";
import Bracket from "./components/Bracket.jsx";
import TeamModal from "./components/TeamModal.jsx";

export default function App() {
  const [jornadas, setJornadas] = useState([]);
  const [equipos, setEquipos] = useState([]);
  const [tab, setTab] = useState("jornadas");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const SHEET = "1TACv3v4xZ0GCN-MHiqm26PZQ9Dlfq1PCr1jqGFEMdw0";
    fetch(`https://opensheet.elk.sh/${SHEET}/Jornadas`)
      .then((r) => r.json())
      .then(setJornadas)
      .catch(console.error);
    fetch(`https://opensheet.elk.sh/${SHEET}/Equipos`)
      .then((r) => r.json())
      .then(setEquipos)
      .catch(console.error);
  }, []);

  let Content;
  if (tab === "tabla") {
    Content = (
      <Standings
        jornadas={jornadas}
        equipos={equipos}
        onSelect={setSelected}       // Sólo aquí activamos el modal
      />
    );
  } else if (tab === "bracket") {
    Content = (
      <Bracket
        eliminatoria={jornadas}     // si tu prop era `jornadas` o `eliminatoria`
        onSelect={() => {}}          // desactivado
      />
    );
  } else {
    Content = (
      <Journeys
        jornadas={jornadas}
        equipos={equipos}
        onSelect={() => {}}          // desactivado
      />
    );
  }

  const wrapperStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "32px 24px",
  };

  return (
    <div>
      <NavBar tab={tab} onChangeTab={setTab} />
      <main style={wrapperStyle}>{Content}</main>
      <TeamModal team={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
