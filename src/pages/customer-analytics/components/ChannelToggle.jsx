import Icon from '../../../components/AppIcon';

const ChannelToggle = ({ channels, onChannelChange }) => {
    const channelConfig = [
        { id: 'voice', label: 'Voice', icon: 'phone', color: 'var(--color-primary)' },
        { id: 'chat', label: 'Chat', icon: 'message-circle', color: 'var(--color-secondary)' },
        { id: 'email', label: 'Email', icon: 'mail', color: 'var(--color-accent)' }
    ];

    const handleToggle = (channelId) => {
        onChannelChange({
            ...channels,
            [channelId]: !channels?.[channelId]
        });
    };

    return (
        <div className="flex items-center gap-2 flex-wrap">
            {channelConfig?.map((channel) => {
                const isActive = channels?.[channel?.id];
                return (
                    <button
                        key={channel?.id}
                        onClick={() => handleToggle(channel?.id)}
                        className={`
              flex items-center gap-2 px-3 py-2 rounded-md transition-smooth text-sm font-medium
              ${isActive
                                ? 'shadow-elevation-1'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }
            `}
                        style={isActive ? {
                            backgroundColor: `${channel?.color}20`,
                            color: channel?.color
                        } : {}}
                    >
                        <Icon
                            name={channel?.icon}
                            size={16}
                            color={isActive ? channel?.color : 'currentColor'}
                        />
                        <span>{channel?.label}</span>
                        {isActive && (
                            <Icon name="check" size={14} color={channel?.color} />
                        )}
                    </button>
                );
            })}
        </div>
    );
};

export default ChannelToggle;