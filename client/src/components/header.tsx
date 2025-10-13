import { Link, useLocation } from "wouter";
import { Scissors } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-2 py-1" data-testid="link-home">
            <Scissors className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold">Sewing Recipe Manager</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors hover-elevate active-elevate-2 ${
                location === "/" ? "bg-accent text-accent-foreground" : "text-foreground"
              }`}
              data-testid="link-recipes"
            >
              Recipes
            </Link>
            <Link
              href="/materials"
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors hover-elevate active-elevate-2 ${
                location === "/materials" ? "bg-accent text-accent-foreground" : "text-foreground"
              }`}
              data-testid="link-materials"
            >
              Materials
            </Link>
            <Link
              href="/customers"
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors hover-elevate active-elevate-2 ${
                location === "/customers" ? "bg-accent text-accent-foreground" : "text-foreground"
              }`}
              data-testid="link-customers"
            >
              Customers
            </Link>
            <Link
              href="/admin"
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors hover-elevate active-elevate-2 ${
                location === "/admin" ? "bg-accent text-accent-foreground" : "text-foreground"
              }`}
              data-testid="link-admin"
            >
              Admin
            </Link>
          </nav>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
