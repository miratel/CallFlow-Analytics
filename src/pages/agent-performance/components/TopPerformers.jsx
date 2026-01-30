import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TopPerformers = ({ topPerformers, bottomPerformers }) => {
    const PerformerCard = ({ agent, rank, isTop }) => (
        <div className={`flex items-center gap-3 p-3 rounded-md transition-smooth ${isTop ? 'bg-success/5 hover:bg-success/10' : 'bg-error/5 hover:bg-error/10'
            }`}>
            <div className="relative flex-shrink-0">
                <Image
                    src={agent?.avatar}
                    alt={agent?.avatarAlt}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
                />
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${isTop ? 'bg-success text-success-foreground' : 'bg-error text-error-foreground'
                    }`}>
                    {rank}
                </div>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{agent?.name}</p>
                <p className="text-xs text-muted-foreground">{agent?.team}</p>
            </div>
            <div className="text-right">
                <p className="text-sm font-data font-bold text-foreground">{agent?.score}</p>
                <p className="text-xs text-muted-foreground">score</p>
            </div>
        </div>
    );

    return (
        <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
                    Performance Highlights
                </h3>
                <Icon name="award" size={20} color="var(--color-accent)" />
            </div>
            <div className="space-y-6">
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <Icon name="trending-up" size={16} color="var(--color-success)" />
                        <h4 className="text-sm font-medium text-success">Top Performers</h4>
                    </div>
                    <div className="space-y-2">
                        {topPerformers?.map((agent, index) => (
                            <PerformerCard key={agent?.id} agent={agent} rank={index + 1} isTop={true} />
                        ))}
                    </div>
                </div>

                <div className="pt-4 border-t border-border">
                    <div className="flex items-center gap-2 mb-3">
                        <Icon name="trending-down" size={16} color="var(--color-error)" />
                        <h4 className="text-sm font-medium text-error">Needs Improvement</h4>
                    </div>
                    <div className="space-y-2">
                        {bottomPerformers?.map((agent, index) => (
                            <PerformerCard key={agent?.id} agent={agent} rank={index + 1} isTop={false} />
                        ))}
                    </div>
                </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-md transition-smooth text-sm font-medium text-foreground">
                    <Icon name="users" size={16} />
                    <span>View All Agents</span>
                </button>
            </div>
        </div>
    );
};

export default TopPerformers;