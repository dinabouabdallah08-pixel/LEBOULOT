import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { 
  Briefcase, 
  ArrowLeft, 
  Search as SearchIcon,
  Filter,
  MapPin,
  Calendar,
  Clock,
  Users,
  Plus,
  ChevronDown,
  Globe,
  Building,
  Target,
  Star,
  Laptop,
  UserCheck,
  Award,
  TrendingUp,
  Eye,
  Heart,
  Share2,
  X
} from "lucide-react";

// Types d'événements avec mapping vers images
const getEventTypeImage = (type: string): string => {
  const typeImageMap: { [key: string]: string } = {
    'forum': 'https://images.pexels.com/photos/8761634/pexels-photo-8761634.jpeg?auto=compress&cs=tinysrgb&w=800',
    'salon': 'https://images.pexels.com/photos/8761634/pexels-photo-8761634.jpeg?auto=compress&cs=tinysrgb&w=800',
    'webinaire': 'https://images.pexels.com/photos/8866719/pexels-photo-8866719.jpeg?auto=compress&cs=tinysrgb&w=800',
    'atelier': 'https://images.pexels.com/photos/9034219/pexels-photo-9034219.jpeg?auto=compress&cs=tinysrgb&w=800',
    'formation': 'https://images.pexels.com/photos/9034219/pexels-photo-9034219.jpeg?auto=compress&cs=tinysrgb&w=800',
    'concours': 'https://images.pexels.com/photos/33226870/pexels-photo-33226870.jpeg?auto=compress&cs=tinysrgb&w=800',
    'entretien': 'https://images.pexels.com/photos/4344860/pexels-photo-4344860.jpeg?auto=compress&cs=tinysrgb&w=800',
    'recrutement': 'https://images.pexels.com/photos/4344860/pexels-photo-4344860.jpeg?auto=compress&cs=tinysrgb&w=800',
  };

  return typeImageMap[type.toLowerCase()] || 'https://images.pexels.com/photos/8761634/pexels-photo-8761634.jpeg?auto=compress&cs=tinysrgb&w=800';
};

const getEventTypeIcon = (type: string) => {
  const iconMap: { [key: string]: any } = {
    'forum': Users,
    'salon': Building,
    'webinaire': Laptop,
    'atelier': Target,
    'formation': Award,
    'concours': TrendingUp,
    'entretien': UserCheck,
    'recrutement': Briefcase,
  };

  return iconMap[type.toLowerCase()] || Users;
};

export default function Events() {
  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("all-cities");
  const [selectedType, setSelectedType] = useState("all-types");
  const [selectedSector, setSelectedSector] = useState("all-sectors");
  const [isOnlineOnly, setIsOnlineOnly] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);

  // Données d'exemple des événements
  const allEvents = [
    {
      id: 1,
      title: "Forum de l'Emploi Tech Casablanca 2024",
      description: "Le plus grand forum de recrutement dédié aux métiers du numérique et de la technologie au Maroc. Plus de 50 entreprises présentes.",
      type: "forum",
      sector: "Technologie",
      location: "Casablanca",
      isOnline: false,
      date: "2024-03-15",
      time: "09:00",
      duration: "6 heures",
      organizer: "TechMorocco",
      participants: 500,
      image: getEventTypeImage("forum"),
      price: "Gratuit",
      tags: ["IT", "Développement", "Data Science", "Cybersécurité"]
    },
    {
      id: 2,
      title: "Webinaire: Réussir son Entretien d'Embauche",
      description: "Formation en ligne interactive pour maîtriser les techniques d'entretien et décrocher le job de vos rêves.",
      type: "webinaire",
      sector: "Formation",
      location: "En ligne",
      isOnline: true,
      date: "2024-03-20",
      time: "14:00",
      duration: "2 heures",
      organizer: "CareerSuccess",
      participants: 200,
      image: getEventTypeImage("webinaire"),
      price: "150 DH",
      tags: ["Entretien", "CV", "Communication", "Confiance"]
    },
    {
      id: 3,
      title: "Salon de l'Emploi Public Rabat",
      description: "Découvrez les opportunités de carrière dans la fonction publique marocaine. Rencontrez les recruteurs des ministères.",
      type: "salon",
      sector: "Administration",
      location: "Rabat",
      isOnline: false,
      date: "2024-03-25",
      time: "10:00",
      duration: "8 heures",
      organizer: "Ministère de la Modernisation",
      participants: 1000,
      image: getEventTypeImage("salon"),
      price: "Gratuit",
      tags: ["Fonction publique", "Concours", "Administration", "Gouvernement"]
    },
    {
      id: 4,
      title: "Atelier CV et Lettre de Motivation",
      description: "Session pratique pour optimiser votre CV et rédiger des lettres de motivation percutantes avec des experts RH.",
      type: "atelier",
      sector: "Formation",
      location: "Marrakech",
      isOnline: false,
      date: "2024-03-30",
      time: "15:00",
      duration: "3 heures",
      organizer: "RH Expert",
      participants: 30,
      image: getEventTypeImage("atelier"),
      price: "200 DH",
      tags: ["CV", "Lettre de motivation", "RH", "Candidature"]
    },
    {
      id: 5,
      title: "Concours de Recrutement Banque Populaire",
      description: "Session de recrutement ouverte pour les postes de conseillers clientèle et chargés d'affaires dans tout le Maroc.",
      type: "concours",
      sector: "Finance",
      location: "Fès",
      isOnline: false,
      date: "2024-04-05",
      time: "08:00",
      duration: "4 heures",
      organizer: "Banque Populaire",
      participants: 300,
      image: getEventTypeImage("concours"),
      price: "Gratuit",
      tags: ["Banque", "Finance", "Conseil", "Vente"]
    },
    {
      id: 6,
      title: "Forum Virtuel des Startups Marocaines",
      description: "Événement 100% digital pour découvrir l'écosystème startup marocain et ses opportunités d'emploi innovantes.",
      type: "forum",
      sector: "Entrepreneuriat",
      location: "En ligne",
      isOnline: true,
      date: "2024-04-10",
      time: "16:00",
      duration: "4 heures",
      organizer: "Startup Morocco",
      participants: 800,
      image: getEventTypeImage("forum"),
      price: "Gratuit",
      tags: ["Startup", "Innovation", "Entrepreneuriat", "Digital"]
    }
  ];

  const cities = ["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir", "Oujda", "Kenitra"];
  const eventTypes = ["forum", "salon", "webinaire", "atelier", "formation", "concours", "entretien", "recrutement"];
  const sectors = ["Technologie", "Formation", "Administration", "Finance", "Entrepreneuriat", "Santé", "Éducation", "Industrie"];

  // Filtrage des événements
  const filteredEvents = allEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCity = !selectedCity || selectedCity === "all-cities" || event.location === selectedCity || (selectedCity === "En ligne" && event.isOnline);
    const matchesType = !selectedType || selectedType === "all-types" || event.type === selectedType;
    const matchesSector = !selectedSector || selectedSector === "all-sectors" || event.sector === selectedSector;
    const matchesOnline = !isOnlineOnly || event.isOnline;

    return matchesSearch && matchesCity && matchesType && matchesSector && matchesOnline;
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const isUpcoming = (dateStr: string) => {
    return new Date(dateStr) > new Date();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40 backdrop-blur-md">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Concours Maroc</h1>
                <p className="text-xs text-blue-600">Événements Emploi</p>
              </div>
            </Link>
            
            <div className="flex items-center space-x-4">
              {isAuthenticated && (
                <Sheet open={showCreateForm} onOpenChange={setShowCreateForm}>
                  <SheetTrigger asChild>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2">
                      <Plus className="w-4 h-4 mr-2" />
                      Publier un événement
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-full sm:max-w-md">
                    <SheetHeader>
                      <SheetTitle>Publier un événement</SheetTitle>
                      <SheetDescription>
                        Ajoutez votre événement emploi pour le faire découvrir aux candidats
                      </SheetDescription>
                    </SheetHeader>
                    
                    <div className="space-y-4 mt-6">
                      <div>
                        <Label htmlFor="event-title">Titre de l'événement</Label>
                        <Input id="event-title" placeholder="Ex: Forum de l'emploi Tech..." />
                      </div>
                      
                      <div>
                        <Label htmlFor="event-type">Type d'événement</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un type" />
                          </SelectTrigger>
                          <SelectContent>
                            {eventTypes.map(type => (
                              <SelectItem key={type} value={type}>
                                {type.charAt(0).toUpperCase() + type.slice(1)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="event-description">Description</Label>
                        <Textarea id="event-description" placeholder="Décrivez votre événement..." />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="event-date">Date</Label>
                          <Input id="event-date" type="date" />
                        </div>
                        <div>
                          <Label htmlFor="event-time">Heure</Label>
                          <Input id="event-time" type="time" />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="event-location">Lieu</Label>
                        <Input id="event-location" placeholder="Ville ou 'En ligne'" />
                      </div>
                      
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                        Publier l'événement
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              )}
              
              <Link to="/">
                <Button variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-50 rounded-lg px-4 py-2">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Événements Emploi
                <span className="block text-3xl lg:text-5xl font-semibold text-blue-200 mt-2">
                  au Maroc
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed">
                Retrouvez tous les forums, salons, concours et opportunités pour booster votre carrière ! 
                Connectez-vous avec les meilleurs employeurs du royaume.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg"
                  onClick={() => {
                    document.getElementById('events-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Voir le calendrier
                </Button>
                {isAuthenticated && (
                  <Button 
                    variant="outline" 
                    className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold rounded-xl"
                    onClick={() => setShowCreateForm(true)}
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Publier un événement
                  </Button>
                )}
              </div>
              
              {/* Stats */}
              <div className="mt-12 grid grid-cols-3 gap-6 text-center lg:text-left">
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-white">{allEvents.length}+</div>
                  <div className="text-sm lg:text-base text-blue-200">Événements actifs</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-white">2000+</div>
                  <div className="text-sm lg:text-base text-blue-200">Participants</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-white">50+</div>
                  <div className="text-sm lg:text-base text-blue-200">Entreprises</div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.pexels.com/photos/8761634/pexels-photo-8761634.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                  alt="Professionnels lors d'un événement de networking"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent"></div>
              </div>
              
              {/* Floating Success Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Événements de qualité</div>
                    <div className="text-sm text-gray-600">Vérifiés et certifiés</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filters Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Rechercher des événements
            </h2>
            
            <div className="grid lg:grid-cols-5 gap-4">
              {/* Search Bar */}
              <div className="lg:col-span-2 relative">
                <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Rechercher par titre, organisateur..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 text-lg border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              {/* City Filter */}
              <div>
                <Select value={selectedCity} onValueChange={setSelectedCity}>
                  <SelectTrigger className="h-12 rounded-xl border-gray-200">
                    <SelectValue placeholder="Ville" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-cities">Toutes les villes</SelectItem>
                    <SelectItem value="En ligne">En ligne</SelectItem>
                    {cities.map(city => (
                      <SelectItem key={city} value={city}>{city}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {/* Type Filter */}
              <div>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="h-12 rounded-xl border-gray-200">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-types">Tous les types</SelectItem>
                    {eventTypes.map(type => (
                      <SelectItem key={type} value={type}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {/* Sector Filter */}
              <div>
                <Select value={selectedSector} onValueChange={setSelectedSector}>
                  <SelectTrigger className="h-12 rounded-xl border-gray-200">
                    <SelectValue placeholder="Secteur" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-sectors">Tous les secteurs</SelectItem>
                    {sectors.map(sector => (
                      <SelectItem key={sector} value={sector}>{sector}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {/* Additional Filters */}
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="online-only" 
                  checked={isOnlineOnly} 
                  onCheckedChange={setIsOnlineOnly}
                />
                <label htmlFor="online-only" className="text-sm text-gray-700">
                  Événements en ligne uniquement
                </label>
              </div>
              
              <div className="text-sm text-gray-600">
                {filteredEvents.length} événement{filteredEvents.length > 1 ? 's' : ''} trouvé{filteredEvents.length > 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section id="events-section" className="py-12">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {filteredEvents.map(event => {
              const IconComponent = getEventTypeIcon(event.type);
              return (
                <Card key={event.id} className="border border-gray-100 shadow-lg bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl overflow-hidden">
                  {/* Event Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={event.image}
                      alt={`Image de l'événement ${event.title}`}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    
                    {/* Type Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-blue-600 text-white rounded-lg px-3 py-1 shadow-lg backdrop-blur-sm">
                        <IconComponent className="w-3 h-3 mr-1" />
                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                      </Badge>
                    </div>
                    
                    {/* Online/Offline Badge */}
                    <div className="absolute top-4 right-4">
                      <Badge className={`rounded-lg px-3 py-1 shadow-lg backdrop-blur-sm ${
                        event.isOnline 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-orange-100 text-orange-800'
                      }`}>
                        {event.isOnline ? (
                          <>
                            <Globe className="w-3 h-3 mr-1" />
                            En ligne
                          </>
                        ) : (
                          <>
                            <MapPin className="w-3 h-3 mr-1" />
                            Présentiel
                          </>
                        )}
                      </Badge>
                    </div>
                    
                    {/* Upcoming Badge */}
                    {isUpcoming(event.date) && (
                      <div className="absolute bottom-4 left-4">
                        <Badge className="bg-yellow-100 text-yellow-800 rounded-lg px-3 py-1 shadow-lg backdrop-blur-sm">
                          <Clock className="w-3 h-3 mr-1" />
                          À venir
                        </Badge>
                      </div>
                    )}
                  </div>

                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {/* Header */}
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 cursor-pointer line-clamp-2 transition-colors mb-2">
                          {event.title}
                        </h3>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            <span>{formatDate(event.date)}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            <span>{event.time}</span>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                            <span className="truncate">{event.location}</span>
                          </div>
                          <div className="flex items-center">
                            <Building className="w-4 h-4 mr-2 text-gray-400" />
                            <span className="truncate">{event.organizer}</span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-700 leading-relaxed line-clamp-3 text-sm">
                        {event.description}
                      </p>

                      {/* Tags */}
                      <div>
                        <div className="flex flex-wrap gap-1">
                          {event.tags.slice(0, 3).map((tag, index) => (
                            <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-700 rounded-md px-2 py-1 text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {event.tags.length > 3 && (
                            <Badge variant="secondary" className="bg-gray-100 text-gray-700 rounded-md px-2 py-1 text-xs">
                              +{event.tags.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Event Info */}
                      <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                        <div className="flex items-center justify-between text-xs text-blue-700">
                          <div className="flex items-center">
                            <Users className="w-3 h-3 mr-1" />
                            <span>{event.participants} participants</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            <span>{event.duration}</span>
                          </div>
                        </div>
                      </div>

                      {/* Stats & Price */}
                      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <div className="text-xs font-semibold text-green-600">
                          {event.price}
                        </div>
                        <div className="text-xs text-gray-500">
                          {event.sector}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-2">
                        <Button
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg h-10 font-medium transition-all duration-200 text-sm"
                        >
                          Voir détails
                        </Button>

                        <Button variant="outline" size="sm" className="border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg w-10 h-10">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg w-10 h-10">
                          <Heart className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg w-10 h-10">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* No Results */}
          {filteredEvents.length === 0 && (
            <Card className="border border-gray-100 shadow-lg bg-white rounded-2xl">
              <CardContent className="p-16 text-center">
                <Calendar className="w-20 h-20 mx-auto text-gray-300 mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Aucun événement trouvé
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Essayez de modifier vos critères de recherche ou d'élargir vos filtres pour trouver des événements correspondants.
                </p>
                <Button 
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCity("all-cities");
                    setSelectedType("all-types");
                    setSelectedSector("all-sectors");
                    setIsOnlineOnly(false);
                  }} 
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 h-12"
                >
                  Effacer les filtres
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Organisez votre événement emploi
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Vous organisez un forum, salon ou formation ? Faites le découvrir à des milliers de candidats motivés !
          </p>
          {isAuthenticated ? (
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Publier un événement
            </Button>
          ) : (
            <Link to="/register">
              <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg">
                <UserCheck className="w-5 h-5 mr-2" />
                Créer un compte
              </Button>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
