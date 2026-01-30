import Icon from '../../../components/AppIcon';

const KPICard = ({
    title,
    value,
    unit = '',
    trend,
    trendValue,
    target,
    targetAchieved,
    icon,
    iconColor = 'var(--color-primary)',
    description
}) => {
    const getTrendIcon = () => {
        if (trend === 'up') return 'trending-up';
        if (trend === 'down') return 'trending-down';
        return 'minus';
    };

    const getTrendColor = () => {
        if (trend === 'up') return 'var(--color-success)';
        if (trend === 'down') return 'var(--color-error)';
        return 'var(--color-muted-foreground)';
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border transition-smooth hover:shadow-elevation-3">
            <div className="flex items-start justify-between mb-3 md:mb-4">
                <div className="flex items-center gap-2 md:gap-3">
                    <div
                        className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-md transition-smooth"
                        style={{ backgroundColor: `${iconColor}15` }}
                    >
                        <Icon name={icon} size={20} color={iconColor} className="md:w-6 md:h-6" />
                    </div>
                    <div>
                        <h3 className="text-xs md:text-sm font-medium text-muted-foreground">{title}</h3>
                        {description && (
                            <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
                        )}
                    </div>
                </div>
                {targetAchieved !== undefined && (
                    <div className={`px-2 py-1 rounded-md text-xs font-medium ${targetAchieved
                            ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                        }`}>
                        {targetAchieved ? 'On Target' : 'Below Target'}
                    </div>
                )}
            </div>

            <div className="space-y-2 md:space-y-3">
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
                        {value}
                    </span>
                    {unit && (
                        <span className="text-base md:text-lg text-muted-foreground">{unit}</span>
                    )}
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Icon
                            name={getTrendIcon()}
                            size={16}
                            color={getTrendColor()}
                            className="md:w-5 md:h-5"
                        />
                        <span
                            className="text-sm md:text-base font-medium font-data"
                            style={{ color: getTrendColor() }}
                        >
                            {trendValue}
                        </span>
                        <span className="text-xs md:text-sm text-muted-foreground">vs last period</span>
                    </div>
                    {target && (
                        <div className="text-xs md:text-sm text-muted-foreground">
                            Target: <span className="font-medium text-foreground">{target}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default KPICard;