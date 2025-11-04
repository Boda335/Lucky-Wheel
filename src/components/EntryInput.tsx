import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shuffle, ArrowDownAZ } from "lucide-react";

interface EntryInputProps {
  value: string;
  onChange: (value: string) => void;
  entryCount: number;
  onShuffle: () => void;
  onSort: () => void;
}

export const EntryInput = ({ value, onChange, entryCount, onShuffle, onSort }: EntryInputProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Enter Names or Items</CardTitle>
        <CardDescription>
          One entry per line • {entryCount} {entryCount === 1 ? "entry" : "entries"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="entries">Entries</Label>
          <Textarea
            id="entries"
            placeholder="Alice&#10;Bob&#10;Charlie&#10;Diana"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={12}
            className="font-mono resize-none"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onShuffle}
            disabled={entryCount < 2}
            className="flex-1"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Shuffle
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onSort}
            disabled={entryCount < 2}
            className="flex-1"
          >
            <ArrowDownAZ className="w-4 h-4 mr-2" />
            Sort A → Z
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
