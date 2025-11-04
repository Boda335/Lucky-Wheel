import { Moon, Sun, Palette } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Theme = "light" | "dark";
type ColorPalette = "default" | "ocean" | "sunset" | "forest" | "neon" | "candy" | "lava" | "twilight";

const COLOR_PALETTES = {
  default: "Default Purple",
  ocean: "Ocean Blue",
  sunset: "Sunset Orange",
  forest: "Forest Green",
  neon: "Neon Pink",
  candy: "Candy Pink",
  lava: "Lava Red",
  twilight: "Twilight Purple",
};

export const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>("light");
  const [palette, setPalette] = useState<ColorPalette>("default");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    const savedPalette = localStorage.getItem("palette") as ColorPalette | null;

    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }

    if (savedPalette) {
      setPalette(savedPalette);
      document.documentElement.setAttribute("data-palette", savedPalette);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const changePalette = (newPalette: ColorPalette) => {
    setPalette(newPalette);
    localStorage.setItem("palette", newPalette);
    document.documentElement.setAttribute("data-palette", newPalette);
  };

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="icon"
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        {theme === "light" ? (
          <Moon className="h-5 w-5" />
        ) : (
          <Sun className="h-5 w-5" />
        )}
      </Button>

      {/* <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            aria-label="Choose color palette"
          >
            <Palette className="h-5 w-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Color Palette</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {Object.entries(COLOR_PALETTES).map(([key, label]) => {
            const isActive = palette === key;

            return (
<DropdownMenuItem
  key={key}
  onClick={() => changePalette(key as ColorPalette)}
  className={`
    text-foreground
    transition-colors
    ${
      isActive
        ? "bg-[hsl(var(--primary))] text-white"
        : "hover:bg-[hsl(var())] hover:text-white"
    }
  `}
>
  {label}
</DropdownMenuItem>

            );
          })}
        </DropdownMenuContent>
      </DropdownMenu> */}
    </div>
  );
};
