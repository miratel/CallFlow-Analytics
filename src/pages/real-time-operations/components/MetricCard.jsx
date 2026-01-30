import { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const MetricCard = ({
    title,
    value,
    unit = '',
    trend,
    trendValue,
    icon,
    threshold,
    sparklineData = []
}) => {
    const [animatedValue, setAnimatedValue] = useState(0);

    useEffect(() => {
        const duration = 1000;
        const steps = 60;
        const increment = value / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
                setAnimatedValue(value);
                clearInterval(timer);
            } else {
                setAnimatedValue(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [value]);

    const getThresholdColor = () => {
        if (!threshold) return 'var(--color-primary)';

        if (threshold?.type === 'above') {
            return value >= threshold?.value ? 'var(--color-success)' : 'var(--color-error)';
        } else {
            return value <= threshold?.value ? 'var(--color-success)' : 'var(--color-error)';
        }
    };

    const getTrendColor = () => {
        if (!trend) return 'var(--color-muted-foreground)';
        return trend === 'up' ? 'var(--color-success)' : 'var(--color-error)';
    };

    const renderSparkline = () => {
        if (!sparklineData?.length) return null;

        const max = Math.max(...sparklineData);
        const min = Math.min(...sparklineData);
        const range = max - min || 1;
        const width = 100;
        const height = 24;

        const points = sparklineData?.map((val, idx) => {
            const x = (idx / (sparklineData?.length - 1)) * width;
            const y = height - ((val - min) / range) * height;
            return `${x},${y}`;
        })?.join(' ');

        return (
            <svg
                width={width}
                height={height}
                className="absolute bottom-2 right-2 opacity-20"
                viewBox={`0 0 ${width} ${height}`}
            >
                <polyline
                    points={points}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        );
    };

    return (
        <div className="relative bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 transition-smooth hover:shadow-elevation-3 overflow-hidden">
            <div className="flex items-start justify-between mb-3 md:mb-4">
                <div className="flex-1 min-w-0">
                    <p className="text-xs md:text-sm text-muted-foreground font-medium mb-1">
                        {title}
                    </p>
                    <div className="flex items-baseline gap-2">
                        <h3
                            className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-data"
                            style={{ color: getThresholdColor() }}
                        >
                            {animatedValue?.toLocaleString()}
                        </h3>
                        {unit && (
                            <span className="text-sm md:text-base text-muted-foreground font-medium">
                                {unit}
                            </span>
                        )}
                    </div>
                </div>
                <div
                    className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-md flex-shrink-0"
                    style={{ backgroundColor: `${getThresholdColor()}20` }}
                >
                    <Icon
                        name={icon}
                        size={20}
                        color={getThresholdColor()}
                    />
                </div>
            </div>
            {trend && (
                <div className="flex items-center gap-2">
                    <div
                        className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium"
                        style={{
                            backgroundColor: `${getTrendColor()}20`,
                            color: getTrendColor()
                        }}
                    >
                        <Icon
                            name={trend === 'up' ? 'trending-up' : 'trending-down'}
                            size={14}
                        />
                        <span>{trendValue}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">vs last hour</span>
                </div>
            )}
            {renderSparkline()}
        </div>
    );
};

export default MetricCard;