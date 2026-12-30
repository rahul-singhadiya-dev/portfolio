export type AvailabilityStatusType = "OPEN_TO_WORK" | "INTERVIEWING" | "NOT_AVAILABLE";
export type SocialPlatformType = "GITHUB" | "LINKEDIN" | "X" | "OTHER";

export type PublicProfile = {
  id: string;
  fullName: string;
  photoUrl: string | null;
  location: string;
  email: string;
  pronouns: string | null;
  description: string;
  cyclingPhrases: string[];
  availability: AvailabilityStatusType;
  availabilityLabel: string;
};

export type PublicDeveloperRole = {
  id: string;
  name: string;
  slug: string;
  summary: string;
  sortOrder: number;
};

export type PublicSkill = {
  id: string;
  name: string;
  iconKey: string | null;
  sortOrder: number;
  developerRoles: Array<{
    id: string;
    slug: string;
    name: string;
  }>;
};

export type PublicProjectSummary = {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  summary: string;
  repoUrl: string | null;
  demoUrl: string | null;
  coverUrl: string | null;
  isFeatured: boolean;
  sortOrder: number;
  completedOn: Date | null;
  developerRoles: Array<{
    id: string;
    name: string;
    slug: string;
  }>;
  skills: Array<{
    id: string;
    name: string;
    iconKey: string | null;
  }>;
};

export type PublicProjectImage = {
  id: string;
  url: string;
  altText: string;
  sortOrder: number;
};

export type PublicProjectDetail = PublicProjectSummary & {
  problem: string;
  solution: string;
  challenges: string | null;
  images: PublicProjectImage[];
};

export type PublicSocialLink = {
  id: string;
  platform: SocialPlatformType;
  label: string;
  url: string;
  sortOrder: number;
};

export type PublicResume = {
  id: string;
  fileName: string;
  updatedAt: Date;
};

export type PublicEducation = {
  id: string;
  institution: string;
  qualification: string;
  startYear: number;
  endYear: number | null;
  description: string | null;
  sortOrder: number;
};

export type PublicTimelineEntry = {
  id: string;
  title: string;
  description: string;
  happenedOn: Date;
  linkUrl: string | null;
  sortOrder: number;
  project: {
    slug: string;
    title: string;
  } | null;
};

export type PublicCertificate = {
  id: string;
  title: string;
  issuer: string;
  issuedOn: Date;
  credentialUrl: string | null;
  imageUrl: string | null;
  sortOrder: number;
};
