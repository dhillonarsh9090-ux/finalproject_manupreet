import { DashboardLayout } from "@/components/DashboardLayout";

const SettingsPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Settings
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your dashboard settings and preferences.
          </p>
        </div>

        <div className="glass-panel p-5 rounded-xl">
          <p className="text-foreground">Settings options will appear here.</p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;