'use client';

/**
 * Lets any page open the show overlay (ShowEditModal) by tmdbId, including
 * server-rendered pages like /platforms: wrap the page in <ShowModalProvider>
 * and render show names with <ShowTitle>. After a save or delete the route is
 * refreshed so server-rendered data picks up the change.
 */
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import ShowEditModal from '@/components/ShowEditModal';

const ShowModalContext = createContext<(tmdbId: number) => void>(() => {});

export function useOpenShow() {
  return useContext(ShowModalContext);
}

export function ShowModalProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [tmdbId, setTmdbId] = useState<number | null>(null);
  const open = useCallback((id: number) => setTmdbId(id), []);

  return (
    <ShowModalContext.Provider value={open}>
      {children}
      {tmdbId != null && (
        // The modal inherits its text colour from the page (as on /shows)
        <div className="text-white">
        <ShowEditModal
          showId={`overlay-${tmdbId}`}
          isOpen
          onClose={() => setTmdbId(null)}
          onSaved={() => router.refresh()}
          onDeleted={() => router.refresh()}
        />
        </div>
      )}
    </ShowModalContext.Provider>
  );
}

/** A show name (or poster) that opens the show overlay when clicked. */
export function ShowTitle({ tmdbId, className = '', children }: { tmdbId: number; className?: string; children: ReactNode }) {
  const open = useOpenShow();
  return (
    <button
      type="button"
      onClick={() => open(tmdbId)}
      className={`text-left cursor-pointer hover:underline focus-visible:underline focus-visible:outline-none ${className}`}
    >
      {children}
    </button>
  );
}

/**
 * A whole row or card that opens the show overlay when clicked anywhere on it.
 * Keep a <ShowTitle> inside for keyboard access; its click lands on the same show.
 */
export function ShowRow({ tmdbId, as: Tag = 'div', className = '', children }: { tmdbId: number; as?: 'div' | 'li'; className?: string; children: ReactNode }) {
  const open = useOpenShow();
  return (
    <Tag onClick={() => open(tmdbId)} className={`cursor-pointer ${className}`}>
      {children}
    </Tag>
  );
}
