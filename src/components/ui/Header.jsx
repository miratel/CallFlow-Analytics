import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import ConnectionStatus from './ConnectionStatus';
import DateRangePicker from './DateRangePicker';
import AutoRefreshController from './AutoRefreshController';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [dateRange, setDateRange] = useState({ start: null, end: null, preset: 'today' });
    const [refreshInterval, setRefreshInterval] = useState(30);
    const [isRefreshActive, setIsRefreshActive] = useState(true);
    const [connectionStatus, setConnectionStatus] = useState('connected');

    const navigationItems = [
        {
            label: 'Operations',
            path: '/real-time-operations',
            icon: 'activity',
            tooltip: 'Real-time call center monitoring'
        },
        {
            label: 'Agents',
            path: '/agent-performance',
            icon: 'users',
            tooltip: 'Agent performance analysis'
        },
        {
            label: 'Customers',
            path: '/customer-analytics',
            icon: 'user-check',
            tooltip: 'Customer analytics and insights'
        },
        {
            label: 'Executive',
            path: '/executive-summary',
            icon: 'bar-chart-2',
            tooltip: 'Executive dashboard overview'
        }
    ];

    const handleNavigate = (path) => {
        navigate(path);
    };

    const handleDateRangeChange = (range) => {
        setDateRange(range);
    };

    const handleRefreshChange = (interval, active) => {
        setRefreshInterval(interval);
        setIsRefreshActive(active);
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-[100] bg-card shadow-elevation-2">
            <div className="flex items-center h-16 px-6">
                <div
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => navigate('/real-time-operations')}
                >
                    <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-md transition-smooth hover:bg-primary/20">
                        <Icon name="phone-call" size={24} color="var(--color-primary)" />
                    </div>
                    <span className="text-xl font-heading font-semibold text-foreground">
                        CallFlow Analytics
                    </span>
                </div>

                <div className="flex items-center gap-2 ml-8">
                    <DateRangePicker
                        value={dateRange}
                        onChange={handleDateRangeChange}
                    />
                </div>

                <nav className="flex items-center gap-2 ml-auto mr-6">
                    {navigationItems?.map((item) => {
                        const isActive = location?.pathname === item?.path;
                        return (
                            <button
                                key={item?.path}
                                onClick={() => handleNavigate(item?.path)}
                                className={`
                  relative flex items-center gap-2 px-4 py-2 rounded-md
                  text-sm font-medium transition-smooth
                  ${isActive
                                        ? 'bg-primary text-primary-foreground shadow-elevation-1'
                                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                    }
                `}
                                title={item?.tooltip}
                            >
                                <Icon name={item?.icon} size={18} />
                                <span>{item?.label}</span>
                                {isActive && (
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-t-full" />
                                )}
                            </button>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-4">
                    <AutoRefreshController
                        interval={refreshInterval}
                        isActive={isRefreshActive}
                        onChange={handleRefreshChange}
                    />
                    <ConnectionStatus status={connectionStatus} />
                </div>
            </div>
        </header>
    );
};

export default Header;