import { GameProvider } from "@/contexts/GameContext";
import { GamingPasswordAnalyzer } from "@/components/GamingPasswordAnalyzer";

const Index = () => {
  return (
    <GameProvider>
      <div className="min-h-screen bg-background p-6">
        <GamingPasswordAnalyzer />
      </div>
    </GameProvider>
  );
};

export default Index;
