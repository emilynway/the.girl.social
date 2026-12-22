export const PARTNER_EMAIL = "emily@thegirlsocial.com";

/**
 * HubSpot silently drops fields a form doesn't have, and "Partner Inquiry"
 * has no Company name or Message yet. While this is false the form also opens
 * a ready-written email, so the message still arrives. Flip it to true once
 * both fields are on the HubSpot form.
 */
export const HUBSPOT_SAVES_PARTNER_MESSAGE = false;

export type PartnerOption = {
  id: string;
  /** Label on the form */
  label: string;
  title: string;
  text: string;
  gets: string[];
  example?: string;
  cta: string;
};

export const partnerOptions: PartnerOption[] = [
  {
    id: "sponsor",
    label: "Sponsor an event",
    title: "Sponsor an event",
    text: "Cover the cost of a walk, workshop or evening, and be the reason it happens.",
    gets: [
      "Your name on the event page and invitation",
      "A thank you in our newsletter and on Instagram",
      "A chance to say hello on the day",
    ],
    cta: "Ask about sponsoring",
  },
  {
    id: "products",
    label: "Offer products or a discount",
    title: "Offer your products",
    text: "Put your product in our members' hands, as a giveaway, a tasting or a members' price.",
    gets: [
      "Your product used or tried at a real event",
      "Your offer shared with our members",
      "Honest feedback from the women who tried it",
    ],
    example: "RE:FORM Pilates Studio gave our members 100 kr off their wreath evening.",
    cta: "Ask about products",
  },
  {
    id: "venue",
    label: "Host us at your place",
    title: "Host us at your place",
    text: "Open your café, studio, bar or shop to a group of women who are happy to try somewhere new.",
    gets: [
      "A group through your door on a day that suits you",
      "Your place on our events calendar, with the address",
      "A mention in our newsletter and on Instagram",
    ],
    example: "Studio13 gave us a yoga class, and Happis hosted our Julebrus Taste-Off.",
    cta: "Ask about hosting us",
  },
];

export type PartnerInquiry = {
  name: string;
  email: string;
  company: string;
  website: string;
  message: string;
  options: string[];
};

/** One readable note with everything in it, used for both HubSpot and the email. */
export function partnerNote(form: PartnerInquiry): string {
  const picked = partnerOptions
    .filter((option) => form.options.includes(option.id))
    .map((option) => option.label);

  return [
    picked.length > 0 && `Interested in: ${picked.join(", ")}`,
    form.website.trim() && `Website or Instagram: ${form.website.trim()}`,
    form.message.trim(),
  ]
    .filter(Boolean)
    .join("\n\n");
}
