import { useState } from 'react';
import { AppProvider } from '@/context/AppContext';
import { useGithubRepos } from '@/hooks/useGithubRepos';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Navbar } from '@/components/Navbar';
import { CommandPalette } from '@/components/CommandPalette';
import { HeroSection } from '@/components/HeroSection';
import { ArsenalSection } from '@/components/ArsenalSection';
import { NeZhaShrineSection } from '@/components/NeZhaShrineSection';
import { SecurityDossierSection } from '@/components/SecurityDossierSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { CareerSection } from '@/components/CareerSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ContactFooterSection } from '@/components/ContactFooterSection';

function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);
  const { repoMap, orgRepoCount, totalStars, repoCount } = useGithubRepos();

  return (
    <div className="ink-grain min-h-screen bg-background text-foreground">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />

      <main>
        <HeroSection />
        <ArsenalSection repoMap={repoMap} orgRepoCount={orgRepoCount} />
        <NeZhaShrineSection />
        <SecurityDossierSection />
        <ProjectsSection
          repoMap={repoMap}
          totalStars={totalStars}
          repoCount={repoCount}
        />
        <CareerSection />
        <SkillsSection />
        <ContactFooterSection />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <TooltipProvider delayDuration={180}>
        <PortfolioShell />
      </TooltipProvider>
    </AppProvider>
  );
}
