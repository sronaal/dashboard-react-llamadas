import { useState } from "react";
import { Phone, PhoneIncoming, PhoneMissed, Clock } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { StatCard } from "./components/StatCard";
import { Filters } from "./components/Filters";
import { CallsTable } from "./components/CallsTable";
import { Card } from "./components/ui/card";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

// Mock data for charts
const callsByHour = [
  { hour: "00:00", calls: 12 },
  { hour: "04:00", calls: 8 },
  { hour: "08:00", calls: 45 },
  { hour: "12:00", calls: 68 },
  { hour: "16:00", calls: 52 },
  { hour: "20:00", calls: 28 },
];

const callsDistribution = [
  { name: "Contestadas", value: 342, color: "#10b981" },
  { name: "Perdidas", value: 78, color: "#ef4444" },
];

const serverPerformance = [
  { time: "00:00", latency: 45 },
  { time: "04:00", latency: 38 },
  { time: "08:00", latency: 52 },
  { time: "12:00", latency: 68 },
  { time: "16:00", latency: 55 },
  { time: "20:00", latency: 42 },
];

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl space-y-6">
            {/* Page header */}
            <div>
              <h1 className="text-gray-900">Dashboard PBX</h1>
              <p className="text-gray-600">
                Monitoreo en tiempo real de llamadas y estadísticas
              </p>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Total de llamadas"
                value={420}
                icon={Phone}
                color="green"
              />
              <StatCard
                title="Llamadas contestadas"
                value={342}
                icon={PhoneIncoming}
                color="orange"
              />
              <StatCard
                title="Llamadas perdidas"
                value={78}
                icon={PhoneMissed}
                color="red"
              />
              <StatCard
                title="Llamadas en espera"
                value={12}
                icon={Clock}
                color="gray"
              />
            </div>

            {/* Filters */}
            <Filters onFilterChange={(filters) => console.log(filters)} />

            {/* Charts */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card className="p-6">
                <h3 className="mb-4 text-gray-900">Volumen de llamadas por hora</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={callsByHour}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="hour" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip />
                    <Bar dataKey="calls" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-gray-900">Distribución de llamadas</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={callsDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {callsDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6 lg:col-span-2">
                <h3 className="mb-4 text-gray-900">Rendimiento del servidor (latencia)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={serverPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="time" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="latency"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      dot={{ fill: "#8b5cf6", r: 4 }}
                      name="Latencia (ms)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Calls table */}
            <CallsTable />
          </div>
        </main>
      </div>
    </div>
  );
}
