import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type AppPage =
  | 'home'
  | 'about'
  | 'ecosystem'
  | 'community'
  | 'events'
  | 'event-detail'
  | 'opportunities'
  | 'contact';

interface RouteState {
  page: AppPage;
  eventSlug?: string;
}

interface RouterContextValue {
  page: AppPage;
  eventSlug?: string;
  navigate: (page: AppPage, options?: { eventSlug?: string; sectionId?: string }) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function parsePath(pathname: string): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { page: 'home' };
  if (clean === '/about') return { page: 'about' };
  if (clean === '/ecosystem') return { page: 'ecosystem' };
  if (clean === '/community') return { page: 'community' };
  if (clean === '/events') return { page: 'events' };
  if (clean.startsWith('/events/')) {
    const slug = clean.slice('/events/'.length);
    return slug ? { page: 'event-detail', eventSlug: slug } : { page: 'events' };
  }
  if (clean === '/opportunities') return { page: 'opportunities' };
  if (clean === '/contact') return { page: 'contact' };
  return { page: 'home' };
}

function buildPath(page: AppPage, eventSlug?: string): string {
  switch (page) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'ecosystem':
      return '/ecosystem';
    case 'community':
      return '/community';
    case 'events':
      return '/events';
    case 'event-detail':
      return eventSlug ? `/events/${eventSlug}` : '/events';
    case 'opportunities':
      return '/opportunities';
    case 'contact':
      return '/contact';
  }
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteState>(() => parsePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (page: AppPage, options?: { eventSlug?: string; sectionId?: string }) => {
      const nextPath = buildPath(page, options?.eventSlug);
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
      setRoute({ page, eventSlug: options?.eventSlug });

      if (options?.sectionId) {
        window.setTimeout(() => {
          const el = document.getElementById(options.sectionId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <RouterContext.Provider value={{ page: route.page, eventSlug: route.eventSlug, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
