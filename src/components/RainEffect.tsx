/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from "react";

interface RainEffectProps {
  intensity: "none" | "light" | "heavy";
}

export const RainEffect: React.FC<RainEffectProps> = ({ intensity }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = container.clientWidth;
    let height = container.clientHeight;

    canvas.width = width;
    canvas.height = height;

    const resizeObserver = new ResizeObserver((entries) => {
      // Debounce slightly or run immediately
      for (let entry of entries) {
        width = entry.contentRect.width;
        height = entry.contentRect.height;
        if (canvas) {
          canvas.width = width;
          canvas.height = height;
        }
      }
    });

    resizeObserver.observe(container);

    // Raindrop definition
    interface Drop {
      x: number;
      y: number;
      speed: number;
      length: number;
      opacity: number;
    }

    const maxDrops = intensity === "heavy" ? 120 : intensity === "light" ? 40 : 0;
    const drops: Drop[] = [];

    const createDrop = (): Drop => {
      return {
        x: Math.random() * width,
        y: Math.random() * -height,
        speed: Math.random() * 10 + (intensity === "heavy" ? 15 : 8),
        length: Math.random() * 20 + 10,
        opacity: Math.random() * 0.3 + 0.1,
      };
    };

    // Initialize drops
    for (let i = 0; i < maxDrops; i++) {
      drops.push(createDrop());
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      if (intensity === "none") {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      // Adjust drops array size on change of intensity
      const targetMax = intensity === "heavy" ? 120 : 40;
      if (drops.length < targetMax) {
        drops.push(createDrop());
      } else if (drops.length > targetMax) {
        drops.pop();
      }

      ctx.strokeStyle = "rgba(174, 194, 224, 0.5)";
      ctx.lineWidth = 1;

      for (let i = 0; i < drops.length; i++) {
        const drop = drops[i];

        // Draw drop line
        ctx.beginPath();
        ctx.strokeStyle = `rgba(160, 185, 215, ${drop.opacity})`;
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + (intensity === "heavy" ? 2 : 1), drop.y + drop.length);
        ctx.stroke();

        // Move drop
        drop.y += drop.speed;
        // Wind slant
        drop.x += (intensity === "heavy" ? 0.8 : 0.4);

        // Reset if reached bottom
        if (drop.y > height) {
          drops[i] = createDrop();
          drops[i].y = -20;
        }
        if (drop.x > width) {
          drop.x = 0;
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [intensity]);

  return (
    <div
      ref={containerRef}
      id="rain-container"
      className="absolute inset-0 pointer-events-none overflow-hidden z-10"
    >
      <canvas
        ref={canvasRef}
        id="rain-canvas"
        className="block w-full h-full opacity-60"
      />
    </div>
  );
};
