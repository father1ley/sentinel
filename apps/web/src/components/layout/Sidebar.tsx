import {
  LayoutDashboard,
  Activity,
  Network,
  Shield,
  FolderSearch,
  ScrollText,
  Settings,
  Search,
} from "lucide-react";

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Processes", icon: Activity },
  { title: "Network", icon: Network },
  { title: "Port Scanner", icon: Search },
  { title: "File Integrity", icon: FolderSearch },
  { title: "Threats", icon: Shield },
  { title: "Logs", icon: ScrollText },
  { title: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-72 h-screen border-r border-border bg-background p-5">
      <h2 className="mb-8 text-2xl font-bold text-cyan-400">
        Sentinel
      </h2>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition hover:bg-accent hover:text-accent-foreground"
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}