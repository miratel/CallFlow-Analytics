import { useState } from 'react';
import Icon from '../../../components/AppIcon';

const GeographicHeatMap = ({ data }) => {
    const [selectedRegion, setSelectedRegion] = useState(null);

    const getSatisfactionColor = (score) => {
        if (score >= 85) return 'var(--color-success)';
        if (score >= 70) return 'var(--color-warning)';
        return 'var(--color-error)';
    };

    const getSatisfactionLabel = (score) => {
        if (score >= 85) return 'Excellent';
        if (score >= 70) return 'Good';
        return 'Needs Improvement';
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
            <div className="mb-4 md:mb-6">
                <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-1">
                    Regional Satisfaction Analysis
                </h3>
                <p className="text-sm text-muted-foreground">
                    Geographic performance patterns with drill-down capabilities
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                {data?.map((region) => {
                    const isSelected = selectedRegion === region?.id;
                    const satisfactionColor = getSatisfactionColor(region?.satisfaction);

                    return (
                        <div
                            key={region?.id}
                            className={`
                p-4 rounded-lg border-2 cursor-pointer transition-smooth
                ${isSelected
                                    ? 'border-primary bg-primary/5 shadow-elevation-2'
                                    : 'border-border bg-card hover:border-primary/50 hover:shadow-elevation-1'
                                }
              `}
                            onClick={() => setSelectedRegion(isSelected ? null : region?.id)}
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                    <h4 className="text-base font-heading font-semibold text-foreground mb-1">
                                        {region?.name}
                                    </h4>
                                    <p className="text-xs text-muted-foreground">{region?.state}</p>
                                </div>
                                <div
                                    className="flex items-center justify-center w-10 h-10 rounded-md"
                                    style={{ backgroundColor: `${satisfactionColor}20` }}
                                >
                                    <Icon name="map-pin" size={18} color={satisfactionColor} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-muted-foreground">Satisfaction</span>
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="text-sm font-medium text-data"
                                            style={{ color: satisfactionColor }}
                                        >
                                            {region?.satisfaction}%
                                        </span>
                                        <span
                                            className="text-xs px-2 py-0.5 rounded-full"
                                            style={{
                                                backgroundColor: `${satisfactionColor}20`,
                                                color: satisfactionColor
                                            }}
                                        >
                                            {getSatisfactionLabel(region?.satisfaction)}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-muted-foreground">Total Calls</span>
                                    <span className="text-sm font-medium text-data text-foreground">
                                        {region?.totalCalls?.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-muted-foreground">Avg Resolution</span>
                                    <span className="text-sm font-medium text-data text-foreground">
                                        {region?.avgResolution}
                                    </span>
                                </div>
                            </div>
                            {isSelected && (
                                <div className="mt-4 pt-4 border-t border-border space-y-2">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-muted-foreground">NPS Score</span>
                                        <span className="font-medium text-data text-foreground">{region?.nps}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-muted-foreground">Callback Rate</span>
                                        <span className="font-medium text-data text-foreground">{region?.callbackRate}%</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-muted-foreground">Peak Hours</span>
                                        <span className="font-medium text-data text-foreground">{region?.peakHours}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            <div className="mt-6 pt-4 border-t border-border">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-success)' }} />
                            <span className="text-xs text-muted-foreground">Excellent (85%+)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-warning)' }} />
                            <span className="text-xs text-muted-foreground">Good (70-84%)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--color-error)' }} />
                            <span className="text-xs text-muted-foreground">Needs Improvement (&lt;70%)</span>
                        </div>
                    </div>
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-medium transition-smooth hover:bg-primary/90">
                        <Icon name="download" size={14} />
                        Export Report
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GeographicHeatMap;