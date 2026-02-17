import { useState, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Dashboard } from "@/components/Dashboard";
import { ClientsTable } from "@/components/ClientsTable";
import { ScriptEditor } from "@/components/ScriptEditor";
import { ScriptFlowEditor } from "@/components/ScriptFlowEditor";
import { ObjectionsLibrary } from "@/components/ObjectionsLibrary";
import { AIAgent } from "@/components/AIAgent";
import { CampaignsPage } from "@/components/CampaignsPage";
import { SheetsIntegration } from "@/components/SheetsIntegration";
import { SettingsPage } from "@/components/SettingsPage";
import { ScriptTester } from "@/components/ScriptTester";

const Index = () => {
  const [activeTab, setActiveTab] = useState(() => localStorage.getItem('activeTab') || 'dashboard');

  useEffect(() => {
    localStorage.setItem('activeTab', activeTab);
  }, [activeTab]);

  const goToTab = (tab: string) => setActiveTab(tab);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onTabChange={goToTab} />;
      case 'clients':
        return <ClientsTable />;
      case 'campaigns':
        return <CampaignsPage />;
      case 'scripts':
        return <ScriptEditor />;
      case 'script-editor':
        return <ScriptFlowEditor onTabChange={goToTab} />;
      case 'script-test':
        return <ScriptTester />;
      case 'objections':
        return <ObjectionsLibrary />;
      case 'ai-agent':
        return <AIAgent />;
      case 'sheets':
        return <SheetsIntegration />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 overflow-auto relative">
        <div className="gradient-glow absolute top-0 left-48 right-0 h-96 pointer-events-none" />
        {renderContent()}
      </main>
    </div>
  );
};

export default Index;
