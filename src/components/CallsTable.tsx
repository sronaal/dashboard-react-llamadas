import { Download } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";

interface Call {
  id: string;
  date: string;
  time: string;
  agent: string;
  duration: string;
  status: "answered" | "missed" | "waiting";
  extension: string;
}

const calls: Call[] = [
  {
    id: "1",
    date: "2025-10-25",
    time: "09:15:23",
    agent: "Juan Pérez",
    duration: "00:05:32",
    status: "answered",
    extension: "101",
  },
  {
    id: "2",
    date: "2025-10-25",
    time: "09:18:45",
    agent: "María García",
    duration: "00:00:00",
    status: "missed",
    extension: "102",
  },
  {
    id: "3",
    date: "2025-10-25",
    time: "09:22:10",
    agent: "Carlos López",
    duration: "00:03:15",
    status: "answered",
    extension: "103",
  },
  {
    id: "4",
    date: "2025-10-25",
    time: "09:28:33",
    agent: "Juan Pérez",
    duration: "00:07:42",
    status: "answered",
    extension: "101",
  },
  {
    id: "5",
    date: "2025-10-25",
    time: "09:35:12",
    agent: "Ana Martínez",
    duration: "00:02:18",
    status: "waiting",
    extension: "104",
  },
  {
    id: "6",
    date: "2025-10-25",
    time: "09:41:56",
    agent: "María García",
    duration: "00:04:55",
    status: "answered",
    extension: "102",
  },
  {
    id: "7",
    date: "2025-10-25",
    time: "09:48:21",
    agent: "Carlos López",
    duration: "00:00:00",
    status: "missed",
    extension: "103",
  },
  {
    id: "8",
    date: "2025-10-25",
    time: "09:52:08",
    agent: "Juan Pérez",
    duration: "00:06:30",
    status: "answered",
    extension: "101",
  },
];

const statusConfig = {
  answered: { label: "Contestada", variant: "default" as const },
  missed: { label: "Perdida", variant: "destructive" as const },
  waiting: { label: "En espera", variant: "secondary" as const },
};

export function CallsTable() {
  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-gray-900">Detalle de llamadas</h2>
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Exportar CSV
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha</TableHead>
              <TableHead>Hora</TableHead>
              <TableHead>Agente</TableHead>
              <TableHead>Duración</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Extensión</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {calls.map((call) => (
              <TableRow key={call.id}>
                <TableCell>{call.date}</TableCell>
                <TableCell>{call.time}</TableCell>
                <TableCell>{call.agent}</TableCell>
                <TableCell>{call.duration}</TableCell>
                <TableCell>
                  <Badge variant={statusConfig[call.status].variant}>
                    {statusConfig[call.status].label}
                  </Badge>
                </TableCell>
                <TableCell>{call.extension}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
