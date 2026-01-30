import { useState } from 'react';
import Header from '../../components/ui/Header';
import MetricCard from './components/MetricCard';
import SatisfactionTrendChart from './components/SatisfactionTrendChart';
import SentimentDistribution from './components/SentimentDistribution';
import EscalationPatterns from './components/EscalationPatterns';
import CustomerJourneyFunnel from './components/CustomerJourneyFunnel';
import GeographicHeatMap from './components/GeographicHeatMap';
import SegmentFilter from './components/SegmentFilter';
import ChannelToggle from './components/ChannelToggle';

const CustomerAnalytics = () => {
    const [channels, setChannels] = useState({
        voice: true,
        chat: true,
        email: true
    });

    const [selectedSegments, setSelectedSegments] = useState([1, 2, 3, 4, 5]);

    const kpiData = [
        {
            title: "Customer Satisfaction Score",
            value: "87.5",
            unit: "%",
            trend: "up",
            trendValue: "+3.2%",
            benchmark: "85%",
            icon: "smile",
            iconColor: "var(--color-success)",
            description: "Overall satisfaction across all channels"
        },
        {
            title: "Net Promoter Score",
            value: "42",
            unit: "",
            trend: "up",
            trendValue: "+5",
            benchmark: "40",
            icon: "trending-up",
            iconColor: "var(--color-primary)",
            description: "Customer loyalty and recommendation likelihood"
        },
        {
            title: "Avg Resolution Time",
            value: "4.2",
            unit: "min",
            trend: "down",
            trendValue: "-0.8 min",
            benchmark: "5 min",
            icon: "clock",
            iconColor: "var(--color-secondary)",
            description: "Average time to resolve customer issues"
        },
        {
            title: "Callback Rate",
            value: "12.3",
            unit: "%",
            trend: "down",
            trendValue: "-2.1%",
            benchmark: "15%",
            icon: "phone-incoming",
            iconColor: "var(--color-accent)",
            description: "Percentage of customers requesting callbacks"
        }
    ];

    const satisfactionTrendData = [
        { date: "Jan 20", voice: 85, chat: 88, email: 82 },
        { date: "Jan 21", voice: 86, chat: 87, email: 83 },
        { date: "Jan 22", voice: 84, chat: 89, email: 85 },
        { date: "Jan 23", voice: 87, chat: 90, email: 84 },
        { date: "Jan 24", voice: 88, chat: 88, email: 86 },
        { date: "Jan 25", voice: 86, chat: 91, email: 87 },
        { date: "Jan 26", voice: 89, chat: 89, email: 85 },
        { date: "Jan 27", voice: 87, chat: 92, email: 88 },
        { date: "Jan 28", voice: 90, chat: 90, email: 86 },
        { date: "Jan 29", voice: 88, chat: 93, email: 89 },
        { date: "Jan 30", voice: 91, chat: 91, email: 87 }
    ];

    const sentimentData = [
        { name: "positive", value: 6842 },
        { name: "neutral", value: 2156 },
        { name: "negative", value: 1023 }
    ];

    const escalationData = [
        { category: "Technical", count: 234 },
        { category: "Billing", count: 189 },
        { category: "Product", count: 156 },
        { category: "Service", count: 142 },
        { category: "Account", count: 98 }
    ];

    const journeyData = [
        {
            stage: "Initial Contact",
            count: 15420,
            avgDuration: "2.3 min",
            successRate: 94,
            commonIssue: "Account inquiry"
        },
        {
            stage: "Issue Identification",
            count: 14495,
            avgDuration: "3.1 min",
            successRate: 89,
            commonIssue: "Technical support"
        },
        {
            stage: "Resolution Attempt",
            count: 12896,
            avgDuration: "5.7 min",
            successRate: 82,
            commonIssue: "Configuration help"
        },
        {
            stage: "Follow-up Required",
            count: 8234,
            avgDuration: "1.8 min",
            successRate: 76,
            commonIssue: "Additional information"
        },
        {
            stage: "Successful Resolution",
            count: 11234,
            avgDuration: "0.9 min",
            successRate: 95,
            commonIssue: "Confirmation"
        }
    ];

    const geographicData = [
        {
            id: 1,
            name: "Northeast Region",
            state: "NY, MA, CT",
            satisfaction: 89,
            totalCalls: 4523,
            avgResolution: "3.8 min",
            nps: 45,
            callbackRate: 10.2,
            peakHours: "9AM-11AM"
        },
        {
            id: 2,
            name: "Southeast Region",
            state: "FL, GA, NC",
            satisfaction: 86,
            totalCalls: 3892,
            avgResolution: "4.1 min",
            nps: 41,
            callbackRate: 11.8,
            peakHours: "10AM-12PM"
        },
        {
            id: 3,
            name: "Midwest Region",
            state: "IL, OH, MI",
            satisfaction: 88,
            totalCalls: 4156,
            avgResolution: "3.9 min",
            nps: 43,
            callbackRate: 10.9,
            peakHours: "8AM-10AM"
        },
        {
            id: 4,
            name: "Southwest Region",
            state: "TX, AZ, NM",
            satisfaction: 84,
            totalCalls: 3645,
            avgResolution: "4.5 min",
            nps: 38,
            callbackRate: 13.2,
            peakHours: "11AM-1PM"
        },
        {
            id: 5,
            name: "West Region",
            state: "CA, WA, OR",
            satisfaction: 91,
            totalCalls: 5234,
            avgResolution: "3.6 min",
            nps: 48,
            callbackRate: 9.5,
            peakHours: "9AM-11AM"
        },
        {
            id: 6,
            name: "Mountain Region",
            state: "CO, UT, NV",
            satisfaction: 87,
            totalCalls: 2987,
            avgResolution: "4.0 min",
            nps: 42,
            callbackRate: 11.3,
            peakHours: "10AM-12PM"
        }
    ];

    const segmentData = [
        { id: 1, name: "Premium", count: 3456 },
        { id: 2, name: "Standard", count: 8923 },
        { id: 3, name: "New Customers", count: 2145 },
        { id: 4, name: "At-Risk", count: 1234 },
        { id: 5, name: "VIP", count: 567 }
    ];

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-20 px-4 md:px-6 lg:px-8 pb-8">
                <div className="max-w-[1920px] mx-auto">
                    <div className="mb-6 md:mb-8">
                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                            Customer Analytics
                        </h1>
                        <p className="text-sm md:text-base text-muted-foreground">
                            Comprehensive customer service insights and satisfaction trends
                        </p>
                    </div>

                    <div className="space-y-6 md:space-y-8">
                        <div className="flex flex-col lg:flex-row gap-4">
                            <div className="flex-1">
                                <SegmentFilter
                                    segments={segmentData}
                                    selectedSegments={selectedSegments}
                                    onSegmentChange={setSelectedSegments}
                                />
                            </div>
                            <div className="flex items-center">
                                <ChannelToggle
                                    channels={channels}
                                    onChannelChange={setChannels}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                            {kpiData?.map((kpi, index) => (
                                <MetricCard key={index} {...kpi} />
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
                            <div className="lg:col-span-8">
                                <SatisfactionTrendChart
                                    data={satisfactionTrendData}
                                    channels={channels}
                                />
                            </div>
                            <div className="lg:col-span-4 space-y-4 md:space-y-6">
                                <SentimentDistribution data={sentimentData} />
                                <EscalationPatterns data={escalationData} />
                            </div>
                        </div>

                        <CustomerJourneyFunnel data={journeyData} />

                        <GeographicHeatMap data={geographicData} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CustomerAnalytics;