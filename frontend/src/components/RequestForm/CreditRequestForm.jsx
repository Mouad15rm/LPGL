import { useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import Button from "../Button/Button";
import Field from "../Field/Field";
import { useFormSteps } from "../../hooks/useFormSteps";
import { createInitialValues } from "../../services/requestForms";
import { getCreditProfile } from "../../services/creditProfiles";

export default function CreditRequestForm({ config }) {
  const { state } = useLocation();
  const profile = getCreditProfile(config.profileId);
  const initialValues = createInitialValues(config, state);

  const handleSubmit = useCallback((values) => {
    console.info("Credit request submitted", values);
  }, []);

  const form = useFormSteps({
    initialValues,
    onSubmit: handleSubmit,
    steps: config.steps,
  });

  if (form.submitted) {
    return (
      <section className="request-page request-page--success">
        <div className="success-card">
          <p className="eyebrow">Demande reçue</p>
          <h1>{config.successTitle}</h1>
          <p>
            Votre dossier est complet côté interface. Un conseiller peut
            maintenant traiter les informations saisies.
          </p>
          <Link className="btn btn--primary" to={profile.simulatorPath}>
            Revenir au simulateur
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="request-page" aria-labelledby={`${config.profileId}-form`}>
      <div className="request-intro">
        <p className="eyebrow">{profile.navLabel}</p>
        <h1 id={`${config.profileId}-form`}>{config.title}</h1>
        <p>{config.description}</p>
      </div>

      <form className="request-card" noValidate onSubmit={form.submit}>
        <div className="stepper" aria-label="Progression du formulaire">
          {config.steps.map((step, index) => (
            <div
              className={`stepper__item ${
                index === form.currentStepIndex ? "is-active" : ""
              }`.trim()}
              key={step.title}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step.title}</strong>
            </div>
          ))}
        </div>

        <div className="progress-bar" aria-hidden="true">
          <span style={{ width: `${form.progress}%` }} />
        </div>

        <div className="form-grid">
          {form.currentStep.fields.map((field) => (
            <Field
              error={form.errors[field.name]}
              field={field}
              key={field.name}
              value={form.values[field.name] ?? ""}
              onChange={form.handleFieldChange}
            />
          ))}
        </div>

        <div className="privacy-note">
          Conformément à la loi 09-08, vos données personnelles sont utilisées
          uniquement pour l'étude de votre demande de crédit.
        </div>

        <div className="form-actions">
          {form.currentStepIndex > 0 && (
            <Button onClick={form.goPrevious} variant="secondary">
              Précédent
            </Button>
          )}

          {form.isLastStep ? (
            <Button type="submit">Envoyer la demande</Button>
          ) : (
            <Button onClick={form.goNext}>Suivant</Button>
          )}
        </div>
      </form>
    </section>
  );
}
