"use client";

import { useState, useRef, FormEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { NavBar } from "@/components/NavBar";
import { STORAGE_KEY_SUBMITTED } from "@/lib/useVotes";
import type { Category, Costume } from "@/lib/costumes";

const CATEGORIES: Category[] = ["Funniest", "Scariest", "Most Creative"];

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export default function SubmitPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setImageFile(file);
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    } else {
      setImagePreview(null);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim()) {
      setErrorMessage("Please enter a costume name.");
      return;
    }
    if (!category) {
      setErrorMessage("Please select a category.");
      return;
    }
    if (!imageFile) {
      setErrorMessage("Please choose an image.");
      return;
    }

    setStatus("submitting");

    try {
      const dataUrl = await readFileAsDataURL(imageFile);

      const newCostume: Costume = {
        id: `submitted-${Date.now()}`,
        name: name.trim(),
        category: category as Category,
        image: dataUrl,
        votes: 0,
      };

      // Read existing submitted costumes, append new one, persist.
      const existing: Costume[] = readSubmitted();
      existing.push(newCostume);
      localStorage.setItem(STORAGE_KEY_SUBMITTED, JSON.stringify(existing));

      setStatus("success");

      // Redirect to gallery after a brief moment so the user sees the message.
      setTimeout(() => {
        router.push("/");
      }, 1800);
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong saving your costume. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <>
        <NavBar />
        <main className="min-h-screen bg-orange-50 flex flex-col items-center justify-center px-4 py-8">
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl bg-white shadow-md p-8 text-center max-w-sm w-full"
          >
            <p className="text-5xl mb-4" aria-hidden="true"></p>
            <h1 className="text-2xl font-bold text-orange-700 mb-2">
              Costume submitted!
            </h1>
            <p className="text-orange-500 text-sm">
              Redirecting you to the gallery...
            </p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-orange-50 px-4 py-8 sm:px-6">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-orange-700 sm:text-4xl">
            Submit Your Costume
          </h1>
          <p className="mt-2 text-sm text-orange-500 sm:text-base">
            Enter your costume and let the community vote!
          </p>
        </header>

        <section className="mx-auto max-w-md w-full">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-5"
          >
            {/* Costume name */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="costume-name"
                className="text-sm font-semibold text-gray-700"
              >
                Costume name <span aria-hidden="true" className="text-orange-500">*</span>
              </label>
              <input
                id="costume-name"
                type="text"
                required
                autoComplete="off"
                placeholder="e.g. Zombie Accountant"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="min-h-11 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400
                           focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200 w-full"
              />
            </div>

            {/* Category */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="costume-category"
                className="text-sm font-semibold text-gray-700"
              >
                Category <span aria-hidden="true" className="text-orange-500">*</span>
              </label>
              <select
                id="costume-category"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value as Category | "")}
                className="min-h-11 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900
                           focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200 w-full
                           bg-white appearance-none"
              >
                <option value="" disabled>
                  Select a category...
                </option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Image upload */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="costume-image"
                className="text-sm font-semibold text-gray-700"
              >
                Photo <span aria-hidden="true" className="text-orange-500">*</span>
              </label>

              {/* Custom file button */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-11 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700
                             hover:bg-orange-50 hover:border-orange-400 transition-colors
                             focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
                >
                  Choose image
                </button>
                <span className="text-xs text-gray-500 truncate max-w-[180px]">
                  {imageFile ? imageFile.name : "No file chosen"}
                </span>
              </div>

              {/* Hidden native input */}
              <input
                ref={fileInputRef}
                id="costume-image"
                type="file"
                accept="image/*"
                required
                aria-label="Costume photo"
                className="sr-only"
                onChange={handleImageChange}
              />

              {/* Preview */}
              {imagePreview && (
                <div className="mt-2 rounded-lg overflow-hidden border border-orange-100 w-full aspect-square max-w-[160px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imagePreview}
                    alt="Costume preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Error message */}
            {errorMessage && (
              <p role="alert" className="text-sm text-red-600 font-medium">
                {errorMessage}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="min-h-11 w-full rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white
                         hover:bg-orange-700 active:bg-orange-800 transition-colors
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500
                         disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? "Saving..." : "Submit costume"}
            </button>
          </form>
        </section>
      </main>
    </>
  );
}

// --- Helpers -----------------------------------------------------------------

function readSubmitted(): Costume[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SUBMITTED);
    if (!raw) return [];
    return JSON.parse(raw) as Costume[];
  } catch {
    return [];
  }
}

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}
