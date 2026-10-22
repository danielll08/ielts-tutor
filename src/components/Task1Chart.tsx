'use client';

import React, { useState } from 'react';
import { ChartConfig } from '@/types/ielts';
import { BarChart3, LineChart as LineIcon, PieChart as PieIcon, Workflow, Info } from 'lucide-react';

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
    <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 mb-5 border border-slate-800 shadow-xl overflow-hidden">
      {/* Chart Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          {config.type === 'line' && <LineIcon className="w-5 h-5 text-indigo-400" />}
          {config.type === 'bar' && <BarChart3 className="w-5 h-5 text-emerald-400" />}
          {config.type === 'pie' && <PieIcon className="w-5 h-5 text-amber-400" />}
          {config.type === 'process' && <Workflow className="w-5 h-5 text-purple-400" />}
          <h3 className="font-bold text-sm sm:text-base text-slate-100 tracking-wide">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {config.unit && (
            <span className="px-2.5 py-0.5 text-[11px] font-mono bg-slate-800 text-slate-300 rounded-lg border border-slate-700">
              Unit: {config.unit}
            </span>
          )}
          <span className="px-2.5 py-0.5 text-[11px] font-bold uppercase bg-indigo-900/60 text-indigo-300 rounded-lg border border-indigo-700">
            {chartType || config.type.toUpperCase()}
          </span>
        </div>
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
                      stroke="#334155"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                    <text
                      x="40"
                      y={y + 4}
                      fill="#94a3b8"
                      fontSize="11"
                      textAnchor="end"
                      fontFamily="monospace"
                    >
                      {val}%
                    </text>
                  </g>
                );
              })}

              {/* X Axis Categories */}
              {config.categories.map((cat, idx) => {
                const step = (580 - 70) / (config.categories!.length - 1);
                const x = 70 + idx * step;
                return (
                  <g key={cat}>
                    <line x1={x} y1="230" x2={x} y2="236" stroke="#64748b" strokeWidth="1.5" />
                    <text
                      x={x}
                      y="254"
                      fill="#cbd5e1"
                      fontSize="11"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {cat}
                    </text>
                  </g>
                );
              })}

              {/* Axis Labels */}
              {config.yAxisTitle && (
                <text
                  x="-120"
                  y="18"
                  transform="rotate(-90)"
                  fill="#94a3b8"
                  fontSize="11"
                  textAnchor="middle"
                >
                  {config.yAxisTitle}
                </text>
              )}

              {/* Data Series Polylines & Points */}
              {config.series.map((series) => {
                const step = (580 - 70) / (config.categories!.length - 1);
                const points = series.data.map((d, i) => {
                  const x = 70 + i * step;
                  const y = 230 - (d.value / 100) * 190;
                  return `${x},${y}`;
                }).join(' ');

                return (
                  <g key={series.label}>
                    {/* Shadow line */}
                    <polyline
                      points={points}
                      fill="none"
                      stroke={series.color}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Data Points */}
                    {series.data.map((d, i) => {
                      const x = 70 + i * step;
                      const y = 230 - (d.value / 100) * 190;
                      return (
                        <g key={i} className="cursor-pointer group">
                          <circle
                            cx={x}
                            cy={y}
                            r="5"
                            fill="#0f172a"
                            stroke={series.color}
                            strokeWidth="3"
                            className="transition-transform group-hover:scale-150"
                          />
                          <circle cx={x} cy={y} r="2.5" fill={series.color} />
                          {/* Value tag on hover / point */}
                          <text
                            x={x}
                            y={y - 10}
                            fill="#f8fafc"
                            fontSize="10"
                            fontWeight="bold"
                            textAnchor="middle"
                            className="opacity-90 font-mono"
                          >
                            {d.value}%
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Series Legend */}
          <div className="flex items-center justify-center gap-6 pt-2 border-t border-slate-800">
            {config.series.map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <span
                  className="w-3.5 h-3.5 rounded-full ring-2 ring-slate-800"
                  style={{ backgroundColor: s.color }}
                />
                <span className="text-xs font-semibold text-slate-200">{s.label}</span>
              </div>
            ))}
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
                    <line x1="50" y1={y} x2="580" y2={y} stroke="#334155" strokeDasharray="3 3" />
                    <text x="42" y={y + 4} fill="#94a3b8" fontSize="11" textAnchor="end" fontFamily="monospace">
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Bars per Category */}
              {config.categories.map((cat, catIdx) => {
                const groupWidth = (530 / config.categories!.length);
                const groupX = 60 + catIdx * groupWidth;
                const barWidth = Math.min(28, (groupWidth - 20) / config.series!.length);

                return (
                  <g key={cat}>
                    {/* Category Label */}
                    <text
                      x={groupX + groupWidth / 2}
                      y="252"
                      fill="#cbd5e1"
                      fontSize="11"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {cat}
                    </text>

                    {/* Bars */}
                    {config.series!.map((s, seriesIdx) => {
                      const d = s.data[catIdx];
                      if (!d) return null;
                      const barHeight = (d.value / 100) * 190;
                      const x = groupX + (groupWidth - config.series!.length * (barWidth + 4)) / 2 + seriesIdx * (barWidth + 4);
                      const y = 230 - barHeight;

                      return (
                        <g key={s.label}>
                          <rect
                            x={x}
                            y={y}
                            width={barWidth}
                            height={barHeight}
                            fill={s.color}
                            rx="4"
                            className="transition-all hover:opacity-80 cursor-pointer"
                          />
                          <text
                            x={x + barWidth / 2}
                            y={y - 6}
                            fill="#f8fafc"
                            fontSize="10"
                            fontWeight="bold"
                            textAnchor="middle"
                            fontFamily="monospace"
                          >
                            {d.value}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Bar Legend */}
          <div className="flex items-center justify-center gap-6 pt-2 border-t border-slate-800">
            {config.series.map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded" style={{ backgroundColor: s.color }} />
                <span className="text-xs font-semibold text-slate-200">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. PIE CHART RENDERER */}
      {config.type === 'pie' && config.pieData && (
        <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2">
          {/* Pie Circle Visual */}
          <div className="relative w-48 h-48 flex-shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              {(() => {
                let accumulatedPercent = 0;
                return config.pieData.map((slice, i) => {
                  const startAngle = (accumulatedPercent / 100) * 360;
                  accumulatedPercent += slice.value;
                  const endAngle = (accumulatedPercent / 100) * 360;

                  const startRad = (startAngle * Math.PI) / 180;
                  const endRad = (endAngle * Math.PI) / 180;

                  const x1 = 50 + 40 * Math.cos(startRad);
                  const y1 = 50 + 40 * Math.sin(startRad);
                  const x2 = 50 + 40 * Math.cos(endRad);
                  const y2 = 50 + 40 * Math.sin(endRad);

                  const largeArc = slice.value > 50 ? 1 : 0;
                  const pathData = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`;

                  return (
                    <path
                      key={slice.label}
                      d={pathData}
                      fill={slice.color}
                      stroke="#0f172a"
                      strokeWidth="1.5"
                      className="transition-transform hover:opacity-90"
                    />
                  );
                });
              })()}
              {/* Inner Hole for modern donut look */}
              <circle cx="50" cy="50" r="22" fill="#0f172a" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-xs font-bold text-slate-300">100%</span>
            </div>
          </div>

          {/* Breakdown Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-sm">
            {config.pieData.map((item) => (
              <div
                key={item.label}
                className="bg-slate-800/70 border border-slate-700/60 p-3 rounded-xl flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-medium text-slate-200">{item.label}</span>
                </div>
                <span className="text-xs font-bold font-mono text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. PROCESS DIAGRAM RENDERER */}
      {config.type === 'process' && config.processSteps && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 py-2">
          {config.processSteps.map((step, idx) => (
            <div
              key={step.stepNumber}
              className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl flex flex-col justify-between relative group hover:border-indigo-500 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-black">
                    {step.stepNumber}
                  </span>
                  {idx < config.processSteps!.length - 1 && (
                    <span className="text-xs text-indigo-400 font-bold hidden md:inline">➔</span>
                  )}
                </div>
                <h4 className="font-bold text-xs sm:text-sm text-slate-100 mb-1">{step.title}</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
