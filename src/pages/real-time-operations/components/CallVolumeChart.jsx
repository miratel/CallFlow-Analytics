import { useState, useMemo } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import Icon from '../../../components/AppIcon';

const CallVolumeChart = ({ data, onDataPointClick }) => {
    const [selectedMetric, setSelectedMetric] = useState('both');
    const [timeRange, setTimeRange] = useState('1h');

    const metrics = [
        { value: 'both', label: 'Both Metrics', icon: 'activity' },
        { value: 'calls', label: 'Call Volume', icon: 'phone' },
        { value: 'queue', label: 'Queue Depth', icon: 'users' }
    ];

    const timeRanges = [
        { value: '15m', label: '15 Min' },
        { value: '1h', label: '1 Hour' },
        { value: '4h', label: '4 Hours' },
        { value: '24h', label: '24 Hours' }
    ];

    const filteredData = useMemo(() => {
        const now = new Date();
        const ranges = {
            '15m': 15 * 60 * 1000,
            '1h': 60 * 60 * 1000,
            '4h': 4 * 60 * 60 * 1000,
            '24h': 24 * 60 * 60 * 1000
        };

        const cutoff = new Date(now - ranges[timeRange]);
        return data?.filter(item => new Date(item.timestamp) >= cutoff);
    }, [data, timeRange]);

    const CustomTooltip = ({ active, payload, label }) => {
        if (!active || !payload) return null;

        return (
            <div className="bg-popover border border-border rounded-md shadow-elevation-3 p-3">
                <p className="text-sm font-medium text-popover-foreground mb-2">
                    {label}
                </p>
                {payload?.map((entry, index) => (
                    <div key={index} className="flex items-center justify-between gap-4 text-xs">
                        <span className="flex items-center gap-2">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: entry?.color }}
                            />
                            <span className="text-muted-foreground">{entry?.name}</span>
                        </span>
                        <span className="font-data font-medium text-foreground">
                            {entry?.value?.toLocaleString()}
                        </span>
                    </div>
                ))}
            </div>
        );
    };

    const handleChartClick = (data) => {
        if (data && data?.activePayload) {
            onDataPointClick?.(data?.activePayload?.[0]?.payload);
        }
    };

    return (
        <div className="bg-card rounded-lg shadow-elevation-2 p-4 md:p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                <div>
                    <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-1">
                        Real-Time Call Volume
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        Live monitoring of incoming calls and queue depth
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1 bg-muted rounded-md p-1">
                        {metrics?.map((metric) => (
                            <button
                                key={metric?.value}
                                onClick={() => setSelectedMetric(metric?.value)}
                                className={`
                  flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium
                  transition-smooth whitespace-nowrap
                  ${selectedMetric === metric?.value
                                        ? 'bg-primary text-primary-foreground shadow-elevation-1'
                                        : 'text-muted-foreground hover:text-foreground'
                                    }
                `}
                            >
                                <Icon name={metric?.icon} size={14} />
                                <span className="hidden sm:inline">{metric?.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-1 bg-muted rounded-md p-1">
                        {timeRanges?.map((range) => (
                            <button
                                key={range?.value}
                                onClick={() => setTimeRange(range?.value)}
                                className={`
                  px-3 py-1.5 rounded-md text-xs font-medium transition-smooth
                  ${timeRange === range?.value
                                        ? 'bg-primary text-primary-foreground shadow-elevation-1'
                                        : 'text-muted-foreground hover:text-foreground'
                                    }
                `}
                            >
                                {range?.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            <div className="w-full h-64 md:h-80 lg:h-96" aria-label="Real-time call volume and queue depth chart">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={filteredData}
                        onClick={handleChartClick}
                        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="callsGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="queueGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis
                            dataKey="time"
                            stroke="var(--color-muted-foreground)"
                            style={{ fontSize: '12px' }}
                        />
                        <YAxis
                            stroke="var(--color-muted-foreground)"
                            style={{ fontSize: '12px' }}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend
                            wrapperStyle={{ fontSize: '14px' }}
                            iconType="circle"
                        />
                        {(selectedMetric === 'both' || selectedMetric === 'calls') && (
                            <Area
                                type="monotone"
                                dataKey="calls"
                                name="Call Volume"
                                stroke="var(--color-primary)"
                                strokeWidth={2}
                                fill="url(#callsGradient)"
                                activeDot={{ r: 6 }}
                            />
                        )}
                        {(selectedMetric === 'both' || selectedMetric === 'queue') && (
                            <Area
                                type="monotone"
                                dataKey="queueDepth"
                                name="Queue Depth"
                                stroke="var(--color-accent)"
                                strokeWidth={2}
                                fill="url(#queueGradient)"
                                activeDot={{ r: 6 }}
                            />
                        )}
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon name="info" size={14} />
                    <span>Click on data points for detailed breakdown</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    <span>Live Data</span>
                </div>
            </div>
        </div>
    );
};

export default CallVolumeChart;