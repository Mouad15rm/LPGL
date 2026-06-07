import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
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
    navigate(profile.requestPath, {
      state: values,
    });
  }, [navigate, profile.requestPath, values]);

 return (
  <>
    <section className="simulator-page" aria-labelledby={`${profile.id}-title`}>
      <div className="simulator-hero">
        <img src={carousel.currentImage} alt="" aria-hidden="true" />
        <div className="simulator-hero__overlay" />
        <div className="simulator-hero__content">
          <p className="eyebrow">{profile.eyebrow}</p>
          <h1 id={`${profile.id}-title`}>{profile.title}</h1>
          <p>{profile.description}</p>

          {profile.images.length > 1 && (
            <div className="simulator-hero__controls" aria-label="Images">
              <Button
                aria-label="Image précédente"
                className="btn--icon"
                onClick={carousel.showPrevious}
                variant="glass"
              >
                {"<"}
              </Button>
              <Button
                aria-label="Image suivante"
                className="btn--icon"
                onClick={carousel.showNext}
                variant="glass"
              >
                {">"}
              </Button>
            </div>
          )}
        </div>
      </div>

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
              <select
                value={values.typeCredit}
                onChange={(e) => simulator.setTypeCredit(e.target.value)}
              >
                {profile.creditTypes.map((creditType) => (
                  <option key={creditType} value={creditType}>
                    {creditType}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Catégorie</span>
              <select
                value={values.categorie}
                onChange={(e) => simulator.setCategorie(e.target.value)}
              >
                {profile.categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <RangeField
              label="Montant"
              max={profile.amount.max}
              min={profile.amount.min}
              name="montant"
              step={profile.amount.step}
              suffix="Dh"
              value={values.montant}
              onChange={simulator.updateAmount}
            />

            <RangeField
              label="Durée"
              max={profile.duration.max}
              min={profile.duration.min}
              name="duree"
              step={profile.duration.step}
              value={values.duree}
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

          <Button className="btn--full" onClick={requestCredit}>
            Demander Mon Crédit
          </Button>
        </div>
      </div>
    </section>

    {/* ✅ FOOTER (outside section but still inside return) */}
    {profile.items && (
      <div className="credit-footer">
        {profile.items.map((item, index) => (
          <div key={index} className="credit-footer__card">
            <img src={item.image} alt="" />
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    )}
  </>
);
}

function RangeField({ label, value, suffix, ...props }) {
  return (
    <label className="range-field">
      <span>
        {label} :
        <strong>
          {props.name === "montant"
            ? `${formatCurrency(value)} ${suffix}`
            : formatDuration(value)}
        </strong>
      </span>
      <input type="range" value={value} {...props} />
    </label>
  );
}
