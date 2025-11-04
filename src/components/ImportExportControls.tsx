import { Button } from "@/components/ui/button";
import { Download, Upload, Share2, Copy } from "lucide-react";
import { useRef } from "react";

interface ImportExportControlsProps {
  onExportText: () => void;
  onExportJson: () => void;
  onImport: (file: File) => void;
  onShare: () => void;
  onCopy: () => void;
  isSpinning: boolean;
}

export const ImportExportControls = ({
  onExportText,
  onExportJson,
  onImport,
  onShare,
  onCopy,
  isSpinning,
}: ImportExportControlsProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImport(file);
      e.target.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2 flex-wrap">
        <Button
          onClick={handleImportClick}
          variant="outline"
          size="sm"
          disabled={isSpinning}
          className="flex-1"
        >
          <Upload className="mr-2 h-4 w-4" />
          Import
        </Button>
        
        <Button
          onClick={onExportText}
          variant="outline"
          size="sm"
          disabled={isSpinning}
          className="flex-1"
        >
          <Download className="mr-2 h-4 w-4" />
          Export .txt
        </Button>

        <Button
          onClick={onExportJson}
          variant="outline"
          size="sm"
          disabled={isSpinning}
          className="flex-1"
        >
          <Download className="mr-2 h-4 w-4" />
          Export JSON
        </Button>
      </div>

      <div className="flex gap-2">
        <Button
          onClick={onCopy}
          variant="outline"
          size="sm"
          disabled={isSpinning}
          className="flex-1"
        >
          <Copy className="mr-2 h-4 w-4" />
          Copy Entries
        </Button>

        <Button
          onClick={onShare}
          variant="outline"
          size="sm"
          disabled={isSpinning}
          className="flex-1"
        >
          <Share2 className="mr-2 h-4 w-4" />
          Share Link
        </Button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.json"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};
