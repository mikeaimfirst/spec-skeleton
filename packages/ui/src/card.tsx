import React from "react";

export interface CardProps {
  title: string;
  body: React.ReactNode;
  /** Optional image shown above the title. Use a local asset path. */
  image?: { src: string; alt: string };
  /** Optional footer content, e.g. a Button. */
  footer?: React.ReactNode;
  className?: string;
}

/**
 * Card  -  title, body, optional image, optional footer.
 * Full-width by default; wrap in a grid/flex container to control sizing.
 */
export function Card({ title, body, image, footer, className = "" }: CardProps) {
  return (
    <article
      className={`flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden w-full ${className}`}
    >
      {image && (
        <div className="w-full aspect-video overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="flex flex-col gap-2 p-4 flex-1">
        <h2 className="text-base font-semibold text-gray-900 leading-snug">
          {title}
        </h2>
        <div className="text-sm text-gray-600 leading-relaxed flex-1">
          {body}
        </div>
      </div>

      {footer && (
        <div className="px-4 pb-4">
          {footer}
        </div>
      )}
    </article>
  );
}
