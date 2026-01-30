import { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const AgentStatusGrid = ({ agents, onAgentAction }) => {
    const [sortBy, setSortBy] = useState('status');
    const [viewMode, setViewMode] = useState('grid');

    const statusConfig = {
        available: {
            color: 'var(--color-success)',
            bgColor: 'bg-success/10',
            icon: 'check-circle',
            label: 'Available'
        },
        busy: {
            color: 'var(--color-warning)',
            bgColor: 'bg-warning/10',
            icon: 'phone',
            label: 'On Call'
        },
        break: {
            color: 'var(--color-primary)',
            bgColor: 'bg-primary/10',
            icon: 'coffee',
            label: 'On Break'
        },
        offline: {
            color: 'var(--color-muted-foreground)',
            bgColor: 'bg-muted',
            icon: 'x-circle',
            label: 'Offline'
        }
    };

    const sortOptions = [
        { value: 'status', label: 'Status', icon: 'activity' },
        { value: 'calls', label: 'Call Count', icon: 'phone' },
        { value: 'duration', label: 'Avg Duration', icon: 'clock' },
        { value: 'name', label: 'Name', icon: 'user' }
    ];

    const sortedAgents = [...agents]?.sort((a, b) => {
        switch (sortBy) {
            case 'status':
                const statusOrder = { available: 0, busy: 1, break: 2, offline: 3 };
                return statusOrder?.[a?.status] - statusOrder?.[b?.status];
            case 'calls':
                return b?.callsHandled - a?.callsHandled;
            case 'duration':
                return b?.avgDuration - a?.avgDuration;
            case 'name':
                return a?.name?.localeCompare(b?.name);
            default:
                return 0;
        }
    });

    const formatDuration = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
    };

    const AgentCard = ({ agent }) => {
        const config = statusConfig?.[agent?.status];

        return (
            <div className="bg-card rounded-lg p-4 shadow-elevation-2 transition-smooth hover:shadow-elevation-3">
                <div className="flex items-start gap-3 mb-3">
                    <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 rounded-full overflow-hidden">
                            <Image
                                src={agent?.avatar}
                                alt={agent?.avatarAlt}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div
                            className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card"
                            style={{ backgroundColor: config?.color }}
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-foreground truncate mb-1">
                            {agent?.name}
                        </h4>
                        <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md ${config?.bgColor}`}>
                            <Icon name={config?.icon} size={12} color={config?.color} />
                            <span className="text-xs font-medium" style={{ color: config?.color }}>
                                {config?.label}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3">
                    <div className="bg-muted rounded-md p-2">
                        <div className="flex items-center gap-1 mb-1">
                            <Icon name="phone" size={12} color="var(--color-muted-foreground)" />
                            <span className="text-xs text-muted-foreground">Calls</span>
                        </div>
                        <p className="text-lg font-data font-semibold text-foreground">
                            {agent?.callsHandled}
                        </p>
                    </div>
                    <div className="bg-muted rounded-md p-2">
                        <div className="flex items-center gap-1 mb-1">
                            <Icon name="clock" size={12} color="var(--color-muted-foreground)" />
                            <span className="text-xs text-muted-foreground">Avg Time</span>
                        </div>
                        <p className="text-lg font-data font-semibold text-foreground">
                            {formatDuration(agent?.avgDuration)}
                        </p>
                    </div>
                </div>
                {agent?.currentCall && (
                    <div className="bg-warning/10 rounded-md p-2 mb-3">
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-medium text-warning">Current Call</span>
                            <span className="text-xs font-data text-warning">
                                {formatDuration(agent?.currentCall?.duration)}
                            </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                            {agent?.currentCall?.customer}
                        </p>
                    </div>
                )}
                <div className="flex gap-2">
                    <button
                        onClick={() => onAgentAction?.(agent?.id, 'view')}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-muted hover:bg-muted/80 rounded-md text-xs font-medium text-foreground transition-smooth"
                    >
                        <Icon name="eye" size={14} />
                        <span>View</span>
                    </button>
                    <button
                        onClick={() => onAgentAction?.(agent?.id, 'message')}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md text-xs font-medium transition-smooth"
                    >
                        <Icon name="message-circle" size={14} />
                        <span>Message</span>
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="bg-card rounded-lg shadow-elevation-2 p-4 md:p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                <div>
                    <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-1">
                        Agent Status
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        Real-time agent availability and performance
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1 bg-muted rounded-md p-1">
                        {sortOptions?.map((option) => (
                            <button
                                key={option?.value}
                                onClick={() => setSortBy(option?.value)}
                                className={`
                  flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium
                  transition-smooth whitespace-nowrap
                  ${sortBy === option?.value
                                        ? 'bg-primary text-primary-foreground shadow-elevation-1'
                                        : 'text-muted-foreground hover:text-foreground'
                                    }
                `}
                            >
                                <Icon name={option?.icon} size={14} />
                                <span className="hidden sm:inline">{option?.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-1 bg-muted rounded-md p-1">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`
                p-2 rounded-md transition-smooth
                ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                                }
              `}
                        >
                            <Icon name="grid-3x3" size={16} />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`
                p-2 rounded-md transition-smooth
                ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                                }
              `}
                        >
                            <Icon name="list" size={16} />
                        </button>
                    </div>
                </div>
            </div>
            <div className={`
        grid gap-4
        ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'
                }
      `}>
                {sortedAgents?.map((agent) => (
                    <AgentCard key={agent?.id} agent={agent} />
                ))}
            </div>
        </div>
    );
};

export default AgentStatusGrid;