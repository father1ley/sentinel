import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card";

const data = [
  { time: "10:00", cpu: 22 },
  { time: "10:01", cpu: 35 },
  { time: "10:02", cpu: 48 },
  { time: "10:03", cpu: 31 },
  { time: "10:04", cpu: 55 },
  { time: "10:05", cpu: 42 },
  { time: "10:06", cpu: 61 },
  { time: "10:07", cpu: 39 },
];

export default function CpuChart() {
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>CPU Usage</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="time" />

              <YAxis domain={[0, 100]} />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="cpu"
                stroke="#06b6d4"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}