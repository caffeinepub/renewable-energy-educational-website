import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun, Droplets, Wind, Leaf, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const energySources = [
    {
      title: 'Solar Heating Systems',
      description: 'Harness the sun\'s energy to heat water and spaces efficiently.',
      icon: Sun,
      path: '/solar-heating',
      color: 'from-orange-400 to-yellow-500',
    },
    {
      title: 'Solar Cells (PV)',
      description: 'Convert sunlight directly into electricity using photovoltaic technology.',
      icon: Sun,
      path: '/solar-cells',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      title: 'Hydropower',
      description: 'Generate clean electricity from the power of flowing water.',
      icon: Droplets,
      path: '/hydropower',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      title: 'Wind Power',
      description: 'Capture wind energy to produce sustainable electricity.',
      icon: Wind,
      path: '/wind-power',
      color: 'from-sky-400 to-blue-500',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-br from-eco-green/10 via-eco-blue/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-eco-green/10 border border-eco-green/20">
                <Leaf className="h-4 w-4 text-eco-green" />
                <span className="text-sm font-medium text-eco-green">Sustainable Future</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Discover the Power of{' '}
                <span className="bg-gradient-to-r from-eco-green to-eco-blue bg-clip-text text-transparent">
                  Renewable Energy
                </span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Learn about clean, sustainable energy sources that are shaping our future and protecting our planet for generations to come.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/solar-heating">
                  <Button size="lg" className="bg-eco-green hover:bg-eco-green/90">
                    Explore Energy Sources
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/comparison">
                  <Button size="lg" variant="outline" className="border-eco-green/30 hover:bg-eco-green/5">
                    Compare Technologies
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hero-renewable.dim_1200x400.png"
                alt="Renewable Energy Landscape"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What is Renewable Energy */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="border-eco-green/20 bg-gradient-to-br from-eco-green/5 to-eco-blue/5">
            <CardHeader>
              <CardTitle className="text-3xl">What is Renewable Energy?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-lg">
              <p>
                Renewable energy is energy that comes from natural sources that are constantly replenished. Unlike fossil fuels such as coal, oil, and natural gas, renewable energy sources will never run out. These clean energy sources include sunlight, wind, water, and geothermal heat.
              </p>
              <p>
                Renewable energy technologies convert these natural resources into usable forms of energy like electricity and heat. Because they don't produce harmful greenhouse gases or pollutants, renewable energy is essential for fighting climate change and creating a sustainable future.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Why Renewable Energy Matters</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-eco-green/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="h-6 w-6 text-eco-green" />
                  Environmental Protection
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Renewable energy produces little to no greenhouse gas emissions, helping to combat climate change and reduce air pollution. This protects ecosystems, wildlife, and human health.
                </p>
              </CardContent>
            </Card>
            <Card className="border-eco-blue/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="h-6 w-6 text-eco-blue" />
                  Future Generations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  By transitioning to renewable energy now, we ensure that future generations inherit a healthy planet with clean air, stable climate, and abundant natural resources.
                </p>
              </CardContent>
            </Card>
            <Card className="border-eco-green/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="h-6 w-6 text-eco-green" />
                  Energy Independence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Renewable energy sources are available locally in most regions, reducing dependence on imported fossil fuels and creating energy security for communities and nations.
                </p>
              </CardContent>
            </Card>
            <Card className="border-eco-blue/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="h-6 w-6 text-eco-blue" />
                  Economic Growth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  The renewable energy sector creates millions of jobs worldwide and drives innovation, offering economic opportunities while protecting the environment.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Energy Sources Grid */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Explore Renewable Energy Sources</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn about the four main types of renewable energy technologies and how they work to create a sustainable future.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {energySources.map((source) => (
            <Link key={source.path} to={source.path}>
              <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-eco-green/20 cursor-pointer group">
                <CardHeader>
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${source.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <source.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{source.title}</CardTitle>
                  <CardDescription className="text-base">{source.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full group-hover:bg-eco-green/10">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
