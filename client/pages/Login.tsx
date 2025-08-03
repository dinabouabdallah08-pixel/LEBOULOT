import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Briefcase, 
  ArrowLeft, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  AlertCircle,
  CheckCircle,
  Globe,
  User,
  Shield
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const [forgotPasswordSent, setForgotPasswordSent] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Mock user data for demo - in real app this would come from backend
  const mockUsers = [
    {
      id: 1,
      email: "fatima@example.com",
      password: "password123",
      firstName: "Fatima",
      lastName: "Zahra",
      accountType: "candidat",
      city: "Casablanca",
      sector: "Informatique/Tech",
      education: "Master/Bac+5",
      experience: "Junior (1-3 ans)",
      moocCredentials: [],
      profileVisibility: "public",
      registrationDate: new Date().toISOString(),
      isVerified: true
    },
    {
      id: 2,
      email: "admin@concoursmaroc.ma",
      password: "admin123",
      firstName: "Mohammed",
      lastName: "Alaoui",
      accountType: "organisme",
      city: "Rabat",
      sector: "Administration",
      education: "Master/Bac+5",
      experience: "Expert (10+ ans)",
      moocCredentials: [],
      profileVisibility: "public",
      registrationDate: new Date().toISOString(),
      isVerified: true
    }
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format d'email invalide";
    }

    if (!formData.password) {
      newErrors.password = "Le mot de passe est requis";
    } else if (formData.password.length < 6) {
      newErrors.password = "Au moins 6 caractères requis";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Check credentials against mock users
      const user = mockUsers.find(u => 
        u.email === formData.email && u.password === formData.password
      );

      if (user) {
        // Login successful
        login(user);
        
        // Save remember me preference
        if (formData.rememberMe) {
          localStorage.setItem('rememberLogin', 'true');
        }

        alert(`🎉 Connexion réussie ! Bienvenue ${user.firstName}`);
        navigate('/dashboard', { replace: true });
      } else {
        setErrors({ 
          general: "Email ou mot de passe incorrect. Veuillez réessayer." 
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrors({ 
        general: "Erreur de connexion. Veuillez réessayer plus tard." 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate Google OAuth
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock Google user
      const googleUser = {
        id: Date.now(),
        email: "google.user@gmail.com",
        firstName: "Utilisateur",
        lastName: "Google",
        accountType: "candidat",
        city: "Casablanca",
        sector: "Informatique/Tech",
        education: "Licence/Bac+3",
        experience: "Confirmé (3-5 ans)",
        moocCredentials: [],
        profileVisibility: "public",
        registrationDate: new Date().toISOString(),
        isVerified: true
      };

      login(googleUser);
      alert("🎉 Connexion Google réussie !");
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setErrors({ 
        general: "Erreur de connexion Google. Veuillez réessayer." 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!forgotPasswordEmail.trim() || !/\S+@\S+\.\S+/.test(forgotPasswordEmail)) {
      setErrors({ forgotEmail: "Veuillez entrer un email valide" });
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setForgotPasswordSent(true);
      setErrors({});
    } catch (error) {
      setErrors({ forgotEmail: "Erreur lors de l'envoi. Réessayez." });
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
    if (errors.general) {
      setErrors(prev => ({ ...prev, general: "" }));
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
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          {!showForgotPassword ? (
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-moroccan-blue-500 to-moroccan-blue-600 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl text-moroccan-blue-900">Connexion</CardTitle>
                <CardDescription>
                  Connectez-vous pour accéder à votre espace personnel
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Error Alert */}
                {errors.general && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{errors.general}</AlertDescription>
                  </Alert>
                )}

                {/* Demo Credentials Info */}
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Comptes de démonstration :</strong><br />
                    📧 fatima@example.com / password123<br />
                    📧 admin@concoursmaroc.ma / admin123
                  </AlertDescription>
                </Alert>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        className={`pl-10 ${errors.email ? "border-red-500" : ""}`}
                        value={formData.email}
                        onChange={(e) => updateFormData("email", e.target.value)}
                        placeholder="votre.email@exemple.com"
                        disabled={isSubmitting}
                      />
                    </div>
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="password">Mot de passe</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        className={`pl-10 pr-10 ${errors.password ? "border-red-500" : ""}`}
                        value={formData.password}
                        onChange={(e) => updateFormData("password", e.target.value)}
                        placeholder="Votre mot de passe"
                        disabled={isSubmitting}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 h-4 w-4 text-gray-400 hover:text-gray-600"
                        disabled={isSubmitting}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="rememberMe"
                        checked={formData.rememberMe}
                        onCheckedChange={(checked) => updateFormData("rememberMe", checked)}
                        disabled={isSubmitting}
                      />
                      <Label htmlFor="rememberMe" className="text-sm">
                        Se souvenir de moi
                      </Label>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowForgotPassword(true)}
                      className="text-sm text-moroccan-blue-600 hover:text-moroccan-blue-700 hover:underline"
                      disabled={isSubmitting}
                    >
                      Mot de passe oublié ?
                    </button>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-moroccan-blue-600 hover:bg-moroccan-blue-700 text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                        Connexion...
                      </>
                    ) : (
                      <>
                        <Shield className="w-4 h-4 mr-2" />
                        Se connecter
                      </>
                    )}
                  </Button>
                </form>

                {/* Divider */}
                <div className="relative">
                  <Separator />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-white px-2 text-sm text-gray-500">ou</span>
                  </div>
                </div>

                {/* Google Login */}
                <Button
                  onClick={handleGoogleLogin}
                  variant="outline"
                  className="w-full border-gray-300 hover:bg-gray-50"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-gray-400 border-t-transparent"></div>
                  ) : (
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  )}
                  Continuer avec Google
                </Button>

                {/* Register Link */}
                <div className="text-center pt-4 border-t border-moroccan-blue-100">
                  <p className="text-sm text-moroccan-blue-600">
                    Pas encore de compte ?{" "}
                    <Link to="/register" className="text-moroccan-blue-700 font-semibold hover:underline">
                      Créer un compte
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            /* Forgot Password Form */
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-moroccan-gold-500 to-moroccan-gold-600 rounded-full flex items-center justify-center">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl text-moroccan-blue-900">
                  Réinitialiser le mot de passe
                </CardTitle>
                <CardDescription>
                  Entrez votre email pour recevoir un lien de réinitialisation
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {forgotPasswordSent ? (
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>
                      Un email de réinitialisation a été envoyé à <strong>{forgotPasswordEmail}</strong>.
                      Vérifiez votre boîte de réception et suivez les instructions.
                    </AlertDescription>
                  </Alert>
                ) : (
                  <form onSubmit={handleForgotPassword} className="space-y-4">
                    <div>
                      <Label htmlFor="forgotEmail">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="forgotEmail"
                          type="email"
                          className={`pl-10 ${errors.forgotEmail ? "border-red-500" : ""}`}
                          value={forgotPasswordEmail}
                          onChange={(e) => {
                            setForgotPasswordEmail(e.target.value);
                            if (errors.forgotEmail) {
                              setErrors(prev => ({ ...prev, forgotEmail: "" }));
                            }
                          }}
                          placeholder="votre.email@exemple.com"
                        />
                      </div>
                      {errors.forgotEmail && <p className="text-red-500 text-sm mt-1">{errors.forgotEmail}</p>}
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-moroccan-gold-600 hover:bg-moroccan-gold-700 text-white"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Envoyer le lien
                    </Button>
                  </form>
                )}

                <div className="text-center">
                  <button
                    onClick={() => {
                      setShowForgotPassword(false);
                      setForgotPasswordSent(false);
                      setForgotPasswordEmail("");
                      setErrors({});
                    }}
                    className="text-sm text-moroccan-blue-600 hover:text-moroccan-blue-700 hover:underline"
                  >
                    ← Retour à la connexion
                  </button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Help Links */}
          <div className="mt-8 text-center">
            <div className="flex items-center justify-center space-x-4 text-sm text-moroccan-blue-500">
              <Link to="/help" className="hover:text-moroccan-blue-700">Centre d'aide</Link>
              <span>•</span>
              <Link to="/contact" className="hover:text-moroccan-blue-700">Support</Link>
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
