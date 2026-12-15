import { useLocation } from "react-router";
import AppSidebar from "./AppSidebar.jsx";
import SiteHeader from "./SiteHeader.jsx";

function Navigation() {
  const location = useLocation();

  return location.pathname.startsWith("/app") ? (
    <AppSidebar />
  ) : (
    <SiteHeader />
  );
}

export default Navigation;
