import { useState, useEffect } from "react";
import { WheelCanvas } from "@/components/WheelCanvas";
import { EntryInput } from "@/components/EntryInput";
import { SpinControls } from "@/components/SpinControls";
import { WinnerModal } from "@/components/WinnerModal";
import { ImportExportControls } from "@/components/ImportExportControls";
import { BackgroundImageControls } from "@/components/BackgroundImageControls";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useWheelState } from "@/hooks/useWheelState";
import { toast } from "sonner";
import { FaDiscord, FaGlobe } from "react-icons/fa";
const Index = () => {
  const {
    entriesText,
    setEntriesText,
    removeWinner,
    setRemoveWinner,
    backgroundImage,
    shareUrl,
    exportAsText,
    exportAsJson,
    importFromFile,
    copyToClipboard,
    shuffleEntries,
    sortEntries,
    uploadBackgroundImage,
    removeBackgroundImage,
  } = useWheelState();

  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [showWinnerModal, setShowWinnerModal] = useState(false);

  const entries = entriesText
    .split("\n")
    .map((e) => e.trim())
    .filter((e) => e.length > 0);

  const handleSpin = () => {
    if (entries.length === 0) {
      toast.error("Please add at least one entry to spin!");
      return;
    }

    setIsSpinning(true);
    setWinner(null);
  };

  const handleSpinComplete = (winnerName: string) => {
    setIsSpinning(false);
    setWinner(winnerName);
    setShowWinnerModal(true);
  };

  const handleRemoveWinner = () => {
    if (winner) {
      const newEntries = entries.filter((e) => e !== winner);
      setEntriesText(newEntries.join("\n"));

      if (newEntries.length === 0) {
        toast("All entries have been selected! Add more to continue.", {
          duration: 3000,
        });
      } else {
        toast.success(`${winner} removed from list`);
      }
    }
    setShowWinnerModal(false);
    setWinner(null);
  };

  const handleClear = () => {
    setEntriesText("");
    setWinner(null);
    setShowWinnerModal(false);
    toast("All entries cleared");
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        if (e.target === document.body && !isSpinning && entries.length > 0) {
          e.preventDefault();
          handleSpin();
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isSpinning, entries.length]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-4 sm:py-8">
<header className="text-center mb-8 sm:mb-12">
  {/* Theme Toggle */}
  <div className="flex justify-end mb-6">
    <ThemeToggle />
  </div>

  {/* Title */}
  <h1
    className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 tracking-tight bg-clip-text text-transparent"
    style={{ backgroundImage: "var(--gradient-primary)" }}
  >
    Lucky Wheel
  </h1>

  {/* Subtitle / Description */}
  <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-6 leading-relaxed">
    Spin the wheel, add your entries, and let luck decide the winner! Perfect for classrooms, giveaways, raffles, or any fun random selection.
  </p>

  {/* Optional call-to-action or hint */}
  <p className="mt-4 text-sm sm:text-base text-accent-foreground max-w-2xl mx-auto px-4">
    Tip: You can shuffle names, import/export lists, or create a shareable link!
  </p>
</header>


        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 max-w-7xl mx-auto">
          <div className="space-y-4 sm:space-y-6">
            <EntryInput
              value={entriesText}
              onChange={setEntriesText}
              entryCount={entries.length}
              onShuffle={shuffleEntries}
              onSort={sortEntries}
            />

            {/* <SpinControls
              onSpin={handleSpin}
              onClear={handleClear}
              isSpinning={isSpinning}
              canSpin={entries.length > 0}
              removeWinner={removeWinner}
              onRemoveWinnerChange={setRemoveWinner}
            /> */}

            <ImportExportControls
              onExportText={exportAsText}
              onExportJson={exportAsJson}
              onImport={importFromFile}
              onShare={shareUrl}
              onCopy={copyToClipboard}
              isSpinning={isSpinning}
            />
            {/* 
            <BackgroundImageControls
              backgroundImage={backgroundImage}
              onUpload={uploadBackgroundImage}
              onRemove={removeBackgroundImage}
            /> */}
          </div>

          <div className="space-y-4 sm:space-y-6 flex flex-col items-center">
            <WheelCanvas
              entries={entries}
              isSpinning={isSpinning}
              onSpinComplete={handleSpinComplete}
              onSpin={handleSpin}
              backgroundImage={backgroundImage}
            />
          </div>
        </div>

        <WinnerModal
          winner={winner}
          open={showWinnerModal}
          onClose={() => setShowWinnerModal(false)}
          onRemove={handleRemoveWinner}
        />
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

        {/* ARIA live region for accessibility */}
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        >
          {winner && `Winner selected: ${winner}`}
        </div>
      </div>
    </div>
  );
};

export default Index;
