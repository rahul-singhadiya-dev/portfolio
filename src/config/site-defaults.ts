export const SITE_DEFAULTS = {
  siteName: "Singhadiya.dev",
  "seo.title": "Singhadiya.dev — Rahul Singhadiya",
  "seo.description":
    "Portfolio of Rahul Singhadiya, a fresher BCA developer. Pick a developer role to see the skills and projects that back it up.",
  "nav.home": "Home",
  "nav.projects": "Projects",
  "nav.about": "About",
  "nav.contact": "Contact",
  "home.skillsHeading": "Skills by role",
  "home.skillsIntro": "Select a developer role above to focus on the stack used in those builds.",
  "home.projectsHeading": "Featured projects",
  "home.projectsIntro": "Selected work showing how each claim holds up in code.",
  "home.contactHeading": "Get in touch",
  "home.contactIntro": "Open to entry-level developer roles and internships. Reach out directly.",
  "projects.heading": "Projects",
  "projects.intro": "Every published build, filterable by developer role.",
  "about.heading": "About Rahul",
  "about.bio":
    "I'm a BCA graduate looking for my first developer role. Here is what I've studied and built.",
  "about.rolesHeading": "What I do",
  "about.rolesIntro": "Each role links to the projects behind it.",
  "about.educationHeading": "Education",
  "about.timelineHeading": "Timeline",
  "about.timelineIntro": "Newest first.",
  "about.certificatesHeading": "Certificates",
  "contact.heading": "Get in touch",
  "contact.intro": "Hiring for a junior role? Email me or message me on LinkedIn.",
  "privacy.heading": "Privacy",
  "privacy.whatYouSend":
    "There are no forms for visitors. If you email or message me, I use it only to reply.",
  "privacy.browserStorage":
    "Your theme choice, and files that let the offline page work.",
  "privacy.cookies":
    "Public pages set no tracking cookies. The owner's sign-in uses a cookie.",
  "privacy.serverRecords":
    "The host keeps standard request logs. Resume downloads are rate limited using a scrambled form of your IP address.",
  "privacy.images": "Project images load from Cloudinary.",
  "privacy.body":
    "Public pages set no tracking cookies and have no visitor forms. Resume downloads are rate limited using a hashed IP address.",
  "footer.note": "Built by Rahul Singhadiya.",
  "footer.tagline": "Pick a role. See the work.",
} as const;

export type SiteContentKey = keyof typeof SITE_DEFAULTS;
