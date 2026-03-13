import { Menu, X, Home as HomeIcon, Calendar, User } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { Button } from "./ui/button";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden rounded-full"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-background">
          <div className="flex flex-col h-full">
            <div className="flex justify-between items-center h-16 px-4 border-b border-border">
              <h1 className="text-2xl text-foreground tracking-tight">Beauté</h1>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="flex-1 px-4 py-8 space-y-4">
              <Link
                to="/home"
                className="flex items-center gap-3 text-lg text-foreground hover:text-primary transition-colors py-3"
                onClick={() => setIsOpen(false)}
              >
                <HomeIcon className="h-6 w-6" />
                Services
              </Link>
              <Link
                to="/home"
                className="flex items-center gap-3 text-lg text-foreground hover:text-primary transition-colors py-3"
                onClick={() => setIsOpen(false)}
              >
                <Calendar className="h-6 w-6" />
                Bookings
              </Link>
              <Link
                to="/home"
                className="flex items-center gap-3 text-lg text-foreground hover:text-primary transition-colors py-3"
                onClick={() => setIsOpen(false)}
              >
                <User className="h-6 w-6" />
                Profile
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
