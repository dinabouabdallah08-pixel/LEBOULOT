import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Briefcase,
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Building,
  GraduationCap,
  Shield,
  Bell,
  Eye,
  Download,
  Trash2,
  CheckCircle,
  AlertCircle,
  Globe,
  Star,
  Clock,
  FileText,
  Settings,
  Heart,
  Search,
  MessageSquare,
  Users,
  BarChart3,
  Filter,
  Plus,
  Edit,
  Save,
  X,
  Upload,
  Award,
  BookOpen,
  Target,
  TrendingUp,
  Languages,
  Trophy,
  Zap,
  FileUp,
  Link as LinkIcon,
  Trash,
  Medal,
  Users2,
  Sparkles,
  Brain,
  PlusCircle
} from "lucide-react";

export default function Dashboard() {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(user || {});

  // Additional profile data
  const [experiences, setExperiences] = useState([
    {
      id: 1,
      title: "Développeur Frontend",
      company: "TechStartup",
      location: "Casablanca",
      startDate: "2023-01",
      endDate: "2025-01",
      current: true,
      description: "Développement d'applications web modernes avec React et TypeScript"
    },
    {
      id: 2,
      title: "Stagiaire Développeur",
      company: "WebAgency",
      location: "Rabat",
      startDate: "2022-06",
      endDate: "2022-08",
      current: false,
      description: "Stage de fin d'études, développement de sites web e-commerce"
    }
  ]);

  const [education, setEducation] = useState([
    {
      id: 1,
      degree: "Master en Informatique",
      school: "ENSIAS Rabat",
      location: "Rabat",
      startDate: "2021",
      endDate: "2023",
      description: "Spécialisation en génie logiciel et intelligence artificielle"
    },
    {
      id: 2,
      degree: "Licence en Informatique",
      school: "FST Mohammedia",
      location: "Mohammedia",
      startDate: "2018",
      endDate: "2021",
      description: "Formation générale en informatique et mathématiques appliquées"
    }
  ]);

  const [languages, setLanguages] = useState([
    { id: 1, name: "Arabe", level: "Natif", proficiency: 100 },
    { id: 2, name: "Français", level: "Courant", proficiency: 85 },
    { id: 3, name: "Anglais", level: "Avancé", proficiency: 75 },
    { id: 4, name: "Espagnol", level: "Débutant", proficiency: 30 }
  ]);

  const [achievements, setAchievements] = useState([
    {
      id: 1,
      title: "Prix du meilleur projet étudiant",
      organization: "ENSIAS",
      date: "2023-06",
      description: "Application mobile pour la gestion des transports urbains"
    },
    {
      id: 2,
      title: "Certification AWS Cloud Practitioner",
      organization: "Amazon Web Services",
      date: "2024-03",
      description: "Certification en architecture cloud et services AWS"
    }
  ]);

  const [participations, setParticipations] = useState([
    {
      id: 1,
      event: "Hackathon Maroc Digital",
      role: "Développeur",
      date: "2024-02",
      result: "3ème place",
      description: "Développement d'une solution FinTech en 48h"
    },
    {
      id: 2,
      event: "Forum de l'Emploi ENSIAS",
      role: "Organisateur",
      date: "2023-11",
      result: "Succès",
      description: "Organisation d'événement avec +200 participants"
    }
  ]);

  const [cvFiles, setCvFiles] = useState([
    {
      id: 1,
      name: "CV_Développeur_2025.pdf",
      uploadDate: "2025-01-10",
      size: "245 KB",
      type: "pdf",
      isDefault: true
    },
    {
      id: 2,
      name: "CV_English_Version.pdf",
      uploadDate: "2025-01-08",
      size: "251 KB",
      type: "pdf",
      isDefault: false
    }
  ]);

  const [motivationLetters, setMotivationLetters] = useState([
    {
      id: 1,
      name: "Lettre_Motivation_Tech.pdf",
      uploadDate: "2025-01-10",
      size: "180 KB",
      type: "pdf"
    }
  ]);

  const [profileScore] = useState({
    total: 78,
    breakdown: {
      personalInfo: 90,
      experience: 85,
      education: 95,
      skills: 70,
      documents: 60,
      certifications: 80
    }
  });

  // Mock data for applications
  const [applications] = useState([
    {
      id: 1,
      title: "Développeur Full Stack",
      company: "TechMorocco",
      location: "Casablanca",
      appliedDate: "2025-01-10",
      status: "En cours d'examen",
      statusColor: "blue",
      salary: "15,000 - 20,000 MAD",
      type: "CDI"
    },
    {
      id: 2,
      title: "Analyste de Données",
      company: "DataCorp",
      location: "Rabat",
      appliedDate: "2025-01-08",
      status: "Entretien programmé",
      statusColor: "green",
      salary: "12,000 - 18,000 MAD",
      type: "CDI"
    },
    {
      id: 3,
      title: "Chef de Projet IT",
      company: "InnovaTech",
      location: "Fès",
      appliedDate: "2025-01-05",
      status: "Rejeté",
      statusColor: "red",
      salary: "18,000 - 25,000 MAD",
      type: "CDI"
    },
    {
      id: 4,
      title: "Ingénieur DevOps",
      company: "CloudSolutions",
      location: "Marrakech",
      appliedDate: "2025-01-03",
      status: "Accepté",
      statusColor: "green",
      salary: "20,000 - 28,000 MAD",
      type: "CDI"
    }
  ]);

  // Mock saved searches
  const [savedSearches] = useState([
    {
      id: 1,
      name: "Développeur React - Casablanca",
      criteria: "React, JavaScript, Casablanca, CDI",
      resultsCount: 12,
      lastChecked: "2025-01-12"
    },
    {
      id: 2,
      name: "Data Scientist - Remote",
      criteria: "Python, Machine Learning, Remote",
      resultsCount: 8,
      lastChecked: "2025-01-11"
    }
  ]);

  // Mock forum posts
  const [forumPosts] = useState([
    {
      id: 1,
      title: "Comment préparer un entretien technique ?",
      author: "Youssef B.",
      replies: 23,
      likes: 45,
      lastActivity: "il y a 2h"
    },
    {
      id: 2,
      title: "Négociation salariale au Maroc - conseils ?",
      author: "Fatima Z.",
      replies: 18,
      likes: 32,
      lastActivity: "il y a 4h"
    }
  ]);

  useEffect(() => {
    // Redirect if not authenticated
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null; // or a loading spinner
  }

  const handleSaveProfile = () => {
    updateUser(editedProfile);
    setIsEditing(false);
    alert("Profil mis à jour avec succès !");
  };

  const handleExportData = () => {
    const dataToExport = {
      user: user,
      applications: applications,
      savedSearches: savedSearches,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `concours-maroc-data-${user.firstName}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteAccount = () => {
    if (confirm("Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.")) {
      logout();
      localStorage.clear();
      alert("Votre compte a été supprimé avec succès.");
      navigate('/');
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Accepté": return "default";
      case "En cours d'examen": return "secondary";
      case "Entretien programmé": return "default";
      case "Rejeté": return "destructive";
      default: return "secondary";
    }
  };

  const calculateProfileCompletion = () => {
    const fields = [
      user.firstName, user.lastName, user.email, user.city, 
      user.education, user.experience, user.sector
    ];
    const completed = fields.filter(field => field && field.trim() !== "").length;
    return Math.round((completed / fields.length) * 100);
  };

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
              <div className="hidden md:flex items-center space-x-4 text-sm text-moroccan-blue-700">
                <span>Bonjour, <strong>{user.firstName}</strong></span>
                <Badge variant="outline" className="text-xs">
                  {user.accountType === 'candidat' ? '👨‍💼 Candidat' : 
                   user.accountType === 'employeur' ? '🏢 Employeur' : '🏛️ Organisme'}
                </Badge>
              </div>
              <Link to="/">
                <Button variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour à l'accueil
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
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-moroccan-blue-900 mb-4">
              Tableau de bord
            </h1>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center">
                    <Target className="w-5 h-5 mr-2 text-moroccan-blue-600" />
                    Profil complété
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3">
                    <Progress value={calculateProfileCompletion()} className="flex-1" />
                    <span className="text-sm font-medium text-moroccan-blue-700">
                      {calculateProfileCompletion()}%
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-moroccan-green-600" />
                    Candidatures
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-moroccan-green-700">{applications.length}</div>
                  <p className="text-sm text-moroccan-blue-600">Total envoyées</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-moroccan-gold-600" />
                    Taux de réponse
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-moroccan-gold-700">75%</div>
                  <p className="text-sm text-moroccan-blue-600">Ces 30 derniers jours</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Tabs Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6">
              <TabsTrigger value="profile" className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">Profil</span>
              </TabsTrigger>
              <TabsTrigger value="applications" className="flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">Candidatures</span>
              </TabsTrigger>
              <TabsTrigger value="saved" className="flex items-center space-x-2">
                <Heart className="w-4 h-4" />
                <span className="hidden sm:inline">Sauvegardé</span>
              </TabsTrigger>
              <TabsTrigger value="community" className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4" />
                <span className="hidden sm:inline">Communauté</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="flex items-center space-x-2">
                <Bell className="w-4 h-4" />
                <span className="hidden sm:inline">Notifications</span>
              </TabsTrigger>
              <TabsTrigger value="privacy" className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span className="hidden sm:inline">Confidentialité</span>
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              {/* Profile Score Card */}
              <Card className="border-0 shadow-lg bg-gradient-to-r from-moroccan-blue-600 to-moroccan-green-600 text-white">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <Sparkles className="w-6 h-6 mr-2" />
                    Score de Profil
                  </CardTitle>
                  <CardDescription className="text-white/80">
                    Votre profil est complété à {profileScore.total}%
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex-1">
                      <Progress value={profileScore.total} className="h-3" />
                    </div>
                    <div className="text-2xl font-bold">{profileScore.total}%</div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex justify-between">
                      <span>Infos personnelles:</span>
                      <span>{profileScore.breakdown.personalInfo}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Expériences:</span>
                      <span>{profileScore.breakdown.experience}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Formation:</span>
                      <span>{profileScore.breakdown.education}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Compétences:</span>
                      <span>{profileScore.breakdown.skills}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Documents:</span>
                      <span>{profileScore.breakdown.documents}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Certifications:</span>
                      <span>{profileScore.breakdown.certifications}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Personal Information */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-moroccan-blue-900 flex items-center">
                      <User className="w-5 h-5 mr-2" />
                      Informations personnelles
                    </CardTitle>
                    <Button
                      onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                      size="sm"
                      className={isEditing ? "bg-moroccan-green-600 hover:bg-moroccan-green-700" : "bg-moroccan-blue-600 hover:bg-moroccan-blue-700"}
                    >
                      {isEditing ? <Save className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Prénom</Label>
                      <Input
                        value={isEditing ? editedProfile.firstName || "" : user.firstName}
                        onChange={(e) => setEditedProfile(prev => ({ ...prev, firstName: e.target.value }))}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label>Nom</Label>
                      <Input
                        value={isEditing ? editedProfile.lastName || "" : user.lastName}
                        onChange={(e) => setEditedProfile(prev => ({ ...prev, lastName: e.target.value }))}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input value={user.email} disabled className="bg-gray-50" />
                    </div>
                    <div>
                      <Label>Ville</Label>
                      <Input
                        value={isEditing ? editedProfile.city || "" : user.city}
                        onChange={(e) => setEditedProfile(prev => ({ ...prev, city: e.target.value }))}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Experiences Section */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-moroccan-blue-900 flex items-center">
                      <Briefcase className="w-5 h-5 mr-2" />
                      Expériences professionnelles
                    </CardTitle>
                    <Button size="sm" variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Ajouter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {experiences.map(exp => (
                    <Card key={exp.id} className="border border-moroccan-blue-100">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-moroccan-blue-900">{exp.title}</h4>
                            <p className="text-moroccan-blue-700">{exp.company} • {exp.location}</p>
                            <div className="text-sm text-moroccan-blue-600">
                              {exp.startDate} - {exp.current ? "Présent" : exp.endDate}
                              {exp.current && <Badge variant="outline" className="ml-2 text-xs">Poste actuel</Badge>}
                            </div>
                            <p className="text-sm text-moroccan-blue-600 mt-2">{exp.description}</p>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                            <Button variant="ghost" size="sm" className="text-red-500"><Trash className="w-4 h-4" /></Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              {/* Education Section */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-moroccan-blue-900 flex items-center">
                      <GraduationCap className="w-5 h-5 mr-2" />
                      Formation académique
                    </CardTitle>
                    <Button size="sm" variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Ajouter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {education.map(edu => (
                    <Card key={edu.id} className="border border-moroccan-green-100">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-moroccan-blue-900">{edu.degree}</h4>
                            <p className="text-moroccan-blue-700">{edu.school} • {edu.location}</p>
                            <p className="text-sm text-moroccan-blue-600">{edu.startDate} - {edu.endDate}</p>
                            <p className="text-sm text-moroccan-blue-600 mt-2">{edu.description}</p>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                            <Button variant="ghost" size="sm" className="text-red-500"><Trash className="w-4 h-4" /></Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              {/* Languages Section */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-moroccan-blue-900 flex items-center">
                      <Languages className="w-5 h-5 mr-2" />
                      Langues
                    </CardTitle>
                    <Button size="sm" variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Ajouter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {languages.map(lang => (
                      <div key={lang.id} className="flex items-center justify-between p-3 border border-moroccan-gold-100 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-moroccan-blue-900">{lang.name}</h4>
                          <p className="text-sm text-moroccan-blue-600">{lang.level}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-20">
                            <Progress value={lang.proficiency} className="h-2" />
                          </div>
                          <span className="text-sm font-medium text-moroccan-blue-700">{lang.proficiency}%</span>
                          <div className="flex space-x-1">
                            <Button variant="ghost" size="sm"><Edit className="w-3 h-3" /></Button>
                            <Button variant="ghost" size="sm" className="text-red-500"><Trash className="w-3 h-3" /></Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Achievements Section */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-moroccan-blue-900 flex items-center">
                      <Trophy className="w-5 h-5 mr-2" />
                      Réalisations et prix
                    </CardTitle>
                    <Button size="sm" variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Ajouter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {achievements.map(achievement => (
                    <Card key={achievement.id} className="border border-moroccan-gold-100 bg-moroccan-gold-50/30">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <Medal className="w-5 h-5 text-moroccan-gold-600" />
                              <h4 className="font-semibold text-moroccan-blue-900">{achievement.title}</h4>
                            </div>
                            <p className="text-moroccan-blue-700">{achievement.organization}</p>
                            <p className="text-sm text-moroccan-blue-600">{new Date(achievement.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' })}</p>
                            <p className="text-sm text-moroccan-blue-600 mt-2">{achievement.description}</p>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                            <Button variant="ghost" size="sm" className="text-red-500"><Trash className="w-4 h-4" /></Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              {/* Participations Section */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-moroccan-blue-900 flex items-center">
                      <Users2 className="w-5 h-5 mr-2" />
                      Participations et événements
                    </CardTitle>
                    <Button size="sm" variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Ajouter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {participations.map(participation => (
                    <Card key={participation.id} className="border border-moroccan-red-100">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-moroccan-blue-900">{participation.event}</h4>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-moroccan-blue-700">Rôle: {participation.role}</span>
                              <Badge variant="outline" className="text-moroccan-green-700">
                                {participation.result}
                              </Badge>
                            </div>
                            <p className="text-sm text-moroccan-blue-600">{new Date(participation.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' })}</p>
                            <p className="text-sm text-moroccan-blue-600 mt-2">{participation.description}</p>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                            <Button variant="ghost" size="sm" className="text-red-500"><Trash className="w-4 h-4" /></Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              {/* CV and Documents Section */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl text-moroccan-blue-900 flex items-center">
                        <FileText className="w-5 h-5 mr-2" />
                        Mes CV
                      </CardTitle>
                      <Button size="sm" variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700">
                        <Upload className="w-4 h-4 mr-2" />
                        Télécharger
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {cvFiles.map(cv => (
                      <div key={cv.id} className="flex items-center justify-between p-3 border border-moroccan-blue-100 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="w-5 h-5 text-moroccan-blue-600" />
                          <div>
                            <h4 className="font-medium text-moroccan-blue-900">{cv.name}</h4>
                            <div className="text-xs text-moroccan-blue-600">
                              {cv.size} • {new Date(cv.uploadDate).toLocaleDateString('fr-FR')}
                              {cv.isDefault && <Badge variant="outline" className="ml-2">Par défaut</Badge>}
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                          <Button variant="ghost" size="sm"><Download className="w-4 h-4" /></Button>
                          <Button variant="ghost" size="sm" className="text-red-500"><Trash className="w-4 h-4" /></Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl text-moroccan-blue-900 flex items-center">
                        <FileUp className="w-5 h-5 mr-2" />
                        Lettres de motivation
                      </CardTitle>
                      <Button size="sm" variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700">
                        <Upload className="w-4 h-4 mr-2" />
                        Télécharger
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {motivationLetters.map(letter => (
                      <div key={letter.id} className="flex items-center justify-between p-3 border border-moroccan-green-100 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileUp className="w-5 h-5 text-moroccan-green-600" />
                          <div>
                            <h4 className="font-medium text-moroccan-blue-900">{letter.name}</h4>
                            <p className="text-xs text-moroccan-blue-600">
                              {letter.size} • {new Date(letter.uploadDate).toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                          <Button variant="ghost" size="sm"><Download className="w-4 h-4" /></Button>
                          <Button variant="ghost" size="sm" className="text-red-500"><Trash className="w-4 h-4" /></Button>
                        </div>
                      </div>
                    ))}
                    {motivationLetters.length === 0 && (
                      <p className="text-moroccan-blue-600 text-center py-4">Aucune lettre de motivation téléchargée</p>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* MOOC Credentials Section */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-moroccan-blue-900 flex items-center">
                      <Award className="w-5 h-5 mr-2 text-moroccan-gold-600" />
                      Certifications MOOC
                    </CardTitle>
                    <Button size="sm" variant="outline" className="border-moroccan-gold-200 text-moroccan-gold-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Ajouter certification
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {user.moocCredentials && user.moocCredentials.length > 0 ? (
                    <div className="grid gap-4">
                      {user.moocCredentials.map((credential: any, index: number) => (
                        <Card key={index} className="border border-moroccan-gold-200 bg-moroccan-gold-50/30">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <BookOpen className="w-5 h-5 text-moroccan-gold-600" />
                                  <h4 className="font-semibold text-moroccan-blue-900">{credential.courseName || "Cours non spécifié"}</h4>
                                </div>
                                <p className="text-sm text-moroccan-blue-700">{credential.platform}</p>
                                {credential.completionDate && (
                                  <p className="text-xs text-moroccan-blue-600">
                                    Complété le : {new Date(credential.completionDate).toLocaleDateString('fr-FR')}
                                  </p>
                                )}
                                {credential.skills && (
                                  <div className="mt-2 flex flex-wrap gap-1">
                                    {credential.skills.split(',').map((skill: string, i: number) => (
                                      <Badge key={i} variant="outline" className="text-xs">
                                        {skill.trim()}
                                      </Badge>
                                    ))}
                                  </div>
                                )}
                              </div>
                              <div className="flex space-x-2">
                                {credential.certificateUrl && (
                                  <Button variant="ghost" size="sm" className="text-moroccan-blue-600">
                                    <LinkIcon className="w-4 h-4" />
                                  </Button>
                                )}
                                <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                                <Button variant="ghost" size="sm" className="text-red-500"><Trash className="w-4 h-4" /></Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Award className="w-12 h-12 mx-auto text-moroccan-gold-300 mb-4" />
                      <p className="text-moroccan-blue-600 mb-4">Aucune certification MOOC ajoutée</p>
                      <Button variant="outline" className="border-moroccan-gold-200 text-moroccan-gold-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Ajouter votre première certification
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Applications Tab */}
            <TabsContent value="applications" className="space-y-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl text-moroccan-blue-900 flex items-center">
                    <FileText className="w-6 h-6 mr-2" />
                    Mes Candidatures
                  </CardTitle>
                  <CardDescription>
                    Suivez l'état de toutes vos candidatures en temps réel
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {applications.map(app => (
                      <Card key={app.id} className="border border-moroccan-blue-100">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <h3 className="text-lg font-semibold text-moroccan-blue-900">{app.title}</h3>
                                <Badge variant={getStatusBadgeVariant(app.status)}>
                                  {app.status}
                                </Badge>
                              </div>
                              <div className="space-y-1 text-sm text-moroccan-blue-600">
                                <div className="flex items-center">
                                  <Building className="w-4 h-4 mr-2" />
                                  {app.company}
                                </div>
                                <div className="flex items-center">
                                  <MapPin className="w-4 h-4 mr-2" />
                                  {app.location}
                                </div>
                                <div className="flex items-center">
                                  <Calendar className="w-4 h-4 mr-2" />
                                  Candidature envoyée le {new Date(app.appliedDate).toLocaleDateString('fr-FR')}
                                </div>
                                <div className="flex items-center">
                                  <Star className="w-4 h-4 mr-2" />
                                  {app.salary} • {app.type}
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Saved Tab */}
            <TabsContent value="saved" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-xl text-moroccan-blue-900 flex items-center">
                      <Search className="w-5 h-5 mr-2" />
                      Recherches sauvegardées
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {savedSearches.map(search => (
                      <Card key={search.id} className="border border-moroccan-blue-100">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-moroccan-blue-900 mb-2">{search.name}</h4>
                          <p className="text-sm text-moroccan-blue-600 mb-2">{search.criteria}</p>
                          <div className="flex items-center justify-between text-xs text-moroccan-blue-500">
                            <span>{search.resultsCount} résultats</span>
                            <span>Vérifié le {search.lastChecked}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-xl text-moroccan-blue-900 flex items-center">
                      <Heart className="w-5 h-5 mr-2" />
                      Offres favorites
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-moroccan-blue-600">Aucune offre sauvegardée</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Community Tab */}
            <TabsContent value="community" className="space-y-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl text-moroccan-blue-900 flex items-center">
                    <MessageSquare className="w-6 h-6 mr-2" />
                    Forum Communautaire
                  </CardTitle>
                  <CardDescription>
                    Participez aux discussions et partagez vos expériences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {forumPosts.map(post => (
                    <Card key={post.id} className="border border-moroccan-blue-100 hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-moroccan-blue-900 mb-2">{post.title}</h4>
                        <div className="flex items-center justify-between text-sm text-moroccan-blue-600">
                          <span>Par {post.author}</span>
                          <div className="flex items-center space-x-4">
                            <span className="flex items-center">
                              <MessageSquare className="w-4 h-4 mr-1" />
                              {post.replies}
                            </span>
                            <span className="flex items-center">
                              <Star className="w-4 h-4 mr-1" />
                              {post.likes}
                            </span>
                            <span>{post.lastActivity}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  <Button className="w-full bg-moroccan-blue-600 hover:bg-moroccan-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Poser une question
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl text-moroccan-blue-900 flex items-center">
                    <Bell className="w-6 h-6 mr-2" />
                    Préférences de notification
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-moroccan-blue-900">Nouvelles offres d'emploi</h4>
                        <p className="text-sm text-moroccan-blue-600">Recevez des alertes pour les nouvelles opportunités</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-moroccan-blue-900">Mises à jour de candidatures</h4>
                        <p className="text-sm text-moroccan-blue-600">Notifications sur l'état de vos candidatures</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-moroccan-blue-900">Événements et forums</h4>
                        <p className="text-sm text-moroccan-blue-600">Alertes pour les événements près de vous</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-moroccan-blue-900">Newsletter hebdomadaire</h4>
                        <p className="text-sm text-moroccan-blue-600">Résumé des nouvelles opportunités et conseils</p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Privacy Tab */}
            <TabsContent value="privacy" className="space-y-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl text-moroccan-blue-900 flex items-center">
                    <Shield className="w-6 h-6 mr-2" />
                    Paramètres de confidentialité
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-base font-medium text-moroccan-blue-900">Visibilité du profil</Label>
                      <Select defaultValue={user.profileVisibility || "public"}>
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="public">Public - Visible par tous les employeurs</SelectItem>
                          <SelectItem value="employers">Employeurs uniquement</SelectItem>
                          <SelectItem value="private">Privé - Invisible dans les recherches</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Separator />

                    <div>
                      <Label className="text-base font-medium text-moroccan-blue-900">Qui peut voir mon CV</Label>
                      <Select defaultValue="employers">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="public">Tout le monde</SelectItem>
                          <SelectItem value="employers">Employeurs vérifiés uniquement</SelectItem>
                          <SelectItem value="shortlisted">Après présélection uniquement</SelectItem>
                          <SelectItem value="private">Personne</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Separator />

                    <div>
                      <Label className="text-base font-medium text-moroccan-blue-900">Contact autorisé</Label>
                      <Select defaultValue="shortlisted">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Tous les employeurs peuvent me contacter</SelectItem>
                          <SelectItem value="shortlisted">Uniquement après présélection</SelectItem>
                          <SelectItem value="none">Aucun contact direct autorisé</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-moroccan-blue-900">Gestion des données</h3>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button
                        onClick={handleExportData}
                        variant="outline"
                        className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Exporter mes données
                      </Button>
                      
                      <Button
                        onClick={handleDeleteAccount}
                        variant="destructive"
                        className="bg-red-600 hover:bg-red-700"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Supprimer mon compte
                      </Button>
                    </div>

                    <Alert>
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>
                        L'export inclut toutes vos données personnelles, candidatures et préférences. 
                        La suppression du compte est irréversible.
                      </AlertDescription>
                    </Alert>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
