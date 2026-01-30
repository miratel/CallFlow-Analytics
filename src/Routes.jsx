import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import CustomerAnalytics from './pages/customer-analytics';
import RealTimeOperations from './pages/real-time-operations';
import ExecutiveSummary from './pages/executive-summary';
import AgentPerformance from './pages/agent-performance';

const Routes = () => {
    return (
        <BrowserRouter>
            <ErrorBoundary>
                <ScrollToTop />
                <RouterRoutes>
                    {/* Define your route here */}
                    <Route path="/" element={<RealTimeOperations />} />
                    <Route path="/customer-analytics" element={<CustomerAnalytics />} />
                    <Route path="/real-time-operations" element={<RealTimeOperations />} />
                    <Route path="/executive-summary" element={<ExecutiveSummary />} />
                    <Route path="/agent-performance" element={<AgentPerformance />} />
                    <Route path="*" element={<NotFound />} />
                </RouterRoutes>
            </ErrorBoundary>
        </BrowserRouter>
    );
};

export default Routes;
