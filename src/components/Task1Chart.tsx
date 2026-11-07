'use client';

import React, { useState } from 'react';
import { ChartConfig } from '@/types/ielts';
import {
  BarChart3,
  LineChart as LineIcon,
  PieChart as PieIcon,
  Table as TableIcon,
  Workflow,
} from 'lucide-react';

interface Task1ChartProps {
  config?: ChartConfig;
  title: string;
  chartType?: string;
}

type PieSlice = { label: string; value: number; color: string };

const SERIES_COLORS = ['#2563eb', '#58a700', '#ffc800', '#a560e8', '#ec4899', '#0ea5e9'];
const PIE_COLORS = ['#2563eb', '#58a700', '#ffc800', '#a560e8', '#a6a6a6', '#7a7a7a', '#ec4899', '#b5a99c'];

/** Round a value up to the next "nice" chart maximum (37 → 40, 640 → 700, 2.3 → 2.5). */
function niceCeil(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 100;
  const exponent = Math.floor(Math.log10(value));
  const base = Math.pow(10, exponent);
  const normalized = value / base;
  const mantissas = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10];
  const mantissa = mantissas.find((m) => normalized <= m + 1e-9) ?? 10;
  return mantissa * base;
}

function isNiceStep(step: number): boolean {
  if (!Number.isFinite(step) || step <= 0) return false;
  const exponent = Math.floor(Math.log10(step));
  const base = Math.pow(10, exponent);
  const normalized = step / base;
  return [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10].some((m) => Math.abs(normalized - m) < 1e-9);
}

/** Build a clean axis: a nice top value plus 4–8 evenly spaced, rounded ticks. */
function buildScale(maxValue: number, fixedMax?: number): { top: number; ticks: number[] } {
  const top = fixedMax && fixedMax > 0 ? fixedMax : niceCeil(Math.max(maxValue, 0.0001));
  const candidates = [4, 5, 6, 7, 8, 3];
  let step = 0;
  for (const divisions of candidates) {
    const candidate = top / divisions;
    if (isNiceStep(candidate) || Number.isInteger(candidate)) {
      step = candidate;
      break;
    }
  }
  if (!step) step = top / 5;

  const ticks: number[] = [];
  for (let value = 0; value <= top + step / 2; value += step) {
    ticks.push(Number(value.toFixed(10)));
  }
  if (ticks.length && Math.abs(ticks[ticks.length - 1] - top) > 1e-9) ticks.push(top);
  return { top, ticks };
}

function formatNumber(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return `${rounded}`;
}

export const Task1Chart: React.FC<Task1ChartProps> = ({ config, title, chartType }) => {
  const [activeItem, setActiveItem] = useState<string | null>(null);

  if (!config) {
    return null;
  }

  const valueSuffix =
    config.valueSuffix !== undefined ? config.valueSuffix : config.unit?.includes('%') ? '%' : '';

  const allValues =
    config.type === 'line' || config.type === 'bar'
      ? (config.series || []).flatMap((series) => series.data.map((point) => point.value))
      : [];
  const scale = buildScale(Math.max(0, ...allValues), config.yMax);

  const renderPieGraphic = (data: PieSlice[], pieTitle?: string, compact = false) => {
    const total = data.reduce((acc, curr) => acc + curr.value, 0) || 1;
    let currentAngle = 0;

    return (
      <div className="flex flex-col items-center gap-3 min-w-0">
        {pieTitle && (
          <div className="text-xs font-bold text-stone-600 uppercase tracking-wider">{pieTitle}</div>
        )}
        <svg
          viewBox="0 0 200 200"
          className={`${compact ? 'w-40 h-40' : 'w-56 h-56'} select-none drop-shadow-sm`}
        >
          {data.map((slice, i) => {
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
            const sliceColor = slice.color || PIE_COLORS[i % PIE_COLORS.length];
            const pieKey = pieTitle ?? 'pie';
            const itemKey = `${pieKey}::${slice.label}`;
            const activePie = activeItem?.split('::')[0] ?? null;
            const isHovered = activeItem === itemKey;
            const shouldDim = activeItem !== null && activePie === pieKey && !isHovered;

            return (
              <path
                key={i}
                d={pathData}
                fill={sliceColor}
                stroke="#ffffff"
                strokeWidth="2"
                opacity={shouldDim ? 0.5 : 1}
                className="transition-all cursor-pointer hover:scale-105 origin-center"
                onMouseEnter={() => setActiveItem(itemKey)}
                onMouseLeave={() => setActiveItem(null)}
              >
                <title>{`${slice.label}: ${slice.value}${valueSuffix || '%'}`}</title>
              </path>
            );
          })}
        </svg>
      </div>
    );
  };

  const renderPieLegend = (data: PieSlice[], pieTitle?: string) => (
    <div className="w-full space-y-1.5">
      {data.map((slice, i) => {
        const color = slice.color || PIE_COLORS[i % PIE_COLORS.length];
        const itemKey = `${pieTitle ?? 'pie'}::${slice.label}`;
        const isHovered = activeItem === itemKey;

        return (
          <div
            key={i}
            onMouseEnter={() => setActiveItem(itemKey)}
            onMouseLeave={() => setActiveItem(null)}
            className={`flex items-center justify-between p-2.5 rounded-lg border transition-all cursor-pointer ${
              isHovered ? 'bg-stone-50 border-stone-300 font-bold' : 'border-stone-100 hover:bg-stone-50'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
              <span className="text-xs text-stone-700 truncate">{slice.label}</span>
            </div>
            <span className="text-xs font-mono font-bold text-stone-900 pl-2">
              {slice.value}
              {valueSuffix || '%'}
            </span>
          </div>
        );
      })}
    </div>
  );

  const multiplePies = config.type === 'pie' && (config.pieCharts?.length ?? 0) > 0;
  const singlePie = config.type === 'pie' && !multiplePies && !!config.pieData;

  return (
    <div className="bg-[#ffffff] text-stone-800 rounded-xl p-6 mb-6 border border-stone-200 shadow-sm overflow-hidden">
      {/* Chart Header */}
      <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-6 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-700">
            {config.type === 'line' && <LineIcon className="w-4 h-4 text-sky-700" />}
            {config.type === 'bar' && <BarChart3 className="w-4 h-4 text-emerald-700" />}
            {config.type === 'pie' && <PieIcon className="w-4 h-4 text-amber-700" />}
            {config.type === 'table' && <TableIcon className="w-4 h-4 text-rose-700" />}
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
              {scale.ticks.map((val) => {
                const y = 230 - (val / scale.top) * 190;
                return (
                  <g key={val}>
                    <line
                      x1="50"
                      y1={y}
                      x2="580"
                      y2={y}
                      stroke={val === 0 ? '#d9cfc4' : '#f2ede6'}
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
                      {formatNumber(val)}
                      {valueSuffix}
                    </text>
                  </g>
                );
              })}

              {/* Series Lines */}
              {config.series.map((s, seriesIndex) => {
                const categoryCount = config.categories!.length;
                const points = s.data
                  .map((d, i) => {
                    const x = categoryCount > 1 ? 70 + (i / (categoryCount - 1)) * 490 : 315;
                    const y = 230 - (d.value / scale.top) * 190;
                    return `${x},${y}`;
                  })
                  .join(' ');

                const strokeColor = s.color || SERIES_COLORS[seriesIndex % SERIES_COLORS.length];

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
                      const x = categoryCount > 1 ? 70 + (i / (categoryCount - 1)) * 490 : 315;
                      const y = 230 - (d.value / scale.top) * 190;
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
                                x={x - 35}
                                y={y - 30}
                                width="70"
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
                                {formatNumber(d.value)}
                                {valueSuffix}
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
                const x =
                  config.categories!.length > 1
                    ? 70 + (i / (config.categories!.length - 1)) * 490
                    : 315;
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
              const color = s.color || SERIES_COLORS[idx % SERIES_COLORS.length];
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
              {scale.ticks.map((val) => {
                const y = 230 - (val / scale.top) * 190;
                return (
                  <g key={val}>
                    <line
                      x1="50"
                      y1={y}
                      x2="580"
                      y2={y}
                      stroke={val === 0 ? '#d9cfc4' : '#f2ede6'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="40"
                      y={y + 4}
                      fill="#7a7a7a"
                      fontSize="11"
                      textAnchor="end"
                      fontFamily="monospace"
                    >
                      {formatNumber(val)}
                      {valueSuffix}
                    </text>
                  </g>
                );
              })}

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
                      const barHeight = (val / scale.top) * 190;
                      const barX = groupStartX + seriesIdx * (barWidth + 4) + 6;
                      const barY = 230 - barHeight;
                      const isHovered = activeItem === `${s.label}-${cat}`;

                      const fillColor = s.color || SERIES_COLORS[seriesIdx % SERIES_COLORS.length];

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
                              {formatNumber(val)}
                              {valueSuffix}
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
              const color = s.color || SERIES_COLORS[idx % SERIES_COLORS.length];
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

      {/* 3. PIE CHARTS (single or side-by-side) */}
      {multiplePies && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-2">
          {config.pieCharts!.map((pie, pieIndex) => (
            <div key={pieIndex} className="space-y-3 min-w-0">
              {renderPieGraphic(pie.data, pie.title, true)}
              {renderPieLegend(pie.data, pie.title)}
            </div>
          ))}
        </div>
      )}

      {singlePie && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-2">
          {/* Pie graphic */}
          <div className="md:col-span-6 flex justify-center">
            {renderPieGraphic(config.pieData!, undefined, false)}
          </div>

          {/* Pie Legend Table */}
          <div className="md:col-span-6 space-y-2">
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
              Distribution Breakdown
            </div>
            {renderPieLegend(config.pieData!)}
          </div>
        </div>
      )}

      {/* 4. DATA TABLE */}
      {config.type === 'table' && config.table && (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-stone-100">
                {config.table.columns.map((column, i) => (
                  <th
                    key={i}
                    scope="col"
                    className={`px-3 py-2.5 border border-stone-200 font-bold text-stone-700 ${
                      i === 0 ? 'text-left' : 'text-right'
                    }`}
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {config.table.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className={rowIndex % 2 === 1 ? 'bg-stone-50/70' : 'bg-white'}>
                  <th
                    scope="row"
                    className="px-3 py-2.5 border border-stone-200 text-left font-bold text-stone-900"
                  >
                    {row.label}
                  </th>
                  {row.values.map((value, valueIndex) => (
                    <td
                      key={valueIndex}
                      className="px-3 py-2.5 border border-stone-200 text-right font-mono tabular-nums text-stone-700"
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 5. PROCESS FLOW DIAGRAM */}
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
