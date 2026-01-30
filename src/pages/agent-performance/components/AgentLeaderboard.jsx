import { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const AgentLeaderboard = ({ agents }) => {
    const [sortConfig, setSortConfig] = useState({ key: 'productivityScore', direction: 'desc' });
    const [expandedAgent, setExpandedAgent] = useState(null);

    const sortedAgents = [...agents]?.sort((a, b) => {
        if (sortConfig?.direction === 'asc') {
            return a?.[sortConfig?.key] > b?.[sortConfig?.key] ? 1 : -1;
        }
        return a?.[sortConfig?.key] < b?.[sortConfig?.key] ? 1 : -1;
    });

    const handleSort = (key) => {
        setSortConfig({
            key,
            direction: sortConfig?.key === key && sortConfig?.direction === 'desc' ? 'asc' : 'desc'
        });
    };

    const getScoreColor = (score) => {
        if (score >= 90) return 'text-success';
        if (score >= 75) return 'text-primary';
        if (score >= 60) return 'text-warning';
        return 'text-error';
    };

    const getScoreBg = (score) => {
        if (score >= 90) return 'bg-success/10';
        if (score >= 75) return 'bg-primary/10';
        if (score >= 60) return 'bg-warning/10';
        return 'bg-error/10';
    };

    const SortIcon = ({ columnKey }) => {
        if (sortConfig?.key !== columnKey) {
            return <Icon name="chevrons-up-down" size={14} className="opacity-40" />;
        }
        return (
            <Icon
                name={sortConfig?.direction === 'asc' ? 'chevron-up' : 'chevron-down'}
                size={14}
                color="var(--color-primary)"
            />
        );
    };

    return (
        <div className="bg-card rounded-lg shadow-elevation-2 overflow-hidden">
            <div className="p-4 md:p-6 border-b border-border">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-1">
                            Agent Leaderboard
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            Comprehensive performance metrics for all team members
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-2 px-3 py-2 bg-muted hover:bg-muted/80 rounded-md transition-smooth text-sm font-medium text-foreground">
                            <Icon name="download" size={16} />
                            <span className="hidden md:inline">Export</span>
                        </button>
                        <button className="flex items-center gap-2 px-3 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md transition-smooth text-sm font-medium">
                            <Icon name="filter" size={16} />
                            <span className="hidden md:inline">Filters</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-muted/50">
                        <tr>
                            <th className="px-4 py-3 text-left">
                                <button
                                    onClick={() => handleSort('rank')}
                                    className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth"
                                >
                                    Rank
                                    <SortIcon columnKey="rank" />
                                </button>
                            </th>
                            <th className="px-4 py-3 text-left">
                                <span className="text-xs font-medium text-muted-foreground">Agent</span>
                            </th>
                            <th className="px-4 py-3 text-left">
                                <button
                                    onClick={() => handleSort('productivityScore')}
                                    className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth"
                                >
                                    Productivity
                                    <SortIcon columnKey="productivityScore" />
                                </button>
                            </th>
                            <th className="px-4 py-3 text-left">
                                <button
                                    onClick={() => handleSort('qualityScore')}
                                    className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth"
                                >
                                    Quality
                                    <SortIcon columnKey="qualityScore" />
                                </button>
                            </th>
                            <th className="px-4 py-3 text-left">
                                <button
                                    onClick={() => handleSort('utilization')}
                                    className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth"
                                >
                                    Utilization
                                    <SortIcon columnKey="utilization" />
                                </button>
                            </th>
                            <th className="px-4 py-3 text-left">
                                <button
                                    onClick={() => handleSort('totalCalls')}
                                    className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth"
                                >
                                    Calls
                                    <SortIcon columnKey="totalCalls" />
                                </button>
                            </th>
                            <th className="px-4 py-3 text-left">
                                <button
                                    onClick={() => handleSort('avgHandleTime')}
                                    className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-smooth"
                                >
                                    Avg Time
                                    <SortIcon columnKey="avgHandleTime" />
                                </button>
                            </th>
                            <th className="px-4 py-3 text-center">
                                <span className="text-xs font-medium text-muted-foreground">Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {sortedAgents?.map((agent) => (
                            <>
                                <tr
                                    key={agent?.id}
                                    className="hover:bg-muted/30 transition-smooth cursor-pointer"
                                    onClick={() => setExpandedAgent(expandedAgent === agent?.id ? null : agent?.id)}
                                >
                                    <td className="px-4 py-3">
                                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-sm font-bold text-primary">
                                            {agent?.rank}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            <Image
                                                src={agent?.avatar}
                                                alt={agent?.avatarAlt}
                                                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                                            />
                                            <div className="min-w-0">
                                                <p className="text-sm font-medium text-foreground truncate">{agent?.name}</p>
                                                <p className="text-xs text-muted-foreground truncate">{agent?.team}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-md ${getScoreBg(agent?.productivityScore)}`}>
                                            <span className={`text-sm font-data font-bold ${getScoreColor(agent?.productivityScore)}`}>
                                                {agent?.productivityScore}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-md ${getScoreBg(agent?.qualityScore)}`}>
                                            <span className={`text-sm font-data font-bold ${getScoreColor(agent?.qualityScore)}`}>
                                                {agent?.qualityScore}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary rounded-full transition-smooth"
                                                    style={{ width: `${agent?.utilization}%` }}
                                                />
                                            </div>
                                            <span className="text-sm font-data text-foreground whitespace-nowrap">
                                                {agent?.utilization}%
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className="text-sm font-data text-foreground">{agent?.totalCalls}</span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className="text-sm font-data text-foreground">{agent?.avgHandleTime}m</span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                className="p-2 hover:bg-muted rounded-md transition-smooth"
                                                title="View details"
                                            >
                                                <Icon name="eye" size={16} color="var(--color-muted-foreground)" />
                                            </button>
                                            <button
                                                className="p-2 hover:bg-muted rounded-md transition-smooth"
                                                title="Coaching notes"
                                            >
                                                <Icon name="message-square" size={16} color="var(--color-muted-foreground)" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                {expandedAgent === agent?.id && (
                                    <tr>
                                        <td colSpan="8" className="px-4 py-4 bg-muted/20">
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                <div className="space-y-2">
                                                    <p className="text-xs font-medium text-muted-foreground">Recent Performance</p>
                                                    <div className="flex items-center gap-2">
                                                        <Icon name="phone" size={14} color="var(--color-primary)" />
                                                        <span className="text-sm text-foreground">Last call: {agent?.lastCallTime}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Icon name="clock" size={14} color="var(--color-primary)" />
                                                        <span className="text-sm text-foreground">Status: {agent?.status}</span>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <p className="text-xs font-medium text-muted-foreground">Key Metrics</p>
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-muted-foreground">First Call Resolution:</span>
                                                        <span className="text-sm font-data text-foreground">{agent?.fcr}%</span>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-muted-foreground">Customer Satisfaction:</span>
                                                        <span className="text-sm font-data text-foreground">{agent?.csat}/5</span>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <p className="text-xs font-medium text-muted-foreground">Coaching Notes</p>
                                                    <p className="text-sm text-foreground">{agent?.coachingNote}</p>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="p-4 border-t border-border flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                    Showing {sortedAgents?.length} agents
                </p>
                <div className="flex items-center gap-2">
                    <button className="px-3 py-2 bg-muted hover:bg-muted/80 rounded-md transition-smooth text-sm font-medium text-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                        Previous
                    </button>
                    <button className="px-3 py-2 bg-muted hover:bg-muted/80 rounded-md transition-smooth text-sm font-medium text-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AgentLeaderboard;