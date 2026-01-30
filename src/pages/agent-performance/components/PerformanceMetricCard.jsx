import Icon from '../../../components/AppIcon';

const PerformanceMetricCard = ({
    title,
    value,
    unit,
    change,
    changeType,
    icon,
    iconColor,
    trend
}) => {
    const isPositive = changeType === 'positive';
    const isNegative = changeType === 'negative';
    const isNeutral = changeType === 'neutral';

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 transition-smooth hover:shadow-elevation-3">
            <div className="flex items-start justify-between mb-3 md:mb-4">
                <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">{title}</p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground">
                            {value}
                        </span>
                        {unit && (
                            <span className="text-sm md:text-base text-muted-foreground">{unit}</span>
                        )}
                    </div>
                </div>
                <div
                    className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-md transition-smooth"
                    style={{ backgroundColor: `${iconColor}15` }}
                >
                    <Icon name={icon} size={20} color={iconColor} />
                </div>
            </div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-md ${isPositive ? 'bg-success/10' : isNegative ? 'bg-error/10' : 'bg-muted'
                        }`}>
                        <Icon
                            name={isPositive ? 'trending-up' : isNegative ? 'trending-down' : 'minus'}
                            size={14}
                            color={
                                isPositive ? 'var(--color-success)' :
                                    isNegative ? 'var(--color-error)' : 'var(--color-muted-foreground)'
                            }
                        />
                        <span className={`text-xs md:text-sm font-medium ${isPositive ? 'text-success' : isNegative ? 'text-error' : 'text-muted-foreground'
                            }`}>
                            {change}
                        </span>
                    </div>
                    <span className="text-xs text-muted-foreground">vs last period</span>
                </div>
            </div>
            {trend && trend?.length > 0 && (
                <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-border">
                    <div className="flex items-end justify-between h-8 gap-1">
                        {trend?.map((value, index) => {
                            const maxValue = Math.max(...trend);
                            const height = (value / maxValue) * 100;
                            return (
                                <div
                                    key={index}
                                    className="flex-1 bg-primary/20 rounded-t transition-smooth hover:bg-primary/30"
                                    style={{ height: `${height}%` }}
                                    title={`Period ${index + 1}: ${value}`}
                                />
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default PerformanceMetricCard;