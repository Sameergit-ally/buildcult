import {
  Palette,
  TrendingUp,
  Calendar,
  type LucideIcon,
} from "lucide-react";

export type DepartmentKey =
  | "operations"
  | "growth_marketing"
  | "creativity";

export interface DepartmentMeta {
  id: DepartmentKey;
  name: string;
  oneLiner: string;
  icon: LucideIcon;
  badge: string;
}

export const DEPARTMENTS: Record<DepartmentKey, DepartmentMeta> = {
  operations: {
    id: "operations",
    name: "Operations",
    oneLiner: "Operations - events, logistics, speakers & on-ground execution",
    icon: Calendar,
    badge: "Events & Execution",
  },
  growth_marketing: {
    id: "growth_marketing",
    name: "Growth & Marketing",
    oneLiner: "Growth & Marketing - sponsors, outreach, partnerships & scale",
    icon: TrendingUp,
    badge: "Community & Scale",
  },
  creativity: {
    id: "creativity",
    name: "Creativity",
    oneLiner: "Creativity - design, UI/UX, reels, branding & content",
    icon: Palette,
    badge: "Design & Media",
  },
};

export const DEPARTMENT_LIST: DepartmentMeta[] = Object.values(DEPARTMENTS);

export type FieldType = "text" | "url" | "textarea" | "select" | "multiselect" | "radio";

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  minLength?: number;
  maxLength?: number;
  helpText?: string;
  allowOtherInput?: boolean;
}

export const HOURS_OPTIONS = ["2-4 hours", "5-8 hours", "8+ hours"];

export const YEAR_OR_PROFESSION_OPTIONS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "Working Professional",
  "Freelancer",
  "Other",
];

export const HEARD_FROM_OPTIONS = [
  "Instagram",
  "LinkedIn",
  "Friend",
  "Event",
  "College",
  "Other",
];

export const DEPARTMENT_CONFIG: Record<DepartmentKey, FieldConfig[]> = {
  operations: [
    {
      name: "areas",
      label: "Operations & Execution Areas",
      type: "multiselect",
      required: true,
      options: [
        "Event Logistics",
        "Venue & Stage Management",
        "Speaker & Guest Management",
        "Volunteer & Team Coordination",
        "Registration & On-ground Ops",
        "Community Administration",
        "Other",
      ],
      allowOtherInput: true,
      helpText: "Select domains you are comfortable executing",
    },
    {
      name: "event_experience",
      label: "Have you organised, managed, or volunteered at any event? Tell us about it",
      type: "textarea",
      required: true,
      minLength: 20,
      placeholder: "Describe the event size, your responsibilities, and how you handled on-ground challenges...",
    },
    {
      name: "speaker_cancels_plan",
      label: "A speaker cancels 2 hours before the event. What do you do?",
      type: "textarea",
      required: true,
      minLength: 20,
      placeholder: "Contingency plan, audience management, alternative activity or buffer fill...",
    },
    {
      name: "weekend_availability",
      label: "Availability for Weekend Events / Hackathons",
      type: "radio",
      required: true,
      options: ["Yes", "Sometimes", "No"],
    },
    {
      name: "hours_per_week",
      label: "Weekly Availability",
      type: "select",
      required: true,
      options: HOURS_OPTIONS,
      placeholder: "Select weekly commitment",
    },
  ],

  growth_marketing: [
    {
      name: "areas",
      label: "Growth & Marketing Focus",
      type: "multiselect",
      required: true,
      options: [
        "Sponsorship / Outreach",
        "Partnerships & Collaborations",
        "Campus Ambassador",
        "Growth Marketing",
        "Community & Email Growth",
        "Other",
      ],
      allowOtherInput: true,
      helpText: "Select all that match your strengths",
    },
    {
      name: "past_experience",
      label: "Past Marketing or Sponsorship Experience",
      type: "textarea",
      required: false,
      placeholder: "Mention any sponsorships raised, campaigns led, or clubs you helped grow (optional)...",
    },
    {
      name: "plan_500_signups",
      label: "How would you get 500 sign-ups for our next event?",
      type: "textarea",
      required: true,
      minLength: 20,
      placeholder: "Channels, college outreach, viral hook, timeline, or influencer strategy...",
    },
    {
      name: "network_reach",
      label: "Which clubs, groups or communities are you part of?",
      type: "textarea",
      required: true,
      minLength: 20,
      placeholder: "List college societies, developer groups, Discord communities, or local meetups...",
    },
    {
      name: "hours_per_week",
      label: "Weekly Availability",
      type: "select",
      required: true,
      options: HOURS_OPTIONS,
      placeholder: "Select weekly commitment",
    },
  ],

  creativity: [
    {
      name: "areas",
      label: "Creative Focus Areas",
      type: "multiselect",
      required: true,
      options: [
        "UI/UX & Product Design",
        "Graphic Design & Branding",
        "Video Editing & Reels",
        "Motion Graphics / 3D",
        "Content Writing & Copy",
        "Social Media & Photography",
        "Other",
      ],
      allowOtherInput: true,
      helpText: "Select all creative areas you practice",
    },
    {
      name: "tools",
      label: "Tools You Use",
      type: "multiselect",
      required: true,
      options: [
        "Figma",
        "Photoshop",
        "Illustrator",
        "Canva",
        "After Effects",
        "Premiere Pro",
        "CapCut",
        "Blender",
        "Other",
      ],
      allowOtherInput: true,
      helpText: "Select your primary creative tools",
    },
    {
      name: "portfolio_url",
      label: "Portfolio / Work Sample URL (Behance / Figma / Drive / Reels)",
      type: "url",
      required: true,
      placeholder: "behance.net/username or drive.google.com/...",
    },
    {
      name: "creative_thinking",
      label: "Share your best creative work & explain your thought process",
      type: "textarea",
      required: true,
      minLength: 20,
      placeholder: "Walk us through the concept, hook/storytelling, iterations, and final outcome...",
    },
    {
      name: "hackathon_caption",
      label: "Write a punchy 2-line caption announcing a BUILDCULT hackathon",
      type: "text",
      required: true,
      placeholder: "Drop a sharp hook and a call-to-action...",
    },
    {
      name: "hours_per_week",
      label: "Weekly Availability",
      type: "select",
      required: true,
      options: HOURS_OPTIONS,
      placeholder: "Select weekly commitment",
    },
  ],
};

export interface PersonalDetails {
  full_name: string;
  email: string;
  whatsapp: string;
  college: string;
  year_or_profession: string;
  city: string;
  linkedin_url: string;
}

export interface FinalAnswers {
  why_join: string;
  skill_to_learn: string;
  heard_from: string;
  can_commit: string; // "Yes" | "No" | ""
  extra_notes: string;
}

export interface ApplicationInsertRow {
  full_name: string;
  email: string;
  whatsapp: string;
  college: string;
  year_or_profession: string;
  city: string;
  linkedin_url: string | null;
  department: DepartmentKey;
  department_answers: Record<string, unknown>;
  why_join: string;
  skill_to_learn: string | null;
  heard_from: string;
  can_commit: boolean;
  extra_notes: string | null;
  status?: string;
}
