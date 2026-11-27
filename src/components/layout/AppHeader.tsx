import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useGreenBite } from '../../context/GreenBiteContext';
import { BrandLogo } from '../ui/BrandLogo';

interface AppHeaderProps {
  mobileTitle?: string;
  mobileBadge?: string;
  mobileRightAction?: React.ReactNode;
}

const APP_NAV_LINKS = [
  { to: '/nutrition-log', label: 'Nutrition Log' },
  { to: '/ingredients', label: 'Ingredients Library' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/ai-logger', label: 'AI Logger' },
  { to: '/weekly-progress', label: 'Weekly Insights' },
];

export const AppHeader: React.FC<AppHeaderProps> = ({
  mobileTitle,
  mobileBadge,
  mobileRightAction,
}) => {
  const { targets, userFirstName, userInitials } = useGreenBite();

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin h-14 md:h-16 flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <BrandLogo to="/" size="lg" />
          </div>
          <div className="md:hidden">
            <BrandLogo to="/" size="md" label={mobileTitle ?? 'GreenBite'} />
          </div>
        </div>

        <nav aria-label="App navigation" className="hidden md:flex items-center gap-gutter-lg lg:gap-gutter-xl">
          {APP_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? 'font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1 whitespace-nowrap'
                  : 'font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Link
            to="/goal-setup"
            title="Edit daily nutrition goals"
            className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-surface-container border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change"
          >
            <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-label text-label-sm">
              {userInitials}
            </span>
            <span className="font-label text-label-md text-light-on-surface tabular-nums">
              {userFirstName} • {targets.protein}g goal
            </span>
          </Link>

          <div className="sm:hidden">
            {mobileRightAction ?? (
              <Link
                to="/goal-setup"
                className="px-3 py-1 rounded-full bg-light-surface-container border border-light-outline-variant font-mono text-mono-sm text-light-primary tabular-nums"
              >
                {mobileBadge ?? `${targets.protein}g goal`}
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
