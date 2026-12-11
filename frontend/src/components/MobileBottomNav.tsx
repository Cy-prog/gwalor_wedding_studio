import { BookOpen, Home, Mail, Package, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

export function MobileBottomNav() {
  const { t } = useTranslation();

  const items = [
    { to: '/', label: t('nav.home'), icon: Home, end: true },
    { to: '/stories', label: t('nav.stories'), icon: BookOpen, end: false },
    { to: '/packages', label: t('nav.packages'), icon: Package, end: false },
    { to: '/about', label: t('nav.about'), icon: User, end: false },
    { to: '/contact', label: t('nav.contact'), icon: Mail, end: false },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-ivory/98 backdrop-blur-sm border-t border-beige shadow-[0_-2px_10px_rgba(35,31,27,0.06)]"
    >
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `min-h-[60px] px-1 py-1.5 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-gold font-semibold' : 'text-ink-muted hover:text-ink'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="truncate max-w-full">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
