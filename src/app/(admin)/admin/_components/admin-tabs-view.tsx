"use client";

import * as React from "react";
import { AnimatePresence, m } from "motion/react";
import { MOTION_DURATION, MOTION_EASING } from "@/lib/motion";
import type { ProjectCategoryItem } from "@/lib/project-categories";
import {
  EntityTabs,
  type AdminTabKey,
} from "@/app/(admin)/_components/admin-shell/entity-tabs";
import { OfflineBanner } from "@/app/(admin)/_components/offline-banner";
import {
  AboutTab,
  type AdminTimelineItem,
} from "@/app/(admin)/admin/_components/about-tab";
import {
  LinksTab,
  type AdminLinkItem,
} from "@/app/(admin)/admin/_components/links-tab";
import {
  ProfileTab,
  type AdminProfileData,
} from "@/app/(admin)/admin/_components/profile-tab";
import {
  ProjectsTab,
  type AdminProjectItem,
} from "@/app/(admin)/admin/_components/projects-tab";
import {
  SkillsTab,
  type AdminSkillItem,
} from "@/app/(admin)/admin/_components/skills-tab";

export interface AdminDashboardData {
  profile: AdminProfileData | null;
  about: {
    bio: string;
    photoUrl: string | null;
    photoPublicId: string | null;
    photoAlt: string | null;
  } | null;
  timeline: AdminTimelineItem[];
  projects: AdminProjectItem[];
  projectCategories: ProjectCategoryItem[];
  skills: AdminSkillItem[];
  links: AdminLinkItem[];
}

export function AdminTabsView({ data }: { data: AdminDashboardData }) {
  const [activeTab, setActiveTab] = React.useState<AdminTabKey>("profile");
  const [offline, setOffline] = React.useState(false);

  return (
    <div>
      <OfflineBanner onOfflineChange={setOffline} />
      <h1 className="t-h2 mb-6 text-text-primary">Edit your site</h1>

      <div className="mb-8">
        <EntityTabs activeTab={activeTab} onSelectTab={setActiveTab} />
      </div>

      <AnimatePresence mode="wait">
        <m.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{
            duration: MOTION_DURATION.fast,
            ease: MOTION_EASING.outExpo,
          }}
        >
          {activeTab === "profile" ? (
            <ProfileTab initial={data.profile} offline={offline} />
          ) : activeTab === "about" ? (
            <AboutTab
              initialAbout={data.about}
              initialTimeline={data.timeline}
              offline={offline}
            />
          ) : activeTab === "projects" ? (
            <ProjectsTab
              initialProjects={data.projects}
              initialCategories={data.projectCategories}
              offline={offline}
            />
          ) : activeTab === "skills" ? (
            <SkillsTab initialSkills={data.skills} offline={offline} />
          ) : (
            <LinksTab initialLinks={data.links} offline={offline} />
          )}
        </m.div>
      </AnimatePresence>
    </div>
  );
}
