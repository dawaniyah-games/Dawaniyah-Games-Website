import React from 'react';
import { cardById, type ProjectCardId } from './projectCards';

export interface ProjectLink {
  href: string;
  label: string;
  /** Another site, so it opens in a new tab. */
  external?: boolean;
}

export const NEW_TAB = { target: '_blank', rel: 'noopener' };

interface CardSlotProps {
  id: ProjectCardId;
  alt: string;
  sizes: string;
  className?: string;
  radius: number;
  /** Makes the card a link, with this label on a tag at its lower edge. */
  link?: ProjectLink;
}

/**
 * A stop on the card's flight. Holds the real artwork, which appears when the card first arrives
 * and stays after it moves on. Until then the slot is an outline.
 */
export function CardSlot({ id, alt, sizes, className = '', radius, link }: CardSlotProps) {
  const card = cardById(id);
  const picture = (
    <picture>
      <source type="image/webp" srcSet={card.srcSet} sizes={sizes} />
      <img
        src={card.image}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="size-full object-cover shadow-[0_16px_28px_rgba(15,8,31,0.35)]"
        style={{ borderRadius: radius }}
      />
    </picture>
  );
  return (
    <div data-card-slot={id} className={`card-slot ${className}`} style={{ borderRadius: radius }}>
      {link ? (
        // The button beside the card goes to the same page, so keyboards and screen readers skip this one.
        <a href={link.href} {...(link.external && NEW_TAB)} className="card-link" tabIndex={-1} aria-hidden="true">
          {picture}
          <span className="card-link-tag t-button">{link.label}</span>
        </a>
      ) : (
        picture
      )}
    </div>
  );
}
