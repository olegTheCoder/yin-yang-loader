import React, { useRef, useEffect } from 'react';
import type { YinYangLoaderProps } from '../types';

export const YinYangLoader: React.FC<YinYangLoaderProps> = ({
  size = 100,
  yinColor = '#1A1A1A',
  yangColor = '#FDFDFD',
  speed = 1,
  strokeColor = '#E0E0E0',
  showShadow = true,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const uidRef = useRef(`yy-${Math.random().toString(36).slice(2, 9)}`);
  const uid = uidRef.current;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const dur = 1.5 / speed;

    const style = document.createElement('style');
    style.textContent = `
      @keyframes yy-spin-${uid} {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      .yy-${uid} {
        transform-origin: 50px 50px;
        animation: yy-spin-${uid} ${dur}s linear infinite;
      }
    `;
    svg.appendChild(style);
    return () => style.remove();
  }, [speed, uid]);

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: 'block' }}
    >
      {showShadow && (
        <defs>
          <filter id={`shadow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3" />
          </filter>
        </defs>
      )}

      <g className={`yy-${uid}`} filter={showShadow ? `url(#shadow-${uid})` : undefined}>
        <circle cx="50" cy="50" r="46" fill={yinColor} />
        <path d="M 50 4 A 46 46 0 0 1 50 96 Z" fill={yangColor} />
        <circle cx="50" cy="73" r="23" fill={yangColor} />
        <circle cx="50" cy="27" r="23" fill={yinColor} />
        <circle cx="50" cy="73" r="7" fill={yinColor} />
        <circle cx="50" cy="27" r="7" fill={yangColor} />
        <circle cx="50" cy="50" r="46" fill="none" stroke={strokeColor} strokeWidth="0.5" opacity="0.5" />
      </g>
    </svg>
  );
};
