"use client";

import { useState } from "react";

interface ShareButtonProps {
  items: Array<{ id: string; name: string; found: boolean }>;
}

export default function ShareButton({ items }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    // Format items as a text list with checkboxes
    const text = items
      .map((item) => {
        const checkbox = item.found ? "[x]" : "[ ]";
        return `${checkbox} ${item.name}`;
      })
      .join("\n");

    // Try to copy to clipboard
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (error) {
        // Clipboard API failed
        alert("Could not copy to clipboard. Please try again.");
      }
    } else {
      // Clipboard API not available
      alert("Clipboard is not supported in this browser.");
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="w-full py-3 px-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-colors active:bg-orange-800"
      style={{ minHeight: "44px" }}
    >
      {copied ? "Copied!" : "Copy list"}
    </button>
  );
}
