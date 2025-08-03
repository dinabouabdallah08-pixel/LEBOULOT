import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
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
  DollarSign,
  CheckCircle,
  AlertCircle,
  SlidersHorizontal,
  Bookmark,
  Bell,
  Eye,
  Users,
  TrendingUp,
  Target,
  X,
  Save,
  Plus
} from "lucide-react";

export default function Search() {
  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredJobs, setFilteredJobs] = useState<any[]>([]);
  const [selectedFilters, setSelectedFilters] = useState({
    cities: [] as string[],
    sectors: [] as string[],
    contractTypes: [] as string[],
    experienceLevels: [] as string[],
    salaryRange: [0, 50000] as number[],
    company: "",
    isRemote: false,
    isVerified: true
  });
  const [sortBy, setSortBy] = useState("date");
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 10;
  const [savedSearchName, setSavedSearchName] = useState("");
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showApplicationDialog, setShowApplicationDialog] = useState(false);
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [applicationData, setApplicationData] = useState({
    coverLetter: "",
    cvFile: null as File | null,
    motivationLetter: ""
  });

  // Mock job data
  const allJobs = [
    {
      id: 1,
      title: "Développeur Full Stack Senior",
      company: "TechMorocco Solutions",
      location: "Casablanca",
      type: "CDI",
      sector: "Informatique/Tech",
      salary: "18000-25000",
      experience: "Senior (5-10 ans)",
      description: "Nous recherchons un développeur full stack expérimenté pour rejoindre notre équipe dynamique. Maîtrise de React, Node.js et MongoDB requise.",
      requirements: ["React/Next.js", "Node.js", "MongoDB", "5+ ans d'expérience"],
      benefits: ["Assurance santé", "Formation continue", "Télétravail partiel"],
      deadline: "2025-02-15",
      postedDate: "2025-01-10",
      isVerified: true,
      isRemote: false,
      applicants: 45,
      views: 234
    },
    {
      id: 2,
      title: "Analyste de Données",
      company: "DataCorp Maroc",
      location: "Rabat",
      type: "CDI",
      sector: "Finance/Banque",
      salary: "12000-18000",
      experience: "Junior (1-3 ans)",
      description: "Analyste de données pour traiter et analyser les données financières. Formation en statistiques ou data science requise.",
      requirements: ["Python/R", "SQL", "Statistiques", "Excel avancé"],
      benefits: ["Assurance santé", "Primes performance", "Formation certifiante"],
      deadline: "2025-02-20",
      postedDate: "2025-01-08",
      isVerified: true,
      isRemote: true,
      applicants: 28,
      views: 156
    },
    {
      id: 3,
      title: "Chef de Projet Marketing Digital",
      company: "MarketingPro",
      location: "Marrakech",
      type: "CDI",
      sector: "Marketing/Communication",
      salary: "15000-22000",
      experience: "Confirmé (3-5 ans)",
      description: "Pilotage de projets marketing digital et gestion d'équipe. Expérience en SEO, SEM et réseaux sociaux indispensable.",
      requirements: ["Marketing digital", "Gestion d'équipe", "SEO/SEM", "Analytics"],
      benefits: ["Voiture de fonction", "Assurance famille", "Congés flexibles"],
      deadline: "2025-02-25",
      postedDate: "2025-01-05",
      isVerified: true,
      isRemote: false,
      applicants: 67,
      views: 312
    },
    {
      id: 4,
      title: "Ingénieur DevOps",
      company: "CloudTech Morocco",
      location: "Casablanca",
      type: "CDI",
      sector: "Informatique/Tech",
      salary: "20000-30000",
      experience: "Senior (5-10 ans)",
      description: "Ingénieur DevOps pour automatiser nos processus de déploiement et gérer notre infrastructure cloud AWS.",
      requirements: ["AWS/Azure", "Docker/Kubernetes", "CI/CD", "Linux"],
      benefits: ["Salaire compétitif", "Stock options", "Formation AWS"],
      deadline: "2025-03-01",
      postedDate: "2025-01-12",
      isVerified: true,
      isRemote: true,
      applicants: 23,
      views: 189
    },
    {
      id: 5,
      title: "Comptable Senior",
      company: "Cabinet Alami & Associés",
      location: "Fès",
      type: "CDI",
      sector: "Finance/Comptabilité",
      salary: "10000-15000",
      experience: "Confirmé (3-5 ans)",
      description: "Comptable senior pour la tenue de comptes clients et la préparation des déclarations fiscales.",
      requirements: ["Expert comptable", "Sage/Ciel", "Fiscalité marocaine", "Bac+5"],
      benefits: ["13ème mois", "Assurance santé", "Formation continue"],
      deadline: "2025-02-10",
      postedDate: "2025-01-03",
      isVerified: false,
      isRemote: false,
      applicants: 34,
      views: 145
    },
    {
      id: 6,
      title: "Designer UX/UI",
      company: "CreativeStudio",
      location: "Tanger",
      type: "CDD",
      sector: "Design/Créatif",
      salary: "8000-12000",
      experience: "Junior (1-3 ans)",
      description: "Designer UX/UI pour créer des interfaces utilisateur innovantes et améliorer l'expérience utilisateur de nos produits.",
      requirements: ["Figma", "Adobe Creative Suite", "UX Research", "Prototypage"],
      benefits: ["Environnement créatif", "Matériel fourni", "Formation design"],
      deadline: "2025-02-18",
      postedDate: "2025-01-07",
      isVerified: true,
      isRemote: false,
      applicants: 89,
      views: 267
    }
  ];

  const cities = ["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir", "Meknès", "Oujda"];
  const sectors = ["Informatique/Tech", "Finance/Banque", "Marketing/Communication", "Finance/Comptabilité", "Design/Créatif", "Santé", "Éducation", "Industrie"];
  const contractTypes = ["CDI", "CDD", "Stage", "Freelance", "Temps partiel"];
  const experienceLevels = ["Débutant (0-1 ans)", "Junior (1-3 ans)", "Confirmé (3-5 ans)", "Senior (5-10 ans)", "Expert (10+ ans)"];

  useEffect(() => {
    filterJobs();
  }, [searchQuery, selectedFilters, sortBy]);

  const filterJobs = () => {
    let filtered = allJobs.filter(job => {
      const matchesQuery = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCity = selectedFilters.cities.length === 0 || selectedFilters.cities.includes(job.location);
      const matchesSector = selectedFilters.sectors.length === 0 || selectedFilters.sectors.includes(job.sector);
      const matchesContract = selectedFilters.contractTypes.length === 0 || selectedFilters.contractTypes.includes(job.type);
      const matchesExperience = selectedFilters.experienceLevels.length === 0 || selectedFilters.experienceLevels.includes(job.experience);
      const matchesCompany = !selectedFilters.company || job.company.toLowerCase().includes(selectedFilters.company.toLowerCase());
      const matchesRemote = !selectedFilters.isRemote || job.isRemote;
      const matchesVerified = !selectedFilters.isVerified || job.isVerified;
      
      const salaryNum = parseInt(job.salary.split('-')[1]);
      const matchesSalary = salaryNum >= selectedFilters.salaryRange[0] && salaryNum <= selectedFilters.salaryRange[1];

      return matchesQuery && matchesCity && matchesSector && matchesContract && 
             matchesExperience && matchesCompany && matchesRemote && matchesVerified && matchesSalary;
    });

    // Sort results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
        case "salary":
          return parseInt(b.salary.split('-')[1]) - parseInt(a.salary.split('-')[1]);
        case "relevance":
          return b.views - a.views;
        case "deadline":
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        default:
          return 0;
      }
    });

    setFilteredJobs(filtered);
  };

  const toggleFilter = (category: keyof typeof selectedFilters, value: string) => {
    if (category === 'cities' || category === 'sectors' || category === 'contractTypes' || category === 'experienceLevels') {
      const currentArray = selectedFilters[category] as string[];
      const newArray = currentArray.includes(value)
        ? currentArray.filter(item => item !== value)
        : [...currentArray, value];
      
      setSelectedFilters(prev => ({ ...prev, [category]: newArray }));
    }
  };

  const clearAllFilters = () => {
    setSelectedFilters({
      cities: [],
      sectors: [],
      contractTypes: [],
      experienceLevels: [],
      salaryRange: [0, 50000],
      company: "",
      isRemote: false,
      isVerified: true
    });
    setSearchQuery("");
  };

  const saveSearch = () => {
    if (savedSearchName.trim()) {
      // In a real app, this would save to backend
      const searchData = {
        name: savedSearchName,
        query: searchQuery,
        filters: selectedFilters,
        savedAt: new Date().toISOString()
      };
      console.log("Saving search:", searchData);
      alert(`Recherche "${savedSearchName}" sauvegardée avec succès !`);
      setShowSaveDialog(false);
      setSavedSearchName("");
    }
  };

  const handleApplyClick = (job: any) => {
    if (!isAuthenticated) {
      alert("Veuillez vous connecter pour postuler à cette offre.");
      return;
    }
    setSelectedJob(job);
    setShowApplicationDialog(true);
  };

  const submitApplication = () => {
    if (!selectedJob || !user) return;

    // In a real app, this would send to backend
    const application = {
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      company: selectedJob.company,
      candidateId: user.id,
      candidateName: `${user.firstName} ${user.lastName}`,
      candidateEmail: user.email,
      coverLetter: applicationData.coverLetter,
      motivationLetter: applicationData.motivationLetter,
      appliedAt: new Date().toISOString(),
      status: "Envoyée"
    };

    console.log("Submitting application:", application);

    // Simulate API call
    setTimeout(() => {
      alert(`🎉 Candidature envoyée avec succès pour le poste "${selectedJob.title}" chez ${selectedJob.company} !`);
      setShowApplicationDialog(false);
      setApplicationData({
        coverLetter: "",
        cvFile: null,
        motivationLetter: ""
      });
      setSelectedJob(null);
    }, 1000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        alert("Le fichier est trop volumineux. Limite : 5MB");
        return;
      }
      if (!file.type.includes('pdf') && !file.type.includes('doc')) {
        alert("Format de fichier non supporté. Utilisez PDF ou DOC/DOCX");
        return;
      }
      setApplicationData(prev => ({ ...prev, cvFile: file }));
    }
  };

  const formatSalary = (salary: string) => {
    return salary.replace('-', ' - ') + ' MAD/mois';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const paginatedJobs = filteredJobs.slice((currentPage - 1) * jobsPerPage, currentPage * jobsPerPage);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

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
            
            <div className="flex items-center space-x-4">
              {isAuthenticated && user ? (
                <>
                  <div className="hidden md:flex items-center space-x-4 text-sm text-moroccan-blue-700">
                    <span>Bonjour, <strong>{user.firstName}</strong></span>
                  </div>
                  <Link to="/dashboard">
                    <Button variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50">
                      Mon espace
                    </Button>
                  </Link>
                </>
              ) : (
                <Link to="/login">
                  <Button className="bg-moroccan-blue-600 hover:bg-moroccan-blue-700 text-white">
                    Se connecter
                  </Button>
                </Link>
              )}
              <Link to="/">
                <Button variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-moroccan-blue-900 mb-4">
            Recherche de concours et emplois
          </h1>
          <p className="text-lg text-moroccan-blue-700 mb-6">
            Découvrez {allJobs.length} offres vérifiées au Maroc
          </p>

          {/* Search Bar */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Rechercher par titre, entreprise, compétences..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-lg"
                  />
                </div>
                <div className="flex gap-2">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="lg" className="border-moroccan-blue-200 text-moroccan-blue-700">
                        <SlidersHorizontal className="w-5 h-5 mr-2" />
                        Filtres
                        {(selectedFilters.cities.length + selectedFilters.sectors.length + 
                          selectedFilters.contractTypes.length + selectedFilters.experienceLevels.length) > 0 && (
                          <Badge variant="secondary" className="ml-2">
                            {selectedFilters.cities.length + selectedFilters.sectors.length + 
                             selectedFilters.contractTypes.length + selectedFilters.experienceLevels.length}
                          </Badge>
                        )}
                      </Button>
                    </SheetTrigger>
                    <SheetContent className="w-full sm:max-w-md overflow-y-auto">
                      <SheetHeader>
                        <SheetTitle>Filtres de recherche</SheetTitle>
                        <SheetDescription>
                          Affinez votre recherche avec nos filtres avancés
                        </SheetDescription>
                      </SheetHeader>
                      
                      <div className="space-y-6 mt-6">
                        {/* Clear Filters */}
                        <Button
                          variant="outline"
                          onClick={clearAllFilters}
                          className="w-full border-red-200 text-red-600 hover:bg-red-50"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Effacer tous les filtres
                        </Button>

                        {/* Cities */}
                        <div>
                          <Label className="text-base font-semibold">Ville</Label>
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

                        {/* Contract Types */}
                        <div>
                          <Label className="text-base font-semibold">Type de contrat</Label>
                          <div className="mt-2 space-y-2">
                            {contractTypes.map(type => (
                              <div key={type} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`contract-${type}`}
                                  checked={selectedFilters.contractTypes.includes(type)}
                                  onCheckedChange={() => toggleFilter('contractTypes', type)}
                                />
                                <Label htmlFor={`contract-${type}`}>{type}</Label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Separator />

                        {/* Experience */}
                        <div>
                          <Label className="text-base font-semibold">Niveau d'expérience</Label>
                          <div className="mt-2 space-y-2">
                            {experienceLevels.map(level => (
                              <div key={level} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`exp-${level}`}
                                  checked={selectedFilters.experienceLevels.includes(level)}
                                  onCheckedChange={() => toggleFilter('experienceLevels', level)}
                                />
                                <Label htmlFor={`exp-${level}`}>{level}</Label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Separator />

                        {/* Salary Range */}
                        <div>
                          <Label className="text-base font-semibold">Salaire (MAD/mois)</Label>
                          <div className="mt-4">
                            <Slider
                              value={selectedFilters.salaryRange}
                              onValueChange={(value) => setSelectedFilters(prev => ({ ...prev, salaryRange: value }))}
                              max={50000}
                              min={0}
                              step={1000}
                              className="w-full"
                            />
                            <div className="flex justify-between text-sm text-gray-600 mt-2">
                              <span>{selectedFilters.salaryRange[0].toLocaleString()} MAD</span>
                              <span>{selectedFilters.salaryRange[1].toLocaleString()} MAD</span>
                            </div>
                          </div>
                        </div>

                        <Separator />

                        {/* Company */}
                        <div>
                          <Label htmlFor="company" className="text-base font-semibold">Entreprise</Label>
                          <Input
                            id="company"
                            placeholder="Nom de l'entreprise"
                            value={selectedFilters.company}
                            onChange={(e) => setSelectedFilters(prev => ({ ...prev, company: e.target.value }))}
                            className="mt-2"
                          />
                        </div>

                        <Separator />

                        {/* Remote & Verified */}
                        <div className="space-y-4">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="remote"
                              checked={selectedFilters.isRemote}
                              onCheckedChange={(checked) => setSelectedFilters(prev => ({ ...prev, isRemote: checked as boolean }))}
                            />
                            <Label htmlFor="remote">Télétravail possible</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="verified"
                              checked={selectedFilters.isVerified}
                              onCheckedChange={(checked) => setSelectedFilters(prev => ({ ...prev, isVerified: checked as boolean }))}
                            />
                            <Label htmlFor="verified">Offres vérifiées uniquement</Label>
                          </div>
                        </div>
                      </div>
                    </SheetContent>
                  </Sheet>

                  {isAuthenticated && (
                    <Button 
                      variant="outline" 
                      size="lg"
                      onClick={() => setShowSaveDialog(true)}
                      className="border-moroccan-green-200 text-moroccan-green-700"
                    >
                      <Bookmark className="w-5 h-5 mr-2" />
                      Sauvegarder
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl font-semibold text-moroccan-blue-900">
              {filteredJobs.length} résultat{filteredJobs.length > 1 ? 's' : ''} trouvé{filteredJobs.length > 1 ? 's' : ''}
            </h2>
            {searchQuery && (
              <p className="text-moroccan-blue-600">pour "{searchQuery}"</p>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <Label htmlFor="sort">Trier par:</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Date de publication</SelectItem>
                <SelectItem value="salary">Salaire</SelectItem>
                <SelectItem value="relevance">Pertinence</SelectItem>
                <SelectItem value="deadline">Date limite</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Job Results */}
        <div className="space-y-6">
          {paginatedJobs.map(job => (
            <Card key={job.id} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1 mb-4 lg:mb-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold text-moroccan-blue-900 hover:text-moroccan-blue-700 cursor-pointer">
                            {job.title}
                          </h3>
                          {job.isVerified && (
                            <Badge variant="secondary" className="bg-moroccan-green-100 text-moroccan-green-700">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Vérifié
                            </Badge>
                          )}
                          {job.isRemote && (
                            <Badge variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700">
                              Télétravail
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-moroccan-blue-600 mb-3">
                          <div className="flex items-center">
                            <Building className="w-4 h-4 mr-1" />
                            {job.company}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-1" />
                            {formatSalary(job.salary)}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {job.type}
                          </Badge>
                        </div>

                        <p className="text-moroccan-blue-700 mb-3 line-clamp-2">
                          {job.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-3">
                          {job.requirements.slice(0, 4).map((req, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {req}
                            </Badge>
                          ))}
                          {job.requirements.length > 4 && (
                            <Badge variant="secondary" className="text-xs">
                              +{job.requirements.length - 4} autres
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center space-x-4 text-xs text-moroccan-blue-500">
                          <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            Publié le {formatDate(job.postedDate)}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            Expire le {formatDate(job.deadline)}
                          </div>
                          <div className="flex items-center">
                            <Users className="w-3 h-3 mr-1" />
                            {job.applicants} candidatures
                          </div>
                          <div className="flex items-center">
                            <Eye className="w-3 h-3 mr-1" />
                            {job.views} vues
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:ml-6 flex flex-col space-y-2">
                    <Button
                      onClick={() => handleApplyClick(job)}
                      className="bg-moroccan-blue-600 hover:bg-moroccan-blue-700 text-white w-full lg:w-auto"
                    >
                      {isAuthenticated ? "Postuler maintenant" : "Se connecter pour postuler"}
                    </Button>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                        <Heart className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>

                    {job.benefits.length > 0 && (
                      <div className="text-xs text-moroccan-green-600 mt-2">
                        <div className="font-medium">Avantages:</div>
                        {job.benefits.slice(0, 2).map((benefit, index) => (
                          <div key={index}>• {benefit}</div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-4 mt-8">
            <Button
              variant="outline"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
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
                    className={currentPage === page ? "bg-moroccan-blue-600 text-white" : ""}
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
            >
              Suivant
            </Button>
          </div>
        )}

        {/* No Results */}
        {filteredJobs.length === 0 && (
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <AlertCircle className="w-16 h-16 mx-auto text-moroccan-blue-300 mb-4" />
              <h3 className="text-xl font-semibold text-moroccan-blue-900 mb-2">
                Aucun résultat trouvé
              </h3>
              <p className="text-moroccan-blue-600 mb-6">
                Essayez de modifier vos critères de recherche ou d'élargir vos filtres.
              </p>
              <Button onClick={clearAllFilters} className="bg-moroccan-blue-600 hover:bg-moroccan-blue-700">
                Effacer les filtres
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Save Search Dialog */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Sauvegarder cette recherche</CardTitle>
              <CardDescription>
                Recevez des notifications pour les nouvelles offres correspondant à vos critères
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="searchName">Nom de la recherche</Label>
                <Input
                  id="searchName"
                  placeholder="Ex: Développeur React Casablanca"
                  value={savedSearchName}
                  onChange={(e) => setSavedSearchName(e.target.value)}
                />
              </div>

              <div className="text-sm text-moroccan-blue-600">
                <p><strong>Critères actuels:</strong></p>
                <p>Recherche: "{searchQuery || 'Tous les emplois'}"</p>
                <p>Filtres actifs: {selectedFilters.cities.length + selectedFilters.sectors.length + selectedFilters.contractTypes.length + selectedFilters.experienceLevels.length}</p>
              </div>

              <div className="flex space-x-3">
                <Button
                  onClick={saveSearch}
                  disabled={!savedSearchName.trim()}
                  className="flex-1 bg-moroccan-green-600 hover:bg-moroccan-green-700"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Sauvegarder
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowSaveDialog(false)}
                  className="flex-1"
                >
                  Annuler
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Application Dialog */}
      {showApplicationDialog && selectedJob && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Briefcase className="w-5 h-5" />
                <span>Postuler pour: {selectedJob.title}</span>
              </CardTitle>
              <CardDescription>
                {selectedJob.company} • {selectedJob.location}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Job Summary */}
              <div className="bg-moroccan-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-moroccan-blue-900 mb-2">Résumé du poste</h4>
                <div className="text-sm text-moroccan-blue-700 space-y-1">
                  <p><strong>Salaire:</strong> {formatSalary(selectedJob.salary)}</p>
                  <p><strong>Type:</strong> {selectedJob.type}</p>
                  <p><strong>Expérience:</strong> {selectedJob.experience}</p>
                  <p><strong>Date limite:</strong> {formatDate(selectedJob.deadline)}</p>
                </div>
              </div>

              {/* User Info */}
              <div className="bg-moroccan-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-moroccan-green-900 mb-2">Vos informations</h4>
                <div className="text-sm text-moroccan-green-700 space-y-1">
                  <p><strong>Nom:</strong> {user?.firstName} {user?.lastName}</p>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Ville:</strong> {user?.city}</p>
                  <p><strong>Expérience:</strong> {user?.experience}</p>
                </div>
              </div>

              {/* CV Upload */}
              <div>
                <Label htmlFor="cvUpload" className="text-base font-semibold">
                  CV (Obligatoire)
                </Label>
                <div className="mt-2">
                  <input
                    type="file"
                    id="cvUpload"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div className="border-2 border-dashed border-moroccan-blue-200 rounded-lg p-6 text-center">
                    {applicationData.cvFile ? (
                      <div className="flex items-center justify-center space-x-2">
                        <CheckCircle className="w-5 h-5 text-moroccan-green-600" />
                        <span className="text-moroccan-green-700">{applicationData.cvFile.name}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setApplicationData(prev => ({ ...prev, cvFile: null }))}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <div>
                        <Plus className="w-8 h-8 mx-auto text-moroccan-blue-400 mb-2" />
                        <p className="text-moroccan-blue-600 mb-2">Cliquez pour télécharger votre CV</p>
                        <p className="text-xs text-moroccan-blue-500">PDF, DOC ou DOCX • Max 5MB</p>
                        <Button
                          variant="outline"
                          onClick={() => document.getElementById('cvUpload')?.click()}
                          className="mt-2"
                        >
                          Choisir un fichier
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Cover Letter */}
              <div>
                <Label htmlFor="coverLetter" className="text-base font-semibold">
                  Lettre de motivation (Optionnelle)
                </Label>
                <Textarea
                  id="coverLetter"
                  rows={4}
                  className="mt-2 resize-none"
                  placeholder="Expliquez pourquoi vous êtes intéressé par ce poste et ce que vous pouvez apporter à l'entreprise..."
                  value={applicationData.coverLetter}
                  onChange={(e) => setApplicationData(prev => ({ ...prev, coverLetter: e.target.value }))}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {applicationData.coverLetter.length}/500 caractères
                </p>
              </div>

              {/* Additional Message */}
              <div>
                <Label htmlFor="motivationLetter" className="text-base font-semibold">
                  Message supplémentaire (Optionnel)
                </Label>
                <Textarea
                  id="motivationLetter"
                  rows={3}
                  className="mt-2 resize-none"
                  placeholder="Informations complémentaires, questions spécifiques..."
                  value={applicationData.motivationLetter}
                  onChange={(e) => setApplicationData(prev => ({ ...prev, motivationLetter: e.target.value }))}
                />
              </div>

              {/* Application Terms */}
              <div className="bg-moroccan-gold-50 p-4 rounded-lg">
                <div className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-moroccan-gold-600 mt-0.5" />
                  <div className="text-sm text-moroccan-gold-700">
                    <p className="font-medium mb-1">Engagement candidature</p>
                    <p>En postulant, vous confirmez que vos informations sont exactes et vous acceptez que l'employeur puisse vous contacter concernant ce poste.</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4">
                <Button
                  onClick={submitApplication}
                  disabled={!applicationData.cvFile}
                  className="flex-1 bg-moroccan-blue-600 hover:bg-moroccan-blue-700 disabled:opacity-50"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Envoyer ma candidature
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowApplicationDialog(false);
                    setSelectedJob(null);
                    setApplicationData({
                      coverLetter: "",
                      cvFile: null,
                      motivationLetter: ""
                    });
                  }}
                  className="flex-1"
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
