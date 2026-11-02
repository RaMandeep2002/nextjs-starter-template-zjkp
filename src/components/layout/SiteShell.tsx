import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      {/* w-full ensures it doesn't stretch beyond viewport */}
      <Navbar />
      <main className="grow w-full overflow-x-hidden">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}