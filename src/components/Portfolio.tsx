"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useCallback, useMemo, useRef, useState, useSyncExternalStore, type ComponentType } from "react";
import { profile } from "@/data/profile";
import { ContactModal } from "./ContactModal";
import { Background } from "./layout/Background";
import { CustomCursor } from "./layout/CustomCursor";
import { TopBar } from "./layout/TopBar";
import { PortfolioContext, tabIds, type PortfolioActions, type TabId } from "./portfolio-context";
import { PostModal } from "./posts/PostModal";
import { Highlights } from "./profile/Highlights";
import { ProfileHeader } from "./profile/ProfileHeader";
import { ProfileTabs } from "./profile/ProfileTabs";
import { StoryViewer } from "./story/StoryViewer";
import { AboutTab } from "./tabs/AboutTab";
import { ExperienceTab } from "./tabs/ExperienceTab";
import { PostsTab } from "./tabs/PostsTab";
import { ProjectsTab } from "./tabs/ProjectsTab";
import { SkillsTab } from "./tabs/SkillsTab";

const panels: Record<TabId, ComponentType> = {
  posts: PostsTab,
  projects: ProjectsTab,
  about: AboutTab,
  experience: ExperienceTab,
  skills: SkillsTab,
};

// The active tab lives in the URL hash so a section can be shared or refreshed.
const subscribeHash = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};
const readHash = () => window.location.hash.slice(1);
const isTab = (value: string): value is TabId => (tabIds as readonly string[]).includes(value);

export function Portfolio() {
  const hash = useSyncExternalStore(subscribeHash, readHash, () => "");
  const tab: TabId = isTab(hash) ? hash : "posts";

  const [direction, setDirection] = useState(0);
  const [postId, setPostId] = useState<string | null>(null);
  const [storyIndex, setStoryIndex] = useState<number | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const introRef = useRef<HTMLDivElement>(null);

  const changeTab = useCallback((next: TabId) => {
    const current = readHash();
    const from = tabIds.indexOf(isTab(current) ? current : "posts");
    const to = tabIds.indexOf(next);
    if (from === to) return;
    setDirection(to > from ? 1 : -1);
    window.history.replaceState(null, "", `#${next}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }, []);

  // The intro's height is the scroll offset at which the tab bar becomes stuck.
  // (scrollIntoView is a no-op on an element that is already stuck.)
  const scrollToTabs = useCallback((behavior: ScrollBehavior) => {
    window.scrollTo({ top: introRef.current?.offsetHeight ?? 0, behavior });
  }, []);

  const actions = useMemo<PortfolioActions>(
    () => ({
      selectTab: (next) => {
        changeTab(next);
        // Wait a frame so a closing modal has released the page scroll lock.
        requestAnimationFrame(() => scrollToTabs("smooth"));
      },
      openPost: setPostId,
      openStory: setStoryIndex,
      openContact: () => setContactOpen(true),
    }),
    [changeTab, scrollToTabs],
  );

  // Keep the new panel in view: jump back up if the visitor is past the tabs,
  // or glide down if the tab bar is still near the bottom of a short screen.
  const onTabBarSelect = (next: TabId) => {
    const offset = introRef.current?.offsetHeight ?? 0;
    const past = window.scrollY > offset;
    const low = offset - window.scrollY > window.innerHeight * 0.6;
    changeTab(next);
    if (past) scrollToTabs("instant");
    else if (low) scrollToTabs("smooth");
  };

  const Panel = panels[tab];

  return (
    <MotionConfig reducedMotion="user">
      <PortfolioContext value={actions}>
        <Background />
        <CustomCursor />
        <TopBar />

        <main className="mx-auto w-full max-w-[61rem] flex-1 sm:px-4">
          <div ref={introRef}>
            <ProfileHeader />
            <Highlights />
          </div>
          <ProfileTabs active={tab} onSelect={onTabBarSelect} />

          <div className="min-h-[70vh] overflow-x-clip py-0.5 sm:py-6">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={tab}
                id={`panel-${tab}`}
                role="tabpanel"
                aria-labelledby={`tab-${tab}`}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 36 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d: number) => ({ opacity: 0, x: d * -36 }),
                }}
                initial={direction === 0 ? false : "enter"}
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: "easeOut" }}
                className={tab === "posts" ? "" : "pt-5 sm:pt-0"}
              >
                <Panel />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        <footer className="border-t border-white/10 px-4 py-8 text-center text-xs text-muted">
          <p>
            © {profile.name} · {profile.location}
          </p>
          <p className="mt-1">Built with Next.js, Tailwind CSS and Framer Motion.</p>
        </footer>

        <PostModal postId={postId} onChange={setPostId} onClose={() => setPostId(null)} />
        <StoryViewer index={storyIndex} onChange={setStoryIndex} />
        <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      </PortfolioContext>
    </MotionConfig>
  );
}
