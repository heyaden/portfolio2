import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Neural network styled background with nodes and connections
export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;
    let mouseX = 0;
    let mouseY = 0;

    // Neural network nodes
    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      baseX: number;
      baseY: number;
      phase: number;
    }

    let nodes: Node[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initNodes();
    };

    const initNodes = () => {
      nodes = [];
      const numNodes = Math.floor((canvas.width * canvas.height) / 15000);

      for (let i = 0; i < numNodes; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        nodes.push({
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: 1.5 + Math.random() * 2,
          phase: Math.random() * Math.PI * 2
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    setIsReady(true);

    const animate = () => {
      time += 0.01;

      // Clear with black
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw nodes
      nodes.forEach((node, i) => {
        // Organic floating movement
        node.x = node.baseX + Math.sin(time + node.phase) * 30;
        node.y = node.baseY + Math.cos(time * 0.8 + node.phase) * 30;

        // Slight drift
        node.baseX += node.vx;
        node.baseY += node.vy;

        // Wrap around edges
        if (node.baseX < 0) node.baseX = canvas.width;
        if (node.baseX > canvas.width) node.baseX = 0;
        if (node.baseY < 0) node.baseY = canvas.height;
        if (node.baseY > canvas.height) node.baseY = 0;

        // Mouse interaction - nodes move away slightly
        const dx = node.x - mouseX;
        const dy = node.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          node.x += dx * force * 0.02;
          node.y += dy * force * 0.02;
        }
      });

      // Draw connections
      ctx.lineWidth = 0.5;
      nodes.forEach((node, i) => {
        nodes.slice(i + 1).forEach(other => {
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.6;

            // Gradient line from orange to darker
            const gradient = ctx.createLinearGradient(
              node.x, node.y, other.x, other.y
            );
            gradient.addColorStop(0, `rgba(255, 120, 0, ${alpha})`);
            gradient.addColorStop(0.5, `rgba(255, 80, 0, ${alpha * 0.7})`);
            gradient.addColorStop(1, `rgba(200, 50, 0, ${alpha})`);

            ctx.strokeStyle = gradient;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        });
      });

      // Draw nodes
      nodes.forEach((node, i) => {
        // Pulsing glow
        const pulse = 0.5 + Math.sin(time * 2 + node.phase) * 0.3;
        const glowRadius = node.radius * 4;

        // Outer glow
        const glow = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, glowRadius
        );
        glow.addColorStop(0, `rgba(255, 128, 0, ${0.4 * pulse})`);
        glow.addColorStop(0.5, `rgba(255, 80, 0, ${0.15 * pulse})`);
        glow.addColorStop(1, 'rgba(255, 50, 0, 0)');

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(node.x, node.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Core node
        ctx.fillStyle = `rgba(255, 150, 50, ${0.8 + pulse * 0.2})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Add central ambient glow
      const centerGlow = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width * 0.6
      );
      centerGlow.addColorStop(0, 'rgba(255, 100, 0, 0.08)');
      centerGlow.addColorStop(0.5, 'rgba(255, 60, 0, 0.03)');
      centerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = centerGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <motion.div
      className="absolute inset-0 -z-10 overflow-hidden bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: isReady ? 1 : 0 }}
      transition={{ duration: 1.5 }}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
      {/* Gradient overlay for depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
    </motion.div>
  );
}
