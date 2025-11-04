import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ImagePlus, X } from "lucide-react";
import { useRef } from "react";

interface BackgroundImageControlsProps {
  backgroundImage: string | null;
  onUpload: (file: File) => void;
  onRemove: () => void;
}

export const BackgroundImageControls = ({
  backgroundImage,
  onUpload,
  onRemove,
}: BackgroundImageControlsProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Wheel Background</CardTitle>
        <CardDescription>
          Upload a background image for the wheel
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {backgroundImage && (
          <div className="relative w-full h-32 rounded-lg overflow-hidden border">
            <img
              src={backgroundImage}
              alt="Background preview"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1"
          >
            <ImagePlus className="w-4 h-4 mr-2" />
            {backgroundImage ? "Change Image" : "Upload Image"}
          </Button>
          {backgroundImage && (
            <Button
              variant="outline"
              size="sm"
              onClick={onRemove}
              className="flex-1"
            >
              <X className="w-4 h-4 mr-2" />
              Remove
            </Button>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </CardContent>
    </Card>
  );
};
