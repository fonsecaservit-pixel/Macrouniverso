import React, { useRef, useEffect, useState, useCallback } from 'react';
import { CelestialNode, MacroLink, Comet, ShockEvent } from '../types/macrocosmos';

interface CosmicCanvasProps {
  nodes: CelestialNode[];
  links: MacroLink[];
  comets: Comet[];
  selectedNodeId: string | null;
  selectedCometId: string | null;
  onSelectNode: (nodeId: string | null) => void;
  onSelectComet: (cometId: string | null) => void;
  zoom: number;
  onZoomChange: (newZoom: number) => void;
  physicsSpeed: number;
  showLinks: boolean;
  showFlowParticles: boolean;
  showOrbits: boolean;
  activeCategory: string;
  activeShock: ShockEvent | null;
}

interface Particle {
  x: number;
  y: number;
  progress: number;
  speed: number;
  sourceId: string;
  targetId: string;
  color: string;
  size: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  color: string;
}

export const CosmicCanvas: React.FC<CosmicCanvasProps> = ({
  nodes,
  links,
  comets,
  selectedNodeId,
  selectedCometId,
  onSelectNode,
  onSelectComet,
  zoom,
  onZoomChange,
  physicsSpeed,
  showLinks,
  showFlowParticles,
  showOrbits,
  activeCategory,
  activeShock,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Pan / Offset state
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const panRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  panRef.current = pan;

  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const hoveredNodeRef = useRef<CelestialNode | null>(null);
  const hoveredCometRef = useRef<Comet | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<{ name: string; category: string; metaphor: string; x: number; y: number } | null>(null);

  // Dynamic simulation positions and angles
  const anglesRef = useRef<{ [key: string]: number }>({});
  const nodePositionsRef = useRef<{ [key: string]: { x: number; y: number; vx: number; vy: number; radius: number } }>({});
  const cometProgressRef = useRef<{ [key: string]: number }>({});

  // Stars & Flow particles
  const starsRef = useRef<Star[]>([]);
  const flowParticlesRef = useRef<Particle[]>([]);

  // Smooth camera target transition
  const cameraTargetRef = useRef<{ x: number; y: number; active: boolean } | null>(null);

  // Initialize node angles and positions
  useEffect(() => {
    nodes.forEach((node) => {
      if (anglesRef.current[node.id] === undefined) {
        anglesRef.current[node.id] = node.initialAngle;
      }
      const angle = anglesRef.current[node.id];
      const x = Math.cos(angle) * node.orbitRadius;
      const y = Math.sin(angle) * node.orbitRadius;
      nodePositionsRef.current[node.id] = { x, y, vx: 0, vy: 0, radius: node.radius };
    });

    comets.forEach((comet) => {
      if (cometProgressRef.current[comet.id] === undefined) {
        cometProgressRef.current[comet.id] = Math.random() * 100;
      }
    });
  }, [nodes, comets]);

  // Generate background starfield
  useEffect(() => {
    const starCount = 350;
    const stars: Star[] = [];
    const colors = ['#ffffff', '#e0f2fe', '#fef3c7', '#fae8ff', '#dbeafe'];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: (Math.random() - 0.5) * 3200,
        y: (Math.random() - 0.5) * 3200,
        size: Math.random() * 2.2 + 0.5,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.03 + 0.008,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    starsRef.current = stars;
  }, []);

  // Generate flow particles along active links
  useEffect(() => {
    const particles: Particle[] = [];
    links.forEach((link) => {
      const pCount = Math.max(2, link.strength * 2);
      for (let i = 0; i < pCount; i++) {
        particles.push({
          x: 0,
          y: 0,
          progress: Math.random(),
          speed: (0.003 + Math.random() * 0.004) * (link.strength / 3),
          sourceId: link.sourceId,
          targetId: link.targetId,
          color: '#38bdf8',
          size: 2.2 + Math.random() * 1.5
        });
      }
    });
    flowParticlesRef.current = particles;
  }, [links]);

  // Center camera when selected node changes
  useEffect(() => {
    if (selectedNodeId && nodePositionsRef.current[selectedNodeId]) {
      const pos = nodePositionsRef.current[selectedNodeId];
      cameraTargetRef.current = { x: -pos.x, y: -pos.y, active: true };
    }
  }, [selectedNodeId]);

  // Main Canvas Render Loop
  useEffect(() => {
    let animationFrameId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const render = () => {
      time += 0.016 * physicsSpeed;

      // Handle canvas resize
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        if (canvas.width !== clientWidth || canvas.height !== clientHeight) {
          canvas.width = clientWidth;
          canvas.height = clientHeight;
        }
      }

      const width = canvas.width;
      const height = canvas.height;

      // Smooth camera interpolation if target active
      if (cameraTargetRef.current && cameraTargetRef.current.active) {
        const target = cameraTargetRef.current;
        const currentPan = panRef.current;
        const dx = target.x - currentPan.x;
        const dy = target.y - currentPan.y;
        
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          const nextX = currentPan.x + dx * 0.08;
          const nextY = currentPan.y + dy * 0.08;
          panRef.current = { x: nextX, y: nextY };
          setPan({ x: nextX, y: nextY });
        } else {
          cameraTargetRef.current.active = false;
        }
      }

      // Update Node Positions via orbital mechanics & physics
      nodes.forEach((node) => {
        if (node.id === 'macrocosmos_core') {
          nodePositionsRef.current[node.id] = { x: 0, y: 0, vx: 0, vy: 0, radius: node.radius };
          return;
        }

        if (physicsSpeed > 0) {
          anglesRef.current[node.id] = (anglesRef.current[node.id] || 0) + (node.orbitSpeed * 0.006 * physicsSpeed);
        }

        const angle = anglesRef.current[node.id] || 0;
        
        // Multiplier from active shock
        let shockRMultiplier = 1;
        let shockPulsing = 0;
        if (activeShock) {
          const aff = activeShock.affectedNodes.find((n) => n.nodeId === node.id);
          if (aff) {
            shockRMultiplier = aff.multiplier;
            shockPulsing = Math.sin(time * 6) * 6;
          }
        }

        const effectiveRadius = node.orbitRadius * shockRMultiplier + shockPulsing;
        const targetX = Math.cos(angle) * effectiveRadius;
        const targetY = Math.sin(angle) * (effectiveRadius * 0.95); // slight elliptical perspective

        const currentPos = nodePositionsRef.current[node.id] || { x: targetX, y: targetY, vx: 0, vy: 0, radius: node.radius };
        
        // Smooth physics relaxation
        currentPos.x += (targetX - currentPos.x) * 0.15;
        currentPos.y += (targetY - currentPos.y) * 0.15;

        nodePositionsRef.current[node.id] = currentPos;
      });

      // Update comets progress
      comets.forEach((comet) => {
        if (physicsSpeed > 0) {
          cometProgressRef.current[comet.id] = (cometProgressRef.current[comet.id] || 0) + comet.speed * 0.008 * physicsSpeed;
        }
      });

      // CLEAR & BACKGROUND
      ctx.clearRect(0, 0, width, height);

      // Deep space gradient
      const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, Math.max(width, height));
      bgGrad.addColorStop(0, '#090d16');
      bgGrad.addColorStop(0.5, '#040711');
      bgGrad.addColorStop(1, '#010309');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      // Apply Camera Transform
      const centerX = width / 2 + panRef.current.x * zoom;
      const centerY = height / 2 + panRef.current.y * zoom;
      ctx.translate(centerX, centerY);
      ctx.scale(zoom, zoom);

      // 1. COSMIC DUST & NEBULAE GLOWS
      const nebula1 = ctx.createRadialGradient(0, 0, 10, 0, 0, 750);
      nebula1.addColorStop(0, 'rgba(251, 191, 36, 0.07)');
      nebula1.addColorStop(0.4, 'rgba(124, 58, 237, 0.05)');
      nebula1.addColorStop(0.8, 'rgba(14, 165, 233, 0.02)');
      nebula1.addColorStop(1, 'transparent');
      ctx.fillStyle = nebula1;
      ctx.fillRect(-1200, -1200, 2400, 2400);

      // 2. STARFIELD RENDERING
      starsRef.current.forEach((star) => {
        const twinkle = Math.sin(time * 30 * star.twinkleSpeed) * 0.35 + 0.65;
        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.alpha * twinkle;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      // 3. ORBITAL GUIDES
      if (showOrbits) {
        ctx.lineWidth = 1;
        nodes.forEach((node) => {
          if (node.orbitRadius > 0) {
            ctx.beginPath();
            ctx.ellipse(0, 0, node.orbitRadius, node.orbitRadius * 0.95, 0, 0, Math.PI * 2);
            ctx.strokeStyle = node.id === selectedNodeId ? 'rgba(56, 189, 248, 0.4)' : 'rgba(255, 255, 255, 0.06)';
            ctx.setLineDash([4, 8]);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        });
      }

      // 4. LINKS & CONNECTIONS
      if (showLinks) {
        links.forEach((link) => {
          const sourcePos = nodePositionsRef.current[link.sourceId];
          const targetPos = nodePositionsRef.current[link.targetId];

          if (!sourcePos || !targetPos) return;

          const isHighlighted = selectedNodeId === link.sourceId || selectedNodeId === link.targetId;
          const isCore = link.sourceId === 'macrocosmos_core' || link.targetId === 'macrocosmos_core';

          ctx.beginPath();
          ctx.moveTo(sourcePos.x, sourcePos.y);
          ctx.lineTo(targetPos.x, targetPos.y);

          if (isHighlighted) {
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
            ctx.lineWidth = 2.5;
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 12;
          } else if (isCore) {
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.15)';
            ctx.lineWidth = 1.2;
            ctx.shadowBlur = 0;
          } else {
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
            ctx.lineWidth = Math.min(2.5, link.strength * 0.5);
            ctx.shadowBlur = 0;
          }

          ctx.stroke();
          ctx.shadowBlur = 0;
        });
      }

      // 5. FLOW PARTICLES ALONG LINKS
      if (showFlowParticles && showLinks) {
        flowParticlesRef.current.forEach((particle) => {
          const sourcePos = nodePositionsRef.current[particle.sourceId];
          const targetPos = nodePositionsRef.current[particle.targetId];
          if (!sourcePos || !targetPos) return;

          if (physicsSpeed > 0) {
            particle.progress = (particle.progress + particle.speed * physicsSpeed) % 1;
          }

          const curX = sourcePos.x + (targetPos.x - sourcePos.x) * particle.progress;
          const curY = sourcePos.y + (targetPos.y - sourcePos.y) * particle.progress;

          const isConnectedToSelected = selectedNodeId === particle.sourceId || selectedNodeId === particle.targetId;

          ctx.fillStyle = isConnectedToSelected ? '#38bdf8' : '#e0f2fe';
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = isConnectedToSelected ? 8 : 4;
          ctx.beginPath();
          ctx.arc(curX, curY, particle.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        });
      }

      // 6. COMETS (Cuerpos Celestes Extremos / Shocks)
      comets.forEach((comet) => {
        const prog = cometProgressRef.current[comet.id] || 0;
        const rad = (comet.trajectoryAngle * Math.PI) / 180;
        const dist = 750 + Math.sin(prog) * 450;
        const perpDist = Math.cos(prog * 1.5) * 280;

        const cometX = Math.cos(rad) * dist - Math.sin(rad) * perpDist;
        const cometY = Math.sin(rad) * dist + Math.cos(rad) * perpDist;

        // Calculate tail direction
        const tailAngle = rad + Math.PI + Math.sin(prog * 2) * 0.3;
        const tailLength = comet.tailLength;

        // Draw Comet Glowing Tail
        const tailGrad = ctx.createLinearGradient(
          cometX,
          cometY,
          cometX + Math.cos(tailAngle) * tailLength,
          cometY + Math.sin(tailAngle) * tailLength
        );
        tailGrad.addColorStop(0, comet.color);
        tailGrad.addColorStop(0.3, comet.color + '88');
        tailGrad.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.moveTo(cometX, cometY);
        ctx.lineTo(cometX + Math.cos(tailAngle - 0.25) * tailLength, cometY + Math.sin(tailAngle - 0.25) * tailLength);
        ctx.lineTo(cometX + Math.cos(tailAngle + 0.25) * tailLength, cometY + Math.sin(tailAngle + 0.25) * tailLength);
        ctx.closePath();
        ctx.fillStyle = tailGrad;
        ctx.fill();

        // Comet Head
        const isCometSelected = selectedCometId === comet.id;
        ctx.shadowColor = comet.color;
        ctx.shadowBlur = isCometSelected ? 24 : 14;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cometX, cometY, isCometSelected ? 9 : 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Comet label
        ctx.font = '500 11px Outfit, sans-serif';
        ctx.fillStyle = isCometSelected ? '#ffffff' : '#cbd5e1';
        ctx.textAlign = 'center';
        ctx.fillText(comet.name.split(':')[0], cometX, cometY - 14);
      });

      // 7. CELESTIAL PLANETARY NODES
      nodes.forEach((node) => {
        const pos = nodePositionsRef.current[node.id];
        if (!pos) return;

        const isSelected = selectedNodeId === node.id;
        const isHovered = hoveredNodeRef.current?.id === node.id;
        const isCore = node.id === 'macrocosmos_core';

        // Filter opacity
        let opacity = 1.0;
        if (activeCategory !== 'all') {
          if (activeCategory === 'aggregate' && node.category !== 'aggregate') opacity = 0.25;
          if (activeCategory === 'policy' && node.category !== 'policy') opacity = 0.25;
          if (activeCategory === 'external' && node.category !== 'external') opacity = 0.25;
          if (activeCategory === 'factor' && node.category !== 'factor' && node.category !== 'price_labor') opacity = 0.25;
        }

        ctx.globalAlpha = opacity;

        // Pulse scale for shock
        let pulseScale = 1;
        if (activeShock) {
          const aff = activeShock.affectedNodes.find((n) => n.nodeId === node.id);
          if (aff) {
            pulseScale = 1 + Math.sin(time * 8) * 0.18;
          }
        }

        const currentRadius = (node.radius + (isSelected ? 5 : isHovered ? 3 : 0)) * pulseScale;

        // Halo / Corona Glow
        const haloGrad = ctx.createRadialGradient(pos.x, pos.y, currentRadius * 0.4, pos.x, pos.y, currentRadius * 2.8);
        haloGrad.addColorStop(0, node.glowColor);
        haloGrad.addColorStop(0.6, node.glowColor.replace('0.4', '0.15'));
        haloGrad.addColorStop(1, 'transparent');

        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, currentRadius * 2.8, 0, Math.PI * 2);
        ctx.fill();

        // Selected / Hovered Pulse Ring
        if (isSelected || isHovered) {
          const ringRadius = currentRadius + 8 + Math.sin(time * 6) * 3;
          ctx.strokeStyle = node.color;
          ctx.lineWidth = 2;
          ctx.shadowColor = node.color;
          ctx.shadowBlur = 15;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, ringRadius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0;
        }

        // Planetary Body Gradient
        const bodyGrad = ctx.createRadialGradient(
          pos.x - currentRadius * 0.35,
          pos.y - currentRadius * 0.35,
          currentRadius * 0.1,
          pos.x,
          pos.y,
          currentRadius
        );
        bodyGrad.addColorStop(0, '#ffffff');
        bodyGrad.addColorStop(0.3, node.color);
        bodyGrad.addColorStop(0.9, node.accentHex);
        bodyGrad.addColorStop(1, '#0f172a');

        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();

        // Core Solar Coronal Flares for Macrocosmos
        if (isCore) {
          const flareCount = 8;
          ctx.save();
          ctx.translate(pos.x, pos.y);
          ctx.rotate(time * 0.4);
          for (let f = 0; f < flareCount; f++) {
            const fAngle = (f * Math.PI * 2) / flareCount;
            const fLen = currentRadius + 12 + Math.sin(time * 8 + f) * 6;
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(Math.cos(fAngle) * currentRadius, Math.sin(fAngle) * currentRadius);
            ctx.lineTo(Math.cos(fAngle) * fLen, Math.sin(fAngle) * fLen);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Inner Symbol / Emoji
        ctx.font = `${Math.round(currentRadius * 0.95)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.symbol, pos.x, pos.y);

        // Node Label
        ctx.font = `${isSelected ? '700 13px' : '600 12px'} Outfit, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';

        // Text Backdrop Pill
        const labelText = node.shortName;
        const textMetrics = ctx.measureText(labelText);
        const textWidth = textMetrics.width;
        const labelY = pos.y + currentRadius + 8;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = isSelected ? node.color : 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(pos.x - textWidth / 2 - 8, labelY - 3, textWidth + 16, 20, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isSelected ? '#ffffff' : '#f1f5f9';
        ctx.fillText(labelText, pos.x, labelY + 1);

        ctx.globalAlpha = 1.0;
      });

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [
    nodes,
    links,
    comets,
    selectedNodeId,
    selectedCometId,
    zoom,
    physicsSpeed,
    showLinks,
    showFlowParticles,
    showOrbits,
    activeCategory,
    activeShock,
  ]);

  // World to Canvas / Canvas to World Transform Helpers
  const canvasToWorld = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      const canvasX = clientX - rect.left;
      const canvasY = clientY - rect.top;

      const centerX = canvas.width / 2 + panRef.current.x * zoom;
      const centerY = canvas.height / 2 + panRef.current.y * zoom;

      const worldX = (canvasX - centerX) / zoom;
      const worldY = (canvasY - centerY) / zoom;

      return { x: worldX, y: worldY };
    },
    [zoom]
  );

  // Mouse Interaction: Click & Hover
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging) {
      const dx = (e.clientX - dragStartRef.current.x) / zoom;
      const dy = (e.clientY - dragStartRef.current.y) / zoom;
      const newPan = { x: panRef.current.x + dx, y: panRef.current.y + dy };
      panRef.current = newPan;
      setPan(newPan);
      dragStartRef.current = { x: e.clientX, y: e.clientY };
      return;
    }

    // Hover Detection
    const { x: worldX, y: worldY } = canvasToWorld(e.clientX, e.clientY);
    let foundNode: CelestialNode | null = null;
    let foundComet: Comet | null = null;

    // Check Nodes
    for (const node of nodes) {
      const pos = nodePositionsRef.current[node.id];
      if (!pos) continue;
      const dist = Math.hypot(worldX - pos.x, worldY - pos.y);
      if (dist <= node.radius + 8) {
        foundNode = node;
        break;
      }
    }

    // Check Comets if no node hovered
    if (!foundNode) {
      for (const comet of comets) {
        const prog = cometProgressRef.current[comet.id] || 0;
        const rad = (comet.trajectoryAngle * Math.PI) / 180;
        const dist = 750 + Math.sin(prog) * 450;
        const perpDist = Math.cos(prog * 1.5) * 280;
        const cometX = Math.cos(rad) * dist - Math.sin(rad) * perpDist;
        const cometY = Math.sin(rad) * dist + Math.cos(rad) * perpDist;

        if (Math.hypot(worldX - cometX, worldY - cometY) <= 22) {
          foundComet = comet;
          break;
        }
      }
    }

    hoveredNodeRef.current = foundNode;
    hoveredCometRef.current = foundComet;

    if (foundNode) {
      setHoveredInfo({
        name: foundNode.name,
        category: foundNode.categoryLabel,
        metaphor: foundNode.cosmicMetaphor,
        x: e.clientX,
        y: e.clientY,
      });
    } else if (foundComet) {
      setHoveredInfo({
        name: foundComet.name,
        category: foundComet.typeLabel,
        metaphor: foundComet.cosmicMetaphor,
        x: e.clientX,
        y: e.clientY,
      });
    } else {
      setHoveredInfo(null);
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(false);
    const moved = Math.hypot(e.clientX - dragStartRef.current.x, e.clientY - dragStartRef.current.y);
    if (moved < 5) {
      // Clicked on element
      const { x: worldX, y: worldY } = canvasToWorld(e.clientX, e.clientY);
      let clickedNode: CelestialNode | null = null;
      let clickedComet: Comet | null = null;

      for (const node of nodes) {
        const pos = nodePositionsRef.current[node.id];
        if (!pos) continue;
        const dist = Math.hypot(worldX - pos.x, worldY - pos.y);
        if (dist <= node.radius + 12) {
          clickedNode = node;
          break;
        }
      }

      if (!clickedNode) {
        for (const comet of comets) {
          const prog = cometProgressRef.current[comet.id] || 0;
          const rad = (comet.trajectoryAngle * Math.PI) / 180;
          const dist = 750 + Math.sin(prog) * 450;
          const perpDist = Math.cos(prog * 1.5) * 280;
          const cometX = Math.cos(rad) * dist - Math.sin(rad) * perpDist;
          const cometY = Math.sin(rad) * dist + Math.cos(rad) * perpDist;

          if (Math.hypot(worldX - cometX, worldY - cometY) <= 25) {
            clickedComet = comet;
            break;
          }
        }
      }

      if (clickedNode) {
        onSelectNode(clickedNode.id);
        onSelectComet(null);
      } else if (clickedComet) {
        onSelectComet(clickedComet.id);
        onSelectNode(null);
      } else {
        // Deselect if clicking on empty space
        onSelectNode(null);
        onSelectComet(null);
      }
    }
  };

  // Mouse Wheel Zoom
  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
    const nextZoom = Math.min(2.8, Math.max(0.35, zoom * zoomFactor));
    onZoomChange(nextZoom);
  };

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden cursor-grab active:cursor-grabbing">
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        className="w-full h-full block"
      />

      {/* Floating Hover Tooltip */}
      {hoveredInfo && (
        <div
          className="pointer-events-none fixed z-40 bg-slate-950/90 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-3.5 shadow-[0_0_30px_rgba(6,182,212,0.25)] text-left max-w-xs transform -translate-x-1/2 -translate-y-full -mt-4 transition-opacity duration-150"
          style={{ left: `${hoveredInfo.x}px`, top: `${hoveredInfo.y}px` }}
        >
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] px-2 py-0.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
              {hoveredInfo.category}
            </span>
          </div>
          <h4 className="text-sm font-bold text-white leading-snug font-outfit">{hoveredInfo.name}</h4>
          <p className="text-xs text-slate-300 mt-1 italic line-clamp-2 leading-relaxed">{hoveredInfo.metaphor}</p>
          <div className="mt-2.5 pt-2 border-t border-white/10 text-[10px] text-cyan-400 font-mono flex items-center gap-1.5">
            <span>✨ Haz clic para abrir el panel orbital</span>
          </div>
        </div>
      )}
    </div>
  );
};
