import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import EnergyChart from '@/components/EnergyChart';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function SolarCellsPage() {
  const advantages = [
    'Produces clean electricity with zero emissions',
    'Can be installed on rooftops or in solar farms',
    'Low operating costs and minimal maintenance required',
    'Modular system that can be expanded over time',
  ];

  const disadvantages = [
    'High upfront costs for panels and installation',
    'Only generates electricity during daylight hours',
    'Efficiency decreases in cloudy or rainy weather',
    'Requires significant space for large-scale installations',
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="flex items-center gap-4 mb-6">
          <img
            src="/assets/generated/icon-sun.dim_128x128.png"
            alt="Solar Icon"
            className="w-16 h-16"
          />
          <div>
            <h1 className="text-4xl font-bold mb-2">Solar Cells (Photovoltaic Cells)</h1>
            <Badge className="bg-eco-green hover:bg-eco-green/90">Electrical Energy</Badge>
          </div>
        </div>
      </div>

      {/* Definition */}
      <section className="max-w-4xl mx-auto mb-12">
        <Card className="border-eco-green/20 bg-gradient-to-br from-eco-green/5 to-background">
          <CardHeader>
            <CardTitle className="text-2xl">What are Solar Cells?</CardTitle>
          </CardHeader>
          <CardContent className="text-lg">
            <p>
              Solar cells, also known as photovoltaic (PV) cells, are devices that convert sunlight directly into electricity. Made from semiconductor materials like silicon, these cells create an electric current when sunlight hits them. Multiple solar cells are connected together to form solar panels, which can power homes, businesses, and even entire communities.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Diagram */}
      <section className="max-w-4xl mx-auto mb-12">
        <Card className="border-eco-green/20">
          <CardHeader>
            <CardTitle className="text-2xl">System Diagram</CardTitle>
          </CardHeader>
          <CardContent>
            <img
              src="/assets/generated/solar-cell-diagram.dim_600x400.png"
              alt="Solar Cell Diagram"
              className="w-full rounded-lg"
            />
          </CardContent>
        </Card>
      </section>

      {/* How It Works */}
      <section className="max-w-4xl mx-auto mb-12">
        <Card className="border-eco-green/20">
          <CardHeader>
            <CardTitle className="text-2xl">How Solar Cells Work</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-4 text-lg">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  1
                </span>
                <span>
                  <strong>Photons from sunlight</strong> strike the surface of the solar cell, which is made of semiconductor material (usually silicon).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  2
                </span>
                <span>
                  <strong>The photons knock electrons loose</strong> from the atoms in the semiconductor material, creating free electrons.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  3
                </span>
                <span>
                  <strong>An electric field</strong> built into the cell forces these free electrons to flow in a specific direction, creating an electric current.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  4
                </span>
                <span>
                  <strong>Metal contacts</strong> on the cell collect the electrons and transfer them to wires, where the electricity can be used or stored in batteries.
                </span>
              </li>
            </ol>
          </CardContent>
        </Card>
      </section>

      {/* Advantages and Disadvantages */}
      <section className="max-w-4xl mx-auto mb-12">
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-eco-green/20">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <CheckCircle2 className="h-6 w-6 text-eco-green" />
                Advantages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {advantages.map((advantage, index) => (
                  <li key={index} className="flex gap-2">
                    <CheckCircle2 className="h-5 w-5 text-eco-green flex-shrink-0 mt-0.5" />
                    <span>{advantage}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-eco-blue/20">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <XCircle className="h-6 w-6 text-eco-blue" />
                Disadvantages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {disadvantages.map((disadvantage, index) => (
                  <li key={index} className="flex gap-2">
                    <XCircle className="h-5 w-5 text-eco-blue flex-shrink-0 mt-0.5" />
                    <span>{disadvantage}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Chart */}
      <section className="max-w-4xl mx-auto">
        <EnergyChart advantages={4} disadvantages={4} title="Solar Cells: Advantages vs Disadvantages" />
      </section>
    </div>
  );
}
