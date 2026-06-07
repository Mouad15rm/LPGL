import { useCallback, useMemo, useState } from "react";
import { validateFields } from "../utils/validation";

export function useFormSteps({ steps, initialValues, onSubmit }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const currentStep = steps[currentStepIndex];
  const isLastStep = currentStepIndex === steps.length - 1;

  const progress = useMemo(
    () => ((currentStepIndex + 1) / steps.length) * 100,
    [currentStepIndex, steps.length]
  );

  const updateField = useCallback((name, value) => {
    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => {
      if (!current[name]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[name];
      return nextErrors;
    });
  }, []);

  const handleFieldChange = useCallback(
    (event) => {
      const { name, value } = event.target;
      updateField(name, value);
    },
    [updateField]
  );

  const validateCurrentStep = useCallback(() => {
    const nextErrors = validateFields(currentStep.fields, values);
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }, [currentStep.fields, values]);

  const goNext = useCallback(() => {
    if (!validateCurrentStep()) {
      return;
    }

    setCurrentStepIndex((current) => Math.min(current + 1, steps.length - 1));
  }, [steps.length, validateCurrentStep]);

  const goPrevious = useCallback(() => {
    setCurrentStepIndex((current) => Math.max(current - 1, 0));
  }, []);

  const submit = useCallback(
    (event) => {
      event.preventDefault();

      const allErrors = steps.reduce(
        (accumulator, step) => ({
          ...accumulator,
          ...validateFields(step.fields, values),
        }),
        {}
      );

      setErrors(allErrors);

      if (Object.keys(allErrors).length > 0) {
        const firstInvalidStep = steps.findIndex((step) =>
          step.fields.some((field) => allErrors[field.name])
        );
        setCurrentStepIndex(Math.max(firstInvalidStep, 0));
        return;
      }

      setSubmitted(true);
      onSubmit(values);
    },
    [onSubmit, steps, values]
  );

  return {
    currentStep,
    currentStepIndex,
    errors,
    goNext,
    goPrevious,
    handleFieldChange,
    isLastStep,
    progress,
    submitted,
    submit,
    updateField,
    values,
  };
}
