import { GraduationCap, Route, Sparkles, Target, type LucideIcon } from "lucide-react";
import type { StoryIcon } from "@/data/stories";

export const storyIcons: Record<StoryIcon, LucideIcon> = {
  education: GraduationCap,
  interests: Sparkles,
  journey: Route,
  goals: Target,
};
