"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Icons = {
  Sessions: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  ),
  Heatmap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
      <path d="M2 12h4l3-9 5 18 3-9h5"></path>
    </svg>
  ),
  Workspace: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="workspace-icon">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
};

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Sessions", icon: Icons.Sessions },
    { href: "/heatmap", label: "Click Heatmap", icon: Icons.Heatmap },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">

        <div className="workspace-info">
          <h1>CausalFunnel</h1>

        </div>
        <svg className="workspace-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="8 10 12 14 16 10"></polyline>
        </svg>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Monitoring</div>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`nav-link ${pathname === link.href ? "active" : ""}`}
          >
            {link.icon}
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="footer-status">
          <span className="status-dot"></span>
          System Operational
        </div>
      </div>
    </aside>
  );
}
