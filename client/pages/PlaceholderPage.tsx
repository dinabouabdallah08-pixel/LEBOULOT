import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction, ArrowLeft, Briefcase } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
  suggestions?: string[];
}

export default function PlaceholderPage({ 
  title, 
  description, 
  suggestions = [] 
}: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-moroccan-blue-50 to-moroccan-gold-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-moroccan-blue-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-moroccan-blue-600 to-moroccan-green-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-moroccan-blue-900">Concours Maroc</h1>
                <p className="text-xs text-moroccan-blue-600">Portail Officiel</p>
              </div>
            </Link>
            
            <div className="flex items-center space-x-4">
              <Link to="/">
                <Button variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour à l'accueil
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-moroccan-gold-500 to-moroccan-gold-600 rounded-full flex items-center justify-center">
                <Construction className="w-12 h-12 text-white" />
              </div>
              <CardTitle className="text-3xl text-moroccan-blue-900 mb-4">
                {title}
              </CardTitle>
              <CardDescription className="text-lg text-moroccan-blue-700 leading-relaxed">
                {description}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {suggestions.length > 0 && (
                <div className="text-left">
                  <h3 className="font-semibold text-moroccan-blue-900 mb-3">
                    Cette page inclura :
                  </h3>
                  <ul className="space-y-2">
                    {suggestions.map((suggestion, index) => (
                      <li key={index} className="flex items-start space-x-2 text-moroccan-blue-700">
                        <span className="w-2 h-2 bg-moroccan-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span>{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-6 border-t border-moroccan-blue-100">
                <p className="text-sm text-moroccan-blue-600 mb-4">
                  Cette fonctionnalité est en cours de développement. 
                  Continuez à explorer ou revenez bientôt !
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/">
                    <Button className="bg-moroccan-blue-600 hover:bg-moroccan-blue-700 text-white">
                      Retour à l'accueil
                    </Button>
                  </Link>
                  <Link to="/#events">
                    <Button variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50">
                      Voir les événements
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
