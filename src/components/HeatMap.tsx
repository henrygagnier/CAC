import { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';

interface HeatPoint {
  x: number;
  y: number;
  intensity: number;
  category: string;
}

interface HeatMapProps {
  points: HeatPoint[];
}

export function HeatMap({ points }: HeatMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Fill gray background
    ctx.fillStyle = '#9CA3AF';
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Draw grid background
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;
    for (let i = 0; i < rect.width; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, rect.height);
      ctx.stroke();
    }
    for (let i = 0; i < rect.height; i += 40) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(rect.width, i);
      ctx.stroke();
    }

    // Draw street lines for context
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, rect.height * 0.3);
    ctx.lineTo(rect.width, rect.height * 0.3);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(0, rect.height * 0.7);
    ctx.lineTo(rect.width, rect.height * 0.7);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(rect.width * 0.35, 0);
    ctx.lineTo(rect.width * 0.35, rect.height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(rect.width * 0.65, 0);
    ctx.lineTo(rect.width * 0.65, rect.height);
    ctx.stroke();

    // Draw heat points
    points.forEach(point => {
      const x = point.x * rect.width;
      const y = point.y * rect.height;
      const radius = 40 + point.intensity * 30;

      // Heat glow
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      
      // More saturated, visible colors
      const colors: Record<string, string> = {
        'sidewalk': 'rgba(239, 68, 68, ',      // More vibrant red/pink
        'streetlight': 'rgba(251, 146, 60, ',   // More vibrant orange
        'playground': 'rgba(59, 130, 246, ',    // More vibrant blue
        'other': 'rgba(168, 85, 247, '          // More vibrant purple
      };
      
      const baseColor = colors[point.category] || colors.other;
      
      gradient.addColorStop(0, baseColor + '0.9)');
      gradient.addColorStop(0.4, baseColor + '0.6)');
      gradient.addColorStop(1, baseColor + '0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);

      // Draw marker
      ctx.fillStyle = baseColor + '1)';
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    });

  }, [points]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-border">
      <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-lg flex items-center gap-2 z-10 shadow-md">
        <MapPin className="w-4 h-4 text-[#7C3AED]" />
        <span className="text-foreground">Live Issue Heatmap</span>
      </div>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
