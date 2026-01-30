import Icon from '../../../components/AppIcon';

const StrategicRecommendation = ({ recommendations }) => {
    const getPriorityConfig = (priority) => {
        switch (priority) {
            case 'high':
                return {
                    bgColor: 'bg-error/10',
                    textColor: 'text-error',
                    label: 'High Priority'
                };
            case 'medium':
                return {
                    bgColor: 'bg-warning/10',
                    textColor: 'text-warning',
                    label: 'Medium Priority'
                };
            case 'low':
                return {
                    bgColor: 'bg-success/10',
                    textColor: 'text-success',
                    label: 'Low Priority'
                };
            default:
                return {
                    bgColor: 'bg-muted',
                    textColor: 'text-muted-foreground',
                    label: 'Standard'
                };
        }
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
            <div className="flex items-center gap-2 mb-4 md:mb-6">
                <Icon name="lightbulb" size={20} color="var(--color-primary)" />
                <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
                    Strategic Recommendations
                </h2>
            </div>
            <div className="space-y-3 md:space-y-4">
                {recommendations?.map((rec, index) => {
                    const config = getPriorityConfig(rec?.priority);
                    return (
                        <div
                            key={index}
                            className="p-3 md:p-4 rounded-lg border border-border bg-muted/30 transition-smooth hover:bg-muted/50 hover:shadow-elevation-1"
                        >
                            <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 mt-1">
                                    <Icon name={rec?.icon} size={18} color="var(--color-primary)" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <h3 className="text-sm md:text-base font-medium text-foreground">
                                            {rec?.title}
                                        </h3>
                                        <span className={`px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap ${config?.bgColor} ${config?.textColor}`}>
                                            {config?.label}
                                        </span>
                                    </div>
                                    <p className="text-xs md:text-sm text-muted-foreground mb-3">
                                        {rec?.description}
                                    </p>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-xs">
                                            <Icon name="target" size={14} color="var(--color-success)" />
                                            <span className="text-muted-foreground">Expected Impact:</span>
                                            <span className="font-medium text-success">{rec?.expectedImpact}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs">
                                            <Icon name="clock" size={14} color="var(--color-primary)" />
                                            <span className="text-muted-foreground">Timeline:</span>
                                            <span className="font-medium text-foreground">{rec?.timeline}</span>
                                        </div>
                                        {rec?.resources && (
                                            <div className="flex items-center gap-2 text-xs">
                                                <Icon name="users" size={14} color="var(--color-secondary)" />
                                                <span className="text-muted-foreground">Resources:</span>
                                                <span className="font-medium text-foreground">{rec?.resources}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default StrategicRecommendation;