import { Bell, Moon, Search, Shield, Sun } from "lucide-react";
import { Input } from "@workspace/ui/components/input";
import { useTheme } from "@/components/theme-provider";

export default function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-background px-6">
      <div className="flex items-center gap-3">
        <Shield className="h-7 w-7 text-cyan-400" />
        <div>
          <h1 className="text-xl font-bold">Sentinel</h1>
          <p className="text-xs text-muted-foreground">
            Threat Monitoring Platform
          </p>
        </div>
      </div>

      <div className="flex w-[350px] items-center">
        <div className="relative w-full">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            className="pl-10"
            placeholder="Search processes, IPs, threats..."
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <Bell className="h-5 w-5 cursor-pointer" />

        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="rounded-md p-2 transition hover:bg-accent"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5 cursor-pointer" />
          ) : (
            <Moon className="h-5 w-5 cursor-pointer" />
          )}
        </button>
      </div>
    </header>
  );
}