"use client";

import Image from "next/image";
import { Costume } from "@/lib/costumes";

/** Category badge colour mapping. */
const CATEGORY_STYLES: Record<string, string> = {
  Funniest: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  Scariest: "bg-red-100 text-red-800 border border-red-300",
  "Most Creative": "bg-purple-100 text-purple-800 border border-purple-300",
};

export interface CostumeCardProps {
  costume: Costume;
  /** Whether the current browser has already voted for this costume. */
  hasVoted: boolean;
  onVote: (id: string) => void;
}

/**
 * CostumeCard
 *
 * Displays a costume image, name, category badge, vote count, and a vote
 * button. When the user has already voted for this costume, the card shows
 * a distinct visual state: green border, "[OK]" badge on the image, and
 * a green disabled button.
 *
 * Touch target for the button is enforced at min-h-11 (44 px) per the
 * mobile-first requirement.
 */
export function CostumeCard({ costume, hasVoted, onVote }: CostumeCardProps) {
  const { id, name, category, image, votes } = costume;
  const badgeClass =
    CATEGORY_STYLES[category] ??
    "bg-gray-100 text-gray-800 border border-gray-300";

  // Data URLs (submitted costumes) must use a plain <img> - Next.js <Image>
  // does not accept data: URIs as src even with unoptimized=true.
  const isDataUrl = image.startsWith("data:");

  return (
    <article
      className={[
        "flex flex-col rounded-xl border bg-white shadow-sm overflow-hidden transition-colors",
        hasVoted
          ? "border-green-400 ring-1 ring-green-300"
          : "border-orange-200",
      ].join(" ")}
      aria-label={hasVoted ? `${name} - you voted for this` : name}
    >
      {/* Image */}
      <div className="relative w-full aspect-[4/3] bg-gray-100">
        {isDataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized
          />
        )}
        {/* Voted badge overlaid on image */}
        {hasVoted && (
          <div
            aria-hidden="true"
            className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-green-500 px-2.5 py-1 text-xs font-semibold text-white shadow"
          >
            <span>[OK]</span>
            <span>Your vote</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 p-4 flex-1">
        <h2 className="text-base font-semibold text-gray-900 leading-snug">
          {name}
        </h2>
        <span
          className={`self-start rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}
        >
          {category}
        </span>
        <p className="text-sm text-gray-500">
          {votes} {votes === 1 ? "vote" : "votes"}
        </p>
      </div>

      {/* Vote button */}
      <div className="px-4 pb-4">
        <button
          type="button"
          onClick={() => onVote(id)}
          disabled={hasVoted}
          aria-label={hasVoted ? `Already voted for ${name}` : `Vote for ${name}`}
          className={[
            "w-full min-h-11 rounded-lg font-semibold text-sm transition-colors",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
            "focus-visible:outline-orange-500",
            hasVoted
              ? "bg-green-100 text-green-700 cursor-not-allowed border border-green-300"
              : "bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700",
          ].join(" ")}
        >
          {hasVoted ? "Voted [OK]" : "Vote"}
        </button>
      </div>
    </article>
  );
}
