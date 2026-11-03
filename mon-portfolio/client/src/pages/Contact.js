import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG } from "../config/emailjs";
import { useArcade } from "../shared/ArcadeContext";
import { usePageControls } from "../shared/ArcadeControls";
export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [state, setState] = useState("idle");
  const { play, motionEnabled } = useArcade();
  usePageControls({
    title: "PRENDRE CONTACT",
    selection: "ÉCRIVONS LA SUITE ENSEMBLE",
    hint: "← → pages · ↑ ↓ défiler · A remplir",
    confirmLabel: "REMPLIR",
    confirm: () => {
      const field = document.getElementById("name");
      field?.scrollIntoView({
        block: "center",
        behavior: motionEnabled ? "smooth" : "auto",
      });
      field?.focus({ preventScroll: true });
    },
  });
  const update = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
    if (state !== "sending") setState("idle");
  };
  const submit = async (event) => {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject,
          message: form.message.trim(),
          to_email: "da.quentin.savigny@gmail.com",
        },
        EMAILJS_CONFIG.PUBLIC_KEY,
      );
      setState("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      play("select");
    } catch {
      setState("error");
    }
  };
  return (
    <section className="page-content contact-page">
      <div className="page-heading" data-reveal>
        <div>
          <p className="eyebrow">STAGE 04 / LA SUITE S’ÉCRIT À DEUX</p>
          <h1>
            LET’S <span>CONTINUE?</span>
          </h1>
        </div>
        <p>
          Un projet, une idée, une opportunité ?<br />
          La partie peut commencer.
        </p>
      </div>
      <div className="contact-layout">
        <div className="contact-copy" data-reveal>
          <div className="contact-symbol" aria-hidden="true">
            ↗
          </div>
          <h2>
            READY FOR
            <br />
            <span>THE NEXT LEVEL.</span>
          </h2>
          <p>
            Parlons de votre projet. Direction artistique, motion design,
            création visuelle ou expérience digitale : je suis curieux de
            découvrir ce que vous avez en tête.
          </p>
          <div className="direct-contacts">
            <a href="mailto:quentinsavigny@protonmail.com">
              <small>01 / PAR EMAIL</small>
              <span>quentinsavigny@protonmail.com ↗</span>
            </a>
            <a href="tel:+33671638306">
              <small>02 / PAR TÉLÉPHONE</small>
              <span>06 71 63 83 06 ↗</span>
            </a>
            <span className="contact-location">
              <i className="status-dot" /> PARIS, FRANCE
            </span>
          </div>
        </div>
        <div
          className={`form-panel transmission-${state}`}
          data-reveal
          data-motion-delay="65"
        >
          <div className="form-title">
            <span>NEW TRANSMISSION</span>
            <span aria-hidden="true">● ● ●</span>
          </div>
          <form onSubmit={submit} className="contact-form">
            {state === "sending" && (
              <div className="transmission-signal" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            )}
            <div className="form-row">
              <label htmlFor="name">
                VOTRE NOM <span>*</span>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={update}
                  required
                  maxLength="120"
                  placeholder="Comment vous appelez-vous ?"
                />
              </label>
              <label htmlFor="email">
                VOTRE EMAIL <span>*</span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update}
                  required
                  maxLength="254"
                  placeholder="vous@exemple.fr"
                />
              </label>
            </div>
            <label htmlFor="subject">
              QUEL EST LE PROJET ? <span>*</span>
              <select
                id="subject"
                name="subject"
                value={form.subject}
                onChange={update}
                required
              >
                <option value="">Choisir un sujet</option>
                <option value="collaboration">Une collaboration</option>
                <option value="project">Un projet créatif</option>
                <option value="recrutement">
                  Une opportunité professionnelle
                </option>
                <option value="freelance">Une mission freelance</option>
                <option value="other">Autre chose</option>
              </select>
            </label>
            <label htmlFor="message">
              VOTRE MESSAGE <span>*</span>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={update}
                required
                minLength="10"
                maxLength="5000"
                rows="5"
                placeholder="L’idée, l’envie, le contexte… racontez-moi."
              />
            </label>
            <small className="form-required">* Champs obligatoires</small>
            <button
              className="button-primary submit-button"
              type="submit"
              disabled={state === "sending"}
              aria-busy={state === "sending"}
            >
              {state === "sending"
                ? "TRANSMISSION EN COURS…"
                : "ENVOYER LE MESSAGE"}
              <span aria-hidden="true">↗</span>
            </button>
            <div
              className={`form-status status-${state}`}
              role="status"
              aria-live="polite"
            >
              {state === "success" && (
                <>
                  <svg
                    className="success-check"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>
                  <span>
                    MESSAGE ENVOYÉ. Merci ! Je vous répondrai dès que possible.
                  </span>
                </>
              )}
              {state === "error" && (
                <>
                  L’envoi a échoué. Votre message est conservé. Réessayez ou{" "}
                  <a href="mailto:quentinsavigny@protonmail.com">
                    écrivez-moi directement
                  </a>
                  .
                </>
              )}
            </div>
            <p className="form-note">
              Vos coordonnées serviront à vous répondre.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
