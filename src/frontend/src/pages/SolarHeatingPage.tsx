import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import EnergyChart from '@/components/EnergyChart';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function SolarHeatingPage() {
  const advantages = [
    'Reduces electricity bills by heating water using free solar energy',
    'Low maintenance costs once installed',
    'Reduces carbon footprint and greenhouse gas emissions',
    'Works well in most climates, even on cloudy days',
  ];

  const disadvantages = [
    'High initial installation costs',
    'Depends on sunlight availability and weather conditions',
    'Requires roof space and proper orientation',
    'May need backup heating system for cloudy periods',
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
            <h1 className="text-4xl font-bold mb-2">Solar Heating Systems</h1>
            <Badge className="bg-eco-green hover:bg-eco-green/90">Thermal Energy</Badge>
          </div>
        </div>
      </div>

      {/* Definition */}
      <section className="max-w-4xl mx-auto mb-12">
        <Card className="border-eco-green/20 bg-gradient-to-br from-eco-green/5 to-background">
          <CardHeader>
            <CardTitle className="text-2xl">What are Solar Heating Systems?</CardTitle>
          </CardHeader>
          <CardContent className="text-lg">
            <p>
              Solar heating systems, also called solar thermal systems, use the sun's energy to heat water or air for homes and buildings. These systems capture sunlight using special collectors and convert it directly into heat energy, which can be used for hot water, space heating, or even swimming pools.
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
              src="/assets/generated/solar-heating-diagram.dim_600x400.png"
              alt="Solar Heating System Diagram"
              className="w-full rounded-lg"
            />
          </CardContent>
        </Card>
      </section>

      {/* How It Works */}
      <section className="max-w-4xl mx-auto mb-12">
        <Card className="border-eco-green/20">
          <CardHeader>
            <CardTitle className="text-2xl">How Solar Heating Systems Work</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-4 text-lg">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  1
                </span>
                <span>
                  <strong>Solar collectors</strong> (usually flat panels or tubes) are installed on the roof where they can receive maximum sunlight.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  2
                </span>
                <span>
                  <strong>Sunlight hits the collectors</strong> and heats up a special fluid (water or antifreeze mixture) inside the panels.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  3
                </span>
                <span>
                  <strong>The heated fluid</strong> is pumped through pipes to a storage tank where it transfers its heat to the water supply.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  4
                </span>
                <span>
                  <strong>Hot water is stored</strong> in an insulated tank and can be used throughout the day for showers, washing, and heating.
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
        <EnergyChart advantages={4} disadvantages={4} title="Solar Heating Systems: Advantages vs Disadvantages" />
      </section>
    </div>
  );
}
