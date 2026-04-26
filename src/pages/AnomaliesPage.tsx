import { DashboardLayout } from "@/components/DashboardLayout";
import { AnomalyPanel } from "@/components/dashboard/AnomalyPanel";
import { AnomalyTimeline } from "@/components/dashboard/AnomalyTimeline";

const AnomaliesPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Anomalies
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            View detected anomalies and timeline.
          </p>
        </div>

        <AnomalyTimeline />
        <AnomalyPanel />
      </div>
    </DashboardLayout>
  );
};

export default AnomaliesPage;