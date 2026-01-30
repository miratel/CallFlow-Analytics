import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SatisfactionTrendChart = ({ data, channels }) => {
    const channelColors = {
        voice: 'var(--color-primary)',
        chat: 'var(--color-secondary)',
        email: 'var(--color-accent)'
    };

    const CustomTooltip = ({ active, payload, label }) => {
        if (!active || !payload) return null;

        return (
            <div className="bg-popover border border-border rounded-md shadow-elevation-3 p-3">
                <p className="text-sm font-medium text-popover-foreground mb-2">{label}</p>
                {payload?.map((entry, index) => (
                    <div key={index} className="flex items-center justify-between gap-4 text-xs">
                        <div className="flex items-center gap-2">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: entry?.color }}
                            />
                            <span className="text-muted-foreground capitalize">{entry?.name}</span>
                        </div>
                        <span className="font-medium text-data text-popover-foreground">
                            {entry?.value}%
                        </span>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
            <div className="mb-4 md:mb-6">
                <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-1">
                    Customer Satisfaction Trends
                </h3>
                <p className="text-sm text-muted-foreground">
                    Multi-channel satisfaction scores over time with correlation analysis
                </p>
            </div>
            <div className="w-full h-64 md:h-80 lg:h-96" aria-label="Customer Satisfaction Trend Line Chart">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis
                            dataKey="date"
                            stroke="var(--color-muted-foreground)"
                            style={{ fontSize: '12px', fontFamily: 'var(--font-caption)' }}
                        />
                        <YAxis
                            stroke="var(--color-muted-foreground)"
                            style={{ fontSize: '12px', fontFamily: 'var(--font-data)' }}
                            domain={[0, 100]}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend
                            wrapperStyle={{
                                fontSize: '12px',
                                fontFamily: 'var(--font-caption)',
                                paddingTop: '20px'
                            }}
                        />
                        {channels?.voice && (
                            <Line
                                type="monotone"
                                dataKey="voice"
                                stroke={channelColors?.voice}
                                strokeWidth={2}
                                dot={{ r: 4 }}
                                activeDot={{ r: 6 }}
                                name="Voice"
                            />
                        )}
                        {channels?.chat && (
                            <Line
                                type="monotone"
                                dataKey="chat"
                                stroke={channelColors?.chat}
                                strokeWidth={2}
                                dot={{ r: 4 }}
                                activeDot={{ r: 6 }}
                                name="Chat"
                            />
                        )}
                        {channels?.email && (
                            <Line
                                type="monotone"
                                dataKey="email"
                                stroke={channelColors?.email}
                                strokeWidth={2}
                                dot={{ r: 4 }}
                                activeDot={{ r: 6 }}
                                name="Email"
                            />
                        )}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default SatisfactionTrendChart;