import { DashboardLayout } from "@/components/DashboardLayout";
import { LogVolumeChart } from "@/components/dashboard/LogVolumeChart";
import { AnomalyTimeline } from "@/components/dashboard/AnomalyTimeline";

const PredictionsPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Predictions
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            AI predictions and analytics timeline.
          </p>
        </div>

        <LogVolumeChart />
        <AnomalyTimeline />
      </div>
    </DashboardLayout>
  );
};

export default PredictionsPage;