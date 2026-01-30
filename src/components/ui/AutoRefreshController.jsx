import { useState, useEffect, useRef } from 'react';
import Icon from '../AppIcon';

const AutoRefreshController = ({ interval = 30, isActive = true, onChange }) => {
    const [showSettings, setShowSettings] = useState(false);
    const [countdown, setCountdown] = useState(interval);
    const [localInterval, setLocalInterval] = useState(interval);
    const [localActive, setLocalActive] = useState(isActive);
    const dropdownRef = useRef(null);
    const countdownRef = useRef(null);

    const intervalOptions = [
        { value: 5, label: '5 seconds' },
        { value: 15, label: '15 seconds' },
        { value: 30, label: '30 seconds' },
        { value: 60, label: '1 minute' }
    ];

    useEffect(() => {
        if (localActive) {
            countdownRef.current = setInterval(() => {
                setCountdown((prev) => {
                    if (prev <= 1) {
                        return localInterval;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            if (countdownRef?.current) {
                clearInterval(countdownRef?.current);
            }
            setCountdown(localInterval);
        }

        return () => {
            if (countdownRef?.current) {
                clearInterval(countdownRef?.current);
            }
        };
    }, [localActive, localInterval]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
                setShowSettings(false);
            }
        };

        if (showSettings) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showSettings]);

    const handleToggle = () => {
        const newActive = !localActive;
        setLocalActive(newActive);
        onChange(localInterval, newActive);
    };

    const handleIntervalChange = (newInterval) => {
        setLocalInterval(newInterval);
        setCountdown(newInterval);
        onChange(newInterval, localActive);
        setShowSettings(false);
    };

    const formatCountdown = () => {
        if (countdown < 60) {
            return `${countdown}s`;
        }
        const minutes = Math.floor(countdown / 60);
        const seconds = countdown % 60;
        return `${minutes}:${seconds?.toString()?.padStart(2, '0')}`;
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <div className="flex items-center gap-2">
                <button
                    onClick={handleToggle}
                    className={`
            flex items-center gap-2 px-3 py-2 rounded-md transition-smooth
            ${localActive
                            ? 'bg-success/10 text-success hover:bg-success/20' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        }
          `}
                    title={localActive ? 'Pause auto-refresh' : 'Resume auto-refresh'}
                >
                    <Icon
                        name={localActive ? 'pause-circle' : 'play-circle'}
                        size={16}
                        color={localActive ? 'var(--color-success)' : 'currentColor'}
                    />
                    {localActive && (
                        <span className="text-sm font-data font-medium">
                            {formatCountdown()}
                        </span>
                    )}
                </button>

                <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="flex items-center justify-center w-9 h-9 rounded-md bg-muted hover:bg-muted/80 transition-smooth"
                    title="Refresh settings"
                >
                    <Icon name="settings" size={16} />
                </button>
            </div>
            {showSettings && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-elevation-3 z-[200] overflow-hidden">
                    <div className="p-2">
                        <div className="px-3 py-2 text-xs font-medium text-muted-foreground">
                            Refresh Interval
                        </div>
                        {intervalOptions?.map((option) => (
                            <button
                                key={option?.value}
                                onClick={() => handleIntervalChange(option?.value)}
                                className={`
                  w-full flex items-center justify-between px-3 py-2 rounded-md
                  text-sm transition-smooth
                  ${localInterval === option?.value
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-popover-foreground hover:bg-muted'
                                    }
                `}
                            >
                                <span>{option?.label}</span>
                                {localInterval === option?.value && (
                                    <Icon name="check" size={16} />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AutoRefreshController;