import MetricCard from "@/components/dashboard/MetricCard";
import CpuChart from "@/components/dashboard/CpuChart";
import AlertsPanel from "@/components/dashboard/AlertsPanel";
import HealthCard from "@/components/dashboard/HealthCard";
import ProcessesTable from "@/components/dashboard/ProcessesTable";

import {
  Cpu,
  MemoryStick,
  HardDrive,
  ShieldAlert,
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-6 p-6">

      {/* Top Metrics */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <MetricCard
          title="CPU Usage"
          value="37%"
          icon={Cpu}
          trend={5}
          subtitle="Normal"
        />

        <MetricCard
          title="RAM Usage"
          value="62%"
          icon={MemoryStick}
          trend={2}
          subtitle="16 GB Installed"
        />

        <MetricCard
          title="Disk Usage"
          value="41%"
          icon={HardDrive}
          trend={-1}
          subtitle="512 GB SSD"
        />

        <MetricCard
          title="Threat Score"
          value="Low"
          icon={ShieldAlert}
          subtitle="0 Active Threats"
          color="text-red-500"
        />

      </div>

      {/* CPU Chart */}
      <CpuChart />

      {/* Alerts + Health */}
      <div className="grid gap-6 lg:grid-cols-2">
        <AlertsPanel />
        <HealthCard />
      </div>

      {/* Running Processes */}
      <ProcessesTable />

    </div>
  );
}