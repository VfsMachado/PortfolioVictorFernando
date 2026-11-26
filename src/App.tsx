import React from 'react';
import { NavbarSOC } from './components/NavbarSOC';
import { CyberHero3D } from './components/CyberHero3D';
import { TelemetryBar } from './components/TelemetryBar';
import { AboutSOC } from './components/AboutSOC';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { CareerTimeline } from './components/CareerTimeline';
import { Certifications } from './components/Certifications';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { ContactSection } from './components/ContactSection';
import { FooterSOC } from './components/FooterSOC';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-200 flex flex-col font-sans">
      {/* Top Cyber Navigation */}
      <NavbarSOC />

      <main className="flex-1">
        {/* 3D Cyber Operations Workstation (Hero) */}
        <section id="home">
          <CyberHero3D />
        </section>

        {/* Telemetry Numbers (21k clients, ~25 tickets/day, PRTG/Grafana, MikroTik) */}
        <TelemetryBar />

        {/* About Me & Transition Narrative */}
        <AboutSOC />

        {/* Categorized Skills Matrix */}
        <SkillsMatrix />

        {/* Real Projects & Practical Labs */}
        <ProjectsShowcase />

        {/* Career Timeline at ITS Brasil & Education */}
        <CareerTimeline />

        {/* Certifications & Study Roadmap */}
        <Certifications />

        {/* Interactive Shell Terminal */}
        <InteractiveTerminal />

        {/* Contact & Direct Dispatch */}
        <ContactSection />
      </main>

      {/* Footer */}
      <FooterSOC />
    </div>
  );
};

export default App;
