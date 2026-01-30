import Icon from '../../../components/AppIcon';

const PerformanceAlert = ({ alerts }) => {
    const getSeverityConfig = (severity) => {
        switch (severity) {
            case 'critical':
                return {
                    bgColor: 'bg-error/10',
                    textColor: 'text-error',
                    borderColor: 'border-error/20',
                    icon: 'alert-circle'
                };
            case 'warning':
                return {
                    bgColor: 'bg-warning/10',
                    textColor: 'text-warning',
                    borderColor: 'border-warning/20',
                    icon: 'alert-triangle'
                };
            case 'success':
                return {
                    bgColor: 'bg-success/10',
                    textColor: 'text-success',
                    borderColor: 'border-success/20',
                    icon: 'check-circle'
                };
            default:
                return {
                    bgColor: 'bg-muted',
                    textColor: 'text-muted-foreground',
                    borderColor: 'border-border',
                    icon: 'info'
                };
        }
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
            <div className="flex items-center gap-2 mb-4 md:mb-6">
                <Icon name="bell" size={20} color="var(--color-primary)" />
                <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
                    Performance Alerts
                </h2>
            </div>
            <div className="space-y-3 md:space-y-4">
                {alerts?.map((alert, index) => {
                    const config = getSeverityConfig(alert?.severity);
                    return (
                        <div
                            key={index}
                            className={`p-3 md:p-4 rounded-lg border ${config?.bgColor} ${config?.borderColor} transition-smooth hover:shadow-elevation-1`}
                        >
                            <div className="flex items-start gap-3">
                                <div className={`flex-shrink-0 mt-0.5`}>
                                    <Icon name={config?.icon} size={18} color={`var(--color-${alert?.severity})`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                        <h3 className={`text-sm md:text-base font-medium ${config?.textColor}`}>
                                            {alert?.title}
                                        </h3>
                                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                                            {alert?.time}
                                        </span>
                                    </div>
                                    <p className="text-xs md:text-sm text-muted-foreground mb-2">
                                        {alert?.description}
                                    </p>
                                    {alert?.metric && (
                                        <div className="flex items-center gap-4 text-xs">
                                            <div>
                                                <span className="text-muted-foreground">Current: </span>
                                                <span className="font-medium text-data text-foreground">{alert?.metric?.current}</span>
                                            </div>
                                            <div>
                                                <span className="text-muted-foreground">Target: </span>
                                                <span className="font-medium text-data text-foreground">{alert?.metric?.target}</span>
                                            </div>
                                            <div>
                                                <span className="text-muted-foreground">Variance: </span>
                                                <span className={`font-medium text-data ${config?.textColor}`}>
                                                    {alert?.metric?.variance}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PerformanceAlert;