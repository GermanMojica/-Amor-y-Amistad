"use client";

import React from "react";
import { Clock, Users, Gift } from "lucide-react";
import { motion } from "motion/react";

interface ReadyViewProps {
  participantCount: number;
}

export default function ReadyView({ participantCount }: ReadyViewProps) {
  return (
    <motion.div
      className="glass-card"
      style={{ textAlign: "center" }}
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <motion.div
        animate={{ y: [0, -5, 0], rotate: [0, -3, 3, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "56px",
          height: "56px",
          borderRadius: "16px",
          background: "linear-gradient(135deg, rgba(168, 24, 34, 0.1), rgba(197, 155, 56, 0.18))",
          border: "1px solid rgba(197, 155, 56, 0.4)",
          marginBottom: "1rem",
        }}
      >
        <Gift size={26} color="#A81822" />
      </motion.div>

      <p className="script-subtitle" style={{ color: "#5C5148", marginBottom: "0.15rem" }}>
        Fiesta de Fin de Año
      </p>
      <h1 style={{ fontSize: "clamp(1.38rem, 4.8vw, 1.75rem)", color: "var(--color-primary)", marginBottom: "0.5rem" }}>
        Registro Cerrado
      </h1>

      <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem", marginBottom: "1.5rem" }}>
        Todos los participantes han sido registrados. El intercambio de regalos está listo para comenzar.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        style={{
          background: "rgba(197, 155, 56, 0.1)",
          border: "1px solid rgba(197, 155, 56, 0.35)",
          borderRadius: "var(--radius-md)",
          padding: "1.25rem",
          marginBottom: "1.5rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
          <Users size={18} color="#9E7A22" />
          <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--color-text-main)" }}>
            {participantCount} participantes listos
          </span>
        </div>
        <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginTop: "0.4rem" }}>
          El organizador activará las asignaciones en breve. Ten a mano tu PIN de acceso.
        </p>
      </motion.div>

      <motion.div
        animate={{ opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem", color: "var(--color-text-subtle)", fontSize: "0.82rem" }}
      >
        <Clock size={15} />
        <span>En espera de activación por parte del organizador</span>
      </motion.div>
    </motion.div>
  );
}
