import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const EscalationPatterns = ({ data }) => {
    const CustomTooltip = ({ active, payload, label }) => {
        if (!active || !payload || !payload?.[0]) return null;

        return (
            <div className="bg-popover border border-border rounded-md shadow-elevation-3 p-3">
                <p className="text-sm font-medium text-popover-foreground mb-2">{label}</p>
                <div className="space-y-1">
                    <div className="flex items-center justify-between gap-4 text-xs">
                        <span className="text-muted-foreground">Escalations:</span>
                        <span className="font-medium text-data text-popover-foreground">{payload?.[0]?.value}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 text-xs">
                        <span className="text-muted-foreground">Rate:</span>
                        <span className="font-medium text-data text-popover-foreground">
                            {((payload?.[0]?.value / 100) * 100)?.toFixed(1)}%
                        </span>
                    </div>
                </div>
            </div>
        );
    };

    const totalEscalations = data?.reduce((sum, item) => sum + item?.count, 0);

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border h-full">
            <div className="mb-4">
                <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-heading font-semibold text-foreground">
                        Escalation Patterns
                    </h3>
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-error/10 rounded-md">
                        <Icon name="alert-triangle" size={14} color="var(--color-error)" />
                        <span className="text-xs font-medium text-data" style={{ color: 'var(--color-error)' }}>
                            {totalEscalations} Total
                        </span>
                    </div>
                </div>
                <p className="text-sm text-muted-foreground">
                    Issue categorization and resolution pathways
                </p>
            </div>

            <div className="w-full h-48 md:h-56 lg:h-64" aria-label="Escalation Patterns Bar Chart">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis
                            dataKey="category"
                            stroke="var(--color-muted-foreground)"
                            style={{ fontSize: '11px', fontFamily: 'var(--font-caption)' }}
                            angle={-45}
                            textAnchor="end"
                            height={80}
                        />
                        <YAxis
                            stroke="var(--color-muted-foreground)"
                            style={{ fontSize: '12px', fontFamily: 'var(--font-data)' }}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar
                            dataKey="count"
                            fill="var(--color-error)"
                            radius={[4, 4, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Avg Resolution Time</span>
                    <span className="font-medium text-data text-foreground">2.4 hours</span>
                </div>
            </div>
        </div>
    );
};

export default EscalationPatterns;