'use client';

import React, { useState } from 'react';
import { ChartConfig } from '@/types/ielts';
import { BarChart3, LineChart as LineIcon, PieChart as PieIcon, Workflow } from 'lucide-react';

interface Task1ChartProps {
  config?: ChartConfig;
  title: string;
  chartType?: string;
}

export const Task1Chart: React.FC<Task1ChartProps> = ({ config, title, chartType }) => {
  const [activeItem, setActiveItem] = useState<string | null>(null);

  if (!config) {
    return null;
  }

  return (
    <div className="bg-[#ffffff] text-stone-800 rounded-xl p-6 mb-6 border border-stone-200 shadow-sm overflow-hidden">
      {/* Chart Header */}
      <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-6 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-700">
            {config.type === 'line' && <LineIcon className="w-4 h-4 text-sky-700" />}
            {config.type === 'bar' && <BarChart3 className="w-4 h-4 text-emerald-700" />}
            {config.type === 'pie' && <PieIcon className="w-4 h-4 text-amber-700" />}
            {config.type === 'process' && <Workflow className="w-4 h-4 text-indigo-700" />}
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
              Figure 1 • {chartType || config.type.toUpperCase()}
            </span>
            <h3 className="font-bold text-sm sm:text-base text-stone-900 tracking-tight">
              {title}
            </h3>
          </div>
        </div>

        {config.unit && (
          <span className="px-2.5 py-1 text-xs font-mono font-medium bg-stone-50 text-stone-600 rounded-md border border-stone-200">
            Unit: {config.unit}
          </span>
        )}
      </div>

      {/* 1. LINE GRAPH RENDERER */}
      {config.type === 'line' && config.series && config.categories && (
        <div className="space-y-4">
          <div className="relative w-full overflow-x-auto">
            <svg
              viewBox="0 0 600 280"
              className="w-full min-w-[500px] h-64 overflow-visible font-sans select-none"
            >
              {/* Background Grid Lines */}
              {[0, 25, 50, 75, 100].map((val) => {
                const y = 230 - (val / 100) * 190;
                return (
                  <g key={val}>
                    <line
                      x1="50"
                      y1={y}
                      x2="580"
                      y2={y}
                      stroke="#f2ede6"
                      strokeWidth="1.5"
                    />
                    <text
                      x="40"
                      y={y + 4}
                      fill="#7a7a7a"
                      fontSize="11"
                      textAnchor="end"
                      fontFamily="monospace"
                      fontWeight="500"
                    >
                      {val}%
                    </text>
                  </g>
                );
              })}

              {/* X Axis Base Line */}
              <line x1="50" y1="230" x2="580" y2="230" stroke="#d9cfc4" strokeWidth="1.5" />

              {/* Series Lines */}
              {config.series.map((s, seriesIndex) => {
                const points = s.data.map((d, i) => {
                  const x = 70 + (i / (config.categories!.length - 1)) * 490;
                  const y = 230 - (d.value / 100) * 190;
                  return `${x},${y}`;
                }).join(' ');

                // Palette: deep navy, emerald, amber, crimson
                const colors = ['#2563eb', '#58a700', '#ffc800', '#a560e8'];
                const strokeColor = s.color || colors[seriesIndex % colors.length];

                return (
                  <g key={seriesIndex}>
                    <polyline
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={points}
                    />

                    {/* Data Points */}
                    {s.data.map((d, i) => {
                      const x = 70 + (i / (config.categories!.length - 1)) * 490;
                      const y = 230 - (d.value / 100) * 190;
                      const isHovered = activeItem === `${s.label}-${d.label}`;

                      return (
                        <g key={i}>
                          <circle
                            cx={x}
                            cy={y}
                            r={isHovered ? 6 : 4}
                            fill="#ffffff"
                            stroke={strokeColor}
                            strokeWidth="2.5"
                            className="transition-all cursor-pointer"
                            onMouseEnter={() => setActiveItem(`${s.label}-${d.label}`)}
                            onMouseLeave={() => setActiveItem(null)}
                          />
                          {isHovered && (
                            <g>
                              <rect
                                x={x - 28}
                                y={y - 30}
                                width="56"
                                height="22"
                                rx="4"
                                fill="#3c3c3c"
                              />
                              <text
                                x={x}
                                y={y - 15}
                                fill="#ffffff"
                                fontSize="11"
                                fontWeight="bold"
                                textAnchor="middle"
                              >
                                {d.value}%
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })}
                  </g>
                );
              })}

              {/* X Axis Labels */}
              {config.categories.map((cat, i) => {
                const x = 70 + (i / (config.categories!.length - 1)) * 490;
                return (
                  <text
                    key={i}
                    x={x}
                    y="255"
                    fill="#534a43"
                    fontSize="11"
                    fontWeight="600"
                    textAnchor="middle"
                  >
                    {cat}
                  </text>
                );
              })}
            </svg>
          </div>

          {/* Series Legend */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-3 border-t border-stone-100 text-xs">
            {config.series.map((s, idx) => {
              const colors = ['#2563eb', '#58a700', '#ffc800', '#a560e8'];
              const color = s.color || colors[idx % colors.length];
              return (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-3.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                  <span className="font-semibold text-stone-700">{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. BAR CHART RENDERER */}
      {config.type === 'bar' && config.series && config.categories && (
        <div className="space-y-4">
          <div className="relative w-full overflow-x-auto">
            <svg
              viewBox="0 0 600 280"
              className="w-full min-w-[500px] h-64 overflow-visible font-sans select-none"
            >
              {/* Horizontal Grid */}
              {[0, 20, 40, 60, 80, 100].map((val) => {
                const y = 230 - (val / 100) * 190;
                return (
                  <g key={val}>
                    <line x1="50" y1={y} x2="580" y2={y} stroke="#f2ede6" strokeWidth="1.5" />
                    <text x="40" y={y + 4} fill="#7a7a7a" fontSize="11" textAnchor="end" fontFamily="monospace">
                      {val}
                    </text>
                  </g>
                );
              })}
              <line x1="50" y1="230" x2="580" y2="230" stroke="#d9cfc4" strokeWidth="1.5" />

              {/* Bars grouped by category */}
              {config.categories.map((cat, catIdx) => {
                const groupWidth = 490 / config.categories!.length;
                const groupStartX = 65 + catIdx * groupWidth;
                const numSeries = config.series!.length;
                const barWidth = Math.min(24, (groupWidth - 20) / numSeries);

                return (
                  <g key={catIdx}>
                    {config.series!.map((s, seriesIdx) => {
                      const val = s.data[catIdx]?.value || 0;
                      const barHeight = (val / 100) * 190;
                      const barX = groupStartX + seriesIdx * (barWidth + 4) + 6;
                      const barY = 230 - barHeight;
                      const isHovered = activeItem === `${s.label}-${cat}`;

                      const colors = ['#2563eb', '#58a700', '#ffc800', '#a560e8'];
                      const fillColor = s.color || colors[seriesIdx % colors.length];

                      return (
                        <g key={seriesIdx}>
                          <rect
                            x={barX}
                            y={barY}
                            width={barWidth}
                            height={barHeight}
                            rx="3"
                            fill={fillColor}
                            opacity={activeItem && !isHovered ? 0.4 : 1}
                            className="transition-all cursor-pointer hover:brightness-110"
                            onMouseEnter={() => setActiveItem(`${s.label}-${cat}`)}
                            onMouseLeave={() => setActiveItem(null)}
                          />
                          {isHovered && (
                            <text
                              x={barX + barWidth / 2}
                              y={barY - 6}
                              fill="#3c3c3c"
                              fontSize="11"
                              fontWeight="bold"
                              textAnchor="middle"
                            >
                              {val}%
                            </text>
                          )}
                        </g>
                      );
                    })}

                    {/* Category Label */}
                    <text
                      x={groupStartX + (numSeries * (barWidth + 4)) / 2}
                      y="255"
                      fill="#534a43"
                      fontSize="11"
                      fontWeight="600"
                      textAnchor="middle"
                    >
                      {cat}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Bar Legend */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-3 border-t border-stone-100 text-xs">
            {config.series.map((s, idx) => {
              const colors = ['#2563eb', '#58a700', '#ffc800', '#a560e8'];
              const color = s.color || colors[idx % colors.length];
              return (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded" style={{ backgroundColor: color }} />
                  <span className="font-semibold text-stone-700">{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. PIE CHART RENDERER */}
      {config.type === 'pie' && config.pieData && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-2">
          {/* Pie graphic */}
          <div className="md:col-span-6 flex justify-center">
            <svg viewBox="0 0 200 200" className="w-56 h-56 select-none drop-shadow-sm">
              {(() => {
                const total = config.pieData.reduce((acc, curr) => acc + curr.value, 0);
                let currentAngle = 0;
                const colors = ['#2563eb', '#58a700', '#ffc800', '#a560e8', '#a6a6a6', '#7a7a7a'];

                return config.pieData.map((slice, i) => {
                  const sliceAngle = (slice.value / total) * 360;
                  const startRad = ((currentAngle - 90) * Math.PI) / 180;
                  const endRad = ((currentAngle + sliceAngle - 90) * Math.PI) / 180;

                  const x1 = 100 + 80 * Math.cos(startRad);
                  const y1 = 100 + 80 * Math.sin(startRad);
                  const x2 = 100 + 80 * Math.cos(endRad);
                  const y2 = 100 + 80 * Math.sin(endRad);

                  const largeArc = sliceAngle > 180 ? 1 : 0;
                  const pathData = `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`;

                  currentAngle += sliceAngle;
                  const sliceColor = slice.color || colors[i % colors.length];
                  const isHovered = activeItem === slice.label;

                  return (
                    <path
                      key={i}
                      d={pathData}
                      fill={sliceColor}
                      stroke="#ffffff"
                      strokeWidth="2"
                      opacity={activeItem && !isHovered ? 0.5 : 1}
                      className="transition-all cursor-pointer hover:scale-105 origin-center"
                      onMouseEnter={() => setActiveItem(slice.label)}
                      onMouseLeave={() => setActiveItem(null)}
                    />
                  );
                });
              })()}
            </svg>
          </div>

          {/* Pie Legend Table */}
          <div className="md:col-span-6 space-y-2">
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
              Distribution Breakdown
            </div>
            <div className="space-y-1.5">
              {config.pieData.map((slice, i) => {
                const colors = ['#2563eb', '#58a700', '#ffc800', '#a560e8', '#a6a6a6', '#7a7a7a'];
                const color = slice.color || colors[i % colors.length];
                const isHovered = activeItem === slice.label;

                return (
                  <div
                    key={i}
                    onMouseEnter={() => setActiveItem(slice.label)}
                    onMouseLeave={() => setActiveItem(null)}
                    className={`flex items-center justify-between p-2.5 rounded-lg border transition-all cursor-pointer ${
                      isHovered ? 'bg-stone-50 border-stone-300 font-bold' : 'border-stone-100 hover:bg-stone-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: color }} />
                      <span className="text-xs text-stone-700">{slice.label}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-stone-900">{slice.value}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 4. PROCESS FLOW DIAGRAM */}
      {config.type === 'process' && config.processSteps && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {config.processSteps.map((step) => (
              <div
                key={step.stepNumber}
                className="bg-stone-50 rounded-xl p-4 border border-stone-200 hover:border-stone-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-7 h-7 rounded-lg bg-[#1e40af] text-white font-bold text-xs flex items-center justify-center mb-2.5 shadow-sm">
                    {step.stepNumber}
                  </div>
                  <h4 className="font-bold text-stone-900 text-xs sm:text-sm mb-1">
                    {step.title}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
