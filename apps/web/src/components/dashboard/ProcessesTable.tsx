import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";

const processes = [
  {
    name: "chrome.exe",
    pid: 4620,
    cpu: "5%",
    ram: "430 MB",
    status: "Running",
  },
  {
    name: "discord.exe",
    pid: 1028,
    cpu: "2%",
    ram: "280 MB",
    status: "Running",
  },
  {
    name: "explorer.exe",
    pid: 864,
    cpu: "1%",
    ram: "120 MB",
    status: "Running",
  },
  {
    name: "powershell.exe",
    pid: 7860,
    cpu: "8%",
    ram: "65 MB",
    status: "Monitoring",
  },
];

export default function ProcessesTable() {
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>Running Processes</CardTitle>
      </CardHeader>

      <CardContent>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="pb-3">Process</th>
              <th>PID</th>
              <th>CPU</th>
              <th>Memory</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {processes.map((process) => (
              <tr
                key={process.pid}
                className="border-b last:border-0"
              >
                <td className="py-4">{process.name}</td>
                <td>{process.pid}</td>
                <td>{process.cpu}</td>
                <td>{process.ram}</td>
                <td>
                  <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm text-green-500">
                    {process.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}