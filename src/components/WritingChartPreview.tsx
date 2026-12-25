import { ChartConfig } from '@/types/ielts';

interface WritingChartPreviewProps {
  config: ChartConfig;
}

const SERIES_COLORS = ['#a84335', '#3f7253', '#b88426', '#5476a8', '#805d91'];

function getMaxValue(config: ChartConfig): number {
  const values = (config.series ?? []).flatMap((series) =>
    series.data.map((point) => point.value)
  );
  return Math.max(1, ...values);
}

function renderLineOrBar(config: ChartConfig) {
  const series = (config.series ?? []).slice(0, 5);
  const pointCount = Math.max(1, ...series.map((item) => item.data.length));
  const maxValue = getMaxValue(config);
  const chartLeft = 44;
  const chartRight = 620;
  const chartTop = 24;
  const chartBottom = 176;
  const chartHeight = chartBottom - chartTop;
  const chartWidth = chartRight - chartLeft;

  return (
    <svg className="writing-chart-svg" viewBox="0 0 640 220" aria-hidden="true">
      {[0, 1, 2, 3].map((line) => {
        const y = chartTop + (chartHeight / 3) * line;
        return (
          <line
            key={line}
            x1={chartLeft}
            x2={chartRight}
            y1={y}
            y2={y}
            className="writing-chart-gridline"
          />
        );
      })}
      <line x1={chartLeft} x2={chartRight} y1={chartBottom} y2={chartBottom} className="writing-chart-axis" />
      {config.type === 'line'
        ? series.map((item, seriesIndex) => {
            const points = item.data.map((point, pointIndex) => {
              const x =
                chartLeft +
                (pointCount === 1 ? chartWidth / 2 : (chartWidth / (pointCount - 1)) * pointIndex);
              const y = chartBottom - (point.value / maxValue) * chartHeight;
              return `${x},${y}`;
            });

            return (
              <g key={item.label}>
                <polyline
                  points={points.join(' ')}
                  className="writing-chart-line"
                  stroke={item.color || SERIES_COLORS[seriesIndex % SERIES_COLORS.length]}
                />
                {item.data.map((point, pointIndex) => {
                  const x =
                    chartLeft +
                    (pointCount === 1 ? chartWidth / 2 : (chartWidth / (pointCount - 1)) * pointIndex);
                  const y = chartBottom - (point.value / maxValue) * chartHeight;
                  return (
                    <circle
                      key={`${item.label}-${pointIndex}`}
                      cx={x}
                      cy={y}
                      r="3.5"
                      fill={item.color || SERIES_COLORS[seriesIndex % SERIES_COLORS.length]}
                    />
                  );
                })}
              </g>
            );
          })
        : series.flatMap((item, seriesIndex) =>
            item.data.map((point, pointIndex) => {
              const groupWidth = chartWidth / pointCount;
              const barWidth = Math.max(4, Math.min(18, groupWidth / (series.length + 1)));
              const x =
                chartLeft +
                groupWidth * pointIndex +
                (groupWidth - barWidth * series.length) / 2 +
                barWidth * seriesIndex;
              const height = (point.value / maxValue) * chartHeight;
              return (
                <rect
                  key={`${item.label}-${pointIndex}`}
                  x={x}
                  y={chartBottom - height}
                  width={barWidth - 2}
                  height={height}
                  rx="2"
                  fill={item.color || SERIES_COLORS[seriesIndex % SERIES_COLORS.length]}
                  opacity="0.88"
                />
              );
            })
          )}
      <g className="writing-chart-axis-labels">
        {[0, Math.floor((pointCount - 1) / 2), pointCount - 1]
          .filter((value, index, values) => values.indexOf(value) === index)
          .map((index) => {
            const x =
              chartLeft +
              (pointCount === 1 ? chartWidth / 2 : (chartWidth / (pointCount - 1)) * index);
            return (
              <text key={index} x={x} y="204" textAnchor="middle">
                {config.categories?.[index] ?? series[0]?.data[index]?.label ?? ''}
              </text>
            );
          })}
      </g>
    </svg>
  );
}

function getPiePath(
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  sliceAngle: number
): string {
  if (sliceAngle >= 359.99) {
    return `M ${centerX} ${centerY - radius} A ${radius} ${radius} 0 1 1 ${centerX} ${centerY + radius} A ${radius} ${radius} 0 1 1 ${centerX} ${centerY - radius} Z`;
  }

  const startRadians = ((startAngle - 90) * Math.PI) / 180;
  const endRadians = ((startAngle + sliceAngle - 90) * Math.PI) / 180;
  const startX = centerX + radius * Math.cos(startRadians);
  const startY = centerY + radius * Math.sin(startRadians);
  const endX = centerX + radius * Math.cos(endRadians);
  const endY = centerY + radius * Math.sin(endRadians);
  const largeArc = sliceAngle > 180 ? 1 : 0;

  return `M ${centerX} ${centerY} L ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} 1 ${endX} ${endY} Z`;
}

function renderPie(config: ChartConfig) {
  const charts =
    config.pieCharts?.length
      ? config.pieCharts.slice(0, 2)
      : config.pieData?.length
        ? [{ title: '', data: config.pieData }]
        : [];

  if (!charts.length) return null;

  const centers = charts.length > 1 ? [190, 450] : [320];

  return (
    <svg className="writing-chart-svg writing-chart-svg--pie" viewBox="0 0 640 220" aria-hidden="true">
      {charts.map((chart, chartIndex) => {
        const total = chart.data.reduce((sum, slice) => sum + Math.max(0, slice.value), 0) || 1;
        let angle = 0;
        const centerX = centers[chartIndex];

        return (
          <g key={chart.title || chartIndex}>
            {chart.data.map((slice, sliceIndex) => {
              const sliceAngle = (Math.max(0, slice.value) / total) * 360;
              const path = getPiePath(centerX, 112, 76, angle, sliceAngle);
              angle += sliceAngle;
              return (
                <path
                  key={slice.label}
                  d={path}
                  fill={slice.color || SERIES_COLORS[sliceIndex % SERIES_COLORS.length]}
                  className="writing-chart-pie-slice"
                />
              );
            })}
            {chart.title && (
              <text x={centerX} y="20" textAnchor="middle" className="writing-chart-pie-title">
                {chart.title}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function renderTable(config: ChartConfig) {
  if (!config.table) return null;
  const columns = config.table.columns.slice(0, 5);
  const rows = config.table.rows.slice(0, 4);

  return (
    <div className="writing-chart-table-wrap" aria-hidden="true">
      <table className="writing-chart-table">
        <thead>
          <tr>
            {columns.map((column) => <th key={column}>{column}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.values.slice(0, columns.length - 1).map((value, index) => (
                <td key={`${row.label}-${index}`}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderProcess(config: ChartConfig) {
  const steps = config.processSteps ?? [];
  const visibleSteps = steps.slice(0, 3);
  const remainingSteps = Math.max(0, steps.length - visibleSteps.length);

  return (
    <div className="writing-process-preview" aria-hidden="true">
      {visibleSteps.map((step, index) => (
        <div className="writing-process-step" key={`${step.stepNumber}-${step.title}`}>
          <span>{step.stepNumber}</span>
          <strong>{step.title}</strong>
          {index < visibleSteps.length - 1 && <i aria-hidden="true" />}
        </div>
      ))}
      {remainingSteps > 0 && (
        <span className="writing-process-more">+{remainingSteps} stages</span>
      )}
    </div>
  );
}

export function WritingChartPreview({ config }: WritingChartPreviewProps) {
  if (config.type === 'line' || config.type === 'bar') return renderLineOrBar(config);
  if (config.type === 'pie') return renderPie(config);
  if (config.type === 'table') return renderTable(config);
  return renderProcess(config);
}
