import { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const ConnectionStatus = ({ status = 'connected' }) => {
    const [lastUpdate, setLastUpdate] = useState(new Date());
    const [showTooltip, setShowTooltip] = useState(false);

    useEffect(() => {
        if (status === 'connected') {
            const interval = setInterval(() => {
                setLastUpdate(new Date());
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [status]);

    const getStatusConfig = () => {
        switch (status) {
            case 'connected':
                return {
                    color: 'var(--color-success)',
                    bgColor: 'bg-success/10',
                    text: 'Connected',
                    icon: 'wifi'
                };
            case 'connecting':
                return {
                    color: 'var(--color-warning)',
                    bgColor: 'bg-warning/10',
                    text: 'Connecting',
                    icon: 'wifi-off'
                };
            case 'disconnected':
                return {
                    color: 'var(--color-error)',
                    bgColor: 'bg-error/10',
                    text: 'Disconnected',
                    icon: 'wifi-off'
                };
            default:
                return {
                    color: 'var(--color-muted-foreground)',
                    bgColor: 'bg-muted',
                    text: 'Unknown',
                    icon: 'help-circle'
                };
        }
    };

    const config = getStatusConfig();

    const formatLastUpdate = () => {
        const now = new Date();
        const diff = Math.floor((now - lastUpdate) / 1000);
        if (diff < 60) return `${diff}s ago`;
        if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
        return `${Math.floor(diff / 3600)}h ago`;
    };

    return (
        <div
            className="relative"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
        >
            <div className={`flex items-center gap-2 px-3 py-2 rounded-md ${config?.bgColor} transition-smooth cursor-pointer`}>
                <div className="relative">
                    <Icon name={config?.icon} size={16} color={config?.color} />
                    {status === 'connected' && (
                        <div
                            className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-success animate-pulse"
                            style={{ boxShadow: '0 0 4px var(--color-success)' }}
                        />
                    )}
                </div>
                <span className="text-sm font-medium text-caption" style={{ color: config?.color }}>
                    {config?.text}
                </span>
            </div>
            {showTooltip && (
                <div className="absolute top-full right-0 mt-2 w-64 p-3 bg-popover border border-border rounded-md shadow-elevation-3 z-[200]">
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-popover-foreground">Connection Status</span>
                            <span className="text-xs text-caption" style={{ color: config?.color }}>
                                {config?.text}
                            </span>
                        </div>
                        <div className="pt-2 border-t border-border">
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-muted-foreground">Last Update</span>
                                <span className="text-data text-foreground">{formatLastUpdate()}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs mt-1">
                                <span className="text-muted-foreground">Quality</span>
                                <span className="text-data text-foreground">
                                    {status === 'connected' ? 'Excellent' : 'N/A'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ConnectionStatus;