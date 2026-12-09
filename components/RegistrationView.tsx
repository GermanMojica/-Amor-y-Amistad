"use client";

import React, { useState } from "react";
import { Gift, Sparkles, AlertCircle, KeyRound, Loader2, Eye, EyeOff, Ticket } from "lucide-react";
import { isValidName, isValidEmailOrUsername, isValidPin } from "@/lib/normalization";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "motion/react";

interface RegistrationViewProps {
  participantCount: number;
  onParticipantRegistered: () => void;
}

const formContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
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

export default function RegistrationView({
  participantCount,
  onParticipantRegistered,
}: RegistrationViewProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [giftNotes, setGiftNotes] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [registeredUser, setRegisteredUser] = useState<{
    name: string;
    email: string;
    giftNotes?: string | null;
  } | null>(null);

  const completedSteps =
    (name.trim().length >= 2 ? 1 : 0) +
    (email.trim().length >= 2 ? 1 : 0) +
    (pin.length >= 4 ? 1 : 0);
  const progressPercent = Math.round((completedSteps / 3) * 100);

  const fireFestiveConfetti = () => {
    const colors = ["#A81822", "#C59B38", "#1B4332", "#FAF5EB"];
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0.1, y: 0.65 },
      colors,
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 0.9, y: 0.65 },
      colors,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const nameCheck = isValidName(name);
    if (!nameCheck.valid) {
      setErrorMessage(nameCheck.error || "Por favor ingresa un nombre válido.");
      return;
    }

    const emailCheck = isValidEmailOrUsername(email);
    if (!emailCheck.valid) {
      setErrorMessage(emailCheck.error || "Por favor ingresa tu correo o usuario.");
      return;
    }

    const pinCheck = isValidPin(pin);
    if (!pinCheck.valid) {
      setErrorMessage(pinCheck.error || "El PIN o clave debe tener al menos 4 dígitos.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/participants/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          giftNotes: giftNotes.trim() || undefined,
          pin: pin.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.error || "No se pudo completar el registro.");
        setLoading(false);
        return;
      }

      fireFestiveConfetti();

      setRegisteredUser({
        name: data.participant.name,
        email: data.participant.email,
        giftNotes: data.participant.giftNotes,
      });

      onParticipantRegistered();
    } catch (err) {
      console.error("Error en registro:", err);
      setErrorMessage("Ocurrió un problema de conexión. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterAnother = () => {
    setName("");
    setEmail("");
    setGiftNotes("");
    setPin("");
    setShowPin(false);
    setErrorMessage(null);
    setRegisteredUser(null);
  };

  const isSubmitDisabled = loading || !name.trim() || !email.trim() || pin.length < 4;

  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <div style={{ textAlign: "center", marginBottom: "0.9rem" }}>
        <p
          className="script-subtitle"
          style={{
            color: "#5C5148",
            marginBottom: "0.2rem",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.4rem",
          }}
        >
          <motion.span
            style={{ display: "inline-flex" }}
            animate={{ rotate: [0, -10, 10, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
          >
            <Gift size={15} color="#A81822" style={{ flexShrink: 0 }} />
          </motion.span>
          <span>Fiesta de Fin de Año</span>
        </p>
        <h1 style={{ fontSize: "clamp(1.5rem, 5.2vw, 1.95rem)", color: "var(--color-primary)", lineHeight: 1.15 }}>
          Sorteo Navideño Tecnoparque
        </h1>
      </div>

      <AnimatePresence mode="wait">
        {registeredUser ? (
          <motion.div
            key="registered-success"
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            style={{ textAlign: "center" }}
          >
            {/* Pase festivo del participante */}
            <div
              style={{
                background: "linear-gradient(145deg, #FFFDF8, rgba(232, 213, 163, 0.22))",
                border: "1.5px solid rgba(197, 155, 56, 0.45)",
                borderRadius: "var(--radius-md)",
                padding: "1.5rem",
                marginBottom: "1.35rem",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 10px 28px rgba(197, 155, 56, 0.14)",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  padding: "0.25rem 0.7rem",
                  borderRadius: "9999px",
                  background: "rgba(27, 67, 50, 0.1)",
                  color: "var(--color-pine)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  marginBottom: "0.85rem",
                }}
              >
                <Ticket size={13} />
                <span>Pase Confirmado</span>
              </div>

              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 340, damping: 18, delay: 0.1 }}
                style={{
                  width: "54px",
                  height: "54px",
                  borderRadius: "50%",
                  background: "rgba(27, 67, 50, 0.12)",
                  border: "1.5px solid rgba(27, 67, 50, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 0.75rem auto",
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <motion.path
                    d="M5 13l4 4L19 7"
                    stroke="#1B4332"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.45, delay: 0.25, ease: "easeOut" }}
                  />
                </svg>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ fontSize: "1.28rem", color: "var(--color-pine)", marginBottom: "0.35rem" }}
              >
                Registro completado con éxito
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.28, type: "spring", stiffness: 300 }}
                style={{ fontSize: "1.22rem", fontWeight: "700", color: "var(--color-text-main)" }}
              >
                {registeredUser.name}
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.34 }}
                style={{ fontSize: "0.88rem", color: "var(--color-gold-dark)", marginTop: "0.2rem", fontWeight: 600 }}
              >
                Usuario: {registeredUser.email}
              </motion.p>

              {registeredUser.giftNotes && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  style={{
                    marginTop: "0.85rem",
                    padding: "0.75rem 1rem",
                    background: "rgba(255, 255, 255, 0.85)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "0.85rem",
                    color: "var(--color-primary)",
                    textAlign: "left",
                  }}
                >
                  <span style={{ fontWeight: 600, color: "var(--color-text-muted)" }}>
                    Tus preferencias guardadas:
                  </span>
                  <p style={{ marginTop: "0.25rem", color: "var(--color-text-main)", fontStyle: "italic" }}>
                    &ldquo;{registeredUser.giftNotes}&rdquo;
                  </p>
                </motion.div>
              )}

              <div
                style={{
                  borderTop: "1.5px dashed rgba(197, 155, 56, 0.45)",
                  margin: "1rem 0 0.85rem",
                }}
              />

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.48 }}
                style={{
                  padding: "0.7rem 0.9rem",
                  background: "rgba(197, 155, 56, 0.1)",
                  border: "1px solid rgba(197, 155, 56, 0.3)",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "0.82rem",
                  color: "var(--color-text-muted)",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.5rem",
                  textAlign: "left",
                }}
              >
                <KeyRound size={16} style={{ flexShrink: 0, marginTop: "2px", color: "var(--color-gold-dark)" }} />
                <span>
                  <strong>Importante:</strong> Usa tu correo/usuario (<strong>{registeredUser.email}</strong>) y tu PIN para consultar a quién te tocó cuando inicie el sorteo.
                </span>
              </motion.div>
            </div>

            <p style={{ fontSize: "0.88rem", color: "var(--color-text-subtle)", marginBottom: "1.35rem" }}>
              El organizador habilitará el sorteo cuando todos los participantes estén registrados.
            </p>

            <motion.button
              type="button"
              onClick={handleRegisterAnother}
              className="btn-secondary"
              whileHover={{ scale: 1.015, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              Registrar a otro participante
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            key="registration-form"
            onSubmit={handleSubmit}
            variants={formContainerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -12 }}
          >
            {/* Barra de progreso festiva del registro */}
            <motion.div variants={formItemVariants} style={{ marginBottom: "1rem" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: completedSteps === 3 ? "var(--color-pine)" : "var(--color-text-subtle)",
                  marginBottom: "0.35rem",
                }}
              >
                <span>Tu pase de registro</span>
                <span>{completedSteps}/3 campos listos</span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: "6px",
                  borderRadius: "9999px",
                  background: "rgba(197, 155, 56, 0.18)",
                  overflow: "hidden",
                }}
              >
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  style={{
                    height: "100%",
                    borderRadius: "9999px",
                    background:
                      completedSteps === 3
                        ? "linear-gradient(90deg, #1B4332, #2D5A3F)"
                        : "linear-gradient(90deg, #A81822, #C59B38)",
                  }}
                />
              </div>
            </motion.div>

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

            <motion.div className="form-row-2col" variants={formItemVariants}>
              <div className="form-group">
                <label className="form-label" htmlFor="fullName">
                  Nombre completo <span style={{ color: "var(--color-primary)" }}>*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  className="form-input"
                  placeholder="Ej: Juan Pérez"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={loading}
                  autoComplete="name"
                  maxLength={50}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Correo o Usuario <span style={{ color: "var(--color-primary)" }}>*</span>
                </label>
                <input
                  id="email"
                  type="text"
                  className="form-input"
                  placeholder="Ej: juan@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  autoComplete="username"
                  maxLength={80}
                  required
                />
              </div>
            </motion.div>

            <motion.div className="form-group" variants={formItemVariants}>
              <label className="form-label" htmlFor="giftNotes">
                Sugerencias de regalo <span style={{ color: "var(--color-text-subtle)", fontWeight: 400 }}>(opcional)</span>
              </label>
              <textarea
                id="giftNotes"
                className="form-input"
                placeholder="Qué te gusta, qué no, dulces, detalles... (solo lo verá quien te saque)"
                value={giftNotes}
                onChange={(e) => setGiftNotes(e.target.value)}
                disabled={loading}
                maxLength={300}
                rows={2}
                style={{ resize: "vertical", fontSize: "0.9rem", lineHeight: "1.4" }}
              />
            </motion.div>

            <motion.div className="form-group" variants={formItemVariants}>
              <label className="form-label" htmlFor="pin">
                PIN personal de acceso <span style={{ color: "var(--color-primary)" }}>*</span>
              </label>
              <div style={{ position: "relative" }}>
                <input
                  id="pin"
                  type={showPin ? "text" : "password"}
                  className="form-input"
                  placeholder="Clave de 4+ caracteres para ver tu resultado"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  disabled={loading}
                  maxLength={12}
                  style={{ paddingRight: "2.75rem" }}
                  required
                />
                <motion.button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  whileTap={{ scale: 0.88 }}
                  aria-label={showPin ? "Ocultar PIN" : "Mostrar PIN"}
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

            <motion.div style={{ marginTop: "1rem" }} variants={formItemVariants}>
              <motion.button
                type="submit"
                className="btn-primary"
                disabled={isSubmitDisabled}
                style={{ position: "relative", overflow: "hidden" }}
                whileHover={isSubmitDisabled ? undefined : { scale: 1.015, y: -1 }}
                whileTap={isSubmitDisabled ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                {!isSubmitDisabled && !loading && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ x: ["-120%", "220%"] }}
                    transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "45%",
                      height: "100%",
                      background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.25), transparent)",
                      transform: "skewX(-20deg)",
                      pointerEvents: "none",
                    }}
                  />
                )}
                {loading ? (
                  <>
                    <motion.span
                      style={{ display: "inline-flex" }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Loader2 size={17} />
                    </motion.span>
                    <span>Procesando registro...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={17} />
                    <span>Completar Registro</span>
                  </>
                )}
              </motion.button>
            </motion.div>

            <motion.div
              variants={formItemVariants}
              style={{
                textAlign: "center",
                marginTop: "0.75rem",
                fontSize: "0.82rem",
                color: "var(--color-text-subtle)",
              }}
            >
              <motion.span
                key={participantCount}
                initial={{ scale: 1.15, color: "#A81822" }}
                animate={{ scale: 1, color: "var(--color-text-subtle)" }}
                transition={{ duration: 0.35 }}
                style={{ display: "inline-block" }}
              >
                {participantCount} {participantCount === 1 ? "participante registrado" : "participantes registrados"}
              </motion.span>
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
