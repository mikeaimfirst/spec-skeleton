"use client";

import { useEffect, useState } from "react";
import HuntItem from "@/components/HuntItem";
import ShareButton from "@/components/ShareButton";
import { HUNT_ITEMS } from "@/lib/seedData";
import { loadFound, saveFound } from "@/lib/storage";
import { ProgressBar } from "@spec-skeleton/ui";

export default function Home() {
  const [found, setFound] = useState<Record<string, boolean>>({});

  // Load persisted found state on mount (client only)
  useEffect(() => {
    setFound(loadFound());
  }, []);

  function handleToggle(id: string) {
    setFound((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      saveFound(next);
      return next;
    });
  }

  const foundCount = Object.values(found).filter(Boolean).length;
  const total = HUNT_ITEMS.length;

  return (
    <main className="max-w-xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2 text-orange-700">HauntList</h1>
      <p className="text-gray-600 mb-6">Halloween scavenger hunt - find all 12 items!</p>

      <div className="mb-6">
        <ProgressBar found={foundCount} total={total} />
      </div>

      <div className="mb-6">
        <ShareButton
          items={HUNT_ITEMS.map((item) => ({
            id: item.id,
            name: item.name,
            found: !!found[item.id],
          }))}
        />
      </div>

      {foundCount === total && total > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 p-6 bg-orange-50 border-2 border-orange-400 rounded-xl text-center shadow-md"
        >
          <p className="text-4xl mb-2" aria-hidden="true">*** ***</p>
          <p className="text-xl font-bold text-orange-800 mb-1">
            All items found! You completed the hunt!
          </p>
          <p className="text-orange-600 text-sm">
            You found all {total} Halloween items. Happy haunting!
          </p>
        </div>
      )}

      <ul className="flex flex-col gap-3">
        {HUNT_ITEMS.map((item) => (
          <li key={item.id}>
            <HuntItem
              id={item.id}
              name={item.name}
              hint={item.hint}
              found={!!found[item.id]}
              onToggle={handleToggle}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}
