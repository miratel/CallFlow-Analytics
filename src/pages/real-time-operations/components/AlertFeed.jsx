import { useState } from 'react';
import Icon from '../../../components/AppIcon';

const AlertFeed = ({ alerts, onAlertAction }) => {
    const [filter, setFilter] = useState('all');

    const severityConfig = {
        critical: {
            color: 'var(--color-error)',
            bgColor: 'bg-error/10',
            icon: 'alert-circle',
            label: 'Critical'
        },
        warning: {
            color: 'var(--color-warning)',
            bgColor: 'bg-warning/10',
            icon: 'alert-triangle',
            label: 'Warning'
        },
        info: {
            color: 'var(--color-primary)',
            bgColor: 'bg-primary/10',
            icon: 'info',
            label: 'Info'
        }
    };

    const filters = [
        { value: 'all', label: 'All Alerts', count: alerts?.length },
        { value: 'critical', label: 'Critical', count: alerts?.filter(a => a?.severity === 'critical')?.length },
        { value: 'warning', label: 'Warning', count: alerts?.filter(a => a?.severity === 'warning')?.length },
        { value: 'info', label: 'Info', count: alerts?.filter(a => a?.severity === 'info')?.length }
    ];

    const filteredAlerts = filter === 'all'
        ? alerts
        : alerts?.filter(alert => alert?.severity === filter);

    const getTimeAgo = (timestamp) => {
        const now = new Date();
        const alertTime = new Date(timestamp);
        const diff = Math.floor((now - alertTime) / 1000);

        if (diff < 60) return `${diff}s ago`;
        if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
        if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
        return `${Math.floor(diff / 86400)}d ago`;
    };

    return (
        <div className="bg-card rounded-lg shadow-elevation-2 p-4 md:p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-1">
                        Live Alerts
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        Real-time system notifications
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-error animate-pulse" />
                    <span className="text-xs font-medium text-error">
                        {alerts?.filter(a => a?.severity === 'critical')?.length} Critical
                    </span>
                </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
                {filters?.map((f) => (
                    <button
                        key={f?.value}
                        onClick={() => setFilter(f?.value)}
                        className={`
              flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium
              transition-smooth
              ${filter === f?.value
                                ? 'bg-primary text-primary-foreground shadow-elevation-1'
                                : 'bg-muted text-muted-foreground hover:text-foreground'
                            }
            `}
                    >
                        <span>{f?.label}</span>
                        <span className={`
              px-1.5 py-0.5 rounded-full text-xs font-data
              ${filter === f?.value ? 'bg-primary-foreground/20' : 'bg-background'}
            `}>
                            {f?.count}
                        </span>
                    </button>
                ))}
            </div>
            <div className="flex-1 overflow-y-auto space-y-3 min-h-0">
                {filteredAlerts?.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center py-8">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-3">
                            <Icon name="check-circle" size={32} color="var(--color-success)" />
                        </div>
                        <p className="text-sm font-medium text-foreground mb-1">
                            No {filter !== 'all' ? filter : ''} alerts
                        </p>
                        <p className="text-xs text-muted-foreground">
                            All systems operating normally
                        </p>
                    </div>
                ) : (
                    filteredAlerts?.map((alert) => {
                        const config = severityConfig?.[alert?.severity];
                        return (
                            <div
                                key={alert?.id}
                                className={`
                  ${config?.bgColor} rounded-lg p-3 border-l-4 transition-smooth
                  hover:shadow-elevation-1 cursor-pointer
                `}
                                style={{ borderLeftColor: config?.color }}
                            >
                                <div className="flex items-start gap-3">
                                    <div
                                        className="flex items-center justify-center w-8 h-8 rounded-md flex-shrink-0"
                                        style={{ backgroundColor: `${config?.color}20` }}
                                    >
                                        <Icon
                                            name={config?.icon}
                                            size={16}
                                            color={config?.color}
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2 mb-1">
                                            <h4 className="text-sm font-medium text-foreground line-clamp-2">
                                                {alert?.title}
                                            </h4>
                                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                                                {getTimeAgo(alert?.timestamp)}
                                            </span>
                                        </div>
                                        <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                                            {alert?.description}
                                        </p>
                                        {alert?.metrics && (
                                            <div className="flex flex-wrap gap-2 mb-2">
                                                {Object.entries(alert?.metrics)?.map(([key, value]) => (
                                                    <div
                                                        key={key}
                                                        className="flex items-center gap-1 px-2 py-1 bg-background rounded-md"
                                                    >
                                                        <span className="text-xs text-muted-foreground capitalize">
                                                            {key}:
                                                        </span>
                                                        <span className="text-xs font-data font-medium text-foreground">
                                                            {value}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                        {alert?.actions && (
                                            <div className="flex flex-wrap gap-2">
                                                {alert?.actions?.map((action, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={() => onAlertAction?.(alert?.id, action?.type)}
                                                        className="flex items-center gap-1 px-2 py-1 bg-background hover:bg-muted rounded-md text-xs font-medium text-foreground transition-smooth"
                                                    >
                                                        <Icon name={action?.icon} size={12} />
                                                        <span>{action?.label}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default AlertFeed;