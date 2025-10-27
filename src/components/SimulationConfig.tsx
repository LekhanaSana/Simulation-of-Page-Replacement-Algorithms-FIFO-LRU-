import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw } from "lucide-react";

interface SimulationConfigProps {
  onStart: (pages: number[], frames: number) => void;
  onReset: () => void;
  isSimulating: boolean;
}

export const SimulationConfig = ({ onStart, onReset, isSimulating }: SimulationConfigProps) => {
  const [referenceString, setReferenceString] = useState("7,0,1,2,0,3,0,4,2,3,0,3,2");
  const [frameCount, setFrameCount] = useState(3);

  const handleStart = () => {
    const pages = referenceString
      .split(",")
      .map((s) => parseInt(s.trim()))
      .filter((n) => !isNaN(n));
    onStart(pages, frameCount);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Configuration</CardTitle>
        <CardDescription>
          Set up your page reference string and memory frame count
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="reference-string">Page Reference String</Label>
          <Input
            id="reference-string"
            placeholder="e.g., 7,0,1,2,0,3,0,4,2,3,0,3,2"
            value={referenceString}
            onChange={(e) => setReferenceString(e.target.value)}
            disabled={isSimulating}
          />
          <p className="text-sm text-muted-foreground">
            Enter comma-separated page numbers
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="frame-count">Number of Frames</Label>
          <Input
            id="frame-count"
            type="number"
            min={1}
            max={10}
            value={frameCount}
            onChange={(e) => setFrameCount(parseInt(e.target.value) || 3)}
            disabled={isSimulating}
          />
          <p className="text-sm text-muted-foreground">
            Available memory frames (1-10)
          </p>
        </div>

        <div className="flex gap-2">
          {!isSimulating ? (
            <Button onClick={handleStart} className="flex-1">
              <Play className="mr-2 h-4 w-4" />
              Start Simulation
            </Button>
          ) : (
            <Button onClick={onReset} variant="secondary" className="flex-1">
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
