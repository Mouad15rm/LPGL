import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ContacterNous() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    email: "",
    telephone: "",
    sujet: "Demande d'informations", // Nouvelle clé pour le sujet du message
    message: "",
    acceptTerms: false
  });

  const colors = {
    primaryCyan: "#00C2E0",
    textDark: "#0f172a",
    textMuted: "#475569",
    bgLight: "#f8fafc",
    borderLight: "#e2e8f0"
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Données de contact Jet Salaf soumises :", formData);
    alert(`Votre ${formData.sujet.toLowerCase()} a bien été envoyée à l'équipe Jet Salaf !`);
  };

  return (
    <div style={{ background: "#ffffff", fontFamily: "sans-serif", paddingTop: "40px" }}>
      
      {/* SECTION PRINCIPALE : FORMULAIRE ET COORDONNÉES */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px 60px 20px", display: "grid", gridTemplateColumns: "1fr 2fr", gap: "50px" }}>
        
        {/* BLOC GAUCHE : COORDONNÉES */}
        <aside style={{ display: "flex", flexDirection: "column", gap: "35px" }}>
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: colors.textDark, margin: "0 0 15px 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Nous contacter :
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              
              <a href="mailto:contact.jetsalaf@gmail.com" style={{ display: "flex", alignItems: "center", gap: "10px", color: colors.textMuted, textDecoration: "none", fontSize: "0.95rem" }}>
                <span style={{ color: colors.primaryCyan, fontSize: "1.2rem" }}>✉</span> contact.jetsalaf@gmail.com
              </a>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <a href="tel:+212522257398" style={{ display: "flex", alignItems: "center", gap: "10px", color: colors.textMuted, textDecoration: "none", fontSize: "0.95rem" }}>
                  <span style={{ color: colors.primaryCyan, fontSize: "1.2rem" }}>📞</span> +212 (0) 522 257 398
                </a>
                <a href="tel:+212656285325" style={{ display: "flex", alignItems: "center", gap: "10px", color: colors.textMuted, textDecoration: "none", fontSize: "0.95rem" }}>
                  <span style={{ color: colors.primaryCyan, fontSize: "1.2rem" }}>📱</span> +212 (0) 656 285 325
                </a>
                <a href="tel:+212656286583" style={{ display: "flex", alignItems: "center", gap: "10px", color: colors.textMuted, textDecoration: "none", fontSize: "0.95rem" }}>
                  <span style={{ color: colors.primaryCyan, fontSize: "1.2rem" }}>📱</span> +212 (0) 656 286 583
                </a>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: colors.textMuted, fontSize: "0.95rem", lineHeight: "1.5" }}>
                <span style={{ color: colors.primaryCyan, fontSize: "1.2rem", marginTop: "-2px" }}>📍</span>
                <span>33, Rue Léonard de Vinci,<br />Maarif - Casablanca</span>
              </div>
            </div>
          </div>

          <div style={{ background: colors.bgLight, padding: "25px", borderRadius: "16px", border: `1px solid ${colors.borderLight}` }}>
            <h4 style={{ margin: "0 0 10px 0", color: colors.textDark, fontWeight: "600", fontSize: "1.05rem" }}>
              Prêt à concrétiser vos projets ?
            </h4>
            <p style={{ margin: "0 0 20px 0", color: colors.textMuted, fontSize: "0.88rem", lineHeight: "1.5" }}>
              Faites le premier pas dès maintenant en simulant votre offre personnalisée.
            </p>
            <button 
              onClick={() => navigate("/")}
              style={{ width: "100%", background: "transparent", border: `1px solid ${colors.textDark}`, padding: "12px", borderRadius: "30px", fontWeight: "600", color: colors.textDark, cursor: "pointer" }}
            >
              Demander mon crédit
            </button>
          </div>
        </aside>

        {/* BLOC DROIT : FORMULAIRE */}
        <main style={{ background: "#ffffff" }}>
          <h2 style={{ fontSize: "1.9rem", fontWeight: "700", color: colors.textDark, margin: "0 0 35px 0", lineHeight: "1.3" }}>
            Pour toute demande de partenariat ou collaboration, merci de remplir le formulaire.
          </h2>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
            
            {/* PRÉNOM & NOM */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem", color: colors.textDark, fontWeight: "500" }}>
                Prénom *
                <input 
                  type="text" 
                  required
                  value={formData.prenom}
                  onChange={(e) => setFormData({...formData, prenom: e.target.value})}
                  style={{ padding: "14px", background: "#fcfdfe", border: `1px solid ${colors.borderLight}`, borderRadius: "8px", fontSize: "0.95rem" }} 
                />
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem", color: colors.textDark, fontWeight: "500" }}>
                Nom de famille *
                <input 
                  type="text" 
                  required
                  value={formData.nom}
                  onChange={(e) => setFormData({...formData, nom: e.target.value})}
                  style={{ padding: "14px", background: "#fcfdfe", border: `1px solid ${colors.borderLight}`, borderRadius: "8px", fontSize: "0.95rem" }} 
                />
              </label>
            </div>

            {/* E-MAIL & TÉLÉPHONE */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem", color: colors.textDark, fontWeight: "500" }}>
                E-mail *
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  style={{ padding: "14px", background: "#fcfdfe", border: `1px solid ${colors.borderLight}`, borderRadius: "8px", fontSize: "0.95rem" }} 
                />
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem", color: colors.textDark, fontWeight: "500" }}>
                Téléphone
                <div style={{ display: "flex", alignItems: "center", border: `1px solid ${colors.borderLight}`, borderRadius: "8px", background: "#fcfdfe", overflow: "hidden" }}>
                  <div style={{ padding: "0 12px", background: "#f1f5f9", height: "100%", display: "flex", alignItems: "center", fontSize: "0.9rem", color: colors.textMuted, borderRight: `1px solid ${colors.borderLight}` }}>
                    🇲🇦 +212
                  </div>
                  <input 
                    type="tel" 
                    value={formData.telephone}
                    onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                    style={{ padding: "14px", width: "100%", border: "none", background: "transparent", fontSize: "0.95rem", outline: "none" }} 
                  />
                </div>
              </label>
            </div>

            {/* NOUVEAU : SÉLECTEUR DE SUJET (PLAGÉ AVANT LE MESSAGE) */}
            <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem", color: colors.textDark, fontWeight: "500" }}>
              Objet de votre demande *
              <select
                value={formData.sujet}
                onChange={(e) => setFormData({...formData, sujet: e.target.value})}
                style={{ 
                  padding: "14px", 
                  background: "#fcfdfe", 
                  border: `1px solid ${colors.borderLight}`, 
                  borderRadius: "8px", 
                  fontSize: "0.95rem",
                  color: colors.textDark,
                  cursor: "pointer",
                  outline: "none"
                }}
              >
                <option value="Demande d'informations">Demande d'informations</option>
                <option value="Réclamation">Réclamation</option>
              </select>
            </label>

            {/* MESSAGE */}
            <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem", color: colors.textDark, fontWeight: "500" }}>
              Message *
              <textarea 
                rows="5" 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Votre message..."
                style={{ padding: "14px", background: "#fcfdfe", border: `1px solid ${colors.borderLight}`, borderRadius: "8px", fontSize: "0.95rem", resize: "vertical" }}
              />
            </label>

            {/* DISCLAIMER LEGAL CNDP */}
            <div style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "10px" }}>
              <p style={{ fontSize: "0.78rem", color: colors.textMuted, lineHeight: "1.6", margin: 0 }}>
                Conformément à la loi 09-08, vous disposez d'un droit d'accès, de rectification et d'opposition au traitement de vos données personnelles. Ce traitement a été autorisé par la CNDP sous le n° D-411/2025.
              </p>
              <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "0.82rem", color: colors.textDark, cursor: "pointer" }}>
                <input 
                  type="checkbox" 
                  required
                  checked={formData.acceptTerms}
                  onChange={(e) => setFormData({...formData, acceptTerms: e.target.checked})}
                  style={{ marginTop: "3px" }} 
                />
                <span>J'ai lu et j'accepte les <a href="#cgs" style={{ color: colors.primaryCyan, textDecoration: "none" }}>Conditions Générales de Service</a>, les <a href="#cc" style={{ color: colors.primaryCyan, textDecoration: "none" }}>Conditions de Courtage</a> et la <a href="#privacy" style={{ color: colors.primaryCyan, textDecoration: "none" }}>Politique de Confidentialité</a>.</span>
              </label>
            </div>

            {/* BOUTON ENVOYER */}
            <div style={{ marginTop: "10px" }}>
              <button 
                type="submit"
                style={{ background: colors.primaryCyan, color: "#ffffff", border: "none", padding: "14px 40px", borderRadius: "30px", fontWeight: "600", fontSize: "0.95rem", cursor: "pointer", boxShadow: "0 4px 14px rgba(0, 194, 224, 0.3)" }}
              >
                Envoyer
              </button>
            </div>

          </form>
        </main>
      </div>

      {/* SECTION GOOGLE MAPS */}
      <section style={{ borderTop: `1px solid ${colors.borderLight}`, background: colors.bgLight, padding: "50px 20px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h3 style={{ fontSize: "1.4rem", fontWeight: "700", color: colors.textDark, marginBottom: "25px", textAlign: "center" }}>
            Notre Agence Jet Salaf à Casablanca (Maarif)
          </h3>
          <div style={{ width: "100%", height: "450px", borderRadius: "20px", overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", border: `1px solid ${colors.borderLight}` }}>
            <iframe
  title="Siège social Jet Salaf Maarif"
  // Remplacez ce src par le lien que Google Maps vous donne après "Copier le HTML"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.754854580231!2d-7.633903124376332!3d33.58557227333633!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d29486c123d1%3A0x6b45a6c117d3b2a!2s33%20Rue%20L%C3%A9onard%20de%20Vinci%2C%20Casablanca!5e0!3m2!1sfr!2sma!4v1717880000000!5m2!1sfr!2sma"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>
          </div>
        </div>
      </section>

    </div>
  );
}