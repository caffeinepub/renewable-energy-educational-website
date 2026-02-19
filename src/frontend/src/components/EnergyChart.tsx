import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface EnergyChartProps {
  advantages: number;
  disadvantages: number;
  title?: string;
}

export default function EnergyChart({ advantages, disadvantages, title = 'Advantages vs Disadvantages' }: EnergyChartProps) {
  const data = [
    {
      category: 'Advantages',
      count: advantages,
      fill: 'oklch(0.65 0.15 155)',
    },
    {
      category: 'Disadvantages',
      count: disadvantages,
      fill: 'oklch(0.60 0.15 220)',
    },
  ];

  return (
    <Card className="border-eco-green/20">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(var(--border))" />
            <XAxis 
              dataKey="category" 
              stroke="oklch(var(--foreground) / 0.7)"
              style={{ fontSize: '14px' }}
            />
            <YAxis 
              stroke="oklch(var(--foreground) / 0.7)"
              style={{ fontSize: '14px' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'oklch(var(--card))',
                border: '1px solid oklch(var(--border))',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
