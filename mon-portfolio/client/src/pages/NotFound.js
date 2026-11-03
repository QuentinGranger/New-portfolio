import React from "react";
import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="not-found page-content">
      <p className="eyebrow">GAME OVER / PAGE INTROUVABLE</p>
      <h1>
        4<span>0</span>4
      </h1>
      <h2>CE NIVEAU N’EXISTE PAS.</h2>
      <p>Un petit détour dans les pixels. Revenons à la partie.</p>
      <Link to="/" className="button-primary">
        RETOUR À L’ACCUEIL ↗
      </Link>
    </section>
  );
}
