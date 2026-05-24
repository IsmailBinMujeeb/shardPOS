import { BookOpenIcon, InfoIcon, LifeBuoyIcon } from "lucide-react";

export const navigationLinks = [
  {
    title: "Get Started",
    type: "description",
    isActive: true,
    items: [
      {
        url: "#",
        title: "Dashboard",
        description: "Browse all components in the library.",
      },
      {
        url: "#",
        title: "Ecommerce",
        description: "Learn how to use the library.",
      },
      {
        url: "#",
        title: "Reports",
        description: "Pre-built layouts for common use cases.",
      },
    ],
  },
  {
    title: "Apps",
    type: "simple",
    items: [
      { url: "#", title: "Chats" },
      { url: "#", title: "Kanban Board" },
      { url: "#", title: "Notes" },
      { url: "#", title: "Event Calendar" },
    ],
  },
  {
    title: "Pages",
    type: "icon",
    items: [
      { url: "#", title: "Profile Page", icon: BookOpenIcon },
      { url: "#", title: "User List", icon: LifeBuoyIcon },
      { url: "#", title: "Pricing Page", icon: InfoIcon },
    ],
  },
];
