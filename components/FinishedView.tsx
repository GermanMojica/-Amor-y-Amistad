"use client";

import React, { useState } from "react";
import { CheckCircle2, KeyRound } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import DrawingView from "./DrawingView";

interface FinishedViewProps {
  participantCount: number;
}

export default function FinishedView({ participantCount }: FinishedViewProps) {
  const [showLookup, setShowLookup] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {showLookup ? (
        <motion.div
          key="lookup"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.25 }}
        >
          <DrawingView onRevealed={() => {}} />
          <div style={{ marginTop: "1rem", textAlign: "center" }}>
            <motion.button
              type="button"
              onClick={() => setShowLookup(false)}
              className="btn-secondary"
              whileHover={{ scale: 1.015, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              Volver a la pantalla de finalización
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="finished-card"
          className="glass-card"
          style={{ textAlign: "center" }}
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
        >
          <motion.div
            initial={{ scale: 0.6, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "rgba(27, 67, 50, 0.1)",
              border: "1px solid rgba(27, 67, 50, 0.3)",
              marginBottom: "1rem",
            }}
          >
            <CheckCircle2 size={28} color="#1B4332" />
          </motion.div>

          <p className="script-subtitle" style={{ color: "#5C5148", marginBottom: "0.15rem" }}>
            Tecnoparque · Fin de Año
          </p>
          <h1 style={{ fontSize: "clamp(1.38rem, 4.8vw, 1.75rem)", color: "var(--color-primary)", marginBottom: "0.5rem" }}>
            Sorteo Completado
          </h1>

          <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem", marginBottom: "1.5rem" }}>
            Todos los participantes han consultado su asignación para el intercambio de regalos.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={{
              background: "rgba(27, 67, 50, 0.08)",
              border: "1px solid rgba(27, 67, 50, 0.25)",
              borderRadius: "var(--radius-md)",
              padding: "1.25rem",
              marginBottom: "1.5rem",
            }}
          >
            <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "#1B4332" }}>
              {participantCount} participantes asignados
            </p>
            <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginTop: "0.35rem" }}>
              ¡Feliz Navidad y próspero Año Nuevo! El intercambio está listo para celebrarse.
            </p>
          </motion.div>

          <motion.button
            type="button"
            onClick={() => setShowLookup(true)}
            className="btn-secondary"
            whileHover={{ scale: 1.015, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <KeyRound size={16} />
            <span>Consultar nuevamente con PIN</span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
