import Icon from '../../../components/AppIcon';

const ComparativeAnalysis = ({ comparisons }) => {
    const getVarianceColor = (variance) => {
        const numVariance = parseFloat(variance);
        if (numVariance > 0) return 'var(--color-success)';
        if (numVariance < 0) return 'var(--color-error)';
        return 'var(--color-muted-foreground)';
    };

    const getVarianceIcon = (variance) => {
        const numVariance = parseFloat(variance);
        if (numVariance > 0) return 'trending-up';
        if (numVariance < 0) return 'trending-down';
        return 'minus';
    };

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
            <div className="flex items-center justify-between mb-4 md:mb-6">
                <h2 className="text-lg md:text-xl lg:text-2xl font-heading font-semibold text-foreground">
                    Period-over-Period Analysis
                </h2>
                <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                    <Icon name="calendar" size={16} />
                    <span>Current vs Previous Period</span>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                    <thead>
                        <tr className="border-b border-border">
                            <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-medium text-muted-foreground">
                                Metric
                            </th>
                            <th className="text-right py-3 px-2 md:px-4 text-xs md:text-sm font-medium text-muted-foreground">
                                Current
                            </th>
                            <th className="text-right py-3 px-2 md:px-4 text-xs md:text-sm font-medium text-muted-foreground">
                                Previous
                            </th>
                            <th className="text-right py-3 px-2 md:px-4 text-xs md:text-sm font-medium text-muted-foreground">
                                Variance
                            </th>
                            <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-medium text-muted-foreground">
                                Explanation
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {comparisons?.map((item, index) => (
                            <tr
                                key={index}
                                className="border-b border-border last:border-0 transition-smooth hover:bg-muted/30"
                            >
                                <td className="py-3 md:py-4 px-2 md:px-4">
                                    <div className="flex items-center gap-2">
                                        <Icon name={item?.icon} size={16} color="var(--color-primary)" />
                                        <span className="text-sm md:text-base font-medium text-foreground">
                                            {item?.metric}
                                        </span>
                                    </div>
                                </td>
                                <td className="py-3 md:py-4 px-2 md:px-4 text-right">
                                    <span className="text-sm md:text-base font-data font-medium text-foreground">
                                        {item?.current}
                                    </span>
                                </td>
                                <td className="py-3 md:py-4 px-2 md:px-4 text-right">
                                    <span className="text-sm md:text-base font-data text-muted-foreground">
                                        {item?.previous}
                                    </span>
                                </td>
                                <td className="py-3 md:py-4 px-2 md:px-4 text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <Icon
                                            name={getVarianceIcon(item?.variance)}
                                            size={14}
                                            color={getVarianceColor(item?.variance)}
                                        />
                                        <span
                                            className="text-sm md:text-base font-data font-medium"
                                            style={{ color: getVarianceColor(item?.variance) }}
                                        >
                                            {item?.variance}
                                        </span>
                                    </div>
                                </td>
                                <td className="py-3 md:py-4 px-2 md:px-4">
                                    <span className="text-xs md:text-sm text-muted-foreground line-clamp-2">
                                        {item?.explanation}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ComparativeAnalysis;