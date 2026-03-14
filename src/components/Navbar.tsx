"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Stethoscope, Menu, X, LayoutDashboard } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Our Team", href: "/team" },
  { name: "Dental Tips", href: "/tips" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Stethoscope className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold tracking-tight text-primary">
            Veridian Dental
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/admin"
            className={cn(
              "text-sm font-medium flex items-center gap-1 transition-colors hover:text-primary",
              pathname === "/admin" ? "text-primary" : "text-muted-foreground"
            )}
          >
            <LayoutDashboard className="w-4 h-4" /> Admin
          </Link>
          <Button asChild className="bg-accent hover:bg-accent/90">
            <Link href="/book">Book Appointment</Link>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-primary"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-background p-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setIsOpen(false)}
            className={cn(
              "text-sm font-medium flex items-center gap-1 transition-colors hover:text-primary",
              pathname === "/admin" ? "text-primary" : "text-muted-foreground"
            )}
          >
            <LayoutDashboard className="w-4 h-4" /> Admin
          </Link>
          <Button asChild className="bg-accent hover:bg-accent/90 w-full" onClick={() => setIsOpen(false)}>
            <Link href="/book">Book Appointment</Link>
          </Button>
        </div>
      )}
    </nav>
  );
}