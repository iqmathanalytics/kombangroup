export const ENQUIRE_PARAM = "program";

export function buildEnquireHref(programName: string) {
  const params = new URLSearchParams({ [ENQUIRE_PARAM]: programName });
  return `/?${params.toString()}#contact`;
}

export function readEnquireProgram(search: string) {
  const params = new URLSearchParams(search);
  return params.get(ENQUIRE_PARAM) ?? "";
}
