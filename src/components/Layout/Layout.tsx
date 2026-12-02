import { Outlet, NavLink } from 'react-router-dom';
import { Logo } from '../ui/Logo/Logo';
import styles from './Layout.module.css';
import { Briefcase, LayoutDashboard, Users } from 'lucide-react';

export function Layout() {
  return (
    <div className={styles.wrapper}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <div className={styles.brandGroup}>
            <Logo size={30} />
            <div className={styles.brandMeta}>
              <h1 className={styles.brandTitle}>Flow CRM</h1>
              <p className={styles.brandSubtitle}>Sales & Pipeline</p>
            </div>
          </div>
        </div>

        <nav className={styles.nav}>
          <span className={styles.navSectionLabel}>Menu Principal</span>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              [styles.navLink, isActive && styles.navLinkActive].filter(Boolean).join(' ')
            }
          >
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink
            to="/clientes"
            className={({ isActive }) =>
              [styles.navLink, isActive && styles.navLinkActive].filter(Boolean).join(' ')
            }
          >
            <Users size={20} />
            Clientes & Leads
          </NavLink>

          <NavLink
            to="/negocios"
            className={({ isActive }) =>
              [styles.navLink, isActive && styles.navLinkActive].filter(Boolean).join(' ')
            }
          >
            <Briefcase size={18} />
            Negócios
          </NavLink>
        </nav>

        <footer className={styles.sidebarFooter}>
          <span className={styles.statusIndicator}>
            <span className={styles.statusDot} />
            Online
          </span>
          <span>v2.0 • Pro</span>
        </footer>
      </aside>

      <div className={styles.content}>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
