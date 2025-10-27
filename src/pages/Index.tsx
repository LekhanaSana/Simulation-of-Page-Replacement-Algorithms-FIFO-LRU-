import { useState } from "react";
import { SimulationConfig } from "@/components/SimulationConfig";
import { AlgorithmVisualizer } from "@/components/AlgorithmVisualizer";
import { ResultsSummary } from "@/components/ResultsSummary";
import { toast } from "sonner";

export interface PageFrame {
  page: number | null;
  isHit: boolean;
  isFault: boolean;
}

export interface SimulationStep {
  page: number;
  frames: PageFrame[];
  pageFaults: number;
  pageHits: number;
  replacedIndex?: number;
}

const Index = () => {
  const [referenceString, setReferenceString] = useState<number[]>([]);
  const [frameCount, setFrameCount] = useState(3);
  const [fifoSteps, setFifoSteps] = useState<SimulationStep[]>([]);
  const [lruSteps, setLruSteps] = useState<SimulationStep[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  const simulateFIFO = (pages: number[], frames: number): SimulationStep[] => {
    const steps: SimulationStep[] = [];
    const memory: (number | null)[] = Array(frames).fill(null);
    let pageFaults = 0;
    let pageHits = 0;
    let pointer = 0;

    pages.forEach((page) => {
      const isHit = memory.includes(page);
      
      if (isHit) {
        pageHits++;
        steps.push({
          page,
          frames: memory.map((p) => ({ page: p, isHit: p === page, isFault: false })),
          pageFaults,
          pageHits,
        });
      } else {
        pageFaults++;
        const replacedIndex = memory.includes(null) 
          ? memory.indexOf(null) 
          : pointer;
        
        memory[replacedIndex] = page;
        pointer = (replacedIndex + 1) % frames;
        
        steps.push({
          page,
          frames: memory.map((p, idx) => ({ 
            page: p, 
            isHit: false, 
            isFault: idx === replacedIndex 
          })),
          pageFaults,
          pageHits,
          replacedIndex,
        });
      }
    });

    return steps;
  };

  const simulateLRU = (pages: number[], frames: number): SimulationStep[] => {
    const steps: SimulationStep[] = [];
    const memory: (number | null)[] = Array(frames).fill(null);
    const lastUsed: Map<number, number> = new Map();
    let pageFaults = 0;
    let pageHits = 0;

    pages.forEach((page, time) => {
      const isHit = memory.includes(page);
      
      if (isHit) {
        pageHits++;
        lastUsed.set(page, time);
        steps.push({
          page,
          frames: memory.map((p) => ({ page: p, isHit: p === page, isFault: false })),
          pageFaults,
          pageHits,
        });
      } else {
        pageFaults++;
        let replacedIndex = memory.indexOf(null);
        
        if (replacedIndex === -1) {
          let lruPage = memory[0]!;
          let lruTime = lastUsed.get(lruPage) ?? -1;
          replacedIndex = 0;
          
          memory.forEach((p, idx) => {
            if (p !== null) {
              const pTime = lastUsed.get(p) ?? -1;
              if (pTime < lruTime) {
                lruTime = pTime;
                lruPage = p;
                replacedIndex = idx;
              }
            }
          });
        }
        
        memory[replacedIndex] = page;
        lastUsed.set(page, time);
        
        steps.push({
          page,
          frames: memory.map((p, idx) => ({ 
            page: p, 
            isHit: false, 
            isFault: idx === replacedIndex 
          })),
          pageFaults,
          pageHits,
          replacedIndex,
        });
      }
    });

    return steps;
  };

  const handleStartSimulation = (pages: number[], frames: number) => {
    if (pages.length === 0) {
      toast.error("Please enter a reference string");
      return;
    }

    setReferenceString(pages);
    setFrameCount(frames);
    setFifoSteps(simulateFIFO(pages, frames));
    setLruSteps(simulateLRU(pages, frames));
    setIsSimulating(true);
    toast.success("Simulation started!");
  };

  const handleReset = () => {
    setIsSimulating(false);
    setFifoSteps([]);
    setLruSteps([]);
    toast.info("Simulation reset");
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">
            Page Replacement Algorithm Simulator
          </h1>
          <p className="text-muted-foreground text-lg">
            Visualize and compare FIFO and LRU page replacement strategies
          </p>
        </header>

        <SimulationConfig 
          onStart={handleStartSimulation} 
          onReset={handleReset}
          isSimulating={isSimulating}
        />

        {isSimulating && (
          <>
            <div className="grid md:grid-cols-2 gap-6">
              <AlgorithmVisualizer
                title="FIFO (First In First Out)"
                steps={fifoSteps}
                referenceString={referenceString}
                frameCount={frameCount}
              />
              <AlgorithmVisualizer
                title="LRU (Least Recently Used)"
                steps={lruSteps}
                referenceString={referenceString}
                frameCount={frameCount}
              />
            </div>

            <ResultsSummary
              fifoFaults={fifoSteps[fifoSteps.length - 1]?.pageFaults ?? 0}
              fifoHits={fifoSteps[fifoSteps.length - 1]?.pageHits ?? 0}
              lruFaults={lruSteps[lruSteps.length - 1]?.pageFaults ?? 0}
              lruHits={lruSteps[lruSteps.length - 1]?.pageHits ?? 0}
              totalPages={referenceString.length}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Index;
