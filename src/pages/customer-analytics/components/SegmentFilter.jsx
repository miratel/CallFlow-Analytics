import { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SegmentFilter = ({ segments, selectedSegments, onSegmentChange }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSegmentToggle = (segmentId) => {
        const newSegments = selectedSegments?.includes(segmentId)
            ? selectedSegments?.filter(id => id !== segmentId)
            : [...selectedSegments, segmentId];
        onSegmentChange(newSegments);
    };

    const handleSelectAll = () => {
        if (selectedSegments?.length === segments?.length) {
            onSegmentChange([]);
        } else {
            onSegmentChange(segments?.map(s => s?.id));
        }
    };

    return (
        <div className="bg-card rounded-lg p-4 shadow-elevation-2 border border-border">
            <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-2">
                    <Icon name="filter" size={18} color="var(--color-primary)" />
                    <span className="text-sm font-medium text-foreground">Customer Segments</span>
                    <span className="text-xs text-muted-foreground">
                        ({selectedSegments?.length} selected)
                    </span>
                </div>
                <Icon
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={18}
                    className="text-muted-foreground"
                />
            </div>
            {isExpanded && (
                <div className="mt-4 space-y-2">
                    <button
                        onClick={handleSelectAll}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-md bg-muted hover:bg-muted/80 transition-smooth text-sm"
                    >
                        <span className="text-foreground">
                            {selectedSegments?.length === segments?.length ? 'Deselect All' : 'Select All'}
                        </span>
                        <Icon
                            name={selectedSegments?.length === segments?.length ? 'check-square' : 'square'}
                            size={16}
                        />
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {segments?.map((segment) => {
                            const isSelected = selectedSegments?.includes(segment?.id);
                            return (
                                <button
                                    key={segment?.id}
                                    onClick={() => handleSegmentToggle(segment?.id)}
                                    className={`
                    flex items-center justify-between px-3 py-2 rounded-md transition-smooth text-sm
                    ${isSelected
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-muted text-foreground hover:bg-muted/80'
                                        }
                  `}
                                >
                                    <div className="flex items-center gap-2">
                                        <Icon
                                            name={isSelected ? 'check-circle' : 'circle'}
                                            size={16}
                                        />
                                        <span>{segment?.name}</span>
                                    </div>
                                    <span className="text-xs opacity-80">
                                        {segment?.count?.toLocaleString()}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SegmentFilter;