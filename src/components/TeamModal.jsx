import React from "react";
import ReactDOM from "react-dom";

export default function TeamModal({ team, onClose }) {
  if (!team) return null;

  return ReactDOM.createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>

        {/* Botón de cierre reposicionado */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "0.5rem",
            right: "0.5rem",
            background: "transparent",
            border: "none",
            fontSize: "1.5rem",
            color: "white",
            cursor: "pointer",
            fontFamily: "You Blockhead"
          }}
        >
          ×
        </button>

        <h3 className="text-2xl text-center mb-4 text-white font-bold">
          {team["Nombre Equipo"]}
        </h3>
        <div className="space-y-4">
          <div className="bg-white/20 p-4 rounded text-white">
            <p className="font-semibold text-white">Jugador 1</p>
            <p className="text-white">{team["Jugador 1"]}</p>
          </div>
          <div className="bg-white/20 p-4 rounded text-white">
            <p className="font-semibold text-white">Jugador 2</p>
            <p className="text-white">{team["Jugador 2"]}</p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
