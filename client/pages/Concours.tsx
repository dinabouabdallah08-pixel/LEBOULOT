import { useState, useEffect } from "react";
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
  Building,
  Clock,
  Star,
  Calendar,
  ChevronDown,
  Heart,
  Share2,
  CheckCircle,
  AlertCircle,
  SlidersHorizontal,
  Bookmark,
  Eye,
  Users,
  TrendingUp,
  Target,
  X,
  Save,
  Plus,
  Download,
  FileText,
  Award,
  GraduationCap,
  User
} from "lucide-react";

// Mapping secteur → image
const getSectorImage = (ministry: string, sector?: string): string => {
  const sectorImageMap: { [key: string]: string } = {
    // Éducation et Formation
    'éducation': 'https://images.pexels.com/photos/5212703/pexels-photo-5212703.jpeg?auto=compress&cs=tinysrgb&w=800',
    'formation': 'https://images.pexels.com/photos/5212703/pexels-photo-5212703.jpeg?auto=compress&cs=tinysrgb&w=800',
    'enseignement': 'https://images.pexels.com/photos/5212703/pexels-photo-5212703.jpeg?auto=compress&cs=tinysrgb&w=800',
    'université': 'https://images.pexels.com/photos/5212703/pexels-photo-5212703.jpeg?auto=compress&cs=tinysrgb&w=800',

    // Santé
    'santé': 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800',
    'médical': 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800',
    'hôpital': 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800',
    'infirmier': 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800',

    // Administration et Justice
    'administration': 'https://images.pexels.com/photos/15434151/pexels-photo-15434151.jpeg?auto=compress&cs=tinysrgb&w=800',
    'justice': 'https://images.pexels.com/photos/7876051/pexels-photo-7876051.jpeg?auto=compress&cs=tinysrgb&w=800',
    'juridique': 'https://images.pexels.com/photos/7876051/pexels-photo-7876051.jpeg?auto=compress&cs=tinysrgb&w=800',
    'tribunal': 'https://images.pexels.com/photos/7876051/pexels-photo-7876051.jpeg?auto=compress&cs=tinysrgb&w=800',
    'gouvernement': 'https://images.pexels.com/photos/15434151/pexels-photo-15434151.jpeg?auto=compress&cs=tinysrgb&w=800',

    // Finance et Économie
    'finance': 'https://images.pexels.com/photos/5466793/pexels-photo-5466793.jpeg?auto=compress&cs=tinysrgb&w=800',
    'économie': 'https://images.pexels.com/photos/5466793/pexels-photo-5466793.jpeg?auto=compress&cs=tinysrgb&w=800',
    'trésor': 'https://images.pexels.com/photos/5466793/pexels-photo-5466793.jpeg?auto=compress&cs=tinysrgb&w=800',
    'impôts': 'https://images.pexels.com/photos/5466793/pexels-photo-5466793.jpeg?auto=compress&cs=tinysrgb&w=800',
    'douane': 'https://images.pexels.com/photos/5466793/pexels-photo-5466793.jpeg?auto=compress&cs=tinysrgb&w=800',

    // Ingénierie et Technique
    'ingénierie': 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=800',
    'technique': 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=800',
    'technologie': 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=800',
    'équipement': 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=800',
    'transport': 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=800',

    // Agriculture et Environnement
    'agriculture': 'https://images.pexels.com/photos/33285520/pexels-photo-33285520.jpeg?auto=compress&cs=tinysrgb&w=800',
    'environnement': 'https://images.pexels.com/photos/33285520/pexels-photo-33285520.jpeg?auto=compress&cs=tinysrgb&w=800',
    'eaux': 'https://images.pexels.com/photos/33285520/pexels-photo-33285520.jpeg?auto=compress&cs=tinysrgb&w=800',
    'forêts': 'https://images.pexels.com/photos/33285520/pexels-photo-33285520.jpeg?auto=compress&cs=tinysrgb&w=800',
  };

  // Image par défaut (administration générale)
  const defaultImage = 'https://images.pexels.com/photos/15434151/pexels-photo-15434151.jpeg?auto=compress&cs=tinysrgb&w=800';

  // Recherche par secteur d'abord, puis par ministère
  const searchText = (sector || ministry).toLowerCase();

  for (const [key, image] of Object.entries(sectorImageMap)) {
    if (searchText.includes(key)) {
      return image;
    }
  }

  return defaultImage;
};

export default function Concours() {
  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredConcours, setFilteredConcours] = useState<any[]>([]);
  const [selectedFilters, setSelectedFilters] = useState({
    ministries: [] as string[],
    sectors: [] as string[],
    educationLevels: [] as string[],
    ageRanges: [] as string[],
    cities: [] as string[],
    status: "all" as string,
    deadlineRange: "all" as string,
    isInternational: false
  });
  const [sortBy, setSortBy] = useState("deadline");
  const [currentPage, setCurrentPage] = useState(1);
  const concoursPerPage = 8;
  const [showApplicationDialog, setShowApplicationDialog] = useState(false);
  const [selectedConcours, setSelectedConcours] = useState<any>(null);
  const [applicationData, setApplicationData] = useState({
    motivation: "",
    experience: "",
    documents: [] as File[]
  });

  // Mock concours data
  const allConcours = [
    {
      id: 1,
      title: "Concours d'Inspecteur des Finances",
      ministry: "Ministère de l'Économie et des Finances",
      sector: "Administration Financière",
      educationLevel: "Master/Bac+5",
      ageRange: "23-45 ans",
      location: "Rabat",
      positions: 50,
      registrationDeadline: "2025-02-28",
      examDate: "2025-04-15",
      resultsDate: "2025-06-01",
      description: "Recrutement d'inspecteurs des finances pour les services centraux et déconcentrés du ministère.",
      requirements: [
        "Diplôme Master en économie, finances ou gestion",
        "Maîtrise de l'arabe et du fran��ais",
        "Aptitudes analytiques développées",
        "Connaissance de la législation financière"
      ],
      benefits: [
        "Statut de fonctionnaire",
        "Salaire évolutif selon grille",
        "Formation continue",
        "Couverture sociale complète"
      ],
      documents: [
        "Demande manuscrite",
        "CV détaillé",
        "Copie CIN",
        "Diplômes et relevés de notes",
        "Extrait de casier judiciaire"
      ],
      status: "Ouvert",
      isInternational: false,
      applicationFee: "200 MAD",
      contactEmail: "concours.finances@gov.ma",
      officialUrl: "https://finances.gov.ma/concours",
      views: 2350,
      applicants: 1250
    },
    {
      id: 2,
      title: "Concours de Technicien Spécialisé en Informatique",
      ministry: "Ministère de l'Intérieur",
      sector: "Technologies de l'Information",
      educationLevel: "Bac+2/BTS/DUT",
      ageRange: "20-40 ans",
      location: "Casablanca",
      positions: 30,
      registrationDeadline: "2025-03-15",
      examDate: "2025-05-10",
      resultsDate: "2025-07-15",
      description: "Recrutement de techniciens spécialisés pour la maintenance et développement des systèmes informatiques.",
      requirements: [
        "Diplôme BTS/DUT en informatique",
        "Maîtrise des langages de programmation",
        "Connaissance des réseaux informatiques",
        "Aptitudes techniques avérées"
      ],
      benefits: [
        "Environnement technologique moderne",
        "Formation certifiante",
        "Évolution de carri��re garantie",
        "Prime de performance"
      ],
      documents: [
        "Formulaire de candidature",
        "CV technique",
        "Diplômes informatiques",
        "Certificats de stage",
        "Portfolio de projets"
      ],
      status: "Ouvert",
      isInternational: false,
      applicationFee: "150 MAD",
      contactEmail: "recrutement.mi@gov.ma",
      officialUrl: "https://interieur.gov.ma/concours",
      views: 1890,
      applicants: 980
    },
    {
      id: 3,
      title: "Concours d'Administrateur 2ème Grade",
      ministry: "Ministère de la Modernisation",
      sector: "Administration Générale",
      educationLevel: "Master/Bac+5",
      ageRange: "25-45 ans",
      location: "Rabat",
      positions: 25,
      registrationDeadline: "2025-02-20",
      examDate: "2025-04-05",
      resultsDate: "2025-05-20",
      description: "Recrutement d'administrateurs pour les services de modernisation de l'administration publique.",
      requirements: [
        "Master en administration publique ou équivalent",
        "Connaissance de la gestion publique",
        "Maîtrise de l'informatique",
        "Capacités managériales"
      ],
      benefits: [
        "Responsabilités élevées",
        "Salaire attractif",
        "Missions variées",
        "Impact sur la modernisation"
      ],
      documents: [
        "Dossier de candidature complet",
        "Mémoire de master",
        "Recommandations professionnelles",
        "Certificat médical",
        "Photos d'identité"
      ],
      status: "Bientôt ouvert",
      isInternational: false,
      applicationFee: "300 MAD",
      contactEmail: "concours.modernisation@gov.ma",
      officialUrl: "https://mmsp.gov.ma",
      views: 1567,
      applicants: 0
    },
    {
      id: 4,
      title: "Concours d'Ingénieur d'État - Travaux Publics",
      ministry: "Ministère de l'Équipement",
      sector: "Ingénierie",
      educationLevel: "École d'ingénieur",
      ageRange: "22-35 ans",
      location: "Plusieurs villes",
      positions: 40,
      registrationDeadline: "2025-03-01",
      examDate: "2025-04-20",
      resultsDate: "2025-06-10",
      description: "Recrutement d'ingénieurs pour la conception et supervision de projets d'infrastructures.",
      requirements: [
        "Diplôme d'ingénieur en génie civil",
        "Connaissance des logiciels de CAO",
        "Maîtrise de la gestion de projet",
        "Mobilité géographique"
      ],
      benefits: [
        "Projets d'envergure nationale",
        "Équipements de pointe",
        "Formation technique continue",
        "Responsabilités terrain"
      ],
      documents: [
        "Candidature officielle",
        "Diplôme d'ingénieur",
        "Stages et expériences",
        "Projets de fin d'études",
        "Attestations de compétences"
      ],
      status: "Ouvert",
      isInternational: false,
      applicationFee: "250 MAD",
      contactEmail: "ingenieur.equipement@gov.ma",
      officialUrl: "https://equipement.gov.ma",
      views: 2100,
      applicants: 1456
    },
    {
      id: 5,
      title: "Concours de Professeur de l'Enseignement Secondaire",
      ministry: "Ministère de l'Éducation Nationale",
      sector: "Éducation",
      educationLevel: "Master/Bac+5",
      ageRange: "22-45 ans",
      location: "Tout le Maroc",
      positions: 200,
      registrationDeadline: "2025-02-15",
      examDate: "2025-03-25",
      resultsDate: "2025-05-10",
      description: "Recrutement de professeurs pour l'enseignement secondaire dans différentes spécialités.",
      requirements: [
        "Master dans la spécialité d'enseignement",
        "Aptitudes pédagogiques",
        "Maîtrise des langues officielles",
        "Vocation pour l'enseignement"
      ],
      benefits: [
        "Mission éducative noble",
        "Vacances scolaires",
        "Formation pédagogique",
        "Évolution vers l'inspection"
      ],
      documents: [
        "Dossier de candidature",
        "Diplômes universitaires",
        "Attestation de stage pédagogique",
        "Certificat de spécialité",
        "Engagement décennal"
      ],
      status: "Fermé",
      isInternational: false,
      applicationFee: "100 MAD",
      contactEmail: "concours.education@men.gov.ma",
      officialUrl: "https://men.gov.ma",
      views: 5670,
      applicants: 3400
    },
    {
      id: 6,
      title: "Concours International - Diplomate",
      ministry: "Ministère des Affaires Étrangères",
      sector: "Diplomatie",
      educationLevel: "Master/Bac+5",
      ageRange: "25-35 ans",
      location: "Rabat + International",
      positions: 15,
      registrationDeadline: "2025-03-10",
      examDate: "2025-05-15",
      resultsDate: "2025-07-01",
      description: "Recrutement de diplomates pour les représentations diplomatiques du Maroc à l'étranger.",
      requirements: [
        "Master en relations internationales",
        "Maîtrise de 3 langues minimum",
        "Culture générale approfondie",
        "Mobilité internationale obligatoire"
      ],
      benefits: [
        "Carrière internationale",
        "Représentation du Maroc",
        "Voyages et découvertes",
        "Réseau diplomatique mondial"
      ],
      documents: [
        "Dossier diplomatique complet",
        "Tests de langues",
        "Enquête de moralité",
        "Certificats linguistiques",
        "Engagement international"
      ],
      status: "Ouvert",
      isInternational: true,
      applicationFee: "500 MAD",
      contactEmail: "concours.diplomatie@maec.gov.ma",
      officialUrl: "https://diplomatie.ma",
      views: 1234,
      applicants: 567
    }
  ];

  const ministries = [
    "Ministère de l'Économie et des Finances",
    "Ministère de l'Intérieur",
    "Ministère de la Modernisation",
    "Ministère de l'Équipement",
    "Ministère de l'Éducation Nationale",
    "Ministère des Affaires Étrangères",
    "Ministère de la Santé",
    "Ministère de la Justice"
  ];

  const sectors = [
    "Administration Financière",
    "Technologies de l'Information",
    "Administration Générale",
    "Ingénierie",
    "Éducation",
    "Diplomatie",
    "Santé",
    "Justice"
  ];

  const educationLevels = [
    "Baccalauréat",
    "Bac+2/BTS/DUT",
    "Licence/Bac+3",
    "Master/Bac+5",
    "École d'ingénieur",
    "Doctorat/PhD"
  ];

  const ageRanges = [
    "18-25 ans",
    "20-30 ans",
    "22-35 ans",
    "23-45 ans",
    "25-35 ans",
    "25-45 ans"
  ];

  const cities = [
    "Rabat", "Casablanca", "Fès", "Marrakech", "Tanger", "Agadir",
    "Meknès", "Oujda", "Tout le Maroc", "Plusieurs villes"
  ];

  useEffect(() => {
    filterConcours();
  }, [searchQuery, selectedFilters, sortBy]);

  const filterConcours = () => {
    let filtered = allConcours.filter(concours => {
      const matchesQuery = concours.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          concours.ministry.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          concours.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          concours.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesMinistry = selectedFilters.ministries.length === 0 || selectedFilters.ministries.includes(concours.ministry);
      const matchesSector = selectedFilters.sectors.length === 0 || selectedFilters.sectors.includes(concours.sector);
      const matchesEducation = selectedFilters.educationLevels.length === 0 || selectedFilters.educationLevels.includes(concours.educationLevel);
      const matchesAge = selectedFilters.ageRanges.length === 0 || selectedFilters.ageRanges.includes(concours.ageRange);
      const matchesCity = selectedFilters.cities.length === 0 || selectedFilters.cities.includes(concours.location);
      const matchesStatus = selectedFilters.status === "all" || concours.status === selectedFilters.status;
      const matchesInternational = !selectedFilters.isInternational || concours.isInternational;

      // Deadline filter
      let matchesDeadline = true;
      if (selectedFilters.deadlineRange !== "all") {
        const today = new Date();
        const deadline = new Date(concours.registrationDeadline);
        const diffDays = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 3600 * 24));
        
        switch (selectedFilters.deadlineRange) {
          case "week":
            matchesDeadline = diffDays <= 7;
            break;
          case "month":
            matchesDeadline = diffDays <= 30;
            break;
          case "3months":
            matchesDeadline = diffDays <= 90;
            break;
        }
      }

      return matchesQuery && matchesMinistry && matchesSector && matchesEducation && 
             matchesAge && matchesCity && matchesStatus && matchesInternational && matchesDeadline;
    });

    // Sort results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "deadline":
          return new Date(a.registrationDeadline).getTime() - new Date(b.registrationDeadline).getTime();
        case "positions":
          return b.positions - a.positions;
        case "popularity":
          return b.applicants - a.applicants;
        case "ministry":
          return a.ministry.localeCompare(b.ministry);
        default:
          return 0;
      }
    });

    setFilteredConcours(filtered);
  };

  const toggleFilter = (category: string, value: string) => {
    const filterKey = category as keyof typeof selectedFilters;
    if (Array.isArray(selectedFilters[filterKey])) {
      const currentArray = selectedFilters[filterKey] as string[];
      const newArray = currentArray.includes(value)
        ? currentArray.filter(item => item !== value)
        : [...currentArray, value];
      
      setSelectedFilters(prev => ({ ...prev, [category]: newArray }));
    }
  };

  const clearAllFilters = () => {
    setSelectedFilters({
      ministries: [],
      sectors: [],
      educationLevels: [],
      ageRanges: [],
      cities: [],
      status: "all",
      deadlineRange: "all",
      isInternational: false
    });
    setSearchQuery("");
  };

  const handleApplyClick = (concours: any) => {
    if (!isAuthenticated) {
      alert("Veuillez vous connecter pour postuler à ce concours.");
      return;
    }
    setSelectedConcours(concours);
    setShowApplicationDialog(true);
  };

  const submitApplication = () => {
    if (!selectedConcours || !user) return;

    const application = {
      concoursId: selectedConcours.id,
      concoursTitle: selectedConcours.title,
      ministry: selectedConcours.ministry,
      candidateId: user.id,
      candidateName: `${user.firstName} ${user.lastName}`,
      candidateEmail: user.email,
      motivation: applicationData.motivation,
      experience: applicationData.experience,
      documents: applicationData.documents.map(doc => doc.name),
      appliedAt: new Date().toISOString(),
      status: "En attente de traitement"
    };

    console.log("Submitting concours application:", application);
    
    setTimeout(() => {
      alert(`🎉 Candidature envoyée avec succès pour le concours "${selectedConcours.title}" !`);
      setShowApplicationDialog(false);
      setApplicationData({
        motivation: "",
        experience: "",
        documents: []
      });
      setSelectedConcours(null);
    }, 1000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const validFiles = files.filter(file => {
      if (file.size > 10 * 1024 * 1024) {
        alert(`Le fichier ${file.name} est trop volumineux. Limite : 10MB`);
        return false;
      }
      return true;
    });
    setApplicationData(prev => ({ 
      ...prev, 
      documents: [...prev.documents, ...validFiles] 
    }));
  };

  const removeDocument = (index: number) => {
    setApplicationData(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index)
    }));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ouvert": return "bg-green-100 text-green-800";
      case "Bientôt ouvert": return "bg-yellow-100 text-yellow-800";
      case "Ferm��": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const paginatedConcours = filteredConcours.slice((currentPage - 1) * concoursPerPage, currentPage * concoursPerPage);
  const totalPages = Math.ceil(filteredConcours.length / concoursPerPage);

  return (
    <div className="min-h-screen bg-white font-['Inter',_'system-ui',_'sans-serif']">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-md">
                <Award className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Concours Maroc</h1>
                <p className="text-sm text-gray-600">Concours Officiels</p>
              </div>
            </Link>

            <div className="flex items-center space-x-4">
              {isAuthenticated && user ? (
                <>
                  <div className="hidden md:flex items-center space-x-4 text-sm text-gray-700">
                    <span>Bonjour, <strong className="text-gray-900">{user.firstName}</strong></span>
                  </div>
                  <Link to="/dashboard">
                    <Button variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-50 rounded-lg px-4 py-2">
                      Mon espace
                    </Button>
                  </Link>
                </>
              ) : (
                <Link to="/login">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-2 shadow-md transition-all duration-200">
                    Se connecter
                  </Button>
                </Link>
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
      <section className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Concours de la
                <span className="text-blue-600 block lg:inline lg:ml-3">
                  Fonction Publique
                </span>
                <span className="block text-3xl lg:text-5xl font-semibold text-gray-700 mt-2">
                  au Maroc
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Votre porte d'entrée vers une carrière dans l'administration marocaine.
                Découvrez les opportunités, préparez-vous et réussissez vos concours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                  onClick={() => {
                    document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Target className="w-5 h-5 mr-2" />
                  Découvrir les concours
                </Button>
                <Button
                  variant="outline"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-200"
                  onClick={() => {
                    document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Eye className="w-5 h-5 mr-2" />
                  Voir les offres
                </Button>
              </div>

              {/* Stats */}
              <div className="mt-12 grid grid-cols-3 gap-6 text-center lg:text-left">
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-blue-600">{allConcours.length}+</div>
                  <div className="text-sm lg:text-base text-gray-600">Concours actifs</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-green-600">50+</div>
                  <div className="text-sm lg:text-base text-gray-600">Ministères</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-purple-600">1000+</div>
                  <div className="text-sm lg:text-base text-gray-600">Candidatures</div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/7972735/pexels-photo-7972735.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Diplômés célébrant leur réussite aux concours de la fonction publique"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Réussite garantie</div>
                    <div className="text-sm text-gray-600">Avec nos ressources</div>
                  </div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">85%</div>
                  <div className="text-xs text-gray-600">Taux de réussite</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        {/* Search Section */}
        <div id="search-section" className="mb-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Rechercher parmi {allConcours.length} concours disponibles
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Filtrez par ministère, secteur, niveau d'études ou date limite pour trouver le concours qui vous correspond
            </p>
          </div>

          {/* Search Bar */}
          <Card className="border border-gray-100 shadow-lg rounded-2xl bg-white">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 relative">
                  <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Rechercher par titre, ministère, secteur..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-14 text-lg border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex gap-3">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="lg" className="border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl px-6 h-14">
                        <SlidersHorizontal className="w-5 h-5 mr-2" />
                        Filtres
                        {(selectedFilters.ministries.length + selectedFilters.sectors.length +
                          selectedFilters.educationLevels.length + selectedFilters.ageRanges.length +
                          selectedFilters.cities.length) > 0 && (
                          <Badge className="ml-2 bg-blue-100 text-blue-800 rounded-lg">
                            {selectedFilters.ministries.length + selectedFilters.sectors.length +
                             selectedFilters.educationLevels.length + selectedFilters.ageRanges.length +
                             selectedFilters.cities.length}
                          </Badge>
                        )}
                      </Button>
                    </SheetTrigger>
                    <SheetContent className="w-full sm:max-w-lg overflow-y-auto bg-white border-l border-gray-100">
                      <SheetHeader className="pb-6 border-b border-gray-100">
                        <SheetTitle className="text-xl font-bold text-gray-900">Filtres de recherche</SheetTitle>
                        <SheetDescription className="text-gray-600">
                          Affinez votre recherche de concours officiels
                        </SheetDescription>
                      </SheetHeader>

                      <div className="space-y-8 mt-8">
                        {/* Clear Filters */}
                        <Button
                          variant="outline"
                          onClick={clearAllFilters}
                          className="w-full border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl h-12"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Effacer tous les filtres
                        </Button>

                        {/* Status */}
                        <div>
                          <Label className="text-base font-semibold">Statut</Label>
                          <Select value={selectedFilters.status} onValueChange={(value) => setSelectedFilters(prev => ({ ...prev, status: value }))}>
                            <SelectTrigger className="mt-2">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">Tous les statuts</SelectItem>
                              <SelectItem value="Ouvert">Ouvert</SelectItem>
                              <SelectItem value="Bientôt ouvert">Bientôt ouvert</SelectItem>
                              <SelectItem value="Fermé">Fermé</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <Separator />

                        {/* Deadline Range */}
                        <div>
                          <Label className="text-base font-semibold">Date limite</Label>
                          <Select value={selectedFilters.deadlineRange} onValueChange={(value) => setSelectedFilters(prev => ({ ...prev, deadlineRange: value }))}>
                            <SelectTrigger className="mt-2">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">Toutes les dates</SelectItem>
                              <SelectItem value="week">Cette semaine</SelectItem>
                              <SelectItem value="month">Ce mois</SelectItem>
                              <SelectItem value="3months">3 prochains mois</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <Separator />

                        {/* Ministries */}
                        <div>
                          <Label className="text-base font-semibold">Ministère</Label>
                          <div className="mt-2 space-y-2 max-h-48 overflow-y-auto">
                            {ministries.map(ministry => (
                              <div key={ministry} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`ministry-${ministry}`}
                                  checked={selectedFilters.ministries.includes(ministry)}
                                  onCheckedChange={() => toggleFilter('ministries', ministry)}
                                />
                                <Label htmlFor={`ministry-${ministry}`} className="text-sm">
                                  {ministry.replace('Ministère ', '')}
                                </Label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Separator />

                        {/* Sectors */}
                        <div>
                          <Label className="text-base font-semibold">Secteur</Label>
                          <div className="mt-2 space-y-2">
                            {sectors.map(sector => (
                              <div key={sector} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`sector-${sector}`}
                                  checked={selectedFilters.sectors.includes(sector)}
                                  onCheckedChange={() => toggleFilter('sectors', sector)}
                                />
                                <Label htmlFor={`sector-${sector}`}>{sector}</Label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Separator />

                        {/* Education Levels */}
                        <div>
                          <Label className="text-base font-semibold">Niveau d'études</Label>
                          <div className="mt-2 space-y-2">
                            {educationLevels.map(level => (
                              <div key={level} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`education-${level}`}
                                  checked={selectedFilters.educationLevels.includes(level)}
                                  onCheckedChange={() => toggleFilter('educationLevels', level)}
                                />
                                <Label htmlFor={`education-${level}`}>{level}</Label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Separator />

                        {/* Age Ranges */}
                        <div>
                          <Label className="text-base font-semibold">Tranche d'âge</Label>
                          <div className="mt-2 space-y-2">
                            {ageRanges.map(range => (
                              <div key={range} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`age-${range}`}
                                  checked={selectedFilters.ageRanges.includes(range)}
                                  onCheckedChange={() => toggleFilter('ageRanges', range)}
                                />
                                <Label htmlFor={`age-${range}`}>{range}</Label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Separator />

                        {/* Cities */}
                        <div>
                          <Label className="text-base font-semibold">Lieu</Label>
                          <div className="mt-2 space-y-2">
                            {cities.map(city => (
                              <div key={city} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`city-${city}`}
                                  checked={selectedFilters.cities.includes(city)}
                                  onCheckedChange={() => toggleFilter('cities', city)}
                                />
                                <Label htmlFor={`city-${city}`}>{city}</Label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Separator />

                        {/* International */}
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="international"
                            checked={selectedFilters.isInternational}
                            onCheckedChange={(checked) => setSelectedFilters(prev => ({ ...prev, isInternational: checked as boolean }))}
                          />
                          <Label htmlFor="international">Concours internationaux uniquement</Label>
                        </div>
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl font-bold text-gray-900">
              {filteredConcours.length} concours trouvé{filteredConcours.length > 1 ? 's' : ''}
            </h2>
            {searchQuery && (
              <p className="text-gray-600 mt-1">pour "{searchQuery}"</p>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <Label htmlFor="sort" className="text-gray-700 font-medium">Trier par:</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-52 h-12 border-gray-200 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-gray-100">
                <SelectItem value="deadline">Date limite</SelectItem>
                <SelectItem value="positions">Nombre de postes</SelectItem>
                <SelectItem value="popularity">Popularité</SelectItem>
                <SelectItem value="ministry">Ministère</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Concours Results */}
        <div className="grid lg:grid-cols-2 gap-8">
          {paginatedConcours.map(concours => (
            <Card key={concours.id} className="border border-gray-100 shadow-lg bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl overflow-hidden">
              {/* Sector Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={getSectorImage(concours.ministry, concours.sector)}
                  alt={`Image représentative du secteur ${concours.sector || concours.ministry}`}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.pexels.com/photos/15434151/pexels-photo-15434151.jpeg?auto=compress&cs=tinysrgb&w=800';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                {/* Floating Status Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className={`text-sm font-medium px-3 py-1 rounded-lg ${getStatusColor(concours.status)} shadow-lg backdrop-blur-sm`}>
                    {concours.status}
                  </Badge>
                </div>

                {/* International Badge */}
                {concours.isInternational && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-blue-100 text-blue-800 rounded-lg px-3 py-1 shadow-lg backdrop-blur-sm">
                      International
                    </Badge>
                  </div>
                )}
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Header */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 cursor-pointer line-clamp-2 transition-colors mb-3">
                      {concours.title}
                    </h3>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center text-gray-600">
                        <span className="font-medium">{concours.positions}</span>
                        <span className="ml-1">postes disponibles</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Building className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="font-medium truncate">{concours.ministry}</span>
                      </div>
                      <div className="flex items-center">
                        <GraduationCap className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="truncate">{concours.educationLevel}</span>
                      </div>
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="truncate">{concours.ageRange}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="truncate">{concours.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 leading-relaxed line-clamp-3 text-sm">
                    {concours.description}
                  </p>

                  {/* Requirements - Compact */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm">Exigences clés:</h4>
                    <div className="flex flex-wrap gap-1">
                      {concours.requirements.slice(0, 2).map((req, index) => (
                        <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-700 rounded-md px-2 py-1 text-xs">
                          {req}
                        </Badge>
                      ))}
                      {concours.requirements.length > 2 && (
                        <Badge variant="secondary" className="bg-gray-100 text-gray-700 rounded-md px-2 py-1 text-xs">
                          +{concours.requirements.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Important Dates - Compact */}
                  <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                    <div className="space-y-1 text-xs text-blue-700">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center">
                          <Calendar className="w-3 h-3 mr-2 text-blue-500" />
                          <span className="font-medium">Inscription:</span>
                        </span>
                        <span>{formatDate(concours.registrationDeadline)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-2 text-blue-500" />
                          <span className="font-medium">Examen:</span>
                        </span>
                        <span>{formatDate(concours.examDate)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center">
                        <Users className="w-3 h-3 mr-1" />
                        <span>{concours.applicants}</span>
                      </div>
                      <div className="flex items-center">
                        <Eye className="w-3 h-3 mr-1" />
                        <span>{concours.views}</span>
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-blue-600">
                      {concours.applicationFee}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      onClick={() => handleApplyClick(concours)}
                      disabled={concours.status === "Fermé"}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed rounded-lg h-10 font-medium transition-all duration-200 text-sm"
                    >
                      {concours.status === "Fermé" ? "Fermé" :
                       isAuthenticated ? "Postuler" : "Se connecter"}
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
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-4 mt-16">
            <Button
              variant="outline"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl px-6 h-12"
            >
              Précédent
            </Button>

            <div className="flex space-x-2">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    onClick={() => setCurrentPage(page)}
                    className={currentPage === page ?
                      "bg-blue-600 text-white hover:bg-blue-700 rounded-xl w-12 h-12" :
                      "border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl w-12 h-12"
                    }
                  >
                    {page}
                  </Button>
                );
              })}
            </div>

            <Button
              variant="outline"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl px-6 h-12"
            >
              Suivant
            </Button>
          </div>
        )}

        {/* No Results */}
        {filteredConcours.length === 0 && (
          <Card className="border border-gray-100 shadow-lg bg-white rounded-2xl">
            <CardContent className="p-16 text-center">
              <AlertCircle className="w-20 h-20 mx-auto text-gray-300 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Aucun concours trouvé
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Essayez de modifier vos critères de recherche ou d'élargir vos filtres pour trouver des concours correspondants.
              </p>
              <Button onClick={clearAllFilters} className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 h-12">
                Effacer les filtres
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Application Dialog */}
      {showApplicationDialog && selectedConcours && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-gray-100 shadow-2xl rounded-2xl">
            <CardHeader className="p-8 border-b border-gray-100">
              <CardTitle className="flex items-center space-x-3 text-2xl font-bold text-gray-900">
                <Award className="w-6 h-6 text-blue-600" />
                <span>Candidature au concours: {selectedConcours.title}</span>
              </CardTitle>
              <CardDescription className="text-lg text-gray-600 mt-2">
                {selectedConcours.ministry} • {selectedConcours.location}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              {/* Concours Summary */}
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h4 className="font-bold text-blue-900 mb-4 text-lg">Détails du concours</h4>
                <div className="grid md:grid-cols-2 gap-6 text-blue-700">
                  <div className="space-y-2">
                    <p><strong>Postes disponibles:</strong> {selectedConcours.positions}</p>
                    <p><strong>Niveau requis:</strong> {selectedConcours.educationLevel}</p>
                    <p><strong>Âge:</strong> {selectedConcours.ageRange}</p>
                  </div>
                  <div className="space-y-2">
                    <p><strong>Date limite:</strong> {formatDate(selectedConcours.registrationDeadline)}</p>
                    <p><strong>Examen:</strong> {formatDate(selectedConcours.examDate)}</p>
                    <p><strong>Frais:</strong> {selectedConcours.applicationFee}</p>
                  </div>
                </div>
              </div>

              {/* Required Documents */}
              <div className="bg-amber-50 p-6 rounded-xl border border-amber-100">
                <h4 className="font-bold text-amber-900 mb-4 text-lg">Documents requis</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {selectedConcours.documents.map((doc: string, index: number) => (
                    <div key={index} className="flex items-center text-amber-800">
                      <CheckCircle className="w-4 h-4 mr-3 text-amber-600" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* User Info */}
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-900 mb-4 text-lg">Vos informations</h4>
                <div className="text-green-700 space-y-2">
                  <p><strong>Nom:</strong> {user?.firstName} {user?.lastName}</p>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Éducation:</strong> {user?.education}</p>
                  <p><strong>Expérience:</strong> {user?.experience}</p>
                </div>
              </div>

              {/* Documents Upload */}
              <div>
                <Label htmlFor="documentsUpload" className="text-lg font-bold text-gray-900 mb-4 block">
                  Documents de candidature
                </Label>
                <div className="mt-4">
                  <input
                    type="file"
                    id="documentsUpload"
                    multiple
                    accept=".pdf,.doc,.docx,.jpg,.png"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-blue-300 transition-colors">
                    <div>
                      <Plus className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-700 mb-2 font-medium">Télécharger vos documents</p>
                      <p className="text-sm text-gray-500 mb-4">PDF, DOC, DOCX, JPG, PNG • Max 10MB par fichier</p>
                      <Button
                        variant="outline"
                        onClick={() => document.getElementById('documentsUpload')?.click()}
                        className="border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl px-6 h-12"
                      >
                        Choisir les fichiers
                      </Button>
                    </div>
                  </div>

                  {applicationData.documents.length > 0 && (
                    <div className="mt-6 space-y-3">
                      <h5 className="font-semibold text-gray-900">Documents ajoutés:</h5>
                      {applicationData.documents.map((doc, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                          <div className="flex items-center space-x-3">
                            <FileText className="w-5 h-5 text-gray-500" />
                            <div>
                              <span className="font-medium text-gray-900">{doc.name}</span>
                              <span className="text-sm text-gray-500 ml-2">({(doc.size / 1024 / 1024).toFixed(1)} MB)</span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeDocument(index)}
                            className="text-gray-400 hover:text-red-500 rounded-xl"
                          >
                            <X className="w-5 h-5" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Motivation */}
              <div>
                <Label htmlFor="motivation" className="text-lg font-bold text-gray-900 mb-4 block">
                  Lettre de motivation
                </Label>
                <Textarea
                  id="motivation"
                  rows={5}
                  className="mt-4 resize-none border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Expliquez votre motivation pour ce concours et vos qualifications..."
                  value={applicationData.motivation}
                  onChange={(e) => setApplicationData(prev => ({ ...prev, motivation: e.target.value }))}
                />
                <p className="text-sm text-gray-500 mt-2">
                  {applicationData.motivation.length}/1000 caractères
                </p>
              </div>

              {/* Experience */}
              <div>
                <Label htmlFor="experience" className="text-lg font-bold text-gray-900 mb-4 block">
                  Expérience pertinente (optionnel)
                </Label>
                <Textarea
                  id="experience"
                  rows={4}
                  className="mt-4 resize-none border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Décrivez votre expérience professionnelle ou académique pertinente..."
                  value={applicationData.experience}
                  onChange={(e) => setApplicationData(prev => ({ ...prev, experience: e.target.value }))}
                />
              </div>

              {/* Terms */}
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-0.5" />
                  <div className="text-blue-700">
                    <p className="font-semibold mb-2">Engagement candidature</p>
                    <p>En postulant, vous confirmez que vos informations sont exactes et vous vous engagez à respecter les conditions du concours.</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-6 border-t border-gray-100">
                <Button
                  onClick={submitApplication}
                  disabled={applicationData.documents.length === 0 || !applicationData.motivation.trim()}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl h-12 font-medium"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Envoyer ma candidature
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowApplicationDialog(false);
                    setSelectedConcours(null);
                    setApplicationData({
                      motivation: "",
                      experience: "",
                      documents: []
                    });
                  }}
                  className="flex-1 border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl h-12 font-medium"
                >
                  Annuler
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
