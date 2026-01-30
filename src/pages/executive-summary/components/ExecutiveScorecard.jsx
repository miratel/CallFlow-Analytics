import Icon from '../../../components/AppIcon';

const ExecutiveScorecard = ({ metrics }) => {
    const getScoreColor = (score) => {
        if (score >= 90) return 'var(--color-success)';
        if (score >= 75) return 'var(--color-warning)';
        return 'var(--color-error)';
    };

    const getScoreLabel = (score) => {
        if (score >= 90) return 'Excellent';
        if (score >= 75) return 'Good';
        if (score >= 60) return 'Fair';
        return 'Needs Improvement';
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
            <div className="flex items-center justify-between mb-4 md:mb-6">
                <h2 className="text-lg md:text-xl lg:text-2xl font-heading font-semibold text-foreground">
                    Executive Scorecard
                </h2>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-md">
                    <Icon name="award" size={16} color="var(--color-primary)" />
                    <span className="text-sm font-medium text-primary">Overall: {metrics?.overallScore}%</span>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {metrics?.categories?.map((category, index) => (
                    <div key={index} className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Icon name={category?.icon} size={18} color={getScoreColor(category?.score)} />
                                <span className="text-sm md:text-base font-medium text-foreground">
                                    {category?.name}
                                </span>
                            </div>
                            <span
                                className="text-base md:text-lg font-bold font-data"
                                style={{ color: getScoreColor(category?.score) }}
                            >
                                {category?.score}%
                            </span>
                        </div>

                        <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                            <div
                                className="absolute top-0 left-0 h-full rounded-full transition-all duration-500"
                                style={{
                                    width: `${category?.score}%`,
                                    backgroundColor: getScoreColor(category?.score)
                                }}
                            />
                        </div>

                        <div className="flex items-center justify-between text-xs md:text-sm">
                            <span className="text-muted-foreground">{getScoreLabel(category?.score)}</span>
                            <span className="text-muted-foreground">
                                Target: <span className="font-medium text-foreground">{category?.target}%</span>
                            </span>
                        </div>

                        <div className="pt-2 border-t border-border">
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                {category?.subMetrics?.map((sub, subIndex) => (
                                    <div key={subIndex} className="flex items-center justify-between">
                                        <span className="text-muted-foreground">{sub?.label}</span>
                                        <span className="font-medium text-data text-foreground">{sub?.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ExecutiveScorecard;