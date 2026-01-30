import Icon from '../../../components/AppIcon';

const MetricCard = ({
    title,
    value,
    unit = '',
    trend,
    trendValue,
    benchmark,
    icon,
    iconColor = 'var(--color-primary)',
    description
}) => {
    const getTrendIcon = () => {
        if (!trend) return null;
        return trend === 'up' ? 'trending-up' : 'trending-down';
    };

    const getTrendColor = () => {
        if (!trend) return 'var(--color-muted-foreground)';
        return trend === 'up' ? 'var(--color-success)' : 'var(--color-error)';
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border transition-smooth hover:shadow-elevation-3">
            <div className="flex items-start justify-between mb-3 md:mb-4">
                <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">{title}</p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground text-data">
                            {value}
                        </span>
                        {unit && (
                            <span className="text-base md:text-lg text-muted-foreground">{unit}</span>
                        )}
                    </div>
                </div>
                <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-md bg-primary/10">
                    <Icon name={icon} size={20} color={iconColor} />
                </div>
            </div>

            {(trend || benchmark) && (
                <div className="flex items-center justify-between pt-3 md:pt-4 border-t border-border">
                    {trend && (
                        <div className="flex items-center gap-1.5">
                            <Icon
                                name={getTrendIcon()}
                                size={16}
                                color={getTrendColor()}
                            />
                            <span
                                className="text-sm font-medium text-data"
                                style={{ color: getTrendColor() }}
                            >
                                {trendValue}
                            </span>
                            <span className="text-xs text-muted-foreground ml-1">vs last period</span>
                        </div>
                    )}
                    {benchmark && (
                        <div className="text-xs text-muted-foreground">
                            Benchmark: <span className="font-medium text-foreground text-data">{benchmark}</span>
                        </div>
                    )}
                </div>
            )}

            {description && (
                <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{description}</p>
            )}
        </div>
    );
};

export default MetricCard;