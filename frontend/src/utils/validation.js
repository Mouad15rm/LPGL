const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const PHONE_PATTERN = /^(?:\+?212|0)?[5-7]\d{8}$/;

export function validateEmail(value) {
  return EMAIL_PATTERN.test(String(value).trim());
}

export function validatePhone(value) {
  const normalized = String(value).replace(/[\s.-]/g, "");
  return PHONE_PATTERN.test(normalized);
}

export function isNumeric(value) {
  return value !== "" && Number.isFinite(Number(value));
}

export function validateFields(fields, values) {
  return fields.reduce((errors, field) => {
    const value = values[field.name];
    const normalizedValue =
      typeof value === "string" ? value.trim() : String(value ?? "").trim();

    if (field.required && !normalizedValue) {
      errors[field.name] = "Ce champ est obligatoire.";
      return errors;
    }

    if (!normalizedValue) {
      return errors;
    }

    if (field.type === "email" && !validateEmail(normalizedValue)) {
      errors[field.name] = "Veuillez saisir une adresse email valide.";
    }

    if (field.type === "tel" && !validatePhone(normalizedValue)) {
      errors[field.name] = "Veuillez saisir un numéro de téléphone valide.";
    }

    if (field.type === "number" && !isNumeric(normalizedValue)) {
      errors[field.name] = "Veuillez saisir une valeur numérique.";
    }

    return errors;
  }, {});
}
