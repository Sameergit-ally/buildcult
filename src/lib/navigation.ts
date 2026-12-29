import type { NavigationSection } from "@/components/ui/hero-01-utils/header";

export type NavKey = "home" | "core" | "events" | "services" | "join";

export function getSiteNavigation(
  active: NavKey,
  handlers?: {
    onHome?: () => void;
    onCore?: () => void;
    onEvents?: () => void;
    onServices?: () => void;
    onJoin?: () => void;
  }
): NavigationSection[] {
  return [
    {
      title: "Home",
      href: "#home",
      isActive: active === "home",
      onClick: (e) => {
        e.preventDefault();
        if (handlers?.onHome) handlers.onHome();
        else window.location.hash = "";
      },
    },
    {
      title: "Core",
      href: "#core",
      isActive: active === "core",
      onClick: (e) => {
        e.preventDefault();
        if (handlers?.onCore) handlers.onCore();
        else window.location.hash = "#core";
      },
    },
    {
      title: "Events",
      href: "#events",
      isActive: active === "events",
      onClick: (e) => {
        e.preventDefault();
        if (handlers?.onEvents) handlers.onEvents();
        else window.location.hash = "#events";
      },
    },
    {
      title: "Services",
      href: "#services",
      isActive: active === "services",
      onClick: (e) => {
        e.preventDefault();
        if (handlers?.onServices) handlers.onServices();
        else window.location.hash = "#services";
      },
    },
    {
      title: "Join Us",
      href: "#join-us",
      isActive: active === "join",
      onClick: (e) => {
        e.preventDefault();
        if (handlers?.onJoin) handlers.onJoin();
        else window.location.hash = "#join-us";
      },
    },
  ];
}
