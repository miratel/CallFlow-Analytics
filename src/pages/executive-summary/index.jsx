import { useState } from 'react';
import Header from '../../components/ui/Header';
import KPICard from './components/KPICard';
import ExecutiveScorecard from './components/ExecutiveScorecard';
import PerformanceAlert from './components/PerformanceAlert';
import StrategicRecommendation from './components/StrategicRecommendation';
import ComparativeAnalysis from './components/ComparativeAnalysis';
import AchievementMilestone from './components/AchievementMilestone';
import ExportControls from './components/ExportControls';
import Icon from '../../components/AppIcon';

const ExecutiveSummary = () => {
    const [selectedLocation, setSelectedLocation] = useState('all');
    const [printMode, setPrintMode] = useState(false);

    const kpiData = [
        {
            title: "Operational Efficiency",
            value: "94.2",
            unit: "%",
            trend: "up",
            trendValue: "+3.8%",
            target: "90%",
            targetAchieved: true,
            icon: "gauge",
            iconColor: "var(--color-success)",
            description: "Overall operational performance score"
        },
        {
            title: "Cost Per Call",
            value: "$4.32",
            unit: "",
            trend: "down",
            trendValue: "-8.2%",
            target: "$5.00",
            targetAchieved: true,
            icon: "dollar-sign",
            iconColor: "var(--color-primary)",
            description: "Average handling cost per interaction"
        },
        {
            title: "Revenue Impact",
            value: "$2.4M",
            unit: "",
            trend: "up",
            trendValue: "+12.5%",
            target: "$2.0M",
            targetAchieved: true,
            icon: "trending-up",
            iconColor: "var(--color-accent)",
            description: "Total revenue generated from calls"
        },
        {
            title: "Customer Retention",
            value: "96.8",
            unit: "%",
            trend: "up",
            trendValue: "+2.1%",
            target: "95%",
            targetAchieved: true,
            icon: "users",
            iconColor: "var(--color-secondary)",
            description: "Customer retention rate this period"
        }
    ];

    const scorecardData = {
        overallScore: 92,
        categories: [
            {
                name: "Service Quality",
                score: 94,
                target: 90,
                icon: "star",
                subMetrics: [
                    { label: "First Call Resolution", value: "89%" },
                    { label: "Customer Satisfaction", value: "4.6/5" },
                    { label: "Quality Score", value: "92%" },
                    { label: "Compliance Rate", value: "98%" }
                ]
            },
            {
                name: "Operational Performance",
                score: 91,
                target: 85,
                icon: "activity",
                subMetrics: [
                    { label: "Average Handle Time", value: "4:32" },
                    { label: "Service Level", value: "94%" },
                    { label: "Abandonment Rate", value: "2.1%" },
                    { label: "Occupancy Rate", value: "87%" }
                ]
            },
            {
                name: "Financial Metrics",
                score: 88,
                target: 85,
                icon: "dollar-sign",
                subMetrics: [
                    { label: "Cost Efficiency", value: "92%" },
                    { label: "Revenue per Call", value: "$48" },
                    { label: "ROI", value: "156%" },
                    { label: "Budget Variance", value: "-3.2%" }
                ]
            },
            {
                name: "Agent Performance",
                score: 93,
                target: 90,
                icon: "users",
                subMetrics: [
                    { label: "Productivity Score", value: "91%" },
                    { label: "Attendance Rate", value: "96%" },
                    { label: "Training Completion", value: "94%" },
                    { label: "Engagement Score", value: "4.4/5" }
                ]
            }
        ]
    };

    const alertsData = [
        {
            severity: "critical",
            title: "Service Level Below Target",
            description: "Current service level at 82% for North region, below 90% target threshold",
            time: "15 min ago",
            metric: {
                current: "82%",
                target: "90%",
                variance: "-8%"
            }
        },
        {
            severity: "warning",
            title: "Cost Per Call Trending Up",
            description: "Average cost per call increased by 5% in the last 3 days due to overtime",
            time: "1 hour ago",
            metric: {
                current: "$4.75",
                target: "$4.50",
                variance: "+5.6%"
            }
        },
        {
            severity: "success",
            title: "Customer Satisfaction Record High",
            description: "CSAT score reached 4.8/5, highest in company history",
            time: "2 hours ago",
            metric: {
                current: "4.8/5",
                target: "4.5/5",
                variance: "+6.7%"
            }
        }
    ];

    const recommendationsData = [
        {
            priority: "high",
            title: "Implement AI-Powered Call Routing",
            description: "Deploy intelligent call routing system to reduce wait times by 30% and improve first-call resolution rates",
            expectedImpact: "+15% efficiency",
            timeline: "Q2 2026",
            resources: "3 FTE, $150K budget",
            icon: "zap"
        },
        {
            priority: "high",
            title: "Expand Self-Service Options",
            description: "Enhance IVR and chatbot capabilities to deflect 25% of routine inquiries, reducing agent workload",
            expectedImpact: "-$200K annual cost",
            timeline: "Q1-Q2 2026",
            resources: "2 FTE, $100K budget",
            icon: "bot"
        },
        {
            priority: "medium",
            title: "Agent Training Enhancement Program",
            description: "Launch comprehensive training initiative focusing on complex issue resolution and soft skills development",
            expectedImpact: "+10% FCR rate",
            timeline: "Q2-Q3 2026",
            resources: "1 FTE, $75K budget",
            icon: "graduation-cap"
        },
        {
            priority: "medium",
            title: "Quality Monitoring Automation",
            description: "Implement automated quality monitoring tools to increase call review coverage from 3% to 15%",
            expectedImpact: "+8% quality score",
            timeline: "Q3 2026",
            resources: "1 FTE, $50K budget",
            icon: "shield-check"
        }
    ];

    const comparisonsData = [
        {
            metric: "Total Calls Handled",
            current: "124,567",
            previous: "118,234",
            variance: "+5.4%",
            explanation: "Increased call volume due to product launch campaign",
            icon: "phone"
        },
        {
            metric: "Average Handle Time",
            current: "4:32",
            previous: "4:48",
            variance: "-5.6%",
            explanation: "Improved efficiency from new knowledge base implementation",
            icon: "clock"
        },
        {
            metric: "First Call Resolution",
            current: "89%",
            previous: "85%",
            variance: "+4.7%",
            explanation: "Enhanced agent training and better call routing",
            icon: "check-circle"
        },
        {
            metric: "Customer Satisfaction",
            current: "4.6/5",
            previous: "4.4/5",
            variance: "+4.5%",
            explanation: "Improved service quality and reduced wait times",
            icon: "star"
        },
        {
            metric: "Service Level (80/20)",
            current: "94%",
            previous: "91%",
            variance: "+3.3%",
            explanation: "Better staffing alignment with call volume patterns",
            icon: "target"
        },
        {
            metric: "Cost Per Call",
            current: "$4.32",
            previous: "$4.71",
            variance: "-8.3%",
            explanation: "Operational efficiency improvements and automation",
            icon: "dollar-sign"
        }
    ];

    const milestonesData = [
        {
            title: "Achieved 95% Customer Satisfaction Target",
            description: "Reached and exceeded annual CSAT goal three months ahead of schedule through enhanced training and quality initiatives",
            date: "Jan 15, 2026",
            achieved: true,
            metrics: [
                { icon: "star", label: "CSAT", value: "4.6/5" },
                { icon: "trending-up", label: "Improvement", value: "+12%" }
            ]
        },
        {
            title: "Reduced Average Handle Time by 15%",
            description: "Successfully implemented new knowledge management system resulting in significant efficiency gains",
            date: "Dec 28, 2025",
            achieved: true,
            metrics: [
                { icon: "clock", label: "AHT", value: "4:32" },
                { icon: "zap", label: "Efficiency", value: "+15%" }
            ]
        },
        {
            title: "Launched 24/7 Multilingual Support",
            description: "Expanded service coverage to include Spanish and French language support across all time zones",
            date: "Nov 10, 2025",
            achieved: true,
            metrics: [
                { icon: "globe", label: "Languages", value: "3" },
                { icon: "users", label: "Coverage", value: "24/7" }
            ]
        },
        {
            title: "Implement Predictive Analytics Platform",
            description: "Deploy advanced analytics system for forecasting call volumes and optimizing staffing levels",
            date: "Q2 2026",
            achieved: false,
            metrics: [
                { icon: "bar-chart", label: "Accuracy", value: "Target 90%" },
                { icon: "calendar", label: "Timeline", value: "In Progress" }
            ]
        }
    ];

    const locations = [
        { value: 'all', label: 'All Locations' },
        { value: 'north', label: 'North Region' },
        { value: 'south', label: 'South Region' },
        { value: 'east', label: 'East Region' },
        { value: 'west', label: 'West Region' }
    ];

    const handleExport = (format) => {
        console.log(`Exporting report in format: ${format}`);
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-20 pb-8 px-4 md:px-6 lg:px-8">
                <div className="max-w-[1600px] mx-auto">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 md:mb-8">
                        <div>
                            <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                                Executive Summary
                            </h1>
                            <p className="text-sm md:text-base text-muted-foreground">
                                Strategic insights and performance overview for leadership decision-making
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <div className="relative">
                                <select
                                    value={selectedLocation}
                                    onChange={(e) => setSelectedLocation(e?.target?.value)}
                                    className="appearance-none bg-card border border-border rounded-md px-4 py-2 pr-10 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth cursor-pointer"
                                >
                                    {locations?.map((loc) => (
                                        <option key={loc?.value} value={loc?.value}>
                                            {loc?.label}
                                        </option>
                                    ))}
                                </select>
                                <Icon
                                    name="chevron-down"
                                    size={16}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                                />
                            </div>

                            <button
                                onClick={() => setPrintMode(!printMode)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${printMode
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-muted text-foreground hover:bg-muted/80'
                                    }`}
                            >
                                <Icon name="printer" size={16} />
                                <span className="hidden sm:inline">Print Mode</span>
                            </button>

                            <ExportControls onExport={handleExport} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
                        {kpiData?.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 mb-6 md:mb-8">
                        <div className="lg:col-span-8">
                            <ExecutiveScorecard metrics={scorecardData} />
                        </div>
                        <div className="lg:col-span-4 space-y-4 md:space-y-6">
                            <PerformanceAlert alerts={alertsData} />
                            <StrategicRecommendation recommendations={recommendationsData?.slice(0, 2)} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 mb-6 md:mb-8">
                        <div className="lg:col-span-8">
                            <ComparativeAnalysis comparisons={comparisonsData} />
                        </div>
                        <div className="lg:col-span-4">
                            <AchievementMilestone milestones={milestonesData} />
                        </div>
                    </div>

                    <div className="bg-card rounded-lg p-4 md:p-6 shadow-elevation-2 border border-border">
                        <div className="flex items-center gap-2 mb-4">
                            <Icon name="lightbulb" size={20} color="var(--color-primary)" />
                            <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
                                Additional Strategic Recommendations
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {recommendationsData?.slice(2)?.map((rec, index) => (
                                <div
                                    key={index}
                                    className="p-4 rounded-lg border border-border bg-muted/30 transition-smooth hover:bg-muted/50"
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="flex-shrink-0 mt-1">
                                            <Icon name={rec?.icon} size={18} color="var(--color-primary)" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-sm md:text-base font-medium text-foreground mb-2">
                                                {rec?.title}
                                            </h3>
                                            <p className="text-xs md:text-sm text-muted-foreground mb-3">
                                                {rec?.description}
                                            </p>
                                            <div className="flex flex-wrap gap-3 text-xs">
                                                <div className="flex items-center gap-1.5">
                                                    <Icon name="target" size={12} color="var(--color-success)" />
                                                    <span className="text-muted-foreground">Impact:</span>
                                                    <span className="font-medium text-success">{rec?.expectedImpact}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Icon name="clock" size={12} color="var(--color-primary)" />
                                                    <span className="text-muted-foreground">Timeline:</span>
                                                    <span className="font-medium text-foreground">{rec?.timeline}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ExecutiveSummary;