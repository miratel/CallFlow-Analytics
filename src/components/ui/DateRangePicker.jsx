import { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';

const DateRangePicker = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedPreset, setSelectedPreset] = useState(value?.preset || 'today');
    const dropdownRef = useRef(null);

    const presets = [
        { value: 'today', label: 'Today', days: 0 },
        { value: 'week', label: 'This Week', days: 7 },
        { value: 'month', label: 'This Month', days: 30 },
        { value: 'quarter', label: 'This Quarter', days: 90 },
        { value: 'custom', label: 'Custom Range', days: null }
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const handlePresetSelect = (preset) => {
        setSelectedPreset(preset?.value);

        if (preset?.value !== 'custom') {
            const end = new Date();
            const start = new Date();

            if (preset?.days > 0) {
                start?.setDate(start?.getDate() - preset?.days);
            }

            onChange({
                start: start?.toISOString()?.split('T')?.[0],
                end: end?.toISOString()?.split('T')?.[0],
                preset: preset?.value
            });

            setIsOpen(false);
        }
    };

    const getDisplayText = () => {
        const preset = presets?.find(p => p?.value === selectedPreset);
        return preset?.label || 'Select Range';
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-md transition-smooth text-sm font-medium text-foreground"
            >
                <Icon name="calendar" size={16} />
                <span>{getDisplayText()}</span>
                <Icon
                    name={isOpen ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    className="ml-1"
                />
            </button>
            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-popover border border-border rounded-md shadow-elevation-3 z-[200] overflow-hidden">
                    <div className="p-2">
                        {presets?.map((preset) => (
                            <button
                                key={preset?.value}
                                onClick={() => handlePresetSelect(preset)}
                                className={`
                  w-full flex items-center justify-between px-3 py-2 rounded-md
                  text-sm transition-smooth
                  ${selectedPreset === preset?.value
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-popover-foreground hover:bg-muted'
                                    }
                `}
                            >
                                <span>{preset?.label}</span>
                                {selectedPreset === preset?.value && (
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

export default DateRangePicker;