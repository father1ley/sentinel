import {
  AlertTriangle,
  ShieldCheck,
  CircleAlert,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";

const alerts = [
  {
    title: "PowerShell launched from Temp",
    level: "Critical",
    icon: AlertTriangle,
    color: "text-red-500",
  },
  {
    title: "15 new outbound connections",
    level: "Warning",
    icon: CircleAlert,
    color: "text-yellow-500",
  },
  {
    title: "Windows Defender scan completed",
    level: "Info",
    icon: ShieldCheck,
    color: "text-green-500",
  },
];

export default function AlertsPanel() {
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>Recent Alerts</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {alerts.map((alert) => {
          const Icon = alert.icon;

          return (
            <div
              key={alert.title}
              className="flex items-center gap-4 rounded-xl border p-3"
            >
              <Icon
                className={`${alert.color}`}
                size={22}
              />

              <div>
                <h3 className="font-medium">
                  {alert.title}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {alert.level}
                </p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}