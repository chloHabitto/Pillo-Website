import { useState, useRef } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SWIPE_THRESHOLD = 80;

interface SwipeableCardProps {
  children: React.ReactNode;
  onDelete: () => void;
  className?: string;
}

export function SwipeableCard({ children, onDelete, className }: SwipeableCardProps) {
  const [offset, setOffset] = useState(0);
  const startX = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const x = e.touches[0].clientX;
    const diff = startX.current - x;
    if (diff > 0) {
      setOffset(Math.min(diff, SWIPE_THRESHOLD));
    } else {
      setOffset(0);
    }
  };

  const handleTouchEnd = () => {
    if (offset >= SWIPE_THRESHOLD * 0.5) {
      setOffset(SWIPE_THRESHOLD);
    } else {
      setOffset(0);
    }
  };

  const handleDelete = () => {
    setOffset(0);
    onDelete();
  };

  return (
    <div className={cn("relative overflow-hidden rounded-2xl", className)}>
      <div
        className="absolute inset-y-0 right-0 w-20 flex items-center justify-end pr-2 bg-destructive/90 rounded-r-2xl"
        aria-hidden
      >
        <Button
          variant="ghost"
          size="icon"
          className="text-destructive-foreground hover:bg-destructive"
          onClick={handleDelete}
          aria-label="Delete"
        >
          <Trash2 className="h-5 w-5" />
        </Button>
      </div>
      <div
        className="relative bg-card border shadow-soft rounded-2xl transition-transform duration-200"
        style={{ transform: `translateX(-${offset}px)` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {children}
      </div>
    </div>
  );
}
