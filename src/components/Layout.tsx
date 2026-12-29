import { Outlet } from "react-router-dom";
import LegacyNavbar from "@/components/navbars/LegacyNavbar";
import LegacyFooter from "@/components/sections/footer/LegacyFooter";

export default function Layout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LegacyNavbar />
      <main>
        <Outlet />
      </main>
      <LegacyFooter />
    </div>
  );
}
