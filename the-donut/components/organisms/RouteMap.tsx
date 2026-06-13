"use client";

import { MessageCircle } from "lucide-react";
import styles from "./RouteMap.module.css";

interface RouteMapProps {
  onLostClick?: () => void;
}

export function RouteMap({ onLostClick }: RouteMapProps) {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Ruta Optimizada – La Paz</h3>

      <div className={styles.mapBox}>
        <svg viewBox="0 0 400 200" className={styles.svg}>
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="400" height="200" fill="url(#grid)" />
          <path
            d="M 50 160 Q 130 120 180 100 T 280 80 L 350 50"
            stroke="#ec4899"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            fill="none"
          />
          <circle cx="50" cy="160" r="10" fill="#22c55e" />
          <circle cx="50" cy="160" r="4" fill="white" />
          {[
            { cx: 180, cy: 100, n: 1 },
            { cx: 280, cy: 80, n: 2 },
            { cx: 350, cy: 50, n: 3 },
          ].map((p) => (
            <g key={p.n}>
              <circle cx={p.cx} cy={p.cy} r="12" fill="#ec4899" />
              <text x={p.cx} y={p.cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="white">
                {p.n}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <button type="button" className={styles.lostButton} onClick={onLostClick}>
        <MessageCircle size={16} />
        Enviar Mensaje al Cliente si Estoy Perdido
      </button>
    </div>
  );
}