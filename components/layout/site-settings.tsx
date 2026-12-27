'use client';

import { createContext, useContext } from 'react';

interface SiteSettings {
  siteName: string;
  logoUrl: string | null;
}

const SiteSettingsContext = createContext<SiteSettings>({ siteName: 'Your Company', logoUrl: null });

export function SiteSettingsProvider({
  value,
  children,
}: {
  value: SiteSettings;
  children: React.ReactNode;
}) {
  return <SiteSettingsContext.Provider value={value}>{children}</SiteSettingsContext.Provider>;
}

export const useSiteSettings = () => useContext(SiteSettingsContext);

/** Logo and company name, as set in Admin > Settings. */
export function Brand({ className }: { className?: string }) {
  const { siteName, logoUrl } = useSiteSettings();
  return (
    <>
      {logoUrl ? (
        <img src={logoUrl} alt="" className="h-8 w-auto rounded" />
      ) : (
        <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
      )}
      <span className={className}>{siteName}</span>
    </>
  );
}
