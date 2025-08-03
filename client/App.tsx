import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Search from "./pages/Search";
import Events from "./pages/Events";
import Dashboard from "./pages/Dashboard";
import Concours from "./pages/Concours";
import NotFound from "./pages/NotFound";
import PlaceholderPage from "./pages/PlaceholderPage";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<Search />} />
        <Route path="/events" element={<Events />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/concours" element={<Concours />} />
        
        {/* Additional placeholder routes */}
        <Route 
          path="/faq" 
          element={
            <PlaceholderPage
              title="Foire Aux Questions"
              description="Trouvez rapidement des réponses à vos questions sur l'utilisation de la plateforme et les processus de candidature."
              suggestions={[
                "FAQ complète avec recherche",
                "Catégories : Inscription, Candidature, Concours, Technique",
                "Guide pas-à-pas pour les nouveaux utilisateurs",
                "Videos tutoriels"
              ]}
            />
          } 
        />
        <Route 
          path="/contact" 
          element={
            <PlaceholderPage
              title="Nous Contacter"
              description="Notre équipe support est là pour vous aider. Contactez-nous par chat, email ou téléphone."
              suggestions={[
                "Chat en direct avec support humain",
                "Formulaire de contact par catégorie",
                "Numéros de téléphone par région",
                "Horaires d'ouverture du support"
              ]}
            />
          } 
        />
        <Route 
          path="/help" 
          element={
            <PlaceholderPage
              title="Centre d'Aide"
              description="Guides complets pour vous accompagner dans votre recherche d'emploi et la préparation aux concours."
              suggestions={[
                "Guides de préparation aux concours",
                "Modèles de CV et lettres de motivation",
                "Conseils pour les entretiens",
                "Calendrier des concours par secteur"
              ]}
            />
          } 
        />
        <Route 
          path="/privacy" 
          element={
            <PlaceholderPage
              title="Politique de Confidentialité"
              description="Transparence totale sur la collecte, l'utilisation et la protection de vos données personnelles."
              suggestions={[
                "Politique RGPD complète",
                "Contrôles de confidentialité détaillés",
                "Processus d'export et suppression des données",
                "Consentements granulaires"
              ]}
            />
          } 
        />
        <Route 
          path="/guides" 
          element={
            <PlaceholderPage
              title="Guides et Ressources"
              description="Ressources complètes pour optimiser votre recherche d'emploi et réussir vos concours au Maroc."
              suggestions={[
                "Guides sectoriels (fonction publique, privé, etc.)",
                "Modèles de documents officiels",
                "Calendrier des concours 2025",
                "Conseils par niveau d'expérience"
              ]}
            />
          } 
        />
        
        {/* Catch-all route for 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
