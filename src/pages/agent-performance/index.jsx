import { useState } from 'react';
import Header from '../../components/ui/Header';
import PerformanceMetricCard from './components/PerformanceMetricCard';
import PerformanceChart from './components/PerformanceChart';
import PerformanceDistribution from './components/PerformanceDistribution';
import TopPerformers from './components/TopPerformers';
import AgentLeaderboard from './components/AgentLeaderboard';
import FilterPanel from './components/FilterPanel';
import Icon from '../../components/AppIcon';

const AgentPerformance = () => {
    const [selectedMetric, setSelectedMetric] = useState('calls');
    const [lastUpdated] = useState(new Date()?.toLocaleString());

    const performanceMetrics = [
        {
            title: "Average Handle Time",
            value: "4.2",
            unit: "min",
            change: "+8.5%",
            changeType: "positive",
            icon: "clock",
            iconColor: "var(--color-primary)",
            trend: [3.8, 4.0, 4.1, 4.3, 4.2, 4.0, 4.2]
        },
        {
            title: "First Call Resolution",
            value: "87.3",
            unit: "%",
            change: "+12.4%",
            changeType: "positive",
            icon: "check-circle",
            iconColor: "var(--color-success)",
            trend: [82, 84, 85, 86, 88, 87, 87.3]
        },
        {
            title: "Customer Satisfaction",
            value: "4.6",
            unit: "/5",
            change: "+5.2%",
            changeType: "positive",
            icon: "star",
            iconColor: "var(--color-accent)",
            trend: [4.3, 4.4, 4.5, 4.5, 4.6, 4.7, 4.6]
        },
        {
            title: "Calls Per Hour",
            value: "12.8",
            unit: "calls",
            change: "-3.1%",
            changeType: "negative",
            icon: "phone",
            iconColor: "var(--color-secondary)",
            trend: [13.5, 13.2, 13.0, 12.8, 12.9, 13.1, 12.8]
        }];


    const agentChartData = [
        { name: "Sarah M.", calls: 156, resolution: 92, satisfaction: 4.8, handleTime: 3.8 },
        { name: "Michael R.", calls: 148, resolution: 89, satisfaction: 4.7, handleTime: 4.1 },
        { name: "Jennifer L.", calls: 142, resolution: 88, satisfaction: 4.6, handleTime: 4.2 },
        { name: "David K.", calls: 138, resolution: 85, satisfaction: 4.5, handleTime: 4.5 },
        { name: "Emily T.", calls: 135, resolution: 87, satisfaction: 4.6, handleTime: 4.0 },
        { name: "Robert P.", calls: 132, resolution: 84, satisfaction: 4.4, handleTime: 4.8 },
        { name: "Lisa W.", calls: 128, resolution: 86, satisfaction: 4.5, handleTime: 4.3 },
        { name: "James H.", calls: 125, resolution: 83, satisfaction: 4.3, handleTime: 5.0 },
        { name: "Maria G.", calls: 122, resolution: 82, satisfaction: 4.2, handleTime: 5.2 },
        { name: "Thomas B.", calls: 118, resolution: 80, satisfaction: 4.1, handleTime: 5.5 }];


    const distributionData = [
        { name: "Excellent (90-100)", value: 8, percentage: 20 },
        { name: "Good (75-89)", value: 18, percentage: 45 },
        { name: "Average (60-74)", value: 10, percentage: 25 },
        { name: "Needs Improvement (<60)", value: 4, percentage: 10 }];


    const topPerformers = [
        {
            id: 1,
            name: "Sarah Mitchell",
            team: "Sales Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18811c304-1763296452128.png",
            avatarAlt: "Professional headshot of woman with blonde hair in business attire smiling at camera",
            score: 96
        },
        {
            id: 2,
            name: "Michael Rodriguez",
            team: "Support Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_143b978a3-1763294952544.png",
            avatarAlt: "Professional headshot of Hispanic man with short black hair in navy suit",
            score: 94
        },
        {
            id: 3,
            name: "Jennifer Lee",
            team: "Technical Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_182aaf79e-1763301795638.png",
            avatarAlt: "Professional headshot of Asian woman with long dark hair wearing glasses and business suit",
            score: 92
        }];


    const bottomPerformers = [
        {
            id: 38,
            name: "Thomas Brown",
            team: "Billing Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1382f232c-1763294954197.png",
            avatarAlt: "Professional headshot of man with brown hair in casual business attire",
            score: 58
        },
        {
            id: 39,
            name: "Maria Garcia",
            team: "Support Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_14fc829c3-1763295803483.png",
            avatarAlt: "Professional headshot of Hispanic woman with curly brown hair in professional attire",
            score: 55
        },
        {
            id: 40,
            name: "James Harris",
            team: "Sales Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bdc9c715-1763300080439.png",
            avatarAlt: "Professional headshot of African American man with short hair in business suit",
            score: 52
        }];


    const leaderboardAgents = [
        {
            id: 1,
            rank: 1,
            name: "Sarah Mitchell",
            team: "Sales Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18811c304-1763296452128.png",
            avatarAlt: "Professional headshot of woman with blonde hair in business attire smiling at camera",
            productivityScore: 96,
            qualityScore: 94,
            utilization: 92,
            totalCalls: 156,
            avgHandleTime: 3.8,
            fcr: 92,
            csat: 4.8,
            status: "Available",
            lastCallTime: "2 min ago",
            coachingNote: "Excellent performance across all metrics. Continue current approach."
        },
        {
            id: 2,
            rank: 2,
            name: "Michael Rodriguez",
            team: "Support Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_143b978a3-1763294952544.png",
            avatarAlt: "Professional headshot of Hispanic man with short black hair in navy suit",
            productivityScore: 94,
            qualityScore: 92,
            utilization: 89,
            totalCalls: 148,
            avgHandleTime: 4.1,
            fcr: 89,
            csat: 4.7,
            status: "On Call",
            lastCallTime: "Active",
            coachingNote: "Strong technical knowledge. Focus on reducing handle time slightly."
        },
        {
            id: 3,
            rank: 3,
            name: "Jennifer Lee",
            team: "Technical Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_182aaf79e-1763301795638.png",
            avatarAlt: "Professional headshot of Asian woman with long dark hair wearing glasses and business suit",
            productivityScore: 92,
            qualityScore: 90,
            utilization: 88,
            totalCalls: 142,
            avgHandleTime: 4.2,
            fcr: 88,
            csat: 4.6,
            status: "Available",
            lastCallTime: "5 min ago",
            coachingNote: "Great problem-solving skills. Work on first call resolution rate."
        },
        {
            id: 4,
            rank: 4,
            name: "David Kim",
            team: "Sales Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_189b10962-1763294133938.png",
            avatarAlt: "Professional headshot of Asian man with glasses in formal business attire",
            productivityScore: 88,
            qualityScore: 87,
            utilization: 85,
            totalCalls: 138,
            avgHandleTime: 4.5,
            fcr: 85,
            csat: 4.5,
            status: "Break",
            lastCallTime: "15 min ago",
            coachingNote: "Consistent performer. Consider mentoring junior agents."
        },
        {
            id: 5,
            rank: 5,
            name: "Emily Thompson",
            team: "Support Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1076a9ac3-1763295560026.png",
            avatarAlt: "Professional headshot of woman with red hair in professional business attire",
            productivityScore: 86,
            qualityScore: 88,
            utilization: 84,
            totalCalls: 135,
            avgHandleTime: 4.0,
            fcr: 87,
            csat: 4.6,
            status: "Available",
            lastCallTime: "8 min ago",
            coachingNote: "Excellent customer rapport. Focus on increasing call volume."
        },
        {
            id: 6,
            rank: 6,
            name: "Robert Patterson",
            team: "Billing Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1eb27b9bd-1763296842514.png",
            avatarAlt: "Professional headshot of man with brown hair and beard in business casual attire",
            productivityScore: 84,
            qualityScore: 85,
            utilization: 82,
            totalCalls: 132,
            avgHandleTime: 4.8,
            fcr: 84,
            csat: 4.4,
            status: "On Call",
            lastCallTime: "Active",
            coachingNote: "Good technical knowledge. Work on efficiency and speed."
        },
        {
            id: 7,
            rank: 7,
            name: "Lisa Williams",
            team: "Technical Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1054da608-1763297086479.png",
            avatarAlt: "Professional headshot of African American woman with short hair in professional attire",
            productivityScore: 82,
            qualityScore: 84,
            utilization: 80,
            totalCalls: 128,
            avgHandleTime: 4.3,
            fcr: 86,
            csat: 4.5,
            status: "Available",
            lastCallTime: "12 min ago",
            coachingNote: "Strong problem solver. Increase call handling speed."
        },
        {
            id: 8,
            rank: 8,
            name: "James Harrison",
            team: "Sales Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1cdaf3571-1763292525335.png",
            avatarAlt: "Professional headshot of man with gray hair in formal business suit",
            productivityScore: 78,
            qualityScore: 80,
            utilization: 76,
            totalCalls: 125,
            avgHandleTime: 5.0,
            fcr: 83,
            csat: 4.3,
            status: "Break",
            lastCallTime: "20 min ago",
            coachingNote: "Experienced agent. Focus on maintaining quality while improving speed."
        },
        {
            id: 9,
            rank: 9,
            name: "Maria Garcia",
            team: "Support Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_14fc829c3-1763295803483.png",
            avatarAlt: "Professional headshot of Hispanic woman with curly brown hair in professional attire",
            productivityScore: 72,
            qualityScore: 75,
            utilization: 70,
            totalCalls: 122,
            avgHandleTime: 5.2,
            fcr: 82,
            csat: 4.2,
            status: "Available",
            lastCallTime: "18 min ago",
            coachingNote: "Needs improvement in efficiency. Schedule additional training."
        },
        {
            id: 10,
            rank: 10,
            name: "Thomas Brown",
            team: "Billing Team",
            avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1382f232c-1763294954197.png",
            avatarAlt: "Professional headshot of man with brown hair in casual business attire",
            productivityScore: 68,
            qualityScore: 70,
            utilization: 65,
            totalCalls: 118,
            avgHandleTime: 5.5,
            fcr: 80,
            csat: 4.1,
            status: "On Call",
            lastCallTime: "Active",
            coachingNote: "Requires coaching on call handling techniques and product knowledge."
        }];


    const handleFilterChange = (filters) => {
        console.log('Filters applied:', filters);
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-20 px-4 md:px-6 lg:px-8 pb-8">
                <div className="max-w-[1920px] mx-auto">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                        <div>
                            <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                                Agent Performance Analytics
                            </h1>
                            <p className="text-sm md:text-base text-muted-foreground">
                                Monitor individual and team productivity with comprehensive performance insights
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 px-3 py-2 bg-muted rounded-md">
                                <Icon name="clock" size={16} color="var(--color-muted-foreground)" />
                                <span className="text-xs md:text-sm text-muted-foreground">
                                    Updated: {lastUpdated}
                                </span>
                            </div>
                            <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md transition-smooth text-sm font-medium">
                                <Icon name="refresh-cw" size={16} />
                                <span className="hidden md:inline">Refresh</span>
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
                        {performanceMetrics?.map((metric, index) =>
                            <PerformanceMetricCard key={index} {...metric} />
                        )}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 mb-6">
                        <div className="lg:col-span-8">
                            <PerformanceChart
                                data={agentChartData}
                                selectedMetric={selectedMetric}
                                onMetricChange={setSelectedMetric} />

                        </div>
                        <div className="lg:col-span-4 space-y-4 md:space-y-6">
                            <PerformanceDistribution data={distributionData} />
                            <TopPerformers
                                topPerformers={topPerformers}
                                bottomPerformers={bottomPerformers} />

                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
                        <div className="lg:col-span-9">
                            <AgentLeaderboard agents={leaderboardAgents} />
                        </div>
                        <div className="lg:col-span-3">
                            <FilterPanel onFilterChange={handleFilterChange} />
                        </div>
                    </div>
                </div>
            </main>
        </div>);

};

export default AgentPerformance;