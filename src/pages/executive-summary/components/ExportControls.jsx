import { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExportControls = ({ onExport }) => {
    const [showMenu, setShowMenu] = useState(false);

    const exportFormats = [
        {
            id: 'pdf-executive',
            label: 'Executive Briefing (PDF)',
            icon: 'file-text',
            description: 'Comprehensive executive summary with all key metrics'
        },
        {
            id: 'pptx-board',
            label: 'Board Presentation (PPTX)',
            icon: 'presentation',
            description: 'Slide deck optimized for board meetings'
        },
        {
            id: 'excel-detailed',
            label: 'Detailed Report (Excel)',
            icon: 'file-spreadsheet',
            description: 'Full data export with all supporting details'
        },
        {
            id: 'email-summary',
            label: 'Email Summary',
            icon: 'mail',
            description: 'Automated email with key insights and recommendations'
        }
    ];

    const handleExport = (format) => {
        onExport(format);
        setShowMenu(false);
    };

    return (
        <div className="relative">
            <Button
                variant="outline"
                iconName="download"
                iconPosition="left"
                onClick={() => setShowMenu(!showMenu)}
            >
                Export Report
            </Button>
            {showMenu && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setShowMenu(false)}
                    />
                    <div className="absolute top-full right-0 mt-2 w-72 md:w-80 bg-popover border border-border rounded-lg shadow-elevation-3 z-50 overflow-hidden">
                        <div className="p-2">
                            <div className="px-3 py-2 text-xs font-medium text-muted-foreground border-b border-border mb-2">
                                Select Export Format
                            </div>
                            {exportFormats?.map((format) => (
                                <button
                                    key={format?.id}
                                    onClick={() => handleExport(format?.id)}
                                    className="w-full flex items-start gap-3 p-3 rounded-md transition-smooth hover:bg-muted text-left"
                                >
                                    <div className="flex-shrink-0 mt-0.5">
                                        <Icon name={format?.icon} size={18} color="var(--color-primary)" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-medium text-foreground mb-0.5">
                                            {format?.label}
                                        </div>
                                        <div className="text-xs text-muted-foreground">
                                            {format?.description}
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default ExportControls;