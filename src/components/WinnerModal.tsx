import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Trophy } from "lucide-react";

interface WinnerModalProps {
  winner: string | null;
  open: boolean;
  onClose: () => void;
  onRemove: () => void;
}

export const WinnerModal = ({ winner, open, onClose, onRemove }: WinnerModalProps) => {
  if (!winner) return null;

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-bounce-in">
              <Trophy className="w-10 h-10 text-primary" />
            </div>
          </div>
          <AlertDialogTitle className="text-center text-2xl">
            🎉 Winner Selected!
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center text-xl font-semibold pt-4">
            {winner}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col sm:flex-row gap-2">
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onRemove} className="bg-destructive hover:bg-destructive/90">
            Remove from List
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
