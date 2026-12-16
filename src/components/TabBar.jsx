import { Link, useLocation } from "react-router";
import "../TabBar.css";

function TabBar({ tabs, ariaLabel, defaultTo }) {
  const location = useLocation();
  const currentUrl = `${location.pathname}${location.search}`;

  return (
    <div className="tabs" role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab) => {
        const isActive =
          currentUrl === tab.to ||
          (!location.search && tab.to === defaultTo);

        return (
          <Link
            className={`tab${isActive ? " active" : ""}`}
            key={tab.to}
            to={tab.to}
            role="tab"
            aria-selected={isActive}
            aria-controls={tab.panelId}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}

export default TabBar;
