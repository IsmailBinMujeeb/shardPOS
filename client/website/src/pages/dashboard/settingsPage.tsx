import { AdminSettings } from "@/components/admin-settings";
import Dashboard from "@/components/dashboard";

const breadcrumItems = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "Settings",
    link: "/settings",
  },
];

export default function SettingsPage() {
  return (
    <Dashboard breadcrumbItems={breadcrumItems}>
      <AdminSettings />
    </Dashboard>
  );
}
