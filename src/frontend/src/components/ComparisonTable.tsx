import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ComparisonTable() {
  const data = [
    {
      source: 'Solar Heating Systems',
      efficiency: 'High (60-80%)',
      cost: 'Medium',
      environmental: 'Very Low Impact',
      availability: 'Daytime Only',
    },
    {
      source: 'Solar Cells (PV)',
      efficiency: 'Medium (15-22%)',
      cost: 'Medium-High',
      environmental: 'Very Low Impact',
      availability: 'Daytime Only',
    },
    {
      source: 'Hydropower',
      efficiency: 'Very High (85-90%)',
      cost: 'High Initial',
      environmental: 'Medium Impact',
      availability: 'Continuous',
    },
    {
      source: 'Wind Power',
      efficiency: 'Medium (35-45%)',
      cost: 'Medium',
      environmental: 'Low Impact',
      availability: 'Variable',
    },
  ];

  return (
    <Card className="border-eco-green/20">
      <CardHeader>
        <CardTitle>Energy Source Comparison</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-eco-green/5">
                <TableHead className="font-bold">Energy Source</TableHead>
                <TableHead className="font-bold">Efficiency</TableHead>
                <TableHead className="font-bold">Cost</TableHead>
                <TableHead className="font-bold">Environmental Impact</TableHead>
                <TableHead className="font-bold">Availability</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row, index) => (
                <TableRow key={index} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{row.source}</TableCell>
                  <TableCell>{row.efficiency}</TableCell>
                  <TableCell>{row.cost}</TableCell>
                  <TableCell>{row.environmental}</TableCell>
                  <TableCell>{row.availability}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
