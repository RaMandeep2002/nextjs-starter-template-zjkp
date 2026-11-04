
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

export function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-slate-900 antialiased dark:bg-[#080b16] dark:text-white">
      {/* Main site container */}
      <div className="mx-auto flex w-full max-w-650 grow flex-col">
        {/* Navigation */}
        <Navbar />

        {/* Page content */}
        <main className="w-full min-w-0 grow sm:px-6 sm:py-10 lg:px-10 lg:py-12">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Floating WhatsApp button */}
      <WhatsAppButton />
    </div>
  );
}
