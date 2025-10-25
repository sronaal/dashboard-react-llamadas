import { CalendarIcon } from "lucide-react";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Label } from "./ui/label";
import { Card } from "./ui/card";

interface FiltersProps {
  onFilterChange: (filters: any) => void;
}

export function Filters({ onFilterChange }: FiltersProps) {
  return (
    <Card className="p-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-2">
          <Label>Rango de fechas</Label>
          <Button variant="outline" className="w-full justify-start">
            <CalendarIcon className="mr-2 h-4 w-4" />
            Últimos 7 días
          </Button>
        </div>

        <div className="space-y-2">
          <Label>Tipo de llamada</Label>
          <Select defaultValue="all">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="inbound">Entrantes</SelectItem>
              <SelectItem value="outbound">Salientes</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Agente</Label>
          <Select defaultValue="all">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="agent1">Juan Pérez</SelectItem>
              <SelectItem value="agent2">María García</SelectItem>
              <SelectItem value="agent3">Carlos López</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Extensión</Label>
          <Select defaultValue="all">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="101">101</SelectItem>
              <SelectItem value="102">102</SelectItem>
              <SelectItem value="103">103</SelectItem>
              <SelectItem value="104">104</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Estado</Label>
          <Select defaultValue="all">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="answered">Contestada</SelectItem>
              <SelectItem value="missed">Perdida</SelectItem>
              <SelectItem value="waiting">En espera</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
