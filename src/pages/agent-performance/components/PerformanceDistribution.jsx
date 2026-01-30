import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceDistribution = ({ data }) => {
    const COLORS = [
        'var(--color-success)',
        'var(--color-primary)',
        'var(--color-warning)',
        'var(--color-error)'
    ];

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload?.length) {
            const data = payload?.[0];
            return (
                <div className="bg-popover border border-border rounded-md shadow-elevation-3 p-3">
                    <p className="font-medium text-popover-foreground mb-1">{data?.name}</p>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Agents:</span>
                        <span className="text-sm font-data text-foreground">{data?.value}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Percentage:</span>
                        <span className="text-sm font-data text-foreground">{data?.payload?.percentage}%</span>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2">
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-1">
                        Performance Distribution
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground">
                        Agent count by performance tier
                    </p>
                </div>
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-md">
                    <Icon name="pie-chart" size={16} color="var(--color-primary)" />
                </div>
            </div>
            <div className="w-full h-64" aria-label="Performance Distribution Pie Chart">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            animationDuration={400}
                        >
                            {data?.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
                {data?.map((item, index) => (
                    <div key={item?.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}
                            />
                            <span className="text-sm text-foreground">{item?.name}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-data text-muted-foreground">{item?.value} agents</span>
                            <span className="text-sm font-data font-medium text-foreground">{item?.percentage}%</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PerformanceDistribution;