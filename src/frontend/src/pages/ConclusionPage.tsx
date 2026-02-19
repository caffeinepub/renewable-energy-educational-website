import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf, TrendingUp, Globe, Lightbulb } from 'lucide-react';

export default function ConclusionPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-12 text-center">
        <div className="flex justify-center mb-6">
          <img
            src="/assets/generated/icon-leaf.dim_128x128.png"
            alt="Sustainability Icon"
            className="w-20 h-20"
          />
        </div>
        <h1 className="text-4xl font-bold mb-4">The Future of Renewable Energy</h1>
        <p className="text-lg text-muted-foreground">
          Understanding our path toward a sustainable energy future
        </p>
      </div>

      {/* Main Conclusion */}
      <section className="max-w-4xl mx-auto mb-12">
        <Card className="border-eco-green/20 bg-gradient-to-br from-eco-green/5 via-eco-blue/5 to-background">
          <CardHeader>
            <CardTitle className="text-2xl">A Sustainable Energy Future</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-lg">
            <p>
              The future of energy is undeniably renewable. As technology advances and costs continue to decrease, renewable energy sources are becoming more efficient and accessible than ever before. Solar, wind, hydro, and other renewable technologies are no longer just alternatives—they are becoming the primary sources of energy worldwide.
            </p>
            <p>
              The transition to renewable energy is essential for combating climate change, reducing air pollution, and ensuring energy security for future generations. Countries around the world are setting ambitious goals to increase their renewable energy capacity, with many aiming for 100% renewable electricity within the next few decades.
            </p>
            <p>
              Innovation continues to drive the renewable energy sector forward. Improvements in battery storage technology, smart grid systems, and energy efficiency are making it easier to integrate renewable sources into our daily lives. As these technologies mature, renewable energy will become even more reliable and cost-effective.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Most Sustainable Source */}
      <section className="max-w-4xl mx-auto mb-12">
        <Card className="border-eco-green/20">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-eco-green" />
              The Most Sustainable Energy Source
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-lg">
            <div className="bg-eco-green/10 border border-eco-green/20 rounded-lg p-6 mb-4">
              <h3 className="text-xl font-bold mb-2 text-eco-green">Solar Energy (Combined)</h3>
              <Badge className="bg-eco-green hover:bg-eco-green/90 mb-4">Most Sustainable Overall</Badge>
              <p className="mb-4">
                When considering both solar heating systems and photovoltaic cells together, solar energy emerges as the most sustainable renewable energy source for several compelling reasons:
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Universal Availability</h4>
                  <p>
                    Sunlight is available everywhere on Earth, making solar energy accessible to virtually every community, from remote villages to major cities. Unlike hydropower or wind, which require specific geographic conditions, solar panels can be installed almost anywhere.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Minimal Environmental Impact</h4>
                  <p>
                    Solar installations have the lowest environmental footprint among renewable sources. They don't disrupt ecosystems, don't require damming rivers, produce no noise pollution, and pose no threat to wildlife. Once installed, they generate clean energy with zero emissions.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Scalability and Flexibility</h4>
                  <p>
                    Solar systems can be scaled from small rooftop installations powering a single home to massive solar farms generating electricity for entire cities. This flexibility allows communities of any size to adopt solar energy at their own pace and budget.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green text-white flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Rapidly Decreasing Costs</h4>
                  <p>
                    Solar technology costs have dropped by over 90% in the past decade, making it one of the cheapest sources of electricity in many regions. This trend continues, making solar increasingly affordable for everyone.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Future Outlook */}
      <section className="max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl font-bold mb-6">Looking Ahead</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-eco-green/20">
            <CardHeader>
              <Globe className="h-10 w-10 text-eco-green mb-2" />
              <CardTitle>Global Adoption</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                More countries are committing to renewable energy targets, with solar leading the way in new installations worldwide.
              </p>
            </CardContent>
          </Card>

          <Card className="border-eco-blue/20">
            <CardHeader>
              <Lightbulb className="h-10 w-10 text-eco-blue mb-2" />
              <CardTitle>Innovation</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                Continued research is improving efficiency, storage capabilities, and integration with existing power grids.
              </p>
            </CardContent>
          </Card>

          <Card className="border-eco-green/20">
            <CardHeader>
              <Leaf className="h-10 w-10 text-eco-green mb-2" />
              <CardTitle>Sustainability</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                Renewable energy is key to achieving global climate goals and ensuring a livable planet for future generations.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Final Message */}
      <section className="max-w-4xl mx-auto">
        <Card className="border-eco-green/20 bg-gradient-to-br from-eco-green/10 to-eco-blue/10">
          <CardContent className="py-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Your Role in the Energy Transition</h3>
            <p className="text-lg mb-4">
              Every individual can contribute to the renewable energy revolution. Whether it's supporting renewable energy policies, installing solar panels, or simply learning and sharing knowledge about sustainable energy, your actions matter.
            </p>
            <p className="text-lg font-semibold text-eco-green">
              Together, we can build a cleaner, greener, and more sustainable future for all.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
