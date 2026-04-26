import { DashboardLayout } from "@/components/DashboardLayout";
import { MetricsRow } from "@/components/dashboard/MetricsRow";

const HealthPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Health
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Monitor system health and performance metrics.
          </p>
        </div>

        <MetricsRow />
      </div>
    </DashboardLayout>
  );
};

export default HealthPage;