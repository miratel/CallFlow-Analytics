import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';


const SentimentDistribution = ({ data }) => {
    const COLORS = {
        positive: 'var(--color-success)',
        neutral: 'var(--color-warning)',
        negative: 'var(--color-error)'
    };

    const CustomTooltip = ({ active, payload }) => {
        if (!active || !payload || !payload?.[0]) return null;

        return (
            <div className="bg-popover border border-border rounded-md shadow-elevation-3 p-3">
                <p className="text-sm font-medium text-popover-foreground mb-1 capitalize">
                    {payload?.[0]?.name}
                </p>
                <p className="text-xs text-muted-foreground">
                    Count: <span className="font-medium text-data text-popover-foreground">{payload?.[0]?.value}</span>
                </p>
                <p className="text-xs text-muted-foreground">
                    Percentage: <span className="font-medium text-data text-popover-foreground">
                        {((payload?.[0]?.value / data?.reduce((sum, item) => sum + item?.value, 0)) * 100)?.toFixed(1)}%
                    </span>
                </p>
            </div>
        );
    };

    const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
        const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

        return (
            <text
                x={x}
                y={y}
                fill="white"
                textAnchor={x > cx ? 'start' : 'end'}
                dominantBaseline="central"
                className="text-sm font-medium text-data"
            >
                {`${(percent * 100)?.toFixed(0)}%`}
            </text>
        );
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border h-full">
            <div className="mb-4">
                <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                    Sentiment Distribution
                </h3>
                <p className="text-sm text-muted-foreground">
                    Real-time customer sentiment analysis
                </p>
            </div>
            <div className="w-full h-48 md:h-56 lg:h-64" aria-label="Customer Sentiment Distribution Pie Chart">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={renderCustomLabel}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                        >
                            {data?.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS?.[entry?.name]} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
                {data?.map((item) => (
                    <div key={item?.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: COLORS?.[item?.name] }}
                            />
                            <span className="text-sm text-foreground capitalize">{item?.name}</span>
                        </div>
                        <span className="text-sm font-medium text-data text-foreground">{item?.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SentimentDistribution;