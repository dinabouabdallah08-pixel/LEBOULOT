import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  DollarSign,
  Shield,
  Users,
  Calendar,
  MapPin,
  Clock,
  ExternalLink,
  Star,
  Building,
  Briefcase,
  UserCheck,
  Globe,
  Bell
} from "lucide-react";

export default function Index() {
  const { user, isAuthenticated, logout } = useAuth();

  // Mock events data
  const upcomingEvents = [
    {
      id: 1,
      title: "Forum national de l'emploi",
      type: "Salon",
      date: "2025-03-15",
      time: "09:00-18:00",
      location: "Casablanca, OFEC",
      city: "Casablanca",
      description: "Le plus grand forum de l'emploi au Maroc réunissant plus de 200 entreprises",
    },
    {
      id: 2,
      title: "Atelier CV et Entretien",
      type: "Atelier",
      date: "2025-03-18",
      time: "14:00-17:00",
      location: "Rabat, Université Mohammed V",
      city: "Rabat",
      description: "Formation gratuite pour optimiser votre CV et réussir vos entretiens",
    },
    {
      id: 3,
      title: "Concours Fonction Publique - Session d'info",
      type: "Information",
      date: "2025-03-22",
      time: "10:00-12:00",
      location: "Fès, Centre de Formation Administrative",
      city: "Fès",
      description: "Séance d'information sur les concours de la fonction publique 2025",
    },
  ];

  const advantages = [
    {
      icon: CheckCircle,
      title: "Offres Vérifiées",
      description: "Chaque concours et offre d'emploi est vérifiée par notre équipe",
      color: "text-moroccan-green-600",
    },
    {
      icon: DollarSign,
      title: "Transparence Salariale",
      description: "Salaires et avantages clairement affichés pour chaque poste",
      color: "text-moroccan-gold-600",
    },
    {
      icon: Shield,
      title: "Confidentialité Garantie",
      description: "Vos données personnelles sont protégées et confidentielles",
      color: "text-moroccan-blue-600",
    },
    {
      icon: Users,
      title: "Support Humain",
      description: "Notre équipe vous accompagne à chaque étape de votre candidature",
      color: "text-moroccan-red-600",
    },
  ];

  const testimonials = [
    {
      name: "Fatima Zahra",
      role: "Ingénieure IT",
      content: "Grâce à ce portail, j'ai trouvé mon poste de rêve en moins d'un mois. Le processus était transparent et efficace.",
      rating: 5,
    },
    {
      name: "Ahmed Benali",
      role: "Fonctionnaire",
      content: "La préparation aux concours n'a jamais été aussi simple. Les ressources et événements m'ont beaucoup aidé.",
      rating: 5,
    },
    {
      name: "Meryem Alami",
      role: "Diplômée Commerce",
      content: "Interface intuitive et support client excellent. Je recommande vivement cette plateforme.",
      rating: 5,
    },
  ];

  const partners = [
    "Ministère de l'Emploi",
    "ANAPEC",
    "OFPPT",
    "Université Hassan II",
    "OCP Group",
    "Bank of Africa",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-moroccan-blue-50 to-moroccan-gold-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-moroccan-blue-100 sticky top-0 z-50">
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
            
            <div className="hidden md:flex items-center space-x-1">
              <Button variant="ghost" size="sm" className="text-moroccan-blue-700">FR</Button>
              <Button variant="ghost" size="sm" className="text-moroccan-blue-500">AR</Button>
              <Button variant="ghost" size="sm" className="text-moroccan-blue-500">EN</Button>
            </div>

            <div className="flex items-center space-x-4">
              {isAuthenticated && user ? (
                <>
                  <div className="hidden md:flex items-center space-x-4 text-sm text-moroccan-blue-700">
                    <span>Bonjour, <strong>{user.firstName}</strong></span>
                    <Badge variant="outline" className="text-xs">
                      {user.accountType === 'candidat' ? '👨‍💼 Candidat' :
                       user.accountType === 'employeur' ? '🏢 Employeur' : '🏛️ Organisme'}
                    </Badge>
                  </div>
                  <Link to="/dashboard">
                    <Button variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50">
                      <Users className="w-4 h-4 mr-2" />
                      Mon espace
                    </Button>
                  </Link>
                  <Link to="/search">
                    <Button className="bg-moroccan-blue-600 hover:bg-moroccan-blue-700 text-white">
                      <Briefcase className="w-4 h-4 mr-2" />
                      Rechercher
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={logout}
                    className="text-moroccan-blue-500 hover:text-moroccan-blue-700"
                  >
                    Déconnexion
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <Button variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50">
                      Se connecter
                    </Button>
                  </Link>
                  <Link to="/register">
                    <Button className="bg-moroccan-blue-600 hover:bg-moroccan-blue-700 text-white">
                      Créer un compte
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            {isAuthenticated && user ? (
              <>
                <div className="mb-6">
                  <Badge variant="outline" className="mb-4 text-moroccan-green-700 border-moroccan-green-200 bg-moroccan-green-50">
                    ✅ Compte activé
                  </Badge>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-moroccan-blue-900 mb-6 leading-tight">
                  Bienvenue{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-moroccan-blue-600 to-moroccan-green-600">
                    {user.firstName} !
                  </span>
                </h1>
                <p className="text-xl text-moroccan-blue-700 mb-8 leading-relaxed">
                  Votre profil est maintenant actif. Explorez les opportunités qui vous attendent,
                  candidatez aux concours et gérez votre parcours professionnel en toute simplicité.
                </p>

                <div className="mb-8">
                  <Link to="/concours">
                    <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-12 py-4 text-xl font-semibold shadow-lg">
                      🏛️ Accès au Concours
                    </Button>
                  </Link>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/search">
                    <Button size="lg" className="bg-moroccan-blue-600 hover:bg-moroccan-blue-700 text-white px-8 py-4 text-lg">
                      <Briefcase className="w-5 h-5 mr-2" />
                      Rechercher des opportunités
                    </Button>
                  </Link>
                  <Link to="/dashboard">
                    <Button size="lg" variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50 px-8 py-4 text-lg">
                      <Users className="w-5 h-5 mr-2" />
                      Mon tableau de bord
                    </Button>
                  </Link>
                  <Link to="/events">
                    <Button size="lg" variant="outline" className="border-moroccan-gold-200 text-moroccan-gold-700 hover:bg-moroccan-gold-50 px-8 py-4 text-lg">
                      <Calendar className="w-5 h-5 mr-2" />
                      Événements à venir
                    </Button>
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h1 className="text-4xl md:text-6xl font-bold text-moroccan-blue-900 mb-6 leading-tight">
                  Le portail marocain pour toutes vos{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-moroccan-blue-600 to-moroccan-green-600">
                    opportunités de carrière
                  </span>
                </h1>
                <p className="text-xl text-moroccan-blue-700 mb-8 leading-relaxed">
                  Centralisez, facilitez, et sécurisez votre recherche de concours et d'événements au Maroc.
                  Votre succès professionnel commence ici.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/register">
                    <Button size="lg" className="bg-moroccan-blue-600 hover:bg-moroccan-blue-700 text-white px-8 py-4 text-lg">
                      Créer un compte
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button size="lg" variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50 px-8 py-4 text-lg">
                      Se connecter
                    </Button>
                  </Link>
                  <Link to="/events">
                    <Button size="lg" variant="outline" className="border-moroccan-gold-200 text-moroccan-gold-700 hover:bg-moroccan-gold-50 px-8 py-4 text-lg">
                      <Calendar className="w-5 h-5 mr-2" />
                      Explorer les événements
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Quick Access Section for Authenticated Users */}
      {isAuthenticated && user && (
        <section className="py-20 px-4 bg-gradient-to-r from-moroccan-blue-600 to-moroccan-green-600">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Accès rapide à vos fonctionnalités
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Tout ce dont vous avez besoin pour gérer votre carrière efficacement
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link to="/search" className="group">
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/95 backdrop-blur-sm group-hover:bg-white">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 mx-auto rounded-full bg-moroccan-blue-100 flex items-center justify-center mb-4 group-hover:bg-moroccan-blue-600 transition-colors">
                      <Briefcase className="w-8 h-8 text-moroccan-blue-600 group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-lg text-moroccan-blue-900">Rechercher des offres</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-moroccan-blue-600">
                      Explorez les dernières opportunités dans votre secteur
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>

              <Link to="/dashboard" className="group">
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/95 backdrop-blur-sm group-hover:bg-white">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 mx-auto rounded-full bg-moroccan-green-100 flex items-center justify-center mb-4 group-hover:bg-moroccan-green-600 transition-colors">
                      <Users className="w-8 h-8 text-moroccan-green-600 group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-lg text-moroccan-blue-900">Mon tableau de bord</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-moroccan-blue-600">
                      Gérez votre profil et suivez vos candidatures
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>

              <Link to="/events" className="group">
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/95 backdrop-blur-sm group-hover:bg-white">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 mx-auto rounded-full bg-moroccan-gold-100 flex items-center justify-center mb-4 group-hover:bg-moroccan-gold-600 transition-colors">
                      <Calendar className="w-8 h-8 text-moroccan-gold-600 group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-lg text-moroccan-blue-900">Événements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-moroccan-blue-600">
                      Participez aux forums et ateliers près de vous
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>

              <div className="group cursor-pointer">
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/95 backdrop-blur-sm group-hover:bg-white">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 mx-auto rounded-full bg-moroccan-red-100 flex items-center justify-center mb-4 group-hover:bg-moroccan-red-600 transition-colors">
                      <Bell className="w-8 h-8 text-moroccan-red-600 group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-lg text-moroccan-blue-900">Alertes emploi</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-moroccan-blue-600">
                      Configurez vos notifications personnalisées
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="text-center mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-2xl mx-auto">
                <h3 className="text-xl font-semibold text-white mb-2">
                  Votre profil : {Math.floor(Math.random() * 25 + 75)}% complété
                </h3>
                <p className="text-white/80 mb-4">
                  Complétez votre profil pour augmenter vos chances d'être remarqué par les employeurs
                </p>
                <Link to="/dashboard">
                  <Button variant="outline" className="border-white text-white hover:bg-white hover:text-moroccan-blue-600">
                    Compléter mon profil
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Advantages Section */}
      <section className="py-20 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-moroccan-blue-900 mb-4">
              Pourquoi nous choisir ?
            </h2>
            <p className="text-xl text-moroccan-blue-700 max-w-2xl mx-auto">
              Une plateforme moderne conçue pour répondre aux besoins réels des candidats marocains
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-white to-gray-50 flex items-center justify-center mb-4 shadow-md`}>
                    <advantage.icon className={`w-8 h-8 ${advantage.color}`} />
                  </div>
                  <CardTitle className="text-lg text-moroccan-blue-900">{advantage.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-moroccan-blue-600 leading-relaxed">
                    {advantage.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Events Calendar Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-moroccan-blue-900 mb-4">
              Événements à venir
            </h2>
            <p className="text-xl text-moroccan-blue-700 max-w-2xl mx-auto">
              Découvrez les forums de l'emploi, ateliers CV, et sessions d'information près de chez vous
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-moroccan-blue-100 text-moroccan-blue-700">
                      {event.type}
                    </Badge>
                    <div className="flex items-center text-sm text-moroccan-blue-600">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(event.date).toLocaleDateString('fr-FR', { 
                        day: 'numeric', 
                        month: 'short' 
                      })}
                    </div>
                  </div>
                  <CardTitle className="text-lg text-moroccan-blue-900 leading-tight">
                    {event.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-moroccan-blue-600 mb-4 leading-relaxed">
                    {event.description}
                  </CardDescription>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-moroccan-blue-600">
                      <Clock className="w-4 h-4 mr-2 text-moroccan-gold-600" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-moroccan-blue-600">
                      <MapPin className="w-4 h-4 mr-2 text-moroccan-red-600" />
                      {event.location}
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-moroccan-green-600 hover:bg-moroccan-green-700 text-white">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Plus d'infos
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50">
              Voir tous les événements
              <Calendar className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-moroccan-blue-900 mb-4">
              Ce que disent nos utilisateurs
            </h2>
            <p className="text-xl text-moroccan-blue-700 max-w-2xl mx-auto">
              Des milliers de Marocains ont déjà trouvé leur emploi idéal grâce à notre plateforme
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg text-moroccan-blue-900">{testimonial.name}</CardTitle>
                      <CardDescription className="text-moroccan-blue-600">{testimonial.role}</CardDescription>
                    </div>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-moroccan-gold-500 text-moroccan-gold-500" />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-moroccan-blue-700 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-moroccan-blue-900 mb-4">
              Blog Communautaire
            </h2>
            <p className="text-xl text-moroccan-blue-700 max-w-3xl mx-auto">
              Découvrez les conseils, expériences et témoignages de tous les acteurs de l'écosystème professionnel marocain
            </p>
          </div>

          {/* Blog Categories Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Badge variant="default" className="bg-moroccan-blue-600 text-white px-4 py-2 text-sm cursor-pointer hover:bg-moroccan-blue-700">
              Tous les articles
            </Badge>
            <Badge variant="outline" className="border-moroccan-green-200 text-moroccan-green-700 px-4 py-2 text-sm cursor-pointer hover:bg-moroccan-green-50">
              👨‍💼 Candidats
            </Badge>
            <Badge variant="outline" className="border-moroccan-gold-200 text-moroccan-gold-700 px-4 py-2 text-sm cursor-pointer hover:bg-moroccan-gold-50">
              🏢 Employeurs
            </Badge>
            <Badge variant="outline" className="border-moroccan-red-200 text-moroccan-red-700 px-4 py-2 text-sm cursor-pointer hover:bg-moroccan-red-50">
              🎓 Experts RH
            </Badge>
            <Badge variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 px-4 py-2 text-sm cursor-pointer hover:bg-moroccan-blue-50">
              🏛️ Secteur Public
            </Badge>
            <Badge variant="outline" className="border-purple-200 text-purple-700 px-4 py-2 text-sm cursor-pointer hover:bg-purple-50">
              💡 Conseils
            </Badge>
          </div>

          {/* Featured Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Candidate Success Story */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-moroccan-green-500 to-moroccan-green-600 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-white/90 text-moroccan-green-700 backdrop-blur-sm">
                    👨‍💼 Témoignage Candidat
                  </Badge>
                </div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-moroccan-blue-900 leading-tight">
                  Comment j'ai décroché mon premier emploi en IT au Maroc
                </CardTitle>
                <div className="flex items-center space-x-3 text-sm text-moroccan-blue-600">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-moroccan-green-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-moroccan-green-700">YB</span>
                    </div>
                    <span>Youssef Benali</span>
                  </div>
                  <span>•</span>
                  <span>il y a 2 jours</span>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-moroccan-blue-600 leading-relaxed mb-4">
                  Mon parcours de jeune diplômé à développeur full-stack dans une startup casablancaise.
                  Les défis, les échecs, et la stratégie qui a finalement fonctionné...
                </CardDescription>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-moroccan-blue-500">
                    <span className="flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      4.8 (234)
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      1,2k vues
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-moroccan-green-600 hover:text-moroccan-green-700">
                    Lire plus →
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* HR Expert Advice */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-moroccan-red-500 to-moroccan-red-600 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-white/90 text-moroccan-red-700 backdrop-blur-sm">
                    🎓 Expert RH
                  </Badge>
                </div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-moroccan-blue-900 leading-tight">
                  5 erreurs fatales dans les CV marocains en 2025
                </CardTitle>
                <div className="flex items-center space-x-3 text-sm text-moroccan-blue-600">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-moroccan-red-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-moroccan-red-700">SA</span>
                    </div>
                    <span>Salma Alami</span>
                  </div>
                  <span>•</span>
                  <span>il y a 1 semaine</span>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-moroccan-blue-600 leading-relaxed mb-4">
                  En tant que DRH avec 15 ans d'expérience, je révèle les erreurs les plus courantes
                  qui font que 80% des CV finissent à la poubelle dès la première lecture...
                </CardDescription>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-moroccan-blue-500">
                    <span className="flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      4.9 (567)
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      3,4k vues
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-moroccan-red-600 hover:text-moroccan-red-700">
                    Lire plus →
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Employer Perspective */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-moroccan-gold-500 to-moroccan-gold-600 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-white/90 text-moroccan-gold-700 backdrop-blur-sm">
                    🏢 Employeur
                  </Badge>
                </div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-moroccan-blue-900 leading-tight">
                  Pourquoi nous privilégions les talents locaux
                </CardTitle>
                <div className="flex items-center space-x-3 text-sm text-moroccan-blue-600">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-moroccan-gold-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-moroccan-gold-700">KE</span>
                    </div>
                    <span>Karim El Fassi</span>
                  </div>
                  <span>•</span>
                  <span>il y a 3 jours</span>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-moroccan-blue-600 leading-relaxed mb-4">
                  CEO de TechMorocco, je partage notre approche pour recruter et fidéliser
                  les meilleurs talents marocains. Stratégies, défis et opportunités...
                </CardDescription>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-moroccan-blue-500">
                    <span className="flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      4.7 (189)
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      2,1k vues
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-moroccan-gold-600 hover:text-moroccan-gold-700">
                    Lire plus →
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Public Sector Insights */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-moroccan-blue-500 to-moroccan-blue-600 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-white/90 text-moroccan-blue-700 backdrop-blur-sm">
                    🏛️ Secteur Public
                  </Badge>
                </div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-moroccan-blue-900 leading-tight">
                  Guide complet des concours fonction publique 2025
                </CardTitle>
                <div className="flex items-center space-x-3 text-sm text-moroccan-blue-600">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-moroccan-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-moroccan-blue-700">MA</span>
                    </div>
                    <span>Mohammed Alaoui</span>
                  </div>
                  <span>•</span>
                  <span>il y a 5 jours</span>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-moroccan-blue-600 leading-relaxed mb-4">
                  Responsable RH au Ministère, je vous explique les nouveautés 2025,
                  les dates clés, et mes conseils pour maximiser vos chances de réussite...
                </CardDescription>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-moroccan-blue-500">
                    <span className="flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      4.8 (423)
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      5,2k vues
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-moroccan-blue-600 hover:text-moroccan-blue-700">
                    Lire plus →
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Career Advice */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-purple-500 to-purple-600 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-white/90 text-purple-700 backdrop-blur-sm">
                    💡 Conseils Carrière
                  </Badge>
                </div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-moroccan-blue-900 leading-tight">
                  Négocier son salaire au Maroc : stratégies gagnantes
                </CardTitle>
                <div className="flex items-center space-x-3 text-sm text-moroccan-blue-600">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-purple-700">LB</span>
                    </div>
                    <span>Laila Benjelloun</span>
                  </div>
                  <span>•</span>
                  <span>il y a 1 jour</span>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-moroccan-blue-600 leading-relaxed mb-4">
                  Coach carrière certifiée, je vous livre les techniques de négociation
                  adaptées au marché marocain pour augmenter votre salaire de 20 à 40%...
                </CardDescription>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-moroccan-blue-500">
                    <span className="flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      4.9 (312)
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      2,8k vues
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-purple-600 hover:text-purple-700">
                    Lire plus →
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Fresh Graduate Story */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-moroccan-green-500 to-moroccan-blue-500 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-white/90 text-moroccan-green-700 backdrop-blur-sm">
                    👨‍💼 Jeune Diplômé
                  </Badge>
                </div>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-moroccan-blue-900 leading-tight">
                  De l'université à l'entreprise : mon guide de survie
                </CardTitle>
                <div className="flex items-center space-x-3 text-sm text-moroccan-blue-600">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-moroccan-green-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-moroccan-green-700">AB</span>
                    </div>
                    <span>Amine Boukhris</span>
                  </div>
                  <span>•</span>
                  <span>il y a 4 jours</span>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-moroccan-blue-600 leading-relaxed mb-4">
                  Fraîchement sorti de l'ISCAE, je partage les leçons apprises pendant
                  ma recherche d'emploi et mes premiers mois en entreprise...
                </CardDescription>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-moroccan-blue-500">
                    <span className="flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      4.6 (156)
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      1,8k vues
                    </span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-moroccan-green-600 hover:text-moroccan-green-700">
                    Lire plus →
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Blog Stats and CTA */}
          <div className="bg-gradient-to-r from-moroccan-blue-600 to-moroccan-green-600 rounded-2xl p-8 text-center text-white">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Rejoignez notre communauté d'auteurs
              </h3>
              <p className="text-lg text-white/90 mb-6">
                Partagez votre expérience et aidez d'autres professionnels marocains dans leur parcours
              </p>

              <div className="grid md:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">1,234</div>
                  <div className="text-sm text-white/80">Articles publiés</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">45k</div>
                  <div className="text-sm text-white/80">Lecteurs actifs</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">567</div>
                  <div className="text-sm text-white/80">Auteurs contributeurs</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">98%</div>
                  <div className="text-sm text-white/80">Satisfaction lecteurs</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-moroccan-blue-600 hover:bg-gray-50">
                  Écrire un article
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Parcourir tous les articles
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-moroccan-blue-900 mb-4">
              Nos partenaires
            </h2>
            <p className="text-xl text-moroccan-blue-700 max-w-2xl mx-auto">
              En collaboration avec les institutions et entreprises leaders au Maroc
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partners.map((partner, index) => (
              <div key={index} className="flex items-center justify-center p-6 bg-white/80 backdrop-blur-sm rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-center">
                  <Building className="w-8 h-8 mx-auto mb-2 text-moroccan-blue-600" />
                  <p className="text-sm font-medium text-moroccan-blue-700">{partner}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-moroccan-blue-600 to-moroccan-green-600">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Commencez votre parcours professionnel dès aujourd'hui
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Rejoignez des milliers de candidats qui font confiance à notre plateforme pour leur avenir professionnel
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="bg-white text-moroccan-blue-600 hover:bg-gray-50 px-8 py-4 text-lg">
                  <UserCheck className="w-5 h-5 mr-2" />
                  Créer mon compte gratuit
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg">
                <Globe className="w-5 h-5 mr-2" />
                Explorer sans inscription
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-moroccan-blue-900 text-white py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-moroccan-blue-500 to-moroccan-green-500 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold">Concours Maroc</h3>
                  <p className="text-xs text-white/70">Portail Officiel</p>
                </div>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                Le portail officiel des concours et opportunités d'emploi au Maroc.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="text-white/70 hover:text-white transition-colors">Accueil</Link></li>
                <li><Link to="/events" className="text-white/70 hover:text-white transition-colors">Événements</Link></li>
                <li><Link to="/search" className="text-white/70 hover:text-white transition-colors">Recherche</Link></li>
                <li><Link to="/guides" className="text-white/70 hover:text-white transition-colors">Guides</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/faq" className="text-white/70 hover:text-white transition-colors">FAQ</Link></li>
                <li><Link to="/contact" className="text-white/70 hover:text-white transition-colors">Contact</Link></li>
                <li><Link to="/help" className="text-white/70 hover:text-white transition-colors">Aide</Link></li>
                <li><Link to="/privacy" className="text-white/70 hover:text-white transition-colors">Confidentialité</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Langues</h4>
              <div className="flex space-x-2">
                <Button variant="ghost" size="sm" className="text-white border-white/20 hover:bg-white/10">
                  🇫🇷 FR
                </Button>
                <Button variant="ghost" size="sm" className="text-white/70 border-white/20 hover:bg-white/10">
                  🇲🇦 AR
                </Button>
                <Button variant="ghost" size="sm" className="text-white/70 border-white/20 hover:bg-white/10">
                  🇬🇧 EN
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 mt-12 pt-8 text-center">
            <p className="text-white/70 text-sm">
              © 2025 Concours Maroc. Tous droits réservés. Fait avec 🇲🇦 au Maroc.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
