// Formats a raw price like "339000" into "339.000 €". Leaves already-formatted text untouched.
export const formatPrice = (v: string | null | undefined) => {
  if (!v) return v ?? null;
  const t = v.trim();
  if (/€|eur/i.test(t)) return t;
  const digits = t.replace(/[\s.,]/g, "");
  if (!/^\d+$/.test(digits)) return t;
  return `${Number(digits).toLocaleString("pt-PT").replace(/\s/g, ".")} €`;
};

// Formats a raw area like "156" into "156 m²".
export const formatArea = (v: string | null | undefined) => {
  if (!v) return v ?? null;
  const t = v.trim();
  if (/m2|m²/i.test(t)) return t.replace(/m2/i, "m²");
  return /^[\d.,\s]+$/.test(t) ? `${t} m²` : t;
};
