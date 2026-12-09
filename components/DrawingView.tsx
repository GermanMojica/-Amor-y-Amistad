"use client";

import React, { useState } from "react";
import { Gift, Sparkles, AlertCircle, Eye, EyeOff, Lightbulb, ShieldCheck, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "motion/react";

interface DrawingViewProps {
  onRevealed: () => void;
}

const formContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

const formItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 320, damping: 26 },
  },
};

export default function DrawingView({ onRevealed }: DrawingViewProps) {
  const [email, setEmail] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [animationStep, setAnimationStep] = useState<"IDLE" | "PREPARING" | "REVEALED">("IDLE");
  const [revealedData, setRevealedData] = useState<{
    receiverName: string;
    receiverGiftNotes?: string | null;
  } | null>(null);

  const fireRevealConfetti = () => {
    const colors = ["#A81822", "#C59B38", "#1B4332", "#FAF5EB", "#FFD166"];
    confetti({
      particleCount: 75,
      spread: 75,
      origin: { y: 0.52 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.08, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.92, y: 0.65 },
        colors,
      });
    }, 180);
  };

  const handleReveal = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim()) {
      setErrorMessage("Por favor ingresa tu correo electrónico o nombre de usuario.");
      return;
    }

    if (!pin || pin.length < 4) {
      setErrorMessage("Por favor ingresa tu PIN o clave de acceso.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/draw/reveal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          pin: pin.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.error || "No se pudo verificar la información.");
        setLoading(false);
        return;
      }

      setAnimationStep("PREPARING");

      setTimeout(() => {
        setRevealedData({
          receiverName: data.receiver.name,
          receiverGiftNotes: data.receiver.giftNotes,
        });
        setAnimationStep("REVEALED");
        setLoading(false);
        fireRevealConfetti();
        onRevealed();
      }, 1500);
    } catch (err) {
      console.error("Error al revelar:", err);
      setErrorMessage("Error de conexión al obtener tu amigo secreto.");
      setLoading(false);
    }
  };

  const isSubmitDisabled = loading || !email.trim() || pin.length < 4;

  return (
    <motion.div
      className="glass-card"
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <AnimatePresence mode="wait">
        {animationStep === "PREPARING" && (
          <motion.div
            key="preparing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.3 }}
            style={{ textAlign: "center", padding: "2.75rem 1rem", position: "relative" }}
          >
            {/* Halo dorado pulsante */}
            <motion.div
              animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0.75, 0.35] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute",
                top: "38%",
                left: "50%",
                width: "110px",
                height: "110px",
                transform: "translate(-50%, -50%)",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(197, 155, 56, 0.45) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            {/* Caja de regalo vibrando con anticipación */}
            <motion.div
              animate={{
                rotate: [0, -8, 8, -10, 10, -5, 5, 0],
                scale: [1, 1.08, 0.98, 1.12, 1],
                y: [0, -6, 0, -4, 0],
              }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "74px",
                height: "74px",
                borderRadius: "20px",
                background: "linear-gradient(135deg, rgba(168, 24, 34, 0.14), rgba(197, 155, 56, 0.25))",
                border: "1.5px solid rgba(197, 155, 56, 0.55)",
                boxShadow: "0 12px 28px rgba(168, 24, 34, 0.18)",
                marginBottom: "1.35rem",
                position: "relative",
              }}
            >
              <Gift size={34} color="#A81822" />
            </motion.div>

            <motion.h2
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              style={{ fontSize: "1.4rem", color: "var(--color-primary)" }}
            >
              Abriendo tu regalo secreto...
            </motion.h2>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem", marginTop: "0.4rem" }}>
              Consultando asignación confidencial
            </p>
          </motion.div>
        )}

        {animationStep === "REVEALED" && revealedData && (
          <motion.div
            key="revealed"
            className="secret-reveal-card"
            initial={{ opacity: 0, scale: 0.78, rotateX: 22, y: 20 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 16, delay: 0.12 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "54px",
                height: "54px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, rgba(168, 24, 34, 0.12), rgba(197, 155, 56, 0.22))",
                border: "1px solid rgba(197, 155, 56, 0.5)",
                marginBottom: "1rem",
              }}
            >
              <Gift size={26} color="#A81822" />
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{
                fontSize: "1rem",
                color: "var(--color-text-muted)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Tu regalo de Fin de Año es para:
            </motion.h3>

            <motion.div
              className="friend-name-display"
              initial={{ opacity: 0, scale: 0.72, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 16, delay: 0.32 }}
            >
              {revealedData.receiverName}
            </motion.div>

            {/* Sección de gustos y pistas de regalo */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              {revealedData.receiverGiftNotes ? (
                <div
                  style={{
                    marginTop: "1.25rem",
                    padding: "1.1rem",
                    background: "rgba(255, 255, 255, 0.85)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-md)",
                    textAlign: "left",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      color: "var(--color-primary)",
                      fontWeight: 600,
                      fontSize: "0.85rem",
                      marginBottom: "0.4rem",
                    }}
                  >
                    <Lightbulb size={15} />
                    <span>Preferencias y sugerencias de regalo:</span>
                  </div>
                  <p
                    style={{
                      color: "var(--color-text-main)",
                      fontSize: "0.92rem",
                      lineHeight: "1.45",
                      fontStyle: "italic",
                    }}
                  >
                    &ldquo;{revealedData.receiverGiftNotes}&rdquo;
                  </p>
                </div>
              ) : (
                <p
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--color-text-subtle)",
                    marginTop: "0.5rem",
                  }}
                >
                  (Este participante no registró notas o sugerencias específicas)
                </p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.56 }}
              style={{
                marginTop: "1.5rem",
                padding: "0.75rem 1rem",
                background: "rgba(27, 67, 50, 0.08)",
                border: "1px solid rgba(27, 67, 50, 0.25)",
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.45rem",
                color: "var(--color-pine)",
                fontSize: "0.85rem",
                fontWeight: 600,
              }}
            >
              <ShieldCheck size={16} />
              <span>Recuerda mantener el resultado en confidencialidad.</span>
            </motion.div>

            <motion.button
              type="button"
              onClick={() => {
                setAnimationStep("IDLE");
                setPin("");
                setEmail("");
              }}
              className="btn-secondary"
              style={{ marginTop: "1.5rem" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              whileHover={{ scale: 1.015, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              Volver a la pantalla principal
            </motion.button>
          </motion.div>
        )}

        {animationStep === "IDLE" && (
          <motion.div
            key="idle"
            variants={formContainerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -12 }}
          >
            <motion.div variants={formItemVariants} style={{ textAlign: "center", marginBottom: "1.75rem" }}>
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "52px",
                  height: "52px",
                  borderRadius: "14px",
                  background: "linear-gradient(135deg, rgba(168, 24, 34, 0.1), rgba(197, 155, 56, 0.18))",
                  border: "1px solid rgba(197, 155, 56, 0.4)",
                  marginBottom: "1rem",
                }}
              >
                <Gift size={24} color="#A81822" />
              </motion.div>

              <p className="script-subtitle" style={{ color: "#5C5148", marginBottom: "0.1rem" }}>
                Tecnoparque · Fin de Año
              </p>
              <h1 style={{ fontSize: "clamp(1.55rem, 5vw, 2rem)", color: "var(--color-primary)", marginBottom: "0.35rem" }}>
                Descubre tu Asignación
              </h1>
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.92rem" }}>
                Ingresa con tu correo o usuario y tu PIN para ver a quién te tocó regalar.
              </p>
            </motion.div>

            <form onSubmit={handleReveal}>
              <AnimatePresence>
                {errorMessage && (
                  <motion.div
                    className="alert alert-error"
                    initial={{ opacity: 0, y: -8, x: -6 }}
                    animate={{ opacity: 1, y: 0, x: [0, -5, 5, -3, 3, 0] }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                  >
                    <AlertCircle size={18} style={{ flexShrink: 0 }} />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div className="form-group" variants={formItemVariants}>
                <label className="form-label" htmlFor="loginEmail">
                  Correo electrónico o Usuario <span style={{ color: "var(--color-primary)" }}>*</span>
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    id="loginEmail"
                    type="text"
                    className="form-input"
                    placeholder="Tu correo o usuario registrado"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    autoComplete="username"
                    required
                  />
                </div>
              </motion.div>

              <motion.div className="form-group" variants={formItemVariants}>
                <label className="form-label" htmlFor="loginPin">
                  PIN o Clave de acceso <span style={{ color: "var(--color-primary)" }}>*</span>
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    id="loginPin"
                    type={showPin ? "text" : "password"}
                    className="form-input"
                    placeholder="Tu clave de acceso"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    maxLength={12}
                    disabled={loading}
                    style={{ paddingRight: "2.75rem" }}
                    required
                  />
                  <motion.button
                    type="button"
                    onClick={() => setShowPin(!showPin)}
                    whileTap={{ scale: 0.88 }}
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      color: "var(--color-text-subtle)",
                      cursor: "pointer",
                      padding: "4px",
                    }}
                    tabIndex={-1}
                  >
                    {showPin ? <EyeOff size={17} /> : <Eye size={17} />}
                  </motion.button>
                </div>
              </motion.div>

              <motion.div style={{ marginTop: "1.5rem" }} variants={formItemVariants}>
                <motion.button
                  type="submit"
                  className="btn-primary"
                  disabled={isSubmitDisabled}
                  whileHover={isSubmitDisabled ? undefined : { scale: 1.015, y: -1 }}
                  whileTap={isSubmitDisabled ? undefined : { scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                  {loading ? (
                    <>
                      <motion.span
                        style={{ display: "inline-flex" }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Loader2 size={17} />
                      </motion.span>
                      <span>Verificando...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={17} />
                      <span>Ver Asignación</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
