import { useState, useEffect } from "react";

const SHEET_ID = "1TACv3v4xZ0GCN-MHiqm26PZQ9Dlfq1PCr1jqGFEMdw0";
const BASE = `https://opensheet.elk.sh/${SHEET_ID}`;

export default function useTournament() {
  const [equipos, setEquipos] = useState([]);
  const [jornadas, setJornadas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`${BASE}/Equipos`).then((r) => r.json()),
      fetch(`${BASE}/Jornadas`).then((r) => r.json()),
    ])
      .then(([eq, jo]) => {
        setEquipos(eq);
        setJornadas(jo);
      })
      .finally(() => setLoading(false));
  }, []);

  return { equipos, jornadas, loading };
}
