export const isThirdTerm = (termName) => {
  if (!termName) return false;
  const name = String(termName).trim().toLowerCase();
  return name.includes("3rd") || name.includes("third");
};
