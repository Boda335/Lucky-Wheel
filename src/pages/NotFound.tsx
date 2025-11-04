import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Home } from "lucide-react";
import { FaDiscord, FaGlobe } from "react-icons/fa";
const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <Card className="w-full max-w-md shadow-lg border border-border">
        <CardContent className="text-center py-10 px-6">
          <h1
            className="text-5xl font-extrabold mb-3 bg-clip-text text-transparent"
            style={{ backgroundImage: "var(--gradient-primary)" }}
          >
            404
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Oops! The page you're looking for doesn't exist.
          </p>
          <Link to="/" className="inline-block">
            <Button variant="default" size="lg" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </CardContent>
      </Card>

        <footer className="border-t border-border py-10 px-4 mt-16">
          <div className="container mx-auto text-center text-gray-600 space-y-4">
            {/* Info Section (Tip + Randomness) */}
            <div className="text-xs text-muted-foreground space-y-1">
              <p className="text-xs">
                💡 Tip: Press{" "}
                <kbd className="px-2 py-1 bg-muted rounded text-foreground">
                  Space
                </kbd>{" "}
                or{" "}
                <kbd className="px-2 py-1 bg-muted rounded text-foreground">
                  Enter
                </kbd>{" "}
                to spin, or click the wheel
              </p>
            </div>

            {/* Copyright */}
            <p className="text-sm">
              &copy; 2025 Abdullah Mohamed. All rights reserved.
            </p>

            {/* Links */}
            <div className="flex justify-center gap-6">
              {/* Portfolio */}
              <a
                href="https://abdullah-muhammad.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-transform duration-300 hover:-translate-y-1"
              >
                <FaGlobe className="w-5 h-5" />
                Portfolio
              </a>

              {/* Discord User */}
              <a
                href="https://discord.com/users/1139143053387509840"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-indigo-500 transition-transform duration-300 hover:-translate-y-1"
              >
                <FaDiscord className="w-5 h-5" />
                Discord User
              </a>

              {/* Discord Server */}
              <a
                href="https://discord.gg/rMr5YdvYvP"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-purple-500 transition-transform duration-300 hover:-translate-y-1"
              >
                <FaDiscord className="w-5 h-5" />
                Server
              </a>
            </div>
          </div>
        </footer>
    </div>
  );
};

export default NotFound;
