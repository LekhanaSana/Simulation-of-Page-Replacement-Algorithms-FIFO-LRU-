import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { SimulationStep } from "@/pages/Index";
import { cn } from "@/lib/utils";

interface AlgorithmVisualizerProps {
  title: string;
  steps: SimulationStep[];
  referenceString: number[];
  frameCount: number;
}

export const AlgorithmVisualizer = ({
  title,
  steps,
  referenceString,
  frameCount,
}: AlgorithmVisualizerProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 800);
      return () => clearTimeout(timer);
    } else if (currentStep >= steps.length - 1) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, steps.length]);

  const step = steps[currentStep];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          Step {currentStep + 1} of {steps.length} | Page: {step?.page ?? "-"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Reference String Display */}
        <div>
          <h4 className="text-sm font-medium mb-2 text-muted-foreground">Reference String</h4>
          <div className="flex flex-wrap gap-1">
            {referenceString.map((page, idx) => (
              <div
                key={idx}
                className={cn(
                  "w-10 h-10 flex items-center justify-center rounded font-mono text-sm transition-all",
                  idx === currentStep
                    ? "bg-primary text-primary-foreground scale-110 shadow-lg"
                    : idx < currentStep
                    ? "bg-muted text-muted-foreground"
                    : "bg-card border-2 border-border"
                )}
              >
                {page}
              </div>
            ))}
          </div>
        </div>

        {/* Memory Frames */}
        <div>
          <h4 className="text-sm font-medium mb-2 text-muted-foreground">Memory Frames</h4>
          <div className="grid gap-2">
            {step?.frames.map((frame, idx) => (
              <div
                key={idx}
                className={cn(
                  "h-16 flex items-center justify-center rounded-lg font-mono text-2xl font-bold transition-all",
                  frame.page === null
                    ? "bg-muted text-muted-foreground border-2 border-dashed border-border"
                    : frame.isHit
                    ? "bg-success text-success-foreground shadow-md"
                    : frame.isFault
                    ? "bg-destructive text-destructive-foreground shadow-md animate-pulse"
                    : "bg-card border-2 border-border"
                )}
              >
                {frame.page ?? "-"}
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-destructive/10 rounded-lg p-4 text-center">
            <p className="text-sm text-muted-foreground mb-1">Page Faults</p>
            <p className="text-3xl font-bold text-destructive">{step?.pageFaults ?? 0}</p>
          </div>
          <div className="bg-success/10 rounded-lg p-4 text-center">
            <p className="text-sm text-muted-foreground mb-1">Page Hits</p>
            <p className="text-3xl font-bold text-success">{step?.pageHits ?? 0}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
            disabled={currentStep === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={currentStep >= steps.length - 1}
          >
            {isPlaying ? (
              <>
                <Pause className="mr-2 h-4 w-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                Play
              </>
            )}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentStep((prev) => Math.min(steps.length - 1, prev + 1))}
            disabled={currentStep >= steps.length - 1}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
