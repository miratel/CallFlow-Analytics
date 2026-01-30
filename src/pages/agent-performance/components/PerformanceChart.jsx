import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceChart = ({ data, selectedMetric, onMetricChange }) => {
    const metrics = [
        { value: 'calls', label: 'Total Calls', color: 'var(--color-primary)' },
        { value: 'resolution', label: 'Resolution Rate', color: 'var(--color-success)' },
        { value: 'satisfaction', label: 'CSAT Score', color: 'var(--color-accent)' },
        { value: 'handleTime', label: 'Avg Handle Time', color: 'var(--color-secondary)' }
    ];

    const [hoveredBar, setHoveredBar] = useState(null);

    const currentMetric = metrics?.find(m => m?.value === selectedMetric);

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload?.length) {
            const data = payload?.[0]?.payload;
            return (
                <div className="bg-popover border border-border rounded-md shadow-elevation-3 p-3">
                    <p className="font-medium text-popover-foreground mb-2">{data?.name}</p>
                    <div className="space-y-1">
                        <div className="flex items-center justify-between gap-4">
                            <span className="text-sm text-muted-foreground">Calls:</span>
                            <span className="text-sm font-data text-foreground">{data?.calls}</span>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <span className="text-sm text-muted-foreground">Resolution:</span>
                            <span className="text-sm font-data text-foreground">{data?.resolution}%</span>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <span className="text-sm text-muted-foreground">CSAT:</span>
                            <span className="text-sm font-data text-foreground">{data?.satisfaction}/5</span>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <span className="text-sm text-muted-foreground">Handle Time:</span>
                            <span className="text-sm font-data text-foreground">{data?.handleTime}m</span>
                        </div>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-1">
                        Agent Performance Rankings
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        Compare individual agent metrics across the team
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {metrics?.map((metric) => (
                        <button
                            key={metric?.value}
                            onClick={() => onMetricChange(metric?.value)}
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-smooth ${selectedMetric === metric?.value
                                    ? 'bg-primary text-primary-foreground shadow-elevation-1'
                                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                }`}
                        >
                            {metric?.label}
                        </button>
                    ))}
                </div>
            </div>
            <div className="w-full h-80 md:h-96" aria-label="Agent Performance Bar Chart">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                        onMouseMove={(state) => {
                            if (state?.isTooltipActive) {
                                setHoveredBar(state?.activeTooltipIndex);
                            } else {
                                setHoveredBar(null);
                            }
                        }}
                        onMouseLeave={() => setHoveredBar(null)}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis
                            dataKey="name"
                            angle={-45}
                            textAnchor="end"
                            height={80}
                            tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
                        />
                        <YAxis tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-muted)' }} />
                        <Bar
                            dataKey={selectedMetric}
                            radius={[8, 8, 0, 0]}
                            animationDuration={400}
                        >
                            {data?.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={hoveredBar === index ? currentMetric?.color : `${currentMetric?.color}80`}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Icon name="info" size={14} />
                <span>Click metric buttons to switch visualization • Hover bars for details</span>
            </div>
        </div>
    );
};

export default PerformanceChart;