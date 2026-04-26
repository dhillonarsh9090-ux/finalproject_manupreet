import { DashboardLayout } from "@/components/DashboardLayout";
import { LogStream } from "@/components/dashboard/LogStream";

const LogsPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Log Explorer
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            View and monitor live logs in real time.
          </p>
        </div>

        <LogStream />
      </div>
    </DashboardLayout>
  );
};

export default LogsPage;