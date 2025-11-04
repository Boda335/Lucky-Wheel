import { useEffect, useRef, useState } from "react";

interface WheelCanvasProps {
  entries: string[];
  isSpinning: boolean;
  onSpinComplete: (winner: string) => void;
  onSpin: () => void;
  backgroundImage: string | null;
}

const WHEEL_COLORS = [
  "#8B5CF6", "#EC4899", "#F59E0B", "#10B981", "#3B82F6",
  "#EF4444", "#14B8A6", "#F97316", "#A855F7", "#22C55E",
  "#EAB308", "#0EA5E9", "#D946EF", "#F43F5E", "#84CC16",
  "#6366F1", "#FB923C", "#2DD4BF", "#BE123C", "#1D4ED8",
  "#9333EA", "#FACC15", "#3F6212", "#F87171", "#2563EB",
  "#047857", "#FBBF24", "#7C3AED", "#34D399", "#DC2626",
  "#60A5FA", "#C026D3", "#FCD34D", "#065F46", "#EA580C",
  "#0284C7", "#F472B6", "#16A34A", "#CA8A04", "#4338CA",
  "#FDE68A", "#059669", "#E11D48", "#7DD3FC", "#6D28D9",
  "#F9A8D4", "#B91C1C", "#0D9488", "#FACC15", "#2563EB"
];

export const WheelCanvas = ({
  entries,
  isSpinning,
  onSpinComplete,
  onSpin,
  backgroundImage,
}: WheelCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState(0);
  const animationRef = useRef<number>();
  const [dimensions, setDimensions] = useState({ width: 500, height: 500 });
  const [bgImage, setBgImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (backgroundImage) {
      const img = new Image();
      img.onload = () => setBgImage(img);
      img.src = backgroundImage;
    } else {
      setBgImage(null);
    }
  }, [backgroundImage]);

  useEffect(() => {
    const updateDimensions = () => {
      const size = Math.min(window.innerWidth - 40, 500);
      setDimensions({ width: size, height: size });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const centerX = dimensions.width / 2;
    const centerY = dimensions.height / 2;
    const radius = Math.min(centerX, centerY) - 20;

    ctx.clearRect(0, 0, dimensions.width, dimensions.height);

    // Draw background image if available
    if (bgImage) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.clip();
      ctx.drawImage(
        bgImage,
        centerX - radius,
        centerY - radius,
        radius * 2,
        radius * 2
      );
      ctx.restore();
    }

if (entries.length === 0) {
  // خلفية بلون واحد (primary theme)
  ctx.fillStyle = "#8B5CF6";
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
  ctx.fill();

  // حواف خفيفة بلون primary أغمق
  ctx.strokeStyle = "#ebebebff";
  ctx.lineWidth = 4;
  ctx.stroke();

  // نص وسط الدائرة
  ctx.fillStyle = "hsl(var(--foreground))";
  ctx.font = "bold 18px system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Add entries to start", centerX, centerY);
  return;
}


    const anglePerEntry = (2 * Math.PI) / entries.length;

    entries.forEach((entry, index) => {
      const startAngle = rotation + index * anglePerEntry;
      const endAngle = startAngle + anglePerEntry;

      ctx.fillStyle = WHEEL_COLORS[index % WHEEL_COLORS.length];
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "white";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + anglePerEntry / 2);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "white";
      ctx.font = "bold 18px 'Noto Naskh Arabic', 'Amiri', 'Tahoma', sans-serif";

      ctx.shadowColor = "rgba(0,0,0,0.3)";
      ctx.shadowBlur = 4;

      const text = entry.length > 20 ? entry.substring(0, 17) + "..." : entry;
      ctx.fillText(text, radius * 0.6, 0);
      ctx.restore();
    });

    ctx.beginPath();
    ctx.arc(centerX, centerY, 15, 0, 2 * Math.PI);
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.strokeStyle = "hsl(var(--primary))";
    ctx.lineWidth = 4;
    ctx.stroke();
  }, [entries, rotation, dimensions, bgImage]);

  useEffect(() => {
  if (!isSpinning || entries.length === 0) return;

  const startTime = Date.now();
  const duration = 4000;
  const startRotation = rotation;

  const randomValues = new Uint32Array(1);
  window.crypto.getRandomValues(randomValues);
  const randomRotation = (randomValues[0] / 0xFFFFFFFF) * 2 * Math.PI;

  const extraSpins = 5 * 2 * Math.PI;
  const totalRotation = extraSpins + randomRotation;

  const animate = () => {
    const now = Date.now();
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const easeOutCubic = 1 - Math.pow(1 - progress, 3);
    const currentRotation = startRotation + totalRotation * easeOutCubic;

    setRotation(currentRotation);

    if (progress < 1) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      // --- robust winner calculation ---
      // normalizedRotation: 0..2π in the same coord system used for drawing
      const normalizedRotation = ((currentRotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

      const anglePerEntry = (2 * Math.PI) / entries.length;
      // pointer is at top (triangle pointing down) => -90deg
      const pointerAngle = ((-Math.PI / 2) + 2 * Math.PI) % (2 * Math.PI);

      let winningIndex = 0;
      for (let i = 0; i < entries.length; i++) {
        // start angle of slice i (same formula used when drawing)
        const start = ((normalizedRotation + i * anglePerEntry) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const end = (start + anglePerEntry) % (2 * Math.PI);

        if (start < end) {
          // normal non-wrapping slice
          if (pointerAngle >= start && pointerAngle < end) {
            winningIndex = i;
            break;
          }
        } else {
          // slice wraps around 2π -> check two ranges
          if (pointerAngle >= start || pointerAngle < end) {
            winningIndex = i;
            break;
          }
        }
      }

      // keep rotation small (optional, recommended)
      setRotation(normalizedRotation);

      // small delay so UI can settle (same behavior كما قبل)
      setTimeout(() => {
        onSpinComplete(entries[winningIndex]);
      }, 100);
    }
  };

  animationRef.current = requestAnimationFrame(animate);

  return () => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
  };
}, [isSpinning]); // كما في الأصل: المشغل هو بداية الدوران


  const handleCanvasClick = () => {
    if (!isSpinning && entries.length > 0) {
      onSpin();
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10">
        <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-primary drop-shadow-lg" />
      </div>
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        onClick={handleCanvasClick}
        className={`rounded-full shadow-[var(--shadow-soft)] ${
          !isSpinning && entries.length > 0
            ? "cursor-pointer hover:shadow-[var(--shadow-hover)] transition-shadow"
            : ""
        }`}
        style={{
          background: bgImage ? "transparent" : "var(--gradient-wheel)",
        }}
      />
    </div>
  );
};
