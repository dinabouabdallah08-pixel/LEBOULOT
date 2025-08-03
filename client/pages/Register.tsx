import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  ArrowLeft,
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  Calendar,
  Building,
  GraduationCap,
  Shield,
  Bell,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Globe,
  Plus,
  X,
  Award,
  Link as LinkIcon,
  BookOpen
} from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [accountType, setAccountType] = useState("candidat");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    dateOfBirth: "",
    city: "",

    // Profile Info
    education: "",
    experience: "",
    sector: "",
    jobTitle: "",

    // MOOC Credentials
    moocCredentials: [
      {
        id: 1,
        platform: "",
        courseName: "",
        certificateUrl: "",
        completionDate: "",
        skills: "",
        isCompleted: true
      }
    ],

    // Preferences
    emailNotifications: true,
    smsNotifications: false,
    jobAlerts: true,
    eventAlerts: true,
    newsletterAlerts: false,

    // Privacy
    profileVisibility: "public",
    cvVisibility: "employers",
    contactVisibility: "shortlisted",

    // Terms
    acceptTerms: false,
    acceptPrivacy: false,
    acceptMarketing: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const moroccanCities = [
    "Casablanca", "Rabat", "Fès", "Marrakech", "Agadir", "Tanger", 
    "Meknès", "Oujda", "Kenitra", "Tétouan", "Salé", "El Jadida",
    "Nador", "Settat", "Khouribga", "Beni Mellal", "Mohammedia", "Larache"
  ];

  const educationLevels = [
    "Baccalauréat", "Bac+2 (DUT/BTS)", "Licence/Bac+3", "Master/Bac+5", 
    "Doctorat/PhD", "École d'ingénieur", "École de commerce", "Formation professionnelle"
  ];

  const experienceLevels = [
    "Débutant (0-1 ans)", "Junior (1-3 ans)", "Confirmé (3-5 ans)", 
    "Senior (5-10 ans)", "Expert (10+ ans)", "Étudiant/Stage"
  ];

  const sectors = [
    "Informatique/Tech", "Banque/Finance", "Industrie", "Commerce/Vente",
    "Santé", "Éducation", "BTP/Construction", "Télécommunications",
    "Transport/Logistique", "Tourisme/Hôtellerie", "Agriculture", "Autre"
  ];

  const moocPlatforms = [
    "Coursera", "edX", "Udemy", "LinkedIn Learning", "Pluralsight",
    "FutureLearn", "Khan Academy", "Codecademy", "freeCodeCamp",
    "Google Skillshop", "Microsoft Learn", "AWS Training", "Udacity",
    "OpenClassrooms", "Fun MOOC", "France Université Numérique", "Autre"
  ];

  // Helper functions for MOOC credentials
  const addMoocCredential = () => {
    const newCredential = {
      id: Date.now(),
      platform: "",
      courseName: "",
      certificateUrl: "",
      completionDate: "",
      skills: "",
      isCompleted: true
    };
    setFormData(prev => ({
      ...prev,
      moocCredentials: [...prev.moocCredentials, newCredential]
    }));
  };

  const removeMoocCredential = (id: number) => {
    setFormData(prev => ({
      ...prev,
      moocCredentials: prev.moocCredentials.filter(cred => cred.id !== id)
    }));
  };

  const updateMoocCredential = (id: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      moocCredentials: prev.moocCredentials.map(cred =>
        cred.id === id ? { ...cred, [field]: value } : cred
      )
    }));
  };

  const validateStep = (stepNumber: number) => {
    const newErrors: Record<string, string> = {};

    if (stepNumber === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = "Le prénom est requis";
      if (!formData.lastName.trim()) newErrors.lastName = "Le nom est requis";
      if (!formData.email.trim()) newErrors.email = "L'email est requis";
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email invalide";
      if (!formData.phone.trim()) newErrors.phone = "Le téléphone est requis";
      if (!formData.password) newErrors.password = "Le mot de passe est requis";
      else if (formData.password.length < 8) newErrors.password = "Au moins 8 caractères";
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Les mots de passe ne correspondent pas";
      if (!formData.city) newErrors.city = "La ville est requise";
    }

    if (stepNumber === 2) {
      if (!formData.education) newErrors.education = "Le niveau d'éducation est requis";
      if (!formData.experience) newErrors.experience = "Le niveau d'expérience est requis";
      if (!formData.sector) newErrors.sector = "Le secteur d'activité est requis";
    }

    if (stepNumber === 4) {
      if (!formData.acceptTerms) newErrors.acceptTerms = "Vous devez accepter les conditions d'utilisation";
      if (!formData.acceptPrivacy) newErrors.acceptPrivacy = "Vous devez accepter la politique de confidentialité";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleSubmit = async () => {
    if (validateStep(4)) {
      setIsSubmitting(true);

      try {
        // Here you would normally send the data to your backend
        console.log("Registration data:", formData);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Save user data to localStorage (in a real app, this would come from your backend)
        const userData = {
          id: Date.now(),
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          accountType: accountType,
          city: formData.city,
          sector: formData.sector,
          education: formData.education,
          experience: formData.experience,
          moocCredentials: formData.moocCredentials,
          profileVisibility: formData.profileVisibility,
          registrationDate: new Date().toISOString(),
          isVerified: true // In real app, this would be false until email verification
        };

        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('isAuthenticated', 'true');

        // Show success message
        alert("🎉 Inscription réussie ! Bienvenue sur Concours Maroc !");

        // Redirect to homepage with authentication
        navigate('/', { replace: true });

      } catch (error) {
        console.error("Registration error:", error);
        alert("Erreur lors de l'inscription. Veuillez réessayer.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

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
              <Link to="/login">
                <Button variant="outline" className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Se connecter
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-moroccan-blue-900">Créer votre compte</h1>
              <Badge variant="outline" className="text-moroccan-blue-700">
                Étape {step}/4
              </Badge>
            </div>
            <div className="w-full bg-moroccan-blue-100 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-moroccan-blue-600 to-moroccan-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Account Type Selection */}
          {step === 1 && (
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm mb-8">
              <CardHeader>
                <CardTitle className="text-2xl text-moroccan-blue-900">Type de compte</CardTitle>
                <CardDescription>Choisissez le type de compte qui vous correspond</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={accountType} onValueChange={setAccountType} className="mb-6">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="candidat">👨‍💼 Candidat</TabsTrigger>
                    <TabsTrigger value="employeur">🏢 Employeur</TabsTrigger>
                    <TabsTrigger value="organisme">🏛️ Organisme Public</TabsTrigger>
                  </TabsList>
                  <TabsContent value="candidat" className="mt-4 p-4 bg-moroccan-blue-50 rounded-lg">
                    <p className="text-moroccan-blue-700">
                      Recherchez des emplois, candidatez aux concours, suivez vos applications et participez à la communauté.
                    </p>
                  </TabsContent>
                  <TabsContent value="employeur" className="mt-4 p-4 bg-moroccan-gold-50 rounded-lg">
                    <p className="text-moroccan-gold-700">
                      Publiez des offres d'emploi, gérez vos candidatures et trouvez les meilleurs talents marocains.
                    </p>
                  </TabsContent>
                  <TabsContent value="organisme" className="mt-4 p-4 bg-moroccan-green-50 rounded-lg">
                    <p className="text-moroccan-green-700">
                      Publiez vos concours officiels, gérez les candidatures et organisez vos processus de recrutement.
                    </p>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          )}

          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl text-moroccan-blue-900 flex items-center">
                {step === 1 && <><User className="w-6 h-6 mr-2" />Informations personnelles</>}
                {step === 2 && <><GraduationCap className="w-6 h-6 mr-2" />Profil professionnel</>}
                {step === 3 && <><Bell className="w-6 h-6 mr-2" />Préférences et confidentialité</>}
                {step === 4 && <><Shield className="w-6 h-6 mr-2" />Finalisation</>}
              </CardTitle>
              <CardDescription>
                {step === 1 && "Renseignez vos informations de base"}
                {step === 2 && "Complétez votre profil professionnel"}
                {step === 3 && "Configurez vos préférences"}
                {step === 4 && "Confirmez et créez votre compte"}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Step 1: Personal Information */}
              {step === 1 && (
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">Prénom *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => updateFormData("firstName", e.target.value)}
                      className={errors.firstName ? "border-red-500" : ""}
                    />
                    {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                  </div>

                  <div>
                    <Label htmlFor="lastName">Nom *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => updateFormData("lastName", e.target.value)}
                      className={errors.lastName ? "border-red-500" : ""}
                    />
                    {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        className={`pl-10 ${errors.email ? "border-red-500" : ""}`}
                        value={formData.email}
                        onChange={(e) => updateFormData("email", e.target.value)}
                      />
                    </div>
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="phone">Téléphone *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="phone"
                        type="tel"
                        className={`pl-10 ${errors.phone ? "border-red-500" : ""}`}
                        value={formData.phone}
                        onChange={(e) => updateFormData("phone", e.target.value)}
                        placeholder="+212 6XX XXX XXX"
                      />
                    </div>
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <Label htmlFor="password">Mot de passe *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        className={`pl-10 pr-10 ${errors.password ? "border-red-500" : ""}`}
                        value={formData.password}
                        onChange={(e) => updateFormData("password", e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 h-4 w-4 text-gray-400"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                  </div>

                  <div>
                    <Label htmlFor="confirmPassword">Confirmer le mot de passe *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        className={`pl-10 pr-10 ${errors.confirmPassword ? "border-red-500" : ""}`}
                        value={formData.confirmPassword}
                        onChange={(e) => updateFormData("confirmPassword", e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-3 h-4 w-4 text-gray-400"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
                  </div>

                  <div>
                    <Label htmlFor="dateOfBirth">Date de naissance</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="dateOfBirth"
                        type="date"
                        className="pl-10"
                        value={formData.dateOfBirth}
                        onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="city">Ville *</Label>
                    <Select value={formData.city} onValueChange={(value) => updateFormData("city", value)}>
                      <SelectTrigger className={errors.city ? "border-red-500" : ""}>
                        <SelectValue placeholder="Sélectionnez votre ville" />
                      </SelectTrigger>
                      <SelectContent>
                        {moroccanCities.map(city => (
                          <SelectItem key={city} value={city}>{city}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                  </div>
                </div>
              )}

              {/* Step 2: Professional Profile */}
              {step === 2 && (
                <div className="space-y-8">
                  {/* Basic Professional Info */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="education">Niveau d'éducation *</Label>
                      <Select value={formData.education} onValueChange={(value) => updateFormData("education", value)}>
                        <SelectTrigger className={errors.education ? "border-red-500" : ""}>
                          <SelectValue placeholder="Sélectionnez votre niveau" />
                        </SelectTrigger>
                        <SelectContent>
                          {educationLevels.map(level => (
                            <SelectItem key={level} value={level}>{level}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.education && <p className="text-red-500 text-sm mt-1">{errors.education}</p>}
                    </div>

                    <div>
                      <Label htmlFor="experience">Niveau d'expérience *</Label>
                      <Select value={formData.experience} onValueChange={(value) => updateFormData("experience", value)}>
                        <SelectTrigger className={errors.experience ? "border-red-500" : ""}>
                          <SelectValue placeholder="Sélectionnez votre expérience" />
                        </SelectTrigger>
                        <SelectContent>
                          {experienceLevels.map(level => (
                            <SelectItem key={level} value={level}>{level}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.experience && <p className="text-red-500 text-sm mt-1">{errors.experience}</p>}
                    </div>

                    <div>
                      <Label htmlFor="sector">Secteur d'activité *</Label>
                      <Select value={formData.sector} onValueChange={(value) => updateFormData("sector", value)}>
                        <SelectTrigger className={errors.sector ? "border-red-500" : ""}>
                          <SelectValue placeholder="Sélectionnez votre secteur" />
                        </SelectTrigger>
                        <SelectContent>
                          {sectors.map(sector => (
                            <SelectItem key={sector} value={sector}>{sector}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.sector && <p className="text-red-500 text-sm mt-1">{errors.sector}</p>}
                    </div>

                    <div>
                      <Label htmlFor="jobTitle">Poste recherché/actuel</Label>
                      <div className="relative">
                        <Building className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="jobTitle"
                          className="pl-10"
                          value={formData.jobTitle}
                          onChange={(e) => updateFormData("jobTitle", e.target.value)}
                          placeholder="Ex: Développeur Full Stack"
                        />
                      </div>
                    </div>
                  </div>

                  {/* MOOC Credentials Section */}
                  <div className="border-t border-moroccan-blue-100 pt-8">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-lg font-semibold text-moroccan-blue-900 flex items-center">
                          <Award className="w-5 h-5 mr-2 text-moroccan-gold-600" />
                          Certifications MOOC & Formations en ligne
                        </h3>
                        <p className="text-sm text-moroccan-blue-600 mt-1">
                          Ajoutez vos certifications de cours en ligne pour valoriser votre profil
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={addMoocCredential}
                        className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Ajouter
                      </Button>
                    </div>

                    <div className="space-y-6">
                      {formData.moocCredentials.map((credential, index) => (
                        <Card key={credential.id} className="border border-moroccan-blue-100 bg-moroccan-blue-50/30">
                          <CardHeader className="pb-4">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-base text-moroccan-blue-900 flex items-center">
                                <BookOpen className="w-4 h-4 mr-2" />
                                Certification #{index + 1}
                              </CardTitle>
                              {formData.moocCredentials.length > 1 && (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeMoocCredential(credential.id)}
                                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                              <div>
                                <Label>Plateforme</Label>
                                <Select
                                  value={credential.platform}
                                  onValueChange={(value) => updateMoocCredential(credential.id, "platform", value)}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Sélectionnez la plateforme" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {moocPlatforms.map(platform => (
                                      <SelectItem key={platform} value={platform}>{platform}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              <div>
                                <Label>Date de completion</Label>
                                <div className="relative">
                                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                  <Input
                                    type="date"
                                    className="pl-10"
                                    value={credential.completionDate}
                                    onChange={(e) => updateMoocCredential(credential.id, "completionDate", e.target.value)}
                                  />
                                </div>
                              </div>
                            </div>

                            <div>
                              <Label>Nom du cours/certification</Label>
                              <Input
                                value={credential.courseName}
                                onChange={(e) => updateMoocCredential(credential.id, "courseName", e.target.value)}
                                placeholder="Ex: Google Data Analytics Professional Certificate"
                              />
                            </div>

                            <div>
                              <Label>URL du certificat (optionnel)</Label>
                              <div className="relative">
                                <LinkIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                <Input
                                  className="pl-10"
                                  value={credential.certificateUrl}
                                  onChange={(e) => updateMoocCredential(credential.id, "certificateUrl", e.target.value)}
                                  placeholder="https://coursera.org/verify/..."
                                />
                              </div>
                              <p className="text-xs text-moroccan-blue-500 mt-1">
                                Lien public vers votre certificat pour vérification
                              </p>
                            </div>

                            <div>
                              <Label>Compétences acquises</Label>
                              <Input
                                value={credential.skills}
                                onChange={(e) => updateMoocCredential(credential.id, "skills", e.target.value)}
                                placeholder="Ex: Python, Machine Learning, Data Analysis, SQL"
                              />
                              <p className="text-xs text-moroccan-blue-500 mt-1">
                                Séparez les compétences par des virgules
                              </p>
                            </div>

                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id={`completed-${credential.id}`}
                                checked={credential.isCompleted}
                                onCheckedChange={(checked) => updateMoocCredential(credential.id, "isCompleted", checked)}
                              />
                              <Label htmlFor={`completed-${credential.id}`} className="text-sm">
                                Certification terminée et validée
                              </Label>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {formData.moocCredentials.length === 0 && (
                      <div className="text-center py-8">
                        <Award className="w-12 h-12 mx-auto text-moroccan-blue-300 mb-4" />
                        <p className="text-moroccan-blue-600 mb-4">
                          Aucune certification ajoutée pour le moment
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={addMoocCredential}
                          className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Ajouter votre première certification
                        </Button>
                      </div>
                    )}

                    <div className="mt-4 p-4 bg-moroccan-gold-50 rounded-lg">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-moroccan-gold-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-moroccan-gold-700">
                          <strong>Conseil :</strong> Les certifications MOOC sont très valorisées par les employeurs marocains,
                          surtout dans les secteurs technologiques. N'hésitez pas à inclure même les cours en cours
                          de completion pour montrer votre engagement à l'apprentissage continu.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Preferences and Privacy */}
              {step === 3 && (
                <div className="space-y-8">
                  {/* Notification Preferences */}
                  <div>
                    <h3 className="text-lg font-semibold text-moroccan-blue-900 mb-4 flex items-center">
                      <Bell className="w-5 h-5 mr-2" />
                      Préférences de notification
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="emailNotifications"
                          checked={formData.emailNotifications}
                          onCheckedChange={(checked) => updateFormData("emailNotifications", checked)}
                        />
                        <Label htmlFor="emailNotifications" className="text-sm">
                          Notifications par email (nouvelles offres, mises à jour)
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="smsNotifications"
                          checked={formData.smsNotifications}
                          onCheckedChange={(checked) => updateFormData("smsNotifications", checked)}
                        />
                        <Label htmlFor="smsNotifications" className="text-sm">
                          Notifications SMS (urgent uniquement)
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="jobAlerts"
                          checked={formData.jobAlerts}
                          onCheckedChange={(checked) => updateFormData("jobAlerts", checked)}
                        />
                        <Label htmlFor="jobAlerts" className="text-sm">
                          Alertes emploi personnalisées
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="eventAlerts"
                          checked={formData.eventAlerts}
                          onCheckedChange={(checked) => updateFormData("eventAlerts", checked)}
                        />
                        <Label htmlFor="eventAlerts" className="text-sm">
                          Alertes événements et forums
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="newsletterAlerts"
                          checked={formData.newsletterAlerts}
                          onCheckedChange={(checked) => updateFormData("newsletterAlerts", checked)}
                        />
                        <Label htmlFor="newsletterAlerts" className="text-sm">
                          Newsletter hebdomadaire (conseils carrière, actualités)
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Privacy Settings */}
                  <div>
                    <h3 className="text-lg font-semibold text-moroccan-blue-900 mb-4 flex items-center">
                      <Shield className="w-5 h-5 mr-2" />
                      Paramètres de confidentialité
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium">Visibilité du profil</Label>
                        <Select value={formData.profileVisibility} onValueChange={(value) => updateFormData("profileVisibility", value)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="public">Public (visible par tous)</SelectItem>
                            <SelectItem value="employers">Employeurs uniquement</SelectItem>
                            <SelectItem value="private">Privé (invisible)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Visibilité du CV</Label>
                        <Select value={formData.cvVisibility} onValueChange={(value) => updateFormData("cvVisibility", value)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="public">Public</SelectItem>
                            <SelectItem value="employers">Employeurs uniquement</SelectItem>
                            <SelectItem value="shortlisted">Après présélection uniquement</SelectItem>
                            <SelectItem value="private">Privé</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Contact autorisé</Label>
                        <Select value={formData.contactVisibility} onValueChange={(value) => updateFormData("contactVisibility", value)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Tous les employeurs</SelectItem>
                            <SelectItem value="shortlisted">Après présélection uniquement</SelectItem>
                            <SelectItem value="none">Aucun contact direct</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Terms and Finalization */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="bg-moroccan-blue-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-moroccan-blue-900 mb-4">
                      Récapitulatif de votre inscription
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <strong>Type de compte:</strong> {accountType}
                      </div>
                      <div>
                        <strong>Nom complet:</strong> {formData.firstName} {formData.lastName}
                      </div>
                      <div>
                        <strong>Email:</strong> {formData.email}
                      </div>
                      <div>
                        <strong>Ville:</strong> {formData.city}
                      </div>
                      <div>
                        <strong>Éducation:</strong> {formData.education}
                      </div>
                      <div>
                        <strong>Expérience:</strong> {formData.experience}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="acceptTerms"
                        checked={formData.acceptTerms}
                        onCheckedChange={(checked) => updateFormData("acceptTerms", checked)}
                        className={errors.acceptTerms ? "border-red-500" : ""}
                      />
                      <Label htmlFor="acceptTerms" className="text-sm leading-relaxed">
                        J'accepte les <Link to="/terms" className="text-moroccan-blue-600 hover:underline">conditions d'utilisation</Link> *
                      </Label>
                    </div>
                    {errors.acceptTerms && <p className="text-red-500 text-sm">{errors.acceptTerms}</p>}

                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="acceptPrivacy"
                        checked={formData.acceptPrivacy}
                        onCheckedChange={(checked) => updateFormData("acceptPrivacy", checked)}
                        className={errors.acceptPrivacy ? "border-red-500" : ""}
                      />
                      <Label htmlFor="acceptPrivacy" className="text-sm leading-relaxed">
                        J'accepte la <Link to="/privacy" className="text-moroccan-blue-600 hover:underline">politique de confidentialité</Link> *
                      </Label>
                    </div>
                    {errors.acceptPrivacy && <p className="text-red-500 text-sm">{errors.acceptPrivacy}</p>}

                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="acceptMarketing"
                        checked={formData.acceptMarketing}
                        onCheckedChange={(checked) => updateFormData("acceptMarketing", checked)}
                      />
                      <Label htmlFor="acceptMarketing" className="text-sm leading-relaxed">
                        J'accepte de recevoir des communications marketing (optionnel)
                      </Label>
                    </div>
                  </div>

                  <div className="bg-moroccan-green-50 p-4 rounded-lg flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-moroccan-green-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-moroccan-green-700">
                      <strong>Presque terminé !</strong> Après votre inscription, vous recevrez un email de confirmation. 
                      Cliquez sur le lien pour activer votre compte et commencer à explorer nos opportunités.
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t border-moroccan-blue-100">
                <Button
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  disabled={step === 1}
                  className="border-moroccan-blue-200 text-moroccan-blue-700 hover:bg-moroccan-blue-50"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Précédent
                </Button>

                {step < 4 ? (
                  <Button
                    onClick={handleNext}
                    className="bg-moroccan-blue-600 hover:bg-moroccan-blue-700 text-white"
                  >
                    Suivant
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-moroccan-green-600 hover:bg-moroccan-green-700 text-white disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                        Création en cours...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Créer mon compte
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Additional Help */}
          <div className="mt-8 text-center">
            <p className="text-moroccan-blue-600 mb-4">
              Vous avez déjà un compte ? 
              <Link to="/login" className="text-moroccan-blue-700 font-semibold hover:underline ml-1">
                Se connecter
              </Link>
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-moroccan-blue-500">
              <Link to="/help" className="hover:text-moroccan-blue-700">Centre d'aide</Link>
              <span>•</span>
              <Link to="/contact" className="hover:text-moroccan-blue-700">Contactez-nous</Link>
              <span>•</span>
              <div className="flex items-center">
                <Globe className="w-4 h-4 mr-1" />
                <span>FR | AR | EN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
