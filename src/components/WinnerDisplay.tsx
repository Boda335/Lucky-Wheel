import { Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";

interface WinnerDisplayProps {
  winner: string | null;
}

export const WinnerDisplay = ({ winner }: WinnerDisplayProps) => {
  if (!winner) return null;

  return (
    <Card className="p-6 text-center animate-bounce-in shadow-[var(--shadow-soft)]">
      <div className="flex flex-col items-center gap-3">
        <div className="p-3 rounded-full bg-primary/10">
          <Trophy className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-1">
            Winner
          </h3>
          <p className="text-3xl font-bold text-foreground break-words">
            {winner}
          </p>
        </div>
      </div>
    </Card>
  );
};
