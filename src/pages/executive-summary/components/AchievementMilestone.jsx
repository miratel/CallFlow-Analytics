import Icon from '../../../components/AppIcon';

const AchievementMilestone = ({ milestones }) => {
    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
            <div className="flex items-center gap-2 mb-4 md:mb-6">
                <Icon name="trophy" size={20} color="var(--color-accent)" />
                <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
                    Achievement Milestones
                </h2>
            </div>
            <div className="space-y-4">
                {milestones?.map((milestone, index) => (
                    <div
                        key={index}
                        className="relative pl-8 pb-4 last:pb-0"
                    >
                        {index !== milestones?.length - 1 && (
                            <div className="absolute left-3 top-8 bottom-0 w-0.5 bg-border" />
                        )}

                        <div
                            className="absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: milestone?.achieved ? 'var(--color-success)' : 'var(--color-muted)' }}
                        >
                            <Icon
                                name={milestone?.achieved ? 'check' : 'circle'}
                                size={14}
                                color={milestone?.achieved ? 'white' : 'var(--color-muted-foreground)'}
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-start justify-between gap-2">
                                <h3 className="text-sm md:text-base font-medium text-foreground">
                                    {milestone?.title}
                                </h3>
                                <span className="text-xs text-muted-foreground whitespace-nowrap">
                                    {milestone?.date}
                                </span>
                            </div>

                            <p className="text-xs md:text-sm text-muted-foreground">
                                {milestone?.description}
                            </p>

                            {milestone?.metrics && (
                                <div className="flex flex-wrap gap-3 mt-2">
                                    {milestone?.metrics?.map((metric, metricIndex) => (
                                        <div key={metricIndex} className="flex items-center gap-1.5">
                                            <Icon name={metric?.icon} size={14} color="var(--color-primary)" />
                                            <span className="text-xs text-muted-foreground">{metric?.label}:</span>
                                            <span className="text-xs font-medium text-data text-foreground">
                                                {metric?.value}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {milestone?.achieved && (
                                <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-success/10 rounded text-xs font-medium text-success mt-2">
                                    <Icon name="award" size={12} />
                                    <span>Milestone Achieved</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AchievementMilestone;