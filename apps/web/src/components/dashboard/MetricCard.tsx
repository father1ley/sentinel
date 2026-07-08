import { TrendingDown, TrendingUp } from "lucide-react";
import type { LucideProps } from "lucide-react";
import type { ComponentType } from "react";

import { Card, CardContent } from "@workspace/ui/components/card";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: ComponentType<LucideProps>;
  trend?: number;
  subtitle?: string;
  color?: string;
}

export default function MetricCard({
  title,
  value,
  icon: Icon,
  trend,
  subtitle,
  color = "text-cyan-400",
}: MetricCardProps) {
  return (
    <Card className="rounded-2xl border-border bg-card transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
      <CardContent className="flex items-center justify-between p-6">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>

          <h2 className="mt-2 text-3xl font-bold">{value}</h2>

          {subtitle && (
            <p className="mt-1 text-xs text-muted-foreground">
              {subtitle}
            </p>
          )}

          {trend !== undefined && (
            <div className="mt-3 flex items-center gap-1">
              {trend >= 0 ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}

              <span
                className={`text-sm ${
                  trend >= 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {Math.abs(trend)}%
              </span>
            </div>
          )}
        </div>

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-xl bg-muted ${color}`}
        >
          <Icon size={30} />
        </div>
      </CardContent>
    </Card>
  );
}