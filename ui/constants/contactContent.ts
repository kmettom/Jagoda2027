// Contact page copy from the Figma "Contact" frame (Portfolio 2026, node 2086:329).
// Hardcoded for now, like the homepage. The e-mail, booking and social links are
// shared with the homepage (homeContent.contactLinks / socialLinks).

export interface ContactField {
  name: string;
  label: string;
  type: "text" | "email" | "textarea";
  autocomplete?: string;
}

export const contactContent = {
  seo: {
    title: "Contact – Jagoda Kondratiuk",
    description:
      "Get in touch with Jagoda Kondratiuk, UX/UI designer for e-commerce and websites. Available for new projects and collaborations.",
  },
  label: "Contact me",
  availability: "Available for new projects and collaborations.",
  // Line break where Figma has one
  intro:
    "Do not hesitate to contact me to discuss\na possible project or discover more about my work.",
  fields: [
    { name: "name", label: "Name", type: "text", autocomplete: "name" },
    { name: "email", label: "E-mail", type: "email", autocomplete: "email" },
    { name: "details", label: "Details about the project", type: "textarea" },
  ] as ContactField[],
  submitLabel: "Send message",
};
