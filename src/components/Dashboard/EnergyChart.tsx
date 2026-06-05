import { Card } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { energyData } from "@/constants/dashboardData";

interface EnergyChartProps {
  showDetailed?: boolean;
}

export const EnergyChart = ({ showDetailed = false }: EnergyChartProps) => {
  return (
    <Card className="mt-6 p-6">
      <h2 className="text-xl font-semibold mb-4">
        Energy Production vs Consumption
      </h2>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={energyData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="production"
              stroke="#0EA5E9"
              name="Production"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="consumption"
              stroke="#8B5CF6"
              name="Consumption"
              strokeWidth={2}
            />
            {showDetailed && (
              <Line
                type="monotone"
                dataKey="heatPump"
                stroke="#22C55E"
                name="Heat Pump"
                strokeWidth={2}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};