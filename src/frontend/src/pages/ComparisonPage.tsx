import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ComparisonTable from '@/components/ComparisonTable';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function ComparisonPage() {
  const benefitsData = [
    { name: 'Solar Heating', score: 85, fill: 'oklch(0.65 0.15 155)' },
    { name: 'Solar Cells', score: 80, fill: 'oklch(0.65 0.15 155)' },
    { name: 'Hydropower', score: 90, fill: 'oklch(0.60 0.15 220)' },
    { name: 'Wind Power', score: 82, fill: 'oklch(0.60 0.15 220)' },
  ];

  const drawbacksData = [
    { name: 'Solar Heating', score: 45, fill: 'oklch(0.65 0.15 155)' },
    { name: 'Solar Cells', score: 50, fill: 'oklch(0.65 0.15 155)' },
    { name: 'Hydropower', score: 60, fill: 'oklch(0.60 0.15 220)' },
    { name: 'Wind Power', score: 55, fill: 'oklch(0.60 0.15 220)' },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-12">
        <h1 className="text-4xl font-bold mb-4">Energy Source Comparison</h1>
        <p className="text-lg text-muted-foreground">
          Compare the four main renewable energy sources to understand their strengths, weaknesses, and best use cases.
        </p>
      </div>

      {/* Comparison Table */}
      <section className="max-w-6xl mx-auto mb-12">
        <ComparisonTable />
      </section>

      {/* Dashboard Charts */}
      <section className="max-w-6xl mx-auto mb-12">
        <h2 className="text-3xl font-bold mb-8">Performance Dashboard</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Benefits Chart */}
          <Card className="border-eco-green/20">
            <CardHeader>
              <CardTitle className="text-xl">Overall Benefits Score</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={benefitsData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    stroke="oklch(var(--foreground) / 0.7)"
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="oklch(var(--foreground) / 0.7)"
                    style={{ fontSize: '12px' }}
                    label={{ value: 'Score (0-100)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'oklch(var(--card))',
                      border: '1px solid oklch(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="score" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-sm text-muted-foreground mt-4">
                Higher scores indicate greater overall benefits including efficiency, reliability, and environmental impact.
              </p>
            </CardContent>
          </Card>

          {/* Drawbacks Chart */}
          <Card className="border-eco-blue/20">
            <CardHeader>
              <CardTitle className="text-xl">Overall Drawbacks Score</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={drawbacksData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    stroke="oklch(var(--foreground) / 0.7)"
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="oklch(var(--foreground) / 0.7)"
                    style={{ fontSize: '12px' }}
                    label={{ value: 'Score (0-100)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'oklch(var(--card))',
                      border: '1px solid oklch(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="score" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-sm text-muted-foreground mt-4">
                Higher scores indicate greater challenges including cost, environmental impact, and reliability concerns.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Key Insights */}
      <section className="max-w-6xl mx-auto">
        <Card className="border-eco-green/20 bg-gradient-to-br from-eco-green/5 to-eco-blue/5">
          <CardHeader>
            <CardTitle className="text-2xl">Key Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-2">Most Efficient</h3>
              <p>
                Hydropower leads in efficiency (85-90%), making it the most effective at converting energy. However, it requires specific geographic conditions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Most Accessible</h3>
              <p>
                Solar technologies (both heating and cells) can be installed almost anywhere, making them the most accessible options for homes and businesses.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Best for Large-Scale</h3>
              <p>
                Wind power and hydropower are ideal for large-scale electricity generation, providing power to entire communities and regions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Lowest Environmental Impact</h3>
              <p>
                Solar heating and solar cells have the lowest environmental impact, producing no emissions and requiring minimal land disruption.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
