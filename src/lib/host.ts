export const HOST_EMAIL = "emily@thegirlsocial.com";

export const hostKinds = [
  "A walk",
  "A casual meetup",
  "A workshop or class",
  "Something else",
] as const;

export type HostIdea = {
  name: string;
  email: string;
  kind: string;
  idea: string;
  whenWhere: string;
  instagram: string;
};

/** One readable note with everything in it, used for both HubSpot and the email fallback. */
export function hostIdeaNote(form: HostIdea): string {
  return [
    `Event idea: ${form.kind}`,
    form.idea.trim(),
    form.whenWhere.trim() && `When and where: ${form.whenWhere.trim()}`,
    form.instagram.trim() && `Instagram: ${form.instagram.trim()}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}
