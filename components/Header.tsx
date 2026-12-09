"use client";

import React from "react";
import { Lock, UserPlus, Clock, Sparkles, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  state: "REGISTRATION" | "READY" | "DRAWING" | "FINISHED";
  participantCount: number;
  revealedCount?: number;
  onOpenAdmin: () => void;
}

export default function Header({
  state,
  participantCount,
  revealedCount = 0,
  onOpenAdmin,
}: HeaderProps) {
  const getBadgeInfo = () => {
    switch (state) {
      case "REGISTRATION":
        return {
          className: "brand-badge registration",
          icon: <UserPlus size={14} />,
          text: `Registro abierto (${participantCount} registrados)`,
        };
      case "READY":
        return {
          className: "brand-badge ready",
          icon: <Clock size={14} />,
          text: `Listo para sortear (${participantCount} participantes)`,
        };
      case "DRAWING":
        return {
          className: "brand-badge drawing",
          icon: <Sparkles size={14} />,
          text: `Sorteo en curso (${revealedCount} de ${participantCount} consultados)`,
        };
      case "FINISHED":
        return {
          className: "brand-badge finished",
          icon: <CheckCircle2 size={14} />,
          text: `Sorteo completado (${participantCount} participantes)`,
        };
      default:
        return {
          className: "brand-badge",
          icon: null,
          text: "Fin de Año · Tecnoparque",
        };
    }
  };

  const badge = getBadgeInfo();

  return (
    <motion.header
      className="header-bar"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${state}-${participantCount}-${revealedCount}`}
          className={badge.className}
          initial={{ opacity: 0, y: -4, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.97 }}
          transition={{ duration: 0.22 }}
        >
          {badge.icon}
          <span>{badge.text}</span>
        </motion.div>
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={onOpenAdmin}
        className="btn-icon"
        title="Panel de administración"
        aria-label="Acceso Organizador"
        whileHover={{ scale: 1.08, rotate: -6 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
      >
        <Lock size={15} />
      </motion.button>
    </motion.header>
  );
}
