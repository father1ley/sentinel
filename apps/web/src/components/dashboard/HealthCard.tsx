import {
  ShieldCheck,
  Cpu,
  HardDrive,
  Wifi,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";

export default function HealthCard() {
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>System Health</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex justify-center">
          <div className="flex h-36 w-36 items-center justify-center rounded-full border-8 border-green-500">
            <div className="text-center">
              <h1 className="text-4xl font-bold">96%</h1>
              <p className="text-sm text-muted-foreground">
                Healthy
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="flex items-center gap-2">
              <Cpu size={18} />
              CPU
            </span>

            <span>Normal</span>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2">
              <HardDrive size={18} />
              Disk
            </span>

            <span>Healthy</span>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2">
              <Wifi size={18} />
              Network
            </span>

            <span>Secure</span>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2">
              <ShieldCheck size={18} />
              Protection
            </span>

            <span className="text-green-500">
              Active
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}