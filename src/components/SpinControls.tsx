import { Button } from "@/components/ui/button";
import { RotateCw, Trash2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface SpinControlsProps {
  onSpin: () => void;
  onClear: () => void;
  isSpinning: boolean;
  canSpin: boolean;
  removeWinner: boolean;
  onRemoveWinnerChange: (value: boolean) => void;
}

export const SpinControls = ({
  onSpin,
  onClear,
  isSpinning,
  canSpin,
  removeWinner,
  onRemoveWinnerChange,
}: SpinControlsProps) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-3 flex-wrap">
        <Button
          onClick={onSpin}
          disabled={!canSpin || isSpinning}
          size="lg"
          className="flex-1 min-w-[200px] text-lg font-bold shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)] transition-all"
          style={{ 
            background: "var(--gradient-primary)",
          }}
        >
          <RotateCw className={`mr-2 h-5 w-5 ${isSpinning ? "animate-spin" : ""}`} />
          {isSpinning ? "Spinning..." : "Spin the Wheel!"}
        </Button>
        
        <Button
          onClick={onClear}
          variant="outline"
          size="lg"
          disabled={isSpinning}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Clear All
        </Button>
      </div>

      <div className="flex items-center gap-3 p-4 rounded-lg bg-card border">
        <Switch
          id="remove-winner"
          checked={removeWinner}
          onCheckedChange={onRemoveWinnerChange}
          disabled={isSpinning}
        />
        <Label htmlFor="remove-winner" className="cursor-pointer">
          Remove winner after spin (no-repeat mode)
        </Label>
      </div>
    </div>
  );
};
