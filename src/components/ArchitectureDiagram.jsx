import { useMemo, useState } from 'react';
import { FiRefreshCw, FiZoomIn, FiZoomOut } from 'react-icons/fi';
import InteractiveRepoDiagram from './InteractiveRepoDiagram';

const TONE_VARS = {
  blue: {
    bg: 'var(--map-blue-bg)',
    border: 'var(--map-blue-border)',
    text: 'var(--map-blue-text)',
  },
  amber: {
    bg: 'var(--map-amber-bg)',
    border: 'var(--map-amber-border)',
    text: 'var(--map-amber-text)',
  },
  mint: {
    bg: 'var(--map-mint-bg)',
    border: 'var(--map-mint-border)',
    text: 'var(--map-mint-text)',
  },
  rose: {
    bg: 'var(--map-rose-bg)',
    border: 'var(--map-rose-border)',
    text: 'var(--map-rose-text)',
  },
};

/**
 * Generates a crisp rounded-corner orthogonal SVG path from an array of [x, y] waypoints.
 */
const buildRoundedOrthogonalPath = (points, radius = 10) => {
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
 * Clean, theme-adaptive vector Repo Map with rounded orthogonal connectors,
 * tactile elevated nodes, color-tinted section containers, and GitHub file links.
 */
const ArchitectureDiagram = ({ diagram }) => {
  if (diagram?.style === 'carved') {
    return <InteractiveRepoDiagram diagram={diagram} />;
  }
  return <ClassicArchitectureDiagram diagram={diagram} />;
};

const ClassicArchitectureDiagram = ({ diagram }) => {
  const [hoveredNodeId, setHoveredNodeId] = useState(null);
  const [zoom, setZoom] = useState(1);

  const nodesById = useMemo(() => {
    const map = new Map();
    for (const node of diagram.nodes || []) {
      map.set(node.id, node);
    }
    return map;
  }, [diagram.nodes]);

  const highlightState = useMemo(() => {
    if (!hoveredNodeId) {
      return { active: false, nodes: new Set(), primaryNode: null, edges: new Set() };
    }
    const edges = new Set();
    const nodes = new Set([hoveredNodeId]);
    (diagram.edges || []).forEach((edge, idx) => {
      if (edge.from === hoveredNodeId || edge.to === hoveredNodeId) {
        edges.add(idx);
        nodes.add(edge.from);
        nodes.add(edge.to);
      }
    });
    return { active: true, nodes, primaryNode: hoveredNodeId, edges };
  }, [hoveredNodeId, diagram.edges]);

  const getFileUrl = (path) => {
    if (!path || !diagram.repoUrl) return null;
    return `${diagram.repoUrl.replace(/\/$/, '')}/blob/${diagram.branch || 'main'}/${path}`;
  };

  const hoveredNode = hoveredNodeId ? nodesById.get(hoveredNodeId) : null;

  return (
    <section aria-labelledby="architecture-heading" className="space-y-3">
      <h2
        id="architecture-heading"
        className="text-xl font-bold text-[var(--color-text-main)]"
      >
        {diagram.title || 'Repository Map'}
      </h2>

      <div className="panel-surface rounded-2xl overflow-hidden">
        {/* Zoom Bar */}
        <div className="px-4 py-2.5 border-b border-[var(--color-border)] bg-[var(--color-surface-alt)]/55 flex items-center justify-between gap-2 text-xs text-[var(--color-text-muted)]">
          <span className="truncate">Hover to trace</span>
          <div className="inline-flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out"
              className="p-1.5 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] text-[var(--color-text-main)] cursor-pointer"
            >
              <FiZoomOut size={13} />
            </button>
            <span className="font-mono text-[11px] w-11 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in"
              className="p-1.5 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] text-[var(--color-text-main)] cursor-pointer"
            >
              <FiZoomIn size={13} />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="p-1.5 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] text-[var(--color-text-main)] cursor-pointer"
            >
              <FiRefreshCw size={12} />
            </button>
          </div>
        </div>

        {/* SVG Map Canvas */}
        <div className="overflow-x-auto p-3 sm:p-5 bg-[var(--color-bg)] flex justify-center">
          <div
            style={
              zoom !== 1
                ? { width: `${Math.round(zoom * 100)}%`, maxWidth: `${Math.round(diagram.width * zoom)}px` }
                : { width: '100%', maxWidth: `${diagram.width}px` }
            }
            className="transition-[width,max-width] duration-200"
          >
            <svg
              viewBox={`0 0 ${diagram.width} ${diagram.height}`}
              role="img"
              aria-label={`${diagram.title || 'Repository'} map`}
              className="w-full h-auto block select-none"
            >
              <defs>
                <filter id="node-elevation" x="-12%" y="-15%" width="124%" height="140%">
                  <feDropShadow
                    dx="0"
                    dy="2.5"
                    stdDeviation="3"
                    floodColor="#0f172a"
                    floodOpacity="0.12"
                  />
                </filter>
                <marker
                  id="arch-arrow"
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-text-dim)" />
                </marker>
                <marker
                  id="arch-arrow-active"
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-accent)" />
                </marker>
              </defs>

              {/* Softly Tinted Section Containers */}
              {(diagram.groups || []).map((group) => {
                const tone = TONE_VARS[group.tone] || null;
                return (
                  <g key={group.id}>
                    <rect
                      x={group.x}
                      y={group.y}
                      width={group.w}
                      height={group.h}
                      rx="18"
                      fill={tone ? tone.bg : 'var(--color-surface-alt)'}
                      stroke={tone ? tone.border : 'var(--color-border)'}
                      strokeWidth="1.2"
                    />
                    <text
                      x={group.x + 18}
                      y={group.y + 24}
                      fill={tone ? tone.text : 'var(--color-text-dim)'}
                      fontSize="11.2"
                      fontFamily="var(--font-mono)"
                      fontWeight="600"
                      letterSpacing="0.06em"
                    >
                      {group.label}
                    </text>
                  </g>
                );
              })}

              {/* Rounded Orthogonal Connectors */}
              {(diagram.edges || []).map((edge, idx) => {
                const d = buildRoundedOrthogonalPath(edge.points, 12);
                if (!d) return null;
                const isHighlighted = highlightState.edges.has(idx);
                const isDimmed = highlightState.active && !isHighlighted;
                const labelW = edge.label ? edge.label.length * 6.0 + 12 : 0;

                return (
                  <g
                    key={`${edge.from}-${edge.to}-${idx}`}
                    style={{ opacity: isDimmed ? 0.18 : 1, transition: 'opacity 0.2s ease' }}
                  >
                    <path
                      d={d}
                      fill="none"
                      stroke={isHighlighted ? 'var(--color-accent)' : 'var(--color-text-dim)'}
                      strokeWidth={isHighlighted ? 2.1 : 1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={edge.dashed ? '4 3' : undefined}
                      markerEnd={isHighlighted ? 'url(#arch-arrow-active)' : 'url(#arch-arrow)'}
                      style={{ transition: 'stroke 0.2s ease, stroke-width 0.2s ease' }}
                    />
                    {edge.label && (
                      <g>
                        <rect
                          x={edge.labelX - labelW / 2}
                          y={edge.labelY - 8.5}
                          width={labelW}
                          height="16"
                          rx="5"
                          fill="var(--color-bg)"
                          fillOpacity="0.92"
                        />
                        <text
                          x={edge.labelX}
                          y={edge.labelY + 3}
                          textAnchor="middle"
                          fill={isHighlighted ? 'var(--color-accent)' : 'var(--color-text-muted)'}
                          fontSize="10.2"
                          fontFamily="var(--font-sans)"
                          fontWeight={isHighlighted ? '600' : '500'}
                        >
                          {edge.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Tactile Elevated Nodes */}
              {(diagram.nodes || []).map((node) => {
                const isPrimary = highlightState.primaryNode === node.id;
                const isIncluded = highlightState.nodes.has(node.id);
                const isDimmed = highlightState.active && !isIncluded;
                const fileUrl = getFileUrl(node.path);
                const isCircle = node.shape === 'circle';
                const tone = TONE_VARS[node.tone] || null;

                const nodeFill = isPrimary
                  ? tone
                    ? tone.bg
                    : 'var(--color-accent-soft)'
                  : 'var(--color-surface)';

                const nodeStroke = isPrimary
                  ? 'var(--color-accent)'
                  : isIncluded && tone
                    ? tone.border
                    : tone
                      ? tone.border
                      : 'var(--color-border-strong)';

                const content = (
                  <g
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    onFocus={() => setHoveredNodeId(node.id)}
                    onBlur={() => setHoveredNodeId(null)}
                    filter="url(#node-elevation)"
                    style={{
                      opacity: isDimmed ? 0.3 : 1,
                      transition: 'opacity 0.2s ease',
                      cursor: fileUrl ? 'pointer' : 'default',
                    }}
                  >
                    {isCircle ? (
                      <circle
                        cx={node.cx ?? node.x + node.w / 2}
                        cy={node.cy ?? node.y + node.h / 2}
                        r={node.r ?? Math.min(node.w, node.h) / 2}
                        fill={nodeFill}
                        stroke={nodeStroke}
                        strokeWidth={isPrimary ? 2.4 : 1.5}
                      />
                    ) : (
                      <rect
                        x={node.x}
                        y={node.y}
                        width={node.w}
                        height={node.h}
                        rx="11"
                        fill={nodeFill}
                        stroke={nodeStroke}
                        strokeWidth={isPrimary ? 2.2 : isIncluded ? 1.6 : 1.15}
                      />
                    )}
                    <text
                      x={node.x + node.w / 2}
                      y={isCircle ? node.y + node.h / 2 + 4 : node.y + node.h / 2 - 4}
                      textAnchor="middle"
                      fill="var(--color-text-main)"
                      fontSize={isCircle ? '12' : '11.8'}
                      fontWeight="600"
                      fontFamily="var(--font-sans)"
                    >
                      {node.label}
                    </text>
                    {!isCircle && node.sublabel && (
                      <text
                        x={node.x + node.w / 2}
                        y={node.y + node.h / 2 + 13}
                        textAnchor="middle"
                        fill={tone ? tone.text : 'var(--color-text-dim)'}
                        fontSize="9.6"
                        fontFamily="var(--font-mono)"
                      >
                        {node.sublabel}
                      </text>
                    )}
                  </g>
                );

                if (fileUrl) {
                  return (
                    <a
                      key={node.id}
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${node.label}: open on GitHub`}
                    >
                      {content}
                    </a>
                  );
                }
                return <g key={node.id}>{content}</g>;
              })}
            </svg>
          </div>
        </div>

        {/* Hover Inspector Footer */}
        <div className="px-4 sm:px-5 py-3 border-t border-[var(--color-border)] bg-[var(--color-surface-alt)]/55 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-muted)]">
          <span className="truncate sm:whitespace-normal">
            {hoveredNode ? (
              <>
                <strong className="font-mono text-[var(--color-text-main)] font-semibold">
                  {hoveredNode.label}
                </strong>
                {hoveredNode.details ? ` — ${hoveredNode.details}` : ''}
              </>
            ) : (
              'Hover any node to inspect its role, or click a file node to view it on GitHub.'
            )}
          </span>
          {hoveredNode?.path && diagram.repoUrl && (
            <span className="font-mono text-[11px] text-[var(--color-accent)] shrink-0">
              {hoveredNode.path} ↗
            </span>
          )}
        </div>
      </div>
    </section>
  );
};

export default ArchitectureDiagram;
