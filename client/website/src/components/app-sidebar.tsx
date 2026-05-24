import * as React from "react";
import {
  AudioWaveform,
  Command,
  GalleryVerticalEnd,
  ChartPie,
  PanelsTopLeft,
  ListOrdered,
  Archive,
  Settings,
} from "lucide-react";

import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Flamero",
      logo: GalleryVerticalEnd,
      plan: "Outlet",
    },
    {
      name: "Donaldo",
      logo: AudioWaveform,
      plan: "Restaurant",
    },
    {
      name: "Sagar Cafe",
      logo: Command,
      plan: "Cafe",
    },
  ],
  projects: [
    {
      name: "Overview",
      url: "/overview",
      id: "overview",
      icon: ChartPie,
    },
    {
      name: "Menu",
      url: "/menu",
      id: "menu",
      icon: PanelsTopLeft,
    },
    {
      name: "Orders",
      url: "/orders",
      id: "orders",
      icon: ListOrdered,
    },
    {
      name: "Inventory",
      url: "/inventory",
      id: "inventory",
      icon: Archive,
    },
    {
      name: "Settings",
      url: "/settings",
      id: "settings",
      icon: Settings,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
