import { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CustomerJourneyFunnel = ({ data }) => {
    const [selectedStage, setSelectedStage] = useState(null);

    const maxValue = Math.max(...data?.map(item => item?.count));

    const getStageColor = (index) => {
        const colors = [
            'var(--color-primary)',
            'var(--color-secondary)',
            'var(--color-accent)',
            'var(--color-success)',
            'var(--color-warning)'
        ];
        return colors?.[index % colors?.length];
    };

    const calculateDropoff = (current, previous) => {
        if (!previous) return null;
        const dropoff = ((previous - current) / previous * 100)?.toFixed(1);
        return dropoff;
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
            <div className="mb-4 md:mb-6">
                <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-1">
                    Customer Journey Funnel
                </h3>
                <p className="text-sm text-muted-foreground">
                    Touchpoint progression with interaction analysis
                </p>
            </div>
            <div className="space-y-3 md:space-y-4">
                {data?.map((stage, index) => {
                    const widthPercentage = (stage?.count / maxValue) * 100;
                    const dropoff = index > 0 ? calculateDropoff(stage?.count, data?.[index - 1]?.count) : null;
                    const isSelected = selectedStage === index;

                    return (
                        <div key={index}>
                            <div
                                className="cursor-pointer transition-smooth"
                                onClick={() => setSelectedStage(isSelected ? null : index)}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-medium text-foreground">{stage?.stage}</span>
                                        {dropoff && (
                                            <span className="text-xs text-error flex items-center gap-1">
                                                <Icon name="trending-down" size={12} />
                                                {dropoff}% dropoff
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-medium text-data text-foreground">
                                            {stage?.count?.toLocaleString()}
                                        </span>
                                        <Icon
                                            name={isSelected ? 'chevron-up' : 'chevron-down'}
                                            size={16}
                                            className="text-muted-foreground"
                                        />
                                    </div>
                                </div>

                                <div className="relative h-12 md:h-14 bg-muted rounded-md overflow-hidden">
                                    <div
                                        className="absolute inset-y-0 left-0 rounded-md transition-all duration-500 flex items-center justify-between px-4"
                                        style={{
                                            width: `${widthPercentage}%`,
                                            backgroundColor: getStageColor(index),
                                            minWidth: '120px'
                                        }}
                                    >
                                        <span className="text-sm font-medium text-white">
                                            {((stage?.count / data?.[0]?.count) * 100)?.toFixed(1)}%
                                        </span>
                                        <Icon name="arrow-right" size={16} color="white" />
                                    </div>
                                </div>
                            </div>
                            {isSelected && (
                                <div className="mt-3 p-4 bg-muted/50 rounded-md border border-border">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <p className="text-xs text-muted-foreground mb-1">Avg Duration</p>
                                            <p className="text-sm font-medium text-data text-foreground">{stage?.avgDuration}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground mb-1">Success Rate</p>
                                            <p className="text-sm font-medium text-data text-foreground">{stage?.successRate}%</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground mb-1">Common Issues</p>
                                            <p className="text-sm font-medium text-data text-foreground">{stage?.commonIssue}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            <div className="mt-6 pt-4 border-t border-border">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Overall Conversion Rate</span>
                    <span className="font-semibold text-data text-success">
                        {((data?.[data?.length - 1]?.count / data?.[0]?.count) * 100)?.toFixed(1)}%
                    </span>
                </div>
            </div>
        </div>
    );
};

export default CustomerJourneyFunnel;