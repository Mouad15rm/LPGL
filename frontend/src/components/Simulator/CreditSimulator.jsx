import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import Button from "../Button/Button";
import ProfileTabs from "../ProfileTabs/ProfileTabs";
import { useCreditSimulator } from "../../hooks/useCreditSimulator";
import { useImageCarousel } from "../../hooks/useImageCarousel";
import { formatCurrency, formatDuration } from "../../utils/formatters";

export default function CreditSimulator({ profile }) {
  const navigate = useNavigate();

  const carousel = useImageCarousel(profile.images);
  const simulator = useCreditSimulator(profile);
  const { values } = simulator;

  const requestCredit = useCallback(() => {
    navigate(profile.requestPath, { state: values });
  }, [navigate, profile.requestPath, values]);

  const colors = {
    primaryCyan: "#00C2E0",
    textDark: "#0f172a",
    textMuted: "#475569",
    bgLight: "#f8fafc",
    borderLight: "#e2e8f0",
  };

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="simulator-page" aria-labelledby={`${profile.id}-title`}>
        <div className="simulator-hero">
          <img src={carousel.currentImage} alt="" aria-hidden="true" />
          <div className="simulator-hero__overlay" />

          <div className="simulator-hero__content">
            <p className="eyebrow">{profile.eyebrow}</p>
            <h1 id={`${profile.id}-title`}>{profile.title}</h1>
            <p>{profile.description}</p>
{profile.images.length > 1 && (
  <div 
    className="simulator-hero__controls" 
    style={{ 
      display: "flex", 
      justifyContent: "center", // Centre horizontalement
      alignItems: "center",     // Aligne verticalement
      gap: "20px",              // Espace entre les éléments
      margin: "20px auto 0 auto", // Force le centrage du bloc lui-même
      width: "fit-content"      // Le bloc ne prend que la largeur nécessaire et se centre
    }}
  >
    <Button 
      onClick={carousel.showPrevious} 
      style={{ 
        width: "45px", 
        height: "45px", 
        borderRadius: "50%", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        padding: "0",
        backgroundColor: "#fff",
        border: "1px solid #e2e8f0"
      }}
    >
      {"<"}
    </Button>

    <div style={{ display: "flex", gap: "8px" }}>
      {profile.images.map((_, index) => (
        <span 
          key={index}
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            backgroundColor: index === carousel.currentIndex ? "#00C2E0" : "#ccc"
          }}
        />
      ))}
    </div>

    <Button 
      onClick={carousel.showNext} 
      style={{ 
        width: "45px", 
        height: "45px", 
        borderRadius: "50%", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        padding: "0",
        backgroundColor: "#fff",
        border: "1px solid #e2e8f0"
      }}
    >
      {">"}
    </Button>
  </div>
)}
          </div>
        </div>

        {/* ================= PANEL ================= */}
        <div className="simulator-panel">
          <ProfileTabs />

          <div className="panel-card">
            <div className="panel-card__header">
              <p className="eyebrow">Votre estimation</p>
              <h2>Configurez votre demande</h2>
            </div>

            <div className="form-grid form-grid--one">
              <label className="field">
                <span>Type de Crédit</span>
                <select value={values.typeCredit} onChange={(e) => simulator.setTypeCredit(e.target.value)}>
                  {profile.creditTypes.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Catégorie</span>
                <select value={values.categorie} onChange={(e) => simulator.setCategorie(e.target.value)}>
                  {profile.categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>

              <RangeField
                label="Montant"
                value={values.montant}
                min={profile.amount.min}
                max={profile.amount.max}
                step={profile.amount.step}
                name="montant"
                suffix="Dh"
                onChange={simulator.updateAmount}
              />

              <RangeField
                label="Durée"
                value={values.duree}
                min={profile.duration.min}
                max={profile.duration.max}
                step={profile.duration.step}
                name="duree"
                onChange={simulator.updateDuration}
              />
            </div>

            <div className="summary-strip">
              <div>
                <span>Montant</span>
                <strong>{formatCurrency(values.montant)} Dh</strong>
              </div>
              <div>
                <span>Durée</span>
                <strong>{formatDuration(values.duree)}</strong>
              </div>
            </div>

            <Button
              className="btn--full"
              onClick={requestCredit}
              style={{ background: colors.primaryCyan, color: "#fff" }}
            >
              Demander Mon Crédit
            </Button>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ITEMS ================= */}
      {profile.items && (
        <div className="credit-footer">
          {profile.items.map((item, i) => (
            <div key={i} className="credit-footer__card">
              <img src={item.image} alt="" />
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* ================= ENGAGEMENT ================= */}
      {profile.engagement && (
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ padding: "60px 20px", background: "#fff" }}
        >
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "50px" }}>
            <img src={profile.engagement.image} style={{ width: "100%", borderRadius: "20px", height: "420px" }} />

            <div>
              <h2>{profile.engagement.title}</h2>
              <p>{profile.engagement.subtitle}</p>

              {profile.engagement.pillars.map((p, i) => (
                <div key={i} style={{ marginBottom: "15px", padding: "15px", background: "#f8fafc", borderLeft: `4px solid ${colors.primaryCyan}` }}>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* ================= SOLUTIONS GRID ================= */}
      {profile.solutionsGrid && (
        <section style={{ padding: "80px 20px", background: colors.bgLight }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <h2 style={{ textAlign: "center", marginBottom: "40px", color: colors.textDark }}>
              {profile.solutionsGrid.title}
            </h2>

            <div className="solutions-grid-responsive" style={{ display: "grid", gap: "24px", gridTemplateColumns: "1fr" }}>
              <style>{`
                @media (min-width: 768px) { .solutions-grid-responsive { grid-template-columns: repeat(2, 1fr) !important; } }
                @media (min-width: 1024px) { .solutions-grid-responsive { grid-template-columns: repeat(3, 1fr) !important; } }
              `}</style>

              {profile.solutionsGrid.cards.map((card, i) => (
                <div
                  key={i}
                  style={{
                    background: "#fff",
                    borderRadius: "20px",
                    overflow: "hidden",
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    flexDirection: "column",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.08)";
                    e.currentTarget.style.transform = "translateY(-8px)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <img src={card.img} alt={card.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
                  
                  <div style={{ padding: "24px", flexGrow: 1, display: "flex", flexDirection: "column" }}>
                    <h3 style={{ margin: "0 0 12px 0", color: colors.textDark }}>{card.title}</h3>
                    <p style={{ color: colors.textMuted, margin: "0 0 20px 0", lineHeight: "1.5", flexGrow: 1 }}>{card.desc}</p>
                    
                    <div style={{ marginTop: "auto" }}>
                      <a href={card.link || "#"} style={{ color: colors.primaryCyan, fontWeight: "700", textDecoration: "none", display: "flex", alignItems: "center", fontSize: "0.95rem" }}>
                        En savoir plus →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= LIFE SOLUTIONS ================= */}
      {profile.lifeSolutions && (
        <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ padding: "80px 20px", background: "#f7faf7" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "50px" }}>
            <img src="/CreditLife.png" style={{ width: "100%", borderRadius: "20px", height: "500px" }} />
            <div>
              <h2>{profile.lifeSolutions.title}</h2>
              <p>{profile.lifeSolutions.subtitle}</p>
              {profile.lifeSolutions.items.map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}>✓ {item}</motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* ================= FEATURES ================= */}
      {profile.featuresBlock && (
        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} style={{ padding: "60px 20px", background: "#fff" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>
            <div>
              {profile.featuresBlock.list.map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </motion.div>
              ))}
              <Button onClick={requestCredit}>Demander un Crédit</Button>
            </div>
            <img src={profile.featuresBlock.sideImage} style={{ width: "100%", borderRadius: "20px" }} />
          </div>
        </motion.section>
      )}
    </>
  );
}

function RangeField({ label, value, suffix, ...props }) {
  return (
    <label className="range-field">
      <span>{label}: <strong>{props.name === "montant" ? `${formatCurrency(value)} ${suffix}` : formatDuration(value)}</strong></span>
      <input type="range" value={value} {...props} />
    </label>
  );
}