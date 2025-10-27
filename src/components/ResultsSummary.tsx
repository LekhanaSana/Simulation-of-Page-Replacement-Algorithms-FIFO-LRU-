import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ResultsSummaryProps {
  fifoFaults: number;
  fifoHits: number;
  lruFaults: number;
  lruHits: number;
  totalPages: number;
}

export const ResultsSummary = ({
  fifoFaults,
  fifoHits,
  lruFaults,
  lruHits,
  totalPages,
}: ResultsSummaryProps) => {
  const fifoHitRatio = ((fifoHits / totalPages) * 100).toFixed(2);
  const lruHitRatio = ((lruHits / totalPages) * 100).toFixed(2);
  const winner = fifoFaults < lruFaults ? "FIFO" : lruFaults < fifoFaults ? "LRU" : "Tie";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Results Summary</CardTitle>
        <CardDescription>
          Performance comparison between FIFO and LRU algorithms
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Metric</th>
                <th className="text-center py-3 px-4 font-medium text-muted-foreground">FIFO</th>
                <th className="text-center py-3 px-4 font-medium text-muted-foreground">LRU</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-3 px-4">Total Pages</td>
                <td className="text-center py-3 px-4 font-mono">{totalPages}</td>
                <td className="text-center py-3 px-4 font-mono">{totalPages}</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 px-4">Page Faults</td>
                <td className="text-center py-3 px-4">
                  <Badge variant="destructive" className="font-mono">
                    {fifoFaults}
                  </Badge>
                </td>
                <td className="text-center py-3 px-4">
                  <Badge variant="destructive" className="font-mono">
                    {lruFaults}
                  </Badge>
                </td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 px-4">Page Hits</td>
                <td className="text-center py-3 px-4">
                  <Badge variant="secondary" className="bg-success text-success-foreground font-mono">
                    {fifoHits}
                  </Badge>
                </td>
                <td className="text-center py-3 px-4">
                  <Badge variant="secondary" className="bg-success text-success-foreground font-mono">
                    {lruHits}
                  </Badge>
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Hit Ratio</td>
                <td className="text-center py-3 px-4 font-mono text-lg font-bold">
                  {fifoHitRatio}%
                </td>
                <td className="text-center py-3 px-4 font-mono text-lg font-bold">
                  {lruHitRatio}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground mb-2">Best Performance</p>
          <Badge variant="default" className="text-lg px-4 py-2">
            {winner === "Tie" ? "Equal Performance" : `${winner} Algorithm`}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};
