import React from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import { onMountAll, registerSectionPreloader, unregisterSectionPreloader } from '../../utils/sectionPreload';

type LazyComponentWithPreload<T extends React.ComponentType<any>> = React.LazyExoticComponent<T> & {
  preload?: () => Promise<unknown>;
};

export function lazyWithPreload<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
): LazyComponentWithPreload<T> {
  const Component = React.lazy(factory) as LazyComponentWithPreload<T>;
  Component.preload = factory;
  return Component;
}

export function DeferredSection<T extends React.ComponentType<any>>({
  anchorId,
  component: Component,
  rootMargin = '1200px 0px',
  fallback = null,
}: {
  anchorId?: string;
  component: LazyComponentWithPreload<T> | T;
  rootMargin?: string;
  fallback?: React.ReactNode;
}) {
  const wrapperRef = React.useRef<HTMLDivElement | null>(null);
  const [shouldRender, setShouldRender] = React.useState(false);

  // A failed preload is not an error: rendering the section asks for the file again.
  const preload = React.useCallback(() => (Component as { preload?: () => Promise<unknown> }).preload?.().catch(() => {}), [Component]);

  React.useEffect(() => {
    if (!anchorId) return;
    registerSectionPreloader(anchorId, preload);
    return () => unregisterSectionPreloader(anchorId, preload);
  }, [anchorId, preload]);

  // A nav link to a section below this one mounts everything at once, so the scroll can land.
  React.useEffect(() => {
    if (shouldRender) return;
    return onMountAll(() => {
      preload();
      setShouldRender(true);
    });
  }, [preload, shouldRender]);

  React.useEffect(() => {
    if (shouldRender) return;

    if (!('IntersectionObserver' in window)) {
      preload();
      setShouldRender(true);
      return;
    }

    const node = wrapperRef.current;
    if (!node) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preload();
          setShouldRender(true);
          obs.disconnect();
        }
      },
      {
        rootMargin,
        threshold: 0.01,
      },
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, [preload, rootMargin, shouldRender]);

  return (
    <div id={anchorId} ref={wrapperRef}>
      {shouldRender ? (
        <ErrorBoundary>
          <React.Suspense fallback={fallback}>
            <Component />
          </React.Suspense>
        </ErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
