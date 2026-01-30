import { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const FilterPanel = ({ onFilterChange }) => {
    const [selectedTeam, setSelectedTeam] = useState('all');
    const [selectedPeriod, setSelectedPeriod] = useState('daily');
    const [selectedGroup, setSelectedGroup] = useState('all');
    const [comparisonMode, setComparisonMode] = useState(false);

    const teamOptions = [
        { value: 'all', label: 'All Teams' },
        { value: 'sales', label: 'Sales Team' },
        { value: 'support', label: 'Support Team' },
        { value: 'technical', label: 'Technical Team' },
        { value: 'billing', label: 'Billing Team' }
    ];

    const periodOptions = [
        { value: 'daily', label: 'Daily' },
        { value: 'weekly', label: 'Weekly' },
        { value: 'monthly', label: 'Monthly' },
        { value: 'quarterly', label: 'Quarterly' }
    ];

    const groupOptions = [
        { value: 'all', label: 'All Groups' },
        { value: 'senior', label: 'Senior Agents' },
        { value: 'junior', label: 'Junior Agents' },
        { value: 'trainee', label: 'Trainees' }
    ];

    const handleApplyFilters = () => {
        onFilterChange({
            team: selectedTeam,
            period: selectedPeriod,
            group: selectedGroup,
            comparison: comparisonMode
        });
    };

    const handleResetFilters = () => {
        setSelectedTeam('all');
        setSelectedPeriod('daily');
        setSelectedGroup('all');
        setComparisonMode(false);
        onFilterChange({
            team: 'all',
            period: 'daily',
            group: 'all',
            comparison: false
        });
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
                    Filters & Settings
                </h3>
                <Icon name="sliders" size={20} color="var(--color-primary)" />
            </div>
            <div className="space-y-4">
                <Select
                    label="Team"
                    options={teamOptions}
                    value={selectedTeam}
                    onChange={setSelectedTeam}
                />

                <Select
                    label="Performance Period"
                    options={periodOptions}
                    value={selectedPeriod}
                    onChange={setSelectedPeriod}
                />

                <Select
                    label="Agent Group"
                    options={groupOptions}
                    value={selectedGroup}
                    onChange={setSelectedGroup}
                />

                <div className="pt-4 border-t border-border">
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={comparisonMode}
                            onChange={(e) => setComparisonMode(e?.target?.checked)}
                            className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                        />
                        <div>
                            <span className="text-sm font-medium text-foreground">Comparison Mode</span>
                            <p className="text-xs text-muted-foreground">Compare with previous period</p>
                        </div>
                    </label>
                </div>

                <div className="pt-4 space-y-2">
                    <button
                        onClick={handleApplyFilters}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md transition-smooth text-sm font-medium"
                    >
                        <Icon name="check" size={16} />
                        <span>Apply Filters</span>
                    </button>
                    <button
                        onClick={handleResetFilters}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-md transition-smooth text-sm font-medium"
                    >
                        <Icon name="rotate-ccw" size={16} />
                        <span>Reset All</span>
                    </button>
                </div>

                <div className="pt-4 border-t border-border">
                    <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-md transition-smooth text-sm font-medium">
                        <Icon name="bookmark" size={16} />
                        <span>Save Filter Preset</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterPanel;