import GrowthJourney from './GrowthJourney.jsx';
  <Route path="/growth-journey" element={<GrowthJourney />} />
import AIExperimentZone from './AIExperimentZone.jsx';
  <Route path="/ai-experiment-zone" element={<AIExperimentZone />} />
import VoiceCareMode from './VoiceCareMode.jsx';
  <Route path="/voice-care-mode" element={<VoiceCareMode />} />

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import GuineaPigInfo from './GuineaPigInfo.jsx';
import NutritionGuide from './NutritionGuide.jsx';
import HabitatEnvironment from './HabitatEnvironment.jsx';
import EnrichmentActivities from './EnrichmentActivities.jsx';
import HealthWellness from './HealthWellness.jsx';
import CommunityHub from './CommunityHub.jsx';
import Dashboard from './Dashboard.jsx';
import KnowledgeBase from './KnowledgeBase.jsx';
import ToolsUtilities from './ToolsUtilities.jsx';
import AIAssistant from './AIAssistant.jsx';
import UserProfile from './UserProfile.jsx';
import AdminPanel from './AdminPanel.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/guinea-pig-info" element={<GuineaPigInfo />} />
        <Route path="/nutrition-guide" element={<NutritionGuide />} />
        <Route path="/habitat-environment" element={<HabitatEnvironment />} />
        <Route path="/enrichment-activities" element={<EnrichmentActivities />} />
        <Route path="/health-wellness" element={<HealthWellness />} />
        <Route path="/community-hub" element={<CommunityHub />} />
        <Route path="/tools-utilities" element={<ToolsUtilities />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/knowledge-base" element={<KnowledgeBase />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
