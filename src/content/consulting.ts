import { profile } from "./profile";

export const consulting = {
  intro:
    "I take on a small number of consulting engagements. These are the problems I am most useful on.",
  offers: [
    {
      title: "Security program build-out",
      body: "For companies that need a security function before they can hire a team. I set up scanning, cloud posture, a vulnerability process and incident playbooks, and leave it running.",
    },
    {
      title: "AI and LLM security review",
      body: "Threat modeling and testing for products built on LLMs: prompt injection, data leakage and tool abuse, plus the guardrails and logging to put in front of the model.",
    },
    {
      title: "Vulnerability pipeline automation",
      body: "One pipeline from every scanner to a ticket with an owner and a deadline, with AI agents doing the triage and drafting the fixes.",
    },
    {
      title: "Pentest and audit preparation",
      body: "The technical side of SOC 2, HIPAA and customer security reviews: implementing controls, gathering evidence, scoping penetration tests and fixing what they find.",
    },
  ],
  pastClients: [
    "Resident Inspect",
    "Innovative Property Solutions",
    "Logan Cooper Counseling",
    "Coast Party Rental",
  ],
  mailto: `mailto:${profile.email}?subject=Consulting`,
};
