import { CostumeGallery } from "@/components/CostumeGallery";
import { NavBar } from "@/components/NavBar";

export default function GalleryPage() {
  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-orange-50 px-4 py-8 sm:px-6">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-orange-700 sm:text-4xl">
            PumpkinPoll
          </h1>
          <p className="mt-2 text-sm text-orange-500 sm:text-base">
            Vote for your favourite Halloween costume!
          </p>
        </header>

        {/* Gallery */}
        <section aria-label="Costume gallery" className="mx-auto max-w-5xl">
          <CostumeGallery />
        </section>
      </main>
    </>
  );
}
