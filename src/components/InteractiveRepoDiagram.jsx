import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiDownload,
  FiExternalLink,
  FiMaximize2,
  FiMinimize2,
  FiMinus,
  FiPlus,
  FiRefreshCw,
  FiX,
} from 'react-icons/fi';
import './InteractiveRepoDiagram.css';

const MIN_ZOOM = 0.4;
const MAX_ZOOM = 2.4;
const ZOOM_STEP = 0.18;
const DRAG_THRESHOLD = 5;

/**
 * Generates a rounded-corner orthogonal SVG path from an array of [x, y] waypoints.
 */
const buildRoundedOrthogonalPath = (points, radius = 12) => {
  if (!points || points.length < 2) return '';
  if (points.length === 2) {
    return `M ${points[0][0]} ${points[0][1]} L ${points[1][0]} ${points[1][1]}`;
  }
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];
    const v1x = curr[0] - prev[0];
    const v1y = curr[1] - prev[1];
    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const len1 = Math.hypot(v1x, v1y);
    const len2 = Math.hypot(v2x, v2y);
    const r = Math.min(radius, len1 / 2, len2 / 2);
    if (len1 === 0 || len2 === 0 || r === 0) {
      d += ` L ${curr[0]} ${curr[1]}`;
      continue;
    }
    const p1x = curr[0] - (v1x / len1) * r;
    const p1y = curr[1] - (v1y / len1) * r;
    const p2x = curr[0] + (v2x / len2) * r;
    const p2y = curr[1] + (v2y / len2) * r;
    d += ` L ${p1x} ${p1y} Q ${curr[0]} ${curr[1]} ${p2x} ${p2y}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last[0]} ${last[1]}`;
  return d;
};

/**
 * Generates an upright triangle arrowhead pointing along the final segment direction.
 */
const buildArrowHead = (points, size = 7.5) => {
  if (!points || points.length < 2) return '';
  const end = points[points.length - 1];
  const prev = points[points.length - 2];
  const dx = end[0] - prev[0];
  const dy = end[1] - prev[1];
  const len = Math.hypot(dx, dy);
  if (len === 0) return '';
  const ux = dx / len;
  const uy = dy / len;
  const baseX = end[0] - ux * size;
  const baseY = end[1] - uy * size;
  const px = -uy * (size * 0.56);
  const py = ux * (size * 0.56);
  return `M ${end[0]} ${end[1]} L ${baseX + px} ${baseY + py} L ${baseX - px} ${baseY - py} Z`;
};

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

/**
 * Exports a crisp 2x PNG snapshot of the diagram using an offscreen Canvas 2D renderer
 * so it matches both light and dark themes cleanly with zero SVG-taint/CORS issues.
 */
const drawRoundedRect = (ctx, x, y, w, h, r) => {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
};

const exportDiagramToPng = (diagram, isDark) => {
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = diagram.width * scale;
  canvas.height = diagram.height * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(scale, scale);

  const palette = isDark
    ? {
        slab: '#13121c',
        ink: '#f4f3fa',
        inkSoft: '#c9c4db',
        wire: '#8b7fa8',
        shadow: 'rgba(0,0,0,0.45)',
        ring: 'rgba(255,255,255,0.16)',
        pockets: {
          blue: { bg: 'rgba(59,130,246,0.14)', text: '#93c5fd', nodeTop: '#1d283b', nodeBot: '#161f2e', sub: '#93c5fd' },
          rose: { bg: 'rgba(244,63,94,0.13)', text: '#fda4af', nodeTop: '#2e1f27', nodeBot: '#24181e', sub: '#fda4af' },
          amber: { bg: 'rgba(245,158,11,0.12)', text: '#e2c69c', nodeTop: '#2b241c', nodeBot: '#211c16', sub: '#d7be96' },
          mint: { bg: 'rgba(45,212,191,0.11)', text: '#99d8cc', nodeTop: '#1a2826', nodeBot: '#141f1e', sub: '#99d8cc' },
          indigo: { bg: '#1e1a30', text: '#c4b5fd', nodeTop: '#2a2442', nodeBot: '#1e1a30', sub: '#c9c4db' },
        },
      }
    : {
        slab: '#f1e9f8',
        ink: '#1e1b2e',
        inkSoft: '#4e4761',
        wire: '#7f7299',
        shadow: 'rgba(38,28,64,0.16)',
        ring: 'rgba(54,42,82,0.18)',
        pockets: {
          blue: { bg: '#cfe0f5', text: '#3d628c', nodeTop: '#eff5fe', nodeBot: '#d8e5fb', sub: '#3b5f8a' },
          rose: { bg: '#f3d7da', text: '#8c4c58', nodeTop: '#fef1f2', nodeBot: '#f9dfe3', sub: '#844552' },
          amber: { bg: '#efe1d1', text: '#87633c', nodeTop: '#fcf5ec', nodeBot: '#f1e5d6', sub: '#7a5832' },
          mint: { bg: '#cde2db', text: '#3c705e', nodeTop: '#eef6f4', nodeBot: '#dbe7e5', sub: '#3a6457' },
          indigo: { bg: '#d6cff6', text: '#4c3e82', nodeTop: '#ece8fc', nodeBot: '#d6cff6', sub: '#4e4761' },
        },
      };

  // Slab background
  ctx.fillStyle = palette.slab;
  ctx.fillRect(0, 0, diagram.width, diagram.height);

  // Groups
  for (const g of diagram.groups || []) {
    const tone = palette.pockets[g.tone] || palette.pockets.blue;
    drawRoundedRect(ctx, g.x, g.y, g.w, g.h, 20);
    ctx.fillStyle = tone.bg;
    ctx.fill();
    ctx.strokeStyle = palette.ring;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = tone.text;
    ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(g.label, g.x + 16, g.y + 12);
  }

  // Edges
  for (const edge of diagram.edges || []) {
    const pts = edge.points || [];
    if (pts.length < 2) continue;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i += 1) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const next = pts[i + 1];
      const v1x = curr[0] - prev[0];
      const v1y = curr[1] - prev[1];
      const v2x = next[0] - curr[0];
      const v2y = next[1] - curr[1];
      const len1 = Math.hypot(v1x, v1y);
      const len2 = Math.hypot(v2x, v2y);
      const r = Math.min(12, len1 / 2, len2 / 2);
      if (len1 === 0 || len2 === 0 || r === 0) {
        ctx.lineTo(curr[0], curr[1]);
      } else {
        ctx.lineTo(curr[0] - (v1x / len1) * r, curr[1] - (v1y / len1) * r);
        ctx.quadraticCurveTo(curr[0], curr[1], curr[0] + (v2x / len2) * r, curr[1] + (v2y / len2) * r);
      }
    }
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
    if (edge.dashed) ctx.setLineDash([5, 4]);
    ctx.strokeStyle = palette.wire;
    ctx.lineWidth = 1.9;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.setLineDash([]);

    // Arrowhead
    const end = pts[pts.length - 1];
    const prev = pts[pts.length - 2];
    const dx = end[0] - prev[0];
    const dy = end[1] - prev[1];
    const len = Math.hypot(dx, dy);
    if (len > 0) {
      const ux = dx / len;
      const uy = dy / len;
      const size = 7.5;
      const bx = end[0] - ux * size;
      const by = end[1] - uy * size;
      const px = -uy * (size * 0.56);
      const py = ux * (size * 0.56);
      ctx.beginPath();
      ctx.moveTo(end[0], end[1]);
      ctx.lineTo(bx + px, by + py);
      ctx.lineTo(bx - px, by - py);
      ctx.closePath();
      ctx.fillStyle = palette.wire;
      ctx.fill();
    }
    ctx.restore();

    if (edge.label) {
      ctx.font = '500 9.8px ui-monospace, SFMono-Regular, Menlo, monospace';
      const w = ctx.measureText(edge.label).width + 12;
      const bg =
        edge.surface && edge.surface !== 'slab'
          ? palette.pockets[edge.surface]?.bg || palette.slab
          : palette.slab;
      drawRoundedRect(ctx, edge.labelX - w / 2, edge.labelY - 8, w, 16, 4);
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.fillStyle = palette.inkSoft;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(edge.label, edge.labelX, edge.labelY);
    }
  }

  // Group label scrim re-draw for labels over busy buses
  for (const g of diagram.groups || []) {
    if (!g.scrim) continue;
    const tone = palette.pockets[g.tone] || palette.pockets.blue;
    ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    const w = ctx.measureText(g.label).width + 12;
    drawRoundedRect(ctx, g.x + 10, g.y + 10, w, 16, 4);
    ctx.fillStyle = tone.bg;
    ctx.fill();
    ctx.fillStyle = tone.text;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(g.label, g.x + 16, g.y + 12);
  }

  // Nodes
  for (const n of diagram.nodes || []) {
    const tone = palette.pockets[n.tone] || palette.pockets.blue;
    ctx.save();
    ctx.shadowColor = palette.shadow;
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 6;

    if (n.shape === 'circle') {
      const cx = n.cx ?? n.x + n.w / 2;
      const cy = n.cy ?? n.y + n.h / 2;
      const r = n.r ?? Math.min(n.w, n.h) / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      const grad = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
      grad.addColorStop(0, tone.nodeTop);
      grad.addColorStop(1, tone.nodeBot);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = palette.ring;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = palette.ink;
      ctx.font = '600 12.2px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const lines = n.label.split('\n');
      const lineH = 15;
      const startY = cy - ((lines.length - 1) * lineH) / 2;
      lines.forEach((line, i) => ctx.fillText(line, cx, startY + i * lineH));
    } else {
      drawRoundedRect(ctx, n.x, n.y, n.w, n.h, 11);
      const grad = ctx.createLinearGradient(n.x, n.y, n.x, n.y + n.h);
      grad.addColorStop(0, tone.nodeTop);
      grad.addColorStop(1, tone.nodeBot);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = palette.ring;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = palette.ink;
      ctx.font = '600 12px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(n.label, n.x + 12, n.y + n.h / 2 - (n.sublabel ? 8 : 0));

      if (n.sublabel) {
        ctx.fillStyle = tone.sub;
        ctx.font = '500 9.8px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(n.sublabel, n.x + 12, n.y + n.h / 2 + 10);
      }
    }
    ctx.restore();
  }

  // Watermark
  if (diagram.watermark) {
    ctx.fillStyle = palette.inkSoft;
    ctx.font = '500 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText(diagram.watermark, diagram.width - 16, diagram.height - 10);
  }

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${diagram.exportName || 'architecture-diagram'}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, 'image/png');
};

/**
 * Generates clean Mermaid source from the diagram definition when none is supplied verbatim.
 */
const buildMermaidSource = (diagram) => {
  if (diagram.mermaid) return diagram.mermaid;
  const lines = ['flowchart TD'];
  for (const g of diagram.groups || []) {
    lines.push(`  subgraph ${g.id}["${g.label}"]`);
    for (const n of (diagram.nodes || []).filter((node) => node.group === g.id)) {
      const label = n.sublabel ? `${n.label}<br/>[${n.sublabel}]` : n.label;
      lines.push(`    ${n.id}["${label.replace(/\n/g, ' ')}"]`);
    }
    lines.push('  end');
  }
  for (const n of (diagram.nodes || []).filter((node) => !node.group)) {
    const text = n.label.replace(/\n/g, ' ');
    lines.push(`  ${n.id}(("${text}"))`);
  }
  for (const e of diagram.edges || []) {
    const arrow = e.dashed ? '-.->' : '-->';
    lines.push(e.label ? `  ${e.from} ${arrow}|"${e.label}"| ${e.to}` : `  ${e.from} ${arrow} ${e.to}`);
  }
  if (diagram.repoUrl) {
    const base = `${diagram.repoUrl.replace(/\/$/, '')}/blob/${diagram.branch || 'main'}`;
    for (const n of diagram.nodes || []) {
      if (n.path) lines.push(`  click ${n.id} "${base}/${n.path}"`);
    }
  }
  return lines.join('\n');
};

/**
 * Reusable pannable/zoomable carved diagram canvas rendered identically inline and fullscreen.
 */
const DiagramCanvas = ({
  diagram,
  isFullscreen,
  activeNodeId,
  pinnedNodeId,
  onHoverNode,
  onPinNode,
  scale,
  offset,
  isAnimating,
  onScaleChange,
  onOffsetChange,
  onFit,
  onActualSize,
  onViewportResize,
  viewportRef,
}) => {
  const planeRef = useRef(null);
  const dragStateRef = useRef({ active: false, moved: false, startX: 0, startY: 0, ox: 0, oy: 0 });
  const pinchStateRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const reducedMotionRef = useRef(false);
  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Track viewport size cleanly via ResizeObserver
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        onViewportResize(rect.width, rect.height);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [viewportRef, onViewportResize]);

  // Wheel zooming: Ctrl/Meta + wheel inline (never hijacks page scroll); plain wheel in fullscreen
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;
    const handleWheel = (e) => {
      if (!isFullscreen && !e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const cursorX = e.clientX - rect.left;
      const cursorY = e.clientY - rect.top;
      const deltaFactor = e.deltaY < 0 ? 1.12 : 0.89;
      onScaleChange((prevScale, prevOffset) => {
        const nextScale = clamp(Number((prevScale * deltaFactor).toFixed(3)), MIN_ZOOM, MAX_ZOOM);
        const ratio = nextScale / prevScale;
        return {
          scale: nextScale,
          offset: {
            x: cursorX - (cursorX - prevOffset.x) * ratio,
            y: cursorY - (cursorY - prevOffset.y) * ratio,
          },
        };
      });
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [viewportRef, isFullscreen, onScaleChange]);

  // Ambient directional shadow tilt following pointer across the slab
  const handlePointerMoveLamp = useCallback((e) => {
    if (reducedMotionRef.current || !planeRef.current || !viewportRef.current) return;
    const rect = viewportRef.current.getBoundingClientRect();
    const nx = clamp((e.clientX - rect.left) / Math.max(rect.width, 1), 0, 1);
    const ny = clamp((e.clientY - rect.top) / Math.max(rect.height, 1), 0, 1);
    // Light source opposite the shadow tilt
    const lx = ((0.5 - nx) * 1.4).toFixed(3);
    const ly = (0.75 + (0.5 - ny) * 0.55).toFixed(3);
    planeRef.current.style.setProperty('--lamp-x', lx);
    planeRef.current.style.setProperty('--lamp-y', ly);
  }, [viewportRef]);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  };

  const handlePointerMove = (e) => {
    handlePointerMoveLamp(e);
    const ds = dragStateRef.current;
    if (!ds.active) return;
    const dx = e.clientX - ds.startX;
    const dy = e.clientY - ds.startY;
    if (!ds.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
      ds.moved = true;
      setDragging(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    if (ds.moved) {
      onOffsetChange({ x: ds.ox + dx, y: ds.oy + dy });
    }
  };

  const endDrag = (e) => {
    const ds = dragStateRef.current;
    if (ds.active && ds.moved) {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      // Defer clearing moved flag slightly so the trailing click event sees it
      setTimeout(() => {
        dragStateRef.current.moved = false;
      }, 0);
    }
    ds.active = false;
    setDragging(false);
  };

  // Pinch-to-zoom support inside fullscreen modal on touch devices
  const handleTouchStart = (e) => {
    if (!isFullscreen || e.touches.length !== 2) return;
    const [a, b] = e.touches;
    pinchStateRef.current = {
      dist: Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY),
      midX: (a.clientX + b.clientX) / 2,
      midY: (a.clientY + b.clientY) / 2,
      startScale: scale,
      startOffset: { ...offset },
    };
  };

  const handleTouchMove = (e) => {
    if (!isFullscreen || e.touches.length !== 2 || !pinchStateRef.current || !viewportRef.current) return;
    e.preventDefault();
    const [a, b] = e.touches;
    const rect = viewportRef.current.getBoundingClientRect();
    const ps = pinchStateRef.current;
    const dist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
    const nextScale = clamp(ps.startScale * (dist / Math.max(ps.dist, 1)), MIN_ZOOM, MAX_ZOOM);
    const ratio = nextScale / ps.startScale;
    const localMidX = ps.midX - rect.left;
    const localMidY = ps.midY - rect.top;
    onScaleChange(() => ({
      scale: nextScale,
      offset: {
        x: localMidX - (localMidX - ps.startOffset.x) * ratio,
        y: localMidY - (localMidY - ps.startOffset.y) * ratio,
      },
    }));
  };

  const handleTouchEnd = () => {
    pinchStateRef.current = null;
  };

  const handleDoubleClick = (e) => {
    if (e.target.closest('a, button')) return;
    if (Math.abs(scale - 1) < 0.08) onFit();
    else onActualSize();
  };

  const handleBackdropClick = (e) => {
    if (dragStateRef.current.moved) return;
    if (!e.target.closest('a, button') && pinnedNodeId) {
      onPinNode(null);
    }
  };

  // Precompute connected sets
  const { activeEdges, neighborNodes, hasSelection } = useMemo(() => {
    if (!activeNodeId) {
      return { activeEdges: new Set(), neighborNodes: new Set(), hasSelection: false };
    }
    const edgesSet = new Set();
    const nodesSet = new Set([activeNodeId]);
    (diagram.edges || []).forEach((edge, idx) => {
      if (edge.from === activeNodeId || edge.to === activeNodeId) {
        edgesSet.add(idx);
        nodesSet.add(edge.from);
        nodesSet.add(edge.to);
      }
    });
    return { activeEdges: edgesSet, neighborNodes: nodesSet, hasSelection: true };
  }, [activeNodeId, diagram.edges]);

  const edgeGeometry = useMemo(
    () =>
      (diagram.edges || []).map((edge) => ({
        path: buildRoundedOrthogonalPath(edge.points, 12),
        head: buildArrowHead(edge.points, 7.5),
      })),
    [diagram.edges],
  );

  const getFileUrl = (path) => {
    if (!path || !diagram.repoUrl) return null;
    return `${diagram.repoUrl.replace(/\/$/, '')}/blob/${diagram.branch || 'main'}/${path}`;
  };

  const suppressIfDragged = (e) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div
      ref={viewportRef}
      data-dragging={dragging}
      data-fullscreen={isFullscreen}
      className={`repo-map-viewport w-full ${isFullscreen ? 'h-full' : 'h-[min(74vw,760px)] min-h-[420px]'}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onDoubleClick={handleDoubleClick}
      onClick={handleBackdropClick}
    >
      <div
        ref={planeRef}
        data-animating={isAnimating}
        className="repo-map-plane"
        style={{
          width: diagram.width,
          height: diagram.height,
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
        }}
      >
        {/* Recessed Group Pockets */}
        {(diagram.groups || []).map((g) => (
          <div
            key={g.id}
            className="repo-map-pocket"
            data-tone={g.tone}
            data-dimmed={hasSelection && !(diagram.nodes || []).some((n) => n.group === g.id && neighborNodes.has(n.id))}
            style={{ left: g.x, top: g.y, width: g.w, height: g.h }}
          >
            <span className="repo-map-pocket-label" data-scrim={g.scrim ? 'true' : undefined}>
              {g.label}
            </span>
          </div>
        ))}

        {/* Engraved Connectors + Illuminated Flow Overlay */}
        <svg
          aria-hidden="true"
          width={diagram.width}
          height={diagram.height}
          viewBox={`0 0 ${diagram.width} ${diagram.height}`}
          className="repo-map-wires"
        >
          {(diagram.edges || []).map((edge, idx) => {
            const { path, head } = edgeGeometry[idx];
            if (!path) return null;
            const isActive = activeEdges.has(idx);
            const isDimmed = hasSelection && !isActive;
            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <path
                  d={path}
                  className="repo-map-wire-floor"
                  style={{ opacity: isDimmed ? 0.14 : 1 }}
                />
                <path
                  d={path}
                  className="repo-map-wire"
                  strokeDasharray={edge.dashed ? '5 4' : undefined}
                  data-dimmed={isDimmed}
                />
                {head && (
                  <path d={head} className="repo-map-wire-head" data-dimmed={isDimmed} />
                )}
                <path
                  d={path}
                  className="repo-map-wire-active"
                  data-on={isActive}
                />
                {head && (
                  <path d={head} className="repo-map-wire-head-active" data-on={isActive} />
                )}
              </g>
            );
          })}
        </svg>

        {/* Connection Labels on Surface Cutouts */}
        {(diagram.edges || []).map((edge, idx) => {
          if (!edge.label) return null;
          const isActive = activeEdges.has(idx);
          const isDimmed = hasSelection && !isActive;
          return (
            <span
              key={`lbl-${edge.from}-${edge.to}-${idx}`}
              aria-hidden="true"
              className="repo-map-edge-label"
              data-surface={edge.surface || 'slab'}
              data-on={isActive}
              data-dimmed={isDimmed}
              style={{ left: edge.labelX, top: edge.labelY }}
            >
              {edge.label}
            </span>
          );
        })}

        {/* Raised Tactile Nodes (<a> for GitHub files, <button> for actor roles) */}
        {(diagram.nodes || []).map((node) => {
          const isActive = activeNodeId === node.id;
          const isNeighbor = hasSelection && !isActive && neighborNodes.has(node.id);
          const isDimmed = hasSelection && !isActive && !isNeighbor;
          const fileUrl = getFileUrl(node.path);
          const isCircle = node.shape === 'circle';
          const displayTitle = node.label.replace(/\n/g, ' ');

          const commonProps = {
            className: 'repo-map-node',
            'data-shape': isCircle ? 'circle' : 'rect',
            'data-tone': node.tone || 'neutral',
            'data-active': isActive,
            'data-neighbor': isNeighbor,
            'data-dimmed': isDimmed,
            style: { left: node.x, top: node.y, width: node.w, height: node.h },
            onMouseEnter: () => onHoverNode(node.id),
            onMouseLeave: () => onHoverNode(null),
            onFocus: () => onHoverNode(node.id),
            onBlur: () => onHoverNode(null),
          };

          const inner = (
            <>
              <span className="repo-map-node-title">
                {node.label.split('\n').map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </span>
              {!isCircle && node.sublabel && (
                <span className="repo-map-node-file">
                  <span className="truncate">{node.sublabel}</span>
                  {fileUrl && <FiArrowUpRight size={10} className="repo-map-node-arrow" aria-hidden="true" />}
                </span>
              )}
            </>
          );

          if (fileUrl) {
            return (
              <a
                key={node.id}
                {...commonProps}
                href={fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${displayTitle} (${node.path}): open source file on GitHub`}
                onClick={suppressIfDragged}
              >
                {inner}
              </a>
            );
          }

          return (
            <button
              key={node.id}
              type="button"
              {...commonProps}
              aria-pressed={pinnedNodeId === node.id}
              aria-label={`${displayTitle}: ${pinnedNodeId === node.id ? 'clear highlighted connections' : 'highlight connected flows'}`}
              onClick={(e) => {
                suppressIfDragged(e);
                if (!dragStateRef.current.moved) {
                  onPinNode(pinnedNodeId === node.id ? null : node.id);
                }
              }}
            >
              {inner}
            </button>
          );
        })}

        {/* Subtle Watermark Link */}
        {diagram.watermark && diagram.gitdiagramUrl && (
          <a
            href={diagram.gitdiagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-map-watermark"
            onClick={suppressIfDragged}
          >
            {diagram.watermark}
          </a>
        )}
      </div>
    </div>
  );
};

/**
 * Interactive carved-slab repository architecture diagram with:
 *   - Pointer-responsive lighting & tactile elevated nodes
 *   - Hover/focus/pin edge flow tracing
 *   - Click-to-open exact GitHub files
 *   - Smooth drag pan, Ctrl/Cmd+wheel zoom, Fit, 100%, and Fullscreen dialog
 *   - Download PNG (2x) and Copy Mermaid source export controls
 *   - Accessible text/table alternative inside a collapsible disclosure
 */
const InteractiveRepoDiagram = ({ diagram }) => {
  const headingId = useId();
  const dialogTitleId = useId();
  const inlineViewportRef = useRef(null);
  const fullViewportRef = useRef(null);
  const dialogRef = useRef(null);
  const exportMenuRef = useRef(null);

  const [hoveredNodeId, setHoveredNodeId] = useState(null);
  const [pinnedNodeId, setPinnedNodeId] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const [inlineSize, setInlineSize] = useState({ w: 960, h: 660 });
  const [fullSize, setFullSize] = useState({ w: 1200, h: 800 });

  const [inlineView, setInlineView] = useState({ scale: 0.72, offset: { x: 0, y: 0 }, animating: false });
  const [fullView, setFullView] = useState({ scale: 0.72, offset: { x: 0, y: 0 }, animating: false });
  const initializedInlineRef = useRef(false);
  const initializedFullRef = useRef(false);

  const computeFitView = useCallback(
    (vw, vh) => {
      const pad = 20;
      const sx = (vw - pad * 2) / diagram.width;
      const sy = (vh - pad * 2) / diagram.height;
      const scale = clamp(Number(Math.min(sx, sy, 1).toFixed(3)), MIN_ZOOM, MAX_ZOOM);
      return {
        scale,
        offset: {
          x: Math.round((vw - diagram.width * scale) / 2),
          y: Math.round((vh - diagram.height * scale) / 2),
        },
        animating: true,
      };
    },
    [diagram.width, diagram.height],
  );

  const computeActualView = useCallback(
    (vw, vh) => ({
      scale: 1,
      offset: {
        x: Math.round((vw - diagram.width) / 2),
        y: Math.round(Math.max(16, (vh - diagram.height) / 2)),
      },
      animating: true,
    }),
    [diagram.width, diagram.height],
  );

  const handleInlineResize = useCallback(
    (w, h) => {
      setInlineSize({ w, h });
      if (!initializedInlineRef.current) {
        initializedInlineRef.current = true;
        const fit = computeFitView(w, h);
        setInlineView({ ...fit, animating: false });
      }
    },
    [computeFitView],
  );

  const handleFullResize = useCallback(
    (w, h) => {
      setFullSize({ w, h });
      if (!initializedFullRef.current) {
        initializedFullRef.current = true;
        const fit = computeFitView(w, h);
        setFullView({ ...fit, animating: false });
      }
    },
    [computeFitView],
  );

  // Manage native modal dialog lifecycle
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (isFullscreen && !dialog.open) {
      initializedFullRef.current = false;
      dialog.showModal();
    } else if (!isFullscreen && dialog.open) {
      dialog.close();
    }
    const handlePointerClick = (event) => {
      if (!('closedBy' in HTMLDialogElement.prototype) && event.target === dialog) {
        setIsFullscreen(false);
      }
    };
    const handleClose = () => setIsFullscreen(false);
    dialog.addEventListener('click', handlePointerClick);
    dialog.addEventListener('close', handleClose);
    return () => {
      dialog.removeEventListener('click', handlePointerClick);
      dialog.removeEventListener('close', handleClose);
    };
  }, [isFullscreen]);

  // Close export popover when clicking outside or pressing Escape
  useEffect(() => {
    if (!exportOpen) return undefined;
    const onPointerDown = (e) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target)) {
        setExportOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setExportOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [exportOpen]);

  const currentView = isFullscreen ? fullView : inlineView;
  const currentSize = isFullscreen ? fullSize : inlineSize;
  const setCurrentView = isFullscreen ? setFullView : setInlineView;

  const fitScale = useMemo(() => {
    const pad = 20;
    return clamp(
      Number(Math.min((currentSize.w - pad * 2) / diagram.width, (currentSize.h - pad * 2) / diagram.height, 1).toFixed(3)),
      MIN_ZOOM,
      MAX_ZOOM,
    );
  }, [currentSize.w, currentSize.h, diagram.width, diagram.height]);

  const isAtFit = Math.abs(currentView.scale - fitScale) < 0.03;
  const isAtActual = Math.abs(currentView.scale - 1) < 0.03;

  const handleZoomBy = (delta) => {
    setCurrentView((prev) => {
      const nextScale = clamp(Number((prev.scale + delta).toFixed(3)), MIN_ZOOM, MAX_ZOOM);
      const ratio = nextScale / prev.scale;
      const cx = currentSize.w / 2;
      const cy = currentSize.h / 2;
      return {
        scale: nextScale,
        offset: {
          x: Math.round(cx - (cx - prev.offset.x) * ratio),
          y: Math.round(cy - (cy - prev.offset.y) * ratio),
        },
        animating: true,
      };
    });
  };

  const handleWheelScale = useCallback((fn, full) => {
    const setter = full ? setFullView : setInlineView;
    setter((prev) => {
      const { scale, offset } = fn(prev.scale, prev.offset);
      return { scale, offset, animating: false };
    });
  }, []);

  const handleOffset = useCallback((offset, full) => {
    const setter = full ? setFullView : setInlineView;
    setter((prev) => ({ ...prev, offset, animating: false }));
  }, []);

  const handleCopyMermaid = async () => {
    const source = buildMermaidSource(diagram);
    try {
      await navigator.clipboard.writeText(source);
      setCopied(true);
      setStatusMsg('Mermaid source copied to clipboard.');
      setTimeout(() => {
        setCopied(false);
        setStatusMsg('');
      }, 2400);
    } catch {
      setStatusMsg('Clipboard access blocked. Copy from the GitDiagram page instead.');
      setTimeout(() => setStatusMsg(''), 3200);
    }
    setExportOpen(false);
  };

  const handleDownloadPng = () => {
    const isDark = document.documentElement.classList.contains('dark');
    exportDiagramToPng(diagram, isDark);
    setStatusMsg('Exported PNG snapshot.');
    setTimeout(() => setStatusMsg(''), 2400);
    setExportOpen(false);
  };

  const activeNodeId = hoveredNodeId || pinnedNodeId;
  const activeNode = useMemo(
    () => (activeNodeId ? (diagram.nodes || []).find((n) => n.id === activeNodeId) || null : null),
    [activeNodeId, diagram.nodes],
  );

  const connectionCounts = useMemo(() => {
    if (!activeNodeId) return { incoming: 0, outgoing: 0 };
    let incoming = 0;
    let outgoing = 0;
    for (const e of diagram.edges || []) {
      if (e.to === activeNodeId) incoming += 1;
      if (e.from === activeNodeId) outgoing += 1;
    }
    return { incoming, outgoing };
  }, [activeNodeId, diagram.edges]);

  const renderToolbar = (inFullscreen) => (
    <div className="repo-map-toolbar" role="toolbar" aria-label="Diagram controls">
      <div className="repo-map-btn-cluster">
        <button
          type="button"
          className="repo-map-tool-btn"
          aria-label="Zoom out"
          disabled={currentView.scale <= MIN_ZOOM + 0.005}
          onClick={() => handleZoomBy(-ZOOM_STEP)}
        >
          <FiMinus size={14} aria-hidden="true" />
        </button>
        <span className="repo-map-readout" aria-live="polite">
          {Math.round(currentView.scale * 100)}%
        </span>
        <button
          type="button"
          className="repo-map-tool-btn"
          aria-label="Zoom in"
          disabled={currentView.scale >= MAX_ZOOM - 0.005}
          onClick={() => handleZoomBy(ZOOM_STEP)}
        >
          <FiPlus size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="repo-map-btn-cluster" role="group" aria-label="Zoom presets">
        <button
          type="button"
          className="repo-map-tool-btn"
          data-on={isAtFit ? 'true' : undefined}
          aria-label="Fit entire diagram"
          onClick={() => setCurrentView(computeFitView(currentSize.w, currentSize.h))}
        >
          <FiRefreshCw size={12} aria-hidden="true" />
          <span>Fit</span>
        </button>
        <button
          type="button"
          className="repo-map-tool-btn"
          data-on={isAtActual ? 'true' : undefined}
          aria-label="View at 100% scale"
          onClick={() => setCurrentView(computeActualView(currentSize.w, currentSize.h))}
        >
          <span>100%</span>
        </button>
      </div>

      {!inFullscreen && (
        <div className="relative" ref={exportMenuRef}>
          <div className="repo-map-btn-cluster">
            <button
              type="button"
              className="repo-map-tool-btn px-2.5"
              aria-expanded={exportOpen}
              aria-haspopup="menu"
              onClick={() => setExportOpen((o) => !o)}
            >
              <FiDownload size={13} aria-hidden="true" />
              <span>Export</span>
            </button>
          </div>

          {exportOpen && (
            <div
              role="menu"
              aria-label="Export diagram options"
              className="absolute right-0 mt-1.5 w-52 rounded-xl p-1.5 bg-[var(--color-surface)] border border-[var(--color-border-strong)] shadow-xl z-40 space-y-0.5"
            >
              <button
                type="button"
                role="menuitem"
                onClick={handleDownloadPng}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-[0.84rem] font-medium text-[var(--color-text-main)] hover:bg-[var(--color-surface-alt)] cursor-pointer"
              >
                <FiDownload size={14} aria-hidden="true" />
                <span>Download PNG (2×)</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={handleCopyMermaid}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-[0.84rem] font-medium text-[var(--color-text-main)] hover:bg-[var(--color-surface-alt)] cursor-pointer"
              >
                {copied ? <FiCheck size={14} aria-hidden="true" /> : <FiCopy size={14} aria-hidden="true" />}
                <span>Copy Mermaid source</span>
              </button>
              {diagram.gitdiagramUrl && (
                <a
                  href={diagram.gitdiagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  onClick={() => setExportOpen(false)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-[0.84rem] font-medium text-[var(--color-text-main)] hover:bg-[var(--color-surface-alt)]"
                >
                  <FiExternalLink size={14} aria-hidden="true" />
                  <span>Open on GitDiagram</span>
                </a>
              )}
            </div>
          )}
        </div>
      )}

      <div className="repo-map-btn-cluster">
        <button
          type="button"
          className="repo-map-tool-btn px-2"
          aria-label={inFullscreen ? 'Exit fullscreen' : 'Open fullscreen'}
          onClick={() => setIsFullscreen((f) => !f)}
        >
          {inFullscreen ? <FiMinimize2 size={14} aria-hidden="true" /> : <FiMaximize2 size={14} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );

  return (
    <section aria-labelledby={headingId} className="repo-map-shell space-y-3">
      <h2 id={headingId} className="text-[1.4rem] sm:text-[1.65rem] font-bold text-[var(--color-text-main)]">
        {diagram.title || 'Repository Map'}
      </h2>

      <div className="panel-surface rounded-2xl overflow-hidden border border-[var(--rm-slab-border)]">
        {/* Top Interactive Toolbar */}
        <div className="px-4 py-2.5 border-b border-[var(--color-border)] bg-[var(--color-surface-alt)]/65 flex flex-wrap items-center justify-between gap-2.5">
          <span className="text-xs text-[var(--color-text-muted)]">
            Drag to pan · Ctrl/⌘ + scroll to zoom · Hover to trace
          </span>
          {renderToolbar(false)}
        </div>

        {/* Inline Interactive Canvas */}
        <DiagramCanvas
          diagram={diagram}
          isFullscreen={false}
          activeNodeId={activeNodeId}
          pinnedNodeId={pinnedNodeId}
          onHoverNode={setHoveredNodeId}
          onPinNode={setPinnedNodeId}
          scale={inlineView.scale}
          offset={inlineView.offset}
          isAnimating={inlineView.animating}
          onScaleChange={(fn) => handleWheelScale(fn, false)}
          onOffsetChange={(off) => handleOffset(off, false)}
          onFit={() => setInlineView(computeFitView(inlineSize.w, inlineSize.h))}
          onActualSize={() => setInlineView(computeActualView(inlineSize.w, inlineSize.h))}
          onViewportResize={handleInlineResize}
          viewportRef={inlineViewportRef}
        />

        {/* Inspector & Status Footer */}
        <div className="px-4 sm:px-5 py-3 min-h-[42px] border-t border-[var(--color-border)] bg-[var(--color-surface-alt)]/65 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-muted)]">
          <div className="min-w-0 flex-1">
            {activeNode && (
              <span>
                <strong className="font-semibold text-[var(--color-text-main)]">
                  {activeNode.label.replace(/\n/g, ' ')}
                </strong>
                {activeNode.details ? ` — ${activeNode.details}` : ''}
                <span className="ml-2 font-mono text-[11px] text-[var(--color-text-dim)]">
                  ({connectionCounts.incoming} in · {connectionCounts.outgoing} out)
                </span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {statusMsg && (
              <span role="status" aria-live="polite" className="font-mono text-[11px] text-[var(--accent-violet)]">
                {statusMsg}
              </span>
            )}
            {activeNode?.path && diagram.repoUrl && (
              <span className="font-mono text-[11px] text-[var(--accent-violet)]">
                {activeNode.path} ↗
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Native Fullscreen Modal Dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby={dialogTitleId}
        className="repo-map-dialog repo-map-shell"
      >
        {isFullscreen && (
          <div className="flex flex-col h-full">
            <div className="px-5 py-3 border-b border-[var(--rm-slab-border)] flex items-center justify-between gap-3 bg-[var(--rm-toolbar-bg)]">
              <div className="min-w-0">
                <h2 id={dialogTitleId} className="text-sm sm:text-base font-bold truncate">
                  {diagram.title || 'Repository Map'}
                </h2>
                <p className="text-[11px] text-[var(--rm-ink-muted)] truncate">
                  Drag to pan · Scroll or pinch to zoom · Click nodes to inspect or open source files
                </p>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setIsFullscreen(false)}
                aria-label="Close fullscreen diagram"
                className="repo-map-tool-btn p-2 rounded-lg border border-[var(--rm-toolbar-border)]"
              >
                <FiX size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex-1 min-h-0">
              <DiagramCanvas
                diagram={diagram}
                isFullscreen={true}
                activeNodeId={activeNodeId}
                pinnedNodeId={pinnedNodeId}
                onHoverNode={setHoveredNodeId}
                onPinNode={setPinnedNodeId}
                scale={fullView.scale}
                offset={fullView.offset}
                isAnimating={fullView.animating}
                onScaleChange={(fn) => handleWheelScale(fn, true)}
                onOffsetChange={(off) => handleOffset(off, true)}
                onFit={() => setFullView(computeFitView(fullSize.w, fullSize.h))}
                onActualSize={() => setFullView(computeActualView(fullSize.w, fullSize.h))}
                onViewportResize={handleFullResize}
                viewportRef={fullViewportRef}
              />

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
                {renderToolbar(true)}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default InteractiveRepoDiagram;
