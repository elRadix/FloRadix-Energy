import { Card } from "@/components/ui/card";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { annualSavingsDistribution as savingsData } from "@/constants/dashboardData";

export const SavingsDistribution = () => {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">Annual Savings Distribution</h2>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={savingsData}
              cx="50%"
              cy="50%"
              labelLine={true}
              label={({ name, value }) => `${name}: €${value}`}
              outerRadius={130}
              fill="#8884d8"
              dataKey="value"
            >
              {savingsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};