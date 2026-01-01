import { LucideIcon } from "lucide-react";

export interface Tab {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
}

export interface UserJourneyStep {
  step: number;
  title: string;
  desc: string;
  color: string;
}

export interface Layer {
  title: string;
  items: string[];
}

export interface FlowDescription {
  title: string;
  flow: string;
}

export interface UseCase {
  title: string;
  subtitle: string;
  goal: string;
  color: string;
  steps: string[];
  alternative?: {
    title: string;
    desc: string;
  };
  outcomes?: {
    type: string;
    result: string;
  }[];
  warning?: string;
}

export interface SectionProps {
  id: string | number;
  title: string;
  children: React.ReactNode;
  icon: LucideIcon;
  expandedSections: Record<string, boolean>;
  toggleSection: (section: string | number) => void;
}