import { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import MetricCard from './components/MetricCard';
import CallVolumeChart from './components/CallVolumeChart';
import AlertFeed from './components/AlertFeed';
import AgentStatusGrid from './components/AgentStatusGrid';

const RealTimeOperations = () => {
    const [metrics, setMetrics] = useState({
        activeCalls: 47,
        avgWaitTime: 23,
        agentsAvailable: 12,
        serviceLevel: 94.2
    });

    const [chartData, setChartData] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [agents, setAgents] = useState([]);

    useEffect(() => {
        const generateChartData = () => {
            const data = [];
            const now = new Date();

            for (let i = 60; i >= 0; i--) {
                const time = new Date(now - i * 60000);
                data?.push({
                    time: time?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                    timestamp: time?.toISOString(),
                    calls: Math.floor(Math.random() * 30) + 20,
                    queueDepth: Math.floor(Math.random() * 15) + 5
                });
            }

            return data;
        };

        const mockAlerts = [
            {
                id: 1,
                severity: 'critical',
                title: 'Queue Threshold Exceeded',
                description: 'Current queue depth of 18 calls exceeds the critical threshold of 15. Immediate attention required.',
                timestamp: new Date(Date.now() - 120000)?.toISOString(),
                metrics: {
                    'Queue Depth': '18',
                    'Threshold': '15',
                    'Wait Time': '4m 32s'
                },
                actions: [
                    { type: 'escalate', label: 'Escalate', icon: 'alert-triangle' },
                    { type: 'assign', label: 'Assign Agents', icon: 'user-plus' }]

            },
            {
                id: 2,
                severity: 'warning',
                title: 'SLA Breach Risk',
                description: 'Service level at 89.3% is approaching the minimum threshold of 85%. Monitor closely.',
                timestamp: new Date(Date.now() - 300000)?.toISOString(),
                metrics: {
                    'Current SLA': '89.3%',
                    'Target': '95%',
                    'Risk Level': 'Medium'
                },
                actions: [
                    { type: 'view', label: 'View Details', icon: 'eye' },
                    { type: 'notify', label: 'Notify Team', icon: 'bell' }]

            },
            {
                id: 3,
                severity: 'critical',
                title: 'Agent Shortage Detected',
                description: 'Only 8 agents available during peak hours. Recommended minimum is 15 agents.',
                timestamp: new Date(Date.now() - 180000)?.toISOString(),
                metrics: {
                    'Available': '8',
                    'Required': '15',
                    'Shortage': '7'
                },
                actions: [
                    { type: 'schedule', label: 'Adjust Schedule', icon: 'calendar' },
                    { type: 'call', label: 'Call Backup', icon: 'phone-call' }]

            },
            {
                id: 4,
                severity: 'warning',
                title: 'Average Wait Time Increasing',
                description: 'Average wait time has increased by 45% in the last 15 minutes.',
                timestamp: new Date(Date.now() - 450000)?.toISOString(),
                metrics: {
                    'Current': '3m 24s',
                    'Previous': '2m 20s',
                    'Change': '+45%'
                },
                actions: [
                    { type: 'analyze', label: 'Analyze', icon: 'bar-chart-2' }]

            },
            {
                id: 5,
                severity: 'info',
                title: 'Peak Hour Approaching',
                description: 'Historical data indicates peak call volume expected in 30 minutes.',
                timestamp: new Date(Date.now() - 600000)?.toISOString(),
                metrics: {
                    'Expected Volume': '85-95',
                    'Current Capacity': '78%',
                    'Time': '30 min'
                },
                actions: [
                    { type: 'prepare', label: 'Prepare Team', icon: 'users' }]

            }];


        const mockAgents = [
            {
                id: 1,
                name: 'Sarah Johnson',
                avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a9e8814c-1763296696290.png",
                avatarAlt: 'Professional headshot of woman with brown hair in business attire smiling at camera',
                status: 'busy',
                callsHandled: 23,
                avgDuration: 342,
                currentCall: {
                    customer: 'John Smith - Account Issue',
                    duration: 187
                }
            },
            {
                id: 2,
                name: 'Michael Chen',
                avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d016bf22-1763294444496.png",
                avatarAlt: 'Professional headshot of Asian man with glasses in navy suit with confident expression',
                status: 'available',
                callsHandled: 19,
                avgDuration: 298
            },
            {
                id: 3,
                name: 'Emily Rodriguez',
                avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1975607e9-1763295500639.png",
                avatarAlt: 'Professional headshot of Hispanic woman with long dark hair in white blouse smiling warmly',
                status: 'busy',
                callsHandled: 27,
                avgDuration: 315,
                currentCall: {
                    customer: 'Lisa Anderson - Billing Query',
                    duration: 245
                }
            },
            {
                id: 4,
                name: 'David Thompson',
                avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1215564b9-1763294454695.png",
                avatarAlt: 'Professional headshot of man with short blonde hair in gray suit with friendly smile',
                status: 'break',
                callsHandled: 21,
                avgDuration: 289
            },
            {
                id: 5,
                name: 'Priya Patel',
                avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_159c3e52f-1763295839833.png",
                avatarAlt: 'Professional headshot of Indian woman with black hair in blue blazer with professional demeanor',
                status: 'available',
                callsHandled: 18,
                avgDuration: 276
            },
            {
                id: 6,
                name: 'James Wilson',
                avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18d854688-1763295573707.png",
                avatarAlt: 'Professional headshot of African American man with short hair in black suit with confident smile',
                status: 'busy',
                callsHandled: 25,
                avgDuration: 331,
                currentCall: {
                    customer: 'Robert Davis - Technical Support',
                    duration: 412
                }
            },
            {
                id: 7,
                name: 'Amanda Martinez',
                avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a36548bd-1763296665300.png",
                avatarAlt: 'Professional headshot of woman with curly brown hair in red blouse with warm smile',
                status: 'available',
                callsHandled: 22,
                avgDuration: 305
            },
            {
                id: 8,
                name: 'Kevin O\'Brien',
                avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1b1e6acfc-1763301827675.png",
                avatarAlt: 'Professional headshot of man with red hair in green tie with friendly expression',
                status: 'offline',
                callsHandled: 16,
                avgDuration: 267
            }];


        setChartData(generateChartData());
        setAlerts(mockAlerts);
        setAgents(mockAgents);

        const interval = setInterval(() => {
            setMetrics((prev) => ({
                activeCalls: Math.max(0, prev?.activeCalls + Math.floor(Math.random() * 7) - 3),
                avgWaitTime: Math.max(0, prev?.avgWaitTime + Math.floor(Math.random() * 11) - 5),
                agentsAvailable: Math.max(0, Math.min(20, prev?.agentsAvailable + Math.floor(Math.random() * 5) - 2)),
                serviceLevel: Math.max(80, Math.min(100, prev?.serviceLevel + (Math.random() * 2 - 1)))
            }));

            setChartData((prev) => {
                const newData = [...prev?.slice(1)];
                const now = new Date();
                newData?.push({
                    time: now?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                    timestamp: now?.toISOString(),
                    calls: Math.floor(Math.random() * 30) + 20,
                    queueDepth: Math.floor(Math.random() * 15) + 5
                });
                return newData;
            });
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const handleDataPointClick = (data) => {
        console.log('Chart data point clicked:', data);
    };

    const handleAlertAction = (alertId, actionType) => {
        console.log('Alert action:', alertId, actionType);
    };

    const handleAgentAction = (agentId, actionType) => {
        console.log('Agent action:', agentId, actionType);
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
                <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
                        <MetricCard
                            title="Active Calls"
                            value={metrics?.activeCalls}
                            trend="up"
                            trendValue="+12%"
                            icon="phone"
                            threshold={{ type: 'below', value: 50 }}
                            sparklineData={chartData?.slice(-10)?.map((d) => d?.calls)} />

                        <MetricCard
                            title="Avg Wait Time"
                            value={metrics?.avgWaitTime}
                            unit="sec"
                            trend="down"
                            trendValue="-8%"
                            icon="clock"
                            threshold={{ type: 'below', value: 30 }}
                            sparklineData={chartData?.slice(-10)?.map((d) => d?.queueDepth * 2)} />

                        <MetricCard
                            title="Agents Available"
                            value={metrics?.agentsAvailable}
                            trend="up"
                            trendValue="+3"
                            icon="users"
                            threshold={{ type: 'above', value: 10 }}
                            sparklineData={Array.from({ length: 10 }, (_, i) => 10 + Math.floor(Math.random() * 5))} />

                        <MetricCard
                            title="Service Level"
                            value={metrics?.serviceLevel?.toFixed(1)}
                            unit="%"
                            trend="up"
                            trendValue="+2.3%"
                            icon="trending-up"
                            threshold={{ type: 'above', value: 90 }}
                            sparklineData={Array.from({ length: 10 }, (_, i) => 88 + Math.random() * 8)} />

                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
                        <div className="lg:col-span-2">
                            <CallVolumeChart
                                data={chartData}
                                onDataPointClick={handleDataPointClick} />

                        </div>
                        <div className="lg:col-span-1">
                            <AlertFeed
                                alerts={alerts}
                                onAlertAction={handleAlertAction} />

                        </div>
                    </div>

                    <AgentStatusGrid
                        agents={agents}
                        onAgentAction={handleAgentAction} />

                </div>
            </main>
        </div>);

};

export default RealTimeOperations;