import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PropertyListing } from "@/components/PropertyListing";
import { FilterProvider } from "@/lib/filter-context";

export default function Home() {
  return (
    <FilterProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <PropertyListing />
        </main>
        <footer className="border-t py-12 px-6 mt-12 bg-muted/30">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-xl font-bold tracking-tight">LuxeEstate</div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Cookies</a>
            </div>
            <p className="text-sm text-muted-foreground">© 2026 LuxeEstate. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </FilterProvider>
  );
}
