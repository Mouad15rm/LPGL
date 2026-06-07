import { useCallback, useMemo, useState } from "react";

export function useCreditSimulator(profile) {
  const [typeCredit, setTypeCredit] = useState(profile.creditTypes[0] ?? "");
  const [categorie, setCategorie] = useState(profile.categories[0] ?? "");
  const [montant, setMontant] = useState(profile.amount.defaultValue);
  const [duree, setDuree] = useState(profile.duration.defaultValue);

  const payload = useMemo(
    () => ({
      profileId: profile.id,
      typeCredit,
      categorie,
      montant: Number(montant),
      duree: Number(duree),
    }),
    [categorie, duree, montant, profile.id, typeCredit]
  );

  const updateAmount = useCallback((event) => {
    setMontant(Number(event.target.value));
  }, []);

  const updateDuration = useCallback((event) => {
    setDuree(Number(event.target.value));
  }, []);

  return {
    values: payload,
    setTypeCredit,
    setCategorie,
    updateAmount,
    updateDuration,
  };
}
