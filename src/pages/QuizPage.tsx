import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

interface QuizData {
  preferredStyle: string;
  objectType: string;
  projectArea: number;
  designCharacter: string;
  priorities: string[];
  name: string;
  email: string;
  phone: string;
  projectDescription: string;
  estimatedBudgetMin: number;
  estimatedBudgetMax: number;
  recommendedPackage: string;
  consentGiven: boolean;
}

const QuizPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const totalSteps = 7;

  const [quizData, setQuizData] = useState<QuizData>({
    preferredStyle: "",
    objectType: "",
    projectArea: 0,
    designCharacter: "",
    priorities: [],
    name: "",
    email: "",
    phone: "",
    projectDescription: "",
    estimatedBudgetMin: 0,
    estimatedBudgetMax: 0,
    recommendedPackage: "",
    consentGiven: false,
  });

  const updateQuizData = (field: keyof QuizData, value: any) => {
    setQuizData((prev) => ({ ...prev, [field]: value }));
  };

  const togglePriority = (priority: string) => {
    setQuizData((prev) => ({
      ...prev,
      priorities: prev.priorities.includes(priority)
        ? prev.priorities.filter((p) => p !== priority)
        : [...prev.priorities, priority],
    }));
  };

  const calculateRecommendation = () => {
    const { projectArea, priorities, designCharacter } = quizData;
    
    let budgetMin = projectArea * 3000;
    let budgetMax = projectArea * 5000;
    let packageName = "Стандарт";

    if (priorities.includes("Дизайн") || designCharacter === "Премиум") {
      budgetMin = projectArea * 5000;
      budgetMax = projectArea * 8000;
      packageName = "Премиум";
    } else if (priorities.includes("Скорость")) {
      budgetMin = projectArea * 2000;
      budgetMax = projectArea * 3500;
      packageName = "Экспресс";
    }

    updateQuizData("estimatedBudgetMin", budgetMin);
    updateQuizData("estimatedBudgetMax", budgetMax);
    updateQuizData("recommendedPackage", packageName);
  };

  const handleNext = () => {
    if (currentStep === 6) {
      calculateRecommendation();
    }
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!quizData.consentGiven) {
      toast.error("Пожалуйста, дайте согласие на обработку данных");
      return;
    }

    setIsSubmitting(true);

    try {
      // Save to database
      const { error: dbError } = await supabase.from("quiz_submissions").insert({
        preferred_style: quizData.preferredStyle,
        object_type: quizData.objectType,
        project_area: quizData.projectArea,
        design_character: quizData.designCharacter,
        priorities: quizData.priorities,
        name: quizData.name,
        email: quizData.email,
        phone: quizData.phone,
        project_description: quizData.projectDescription,
        estimated_budget_min: quizData.estimatedBudgetMin,
        estimated_budget_max: quizData.estimatedBudgetMax,
        recommended_package: quizData.recommendedPackage,
        consent_given: quizData.consentGiven,
      });

      if (dbError) throw dbError;

      // Send email via edge function
      const { error: emailError } = await supabase.functions.invoke("send-quiz-email", {
        body: {
          name: quizData.name,
          email: quizData.email,
          phone: quizData.phone,
          recommendedPackage: quizData.recommendedPackage,
          estimatedBudgetMin: quizData.estimatedBudgetMin,
          estimatedBudgetMax: quizData.estimatedBudgetMax,
          preferredStyle: quizData.preferredStyle,
          objectType: quizData.objectType,
          projectArea: quizData.projectArea,
          designCharacter: quizData.designCharacter,
          priorities: quizData.priorities,
          projectDescription: quizData.projectDescription,
        },
      });

      if (emailError) {
        console.error("Email sending error:", emailError);
        toast.warning("Данные сохранены, но письмо не отправлено");
      } else {
        toast.success("Спасибо! Мы свяжемся с вами в ближайшее время");
      }

      // Navigate to home page after 2 seconds
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error: any) {
      console.error("Quiz submission error:", error);
      toast.error("Произошла ошибка. Попробуйте еще раз");
    } finally {
      setIsSubmitting(false);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return quizData.preferredStyle !== "";
      case 2:
        return quizData.objectType !== "";
      case 3:
        return quizData.projectArea > 0;
      case 4:
        return quizData.designCharacter !== "";
      case 5:
        return quizData.priorities.length > 0;
      case 6:
        return quizData.name && quizData.email && quizData.phone;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Background Section */}
      <div className="relative bg-cover bg-center" style={{ 
        backgroundImage: `url(${heroImage})`,
        minHeight: '200px'
      }}>
        <div className="absolute inset-0 bg-primary/60" />
        <div className="container relative z-10 px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-3">
              Дизайн-квиз
            </h1>
            <p className="text-white/90 text-lg">
              Ответьте на несколько вопросов, и мы подберем оптимальное решение для вашего проекта
            </p>
          </div>
        </div>
      </div>
      
      <main className="flex-1 bg-muted py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">

            {/* Progress Bar */}
            <div className="mb-8 bg-white p-6 rounded-xl shadow-elegant">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-foreground">Шаг {currentStep} из {totalSteps}</span>
                <span className="text-lg font-bold font-heading text-accent">{Math.round((currentStep / totalSteps) * 100)}%</span>
              </div>
              <Progress value={(currentStep / totalSteps) * 100} className="h-2.5" />
            </div>

            {/* Question Card */}
            <div className="bg-white p-8 md:p-10 rounded-xl shadow-elegant">
              {/* Step 1: Preferred Style */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Какой стиль вам нравится?</h2>
                  <RadioGroup value={quizData.preferredStyle} onValueChange={(value) => updateQuizData("preferredStyle", value)}>
                    <div className="grid gap-3">
                      {["Современный", "Классический", "Минимализм", "Лофт", "Скандинавский", "Эклектика"].map((style) => (
                        <div key={style} className={`flex items-center space-x-4 p-5 border-2 rounded-xl transition-smooth cursor-pointer hover-lift ${
                          quizData.preferredStyle === style ? 'border-accent bg-accent/5' : 'border-border bg-white hover:border-accent/50'
                        }`}>
                          <RadioGroupItem value={style} id={style} className="w-6 h-6" />
                          <Label htmlFor={style} className="cursor-pointer flex-1 text-base font-medium">{style}</Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>
              )}

              {/* Step 2: Object Type */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Тип объекта</h2>
                  <RadioGroup value={quizData.objectType} onValueChange={(value) => updateQuizData("objectType", value)}>
                    <div className="grid gap-3">
                      {["Квартира", "Дом", "Офис", "Ресторан/Кафе", "Магазин", "Другое"].map((type) => (
                        <div key={type} className={`flex items-center space-x-4 p-5 border-2 rounded-xl transition-smooth cursor-pointer hover-lift ${
                          quizData.objectType === type ? 'border-accent bg-accent/5' : 'border-border bg-white hover:border-accent/50'
                        }`}>
                          <RadioGroupItem value={type} id={type} className="w-6 h-6" />
                          <Label htmlFor={type} className="cursor-pointer flex-1 text-base font-medium">{type}</Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>
              )}

              {/* Step 3: Project Area */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Площадь проекта (м²)</h2>
                  <div className="space-y-3">
                    <Input
                      type="number"
                      placeholder="Введите площадь"
                      value={quizData.projectArea || ""}
                      onChange={(e) => updateQuizData("projectArea", parseInt(e.target.value) || 0)}
                      className="text-lg h-14 px-5 border-2 rounded-xl focus:border-accent transition-smooth"
                      min="1"
                    />
                    <p className="text-sm text-muted-foreground">Укажите общую площадь помещения</p>
                  </div>
                </div>
              )}

              {/* Step 4: Design Character */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Характер дизайна</h2>
                  <RadioGroup value={quizData.designCharacter} onValueChange={(value) => updateQuizData("designCharacter", value)}>
                    <div className="grid gap-3">
                      {["Уютный", "Стильный", "Функциональный", "Премиум", "Творческий"].map((character) => (
                        <div key={character} className={`flex items-center space-x-4 p-5 border-2 rounded-xl transition-smooth cursor-pointer hover-lift ${
                          quizData.designCharacter === character ? 'border-accent bg-accent/5' : 'border-border bg-white hover:border-accent/50'
                        }`}>
                          <RadioGroupItem value={character} id={character} className="w-6 h-6" />
                          <Label htmlFor={character} className="cursor-pointer flex-1 text-base font-medium">{character}</Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>
              )}

              {/* Step 5: Priorities */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  <h2 className="font-heading text-3xl font-bold text-foreground mb-3">Что для вас важнее всего?</h2>
                  <p className="text-base text-muted-foreground mb-6">Выберите несколько вариантов</p>
                  <div className="grid gap-3">
                    {["Дизайн", "Бюджет", "Скорость", "Качество материалов", "Функциональность", "Экологичность"].map((priority) => (
                      <div key={priority} className={`flex items-center space-x-4 p-5 border-2 rounded-xl transition-smooth cursor-pointer hover-lift ${
                        quizData.priorities.includes(priority) ? 'border-accent bg-accent/5' : 'border-border bg-white hover:border-accent/50'
                      }`}
                           onClick={() => togglePriority(priority)}>
                        <Checkbox
                          id={priority}
                          checked={quizData.priorities.includes(priority)}
                          onCheckedChange={() => togglePriority(priority)}
                          className="w-6 h-6"
                        />
                        <Label htmlFor={priority} className="cursor-pointer flex-1 text-base font-medium">{priority}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 6: Contact Info */}
              {currentStep === 6 && (
                <div className="space-y-6">
                  <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Контактная информация</h2>
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-base font-medium">Имя *</Label>
                      <Input
                        id="name"
                        placeholder="Ваше имя"
                        value={quizData.name}
                        onChange={(e) => updateQuizData("name", e.target.value)}
                        className="h-12 px-4 border-2 rounded-xl focus:border-accent transition-smooth"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-base font-medium">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={quizData.email}
                        onChange={(e) => updateQuizData("email", e.target.value)}
                        className="h-12 px-4 border-2 rounded-xl focus:border-accent transition-smooth"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-base font-medium">Телефон *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+7 (999) 123-45-67"
                        value={quizData.phone}
                        onChange={(e) => updateQuizData("phone", e.target.value)}
                        className="h-12 px-4 border-2 rounded-xl focus:border-accent transition-smooth"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description" className="text-base font-medium">Описание проекта (опционально)</Label>
                      <Textarea
                        id="description"
                        placeholder="Расскажите подробнее о вашем проекте..."
                        value={quizData.projectDescription}
                        onChange={(e) => updateQuizData("projectDescription", e.target.value)}
                        rows={4}
                        className="px-4 py-3 border-2 rounded-xl focus:border-accent transition-smooth resize-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 7: Results */}
              {currentStep === 7 && (
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <h2 className="font-heading text-4xl font-bold text-foreground mb-3">Ваш результат</h2>
                    <p className="text-muted-foreground text-lg">На основе ваших ответов мы подобрали оптимальное решение</p>
                  </div>

                  <div className="gradient-accent p-8 rounded-xl text-white shadow-hover">
                    <h3 className="text-xl font-semibold mb-3">Рекомендованный пакет</h3>
                    <p className="text-4xl font-heading font-bold mb-5">{quizData.recommendedPackage}</p>
                    <p className="text-lg">
                      Примерный бюджет: <span className="font-bold font-heading text-xl">
                        {quizData.estimatedBudgetMin.toLocaleString()} - {quizData.estimatedBudgetMax.toLocaleString()} ₽
                      </span>
                    </p>
                  </div>

                  <div className="bg-muted p-6 rounded-xl border-2 border-border">
                    <h3 className="font-heading text-xl font-bold mb-4">Детали вашего проекта:</h3>
                    <ul className="space-y-3 text-base">
                      <li className="flex"><span className="font-semibold w-32">Стиль:</span> <span className="text-muted-foreground">{quizData.preferredStyle}</span></li>
                      <li className="flex"><span className="font-semibold w-32">Тип объекта:</span> <span className="text-muted-foreground">{quizData.objectType}</span></li>
                      <li className="flex"><span className="font-semibold w-32">Площадь:</span> <span className="text-muted-foreground">{quizData.projectArea} м²</span></li>
                      <li className="flex"><span className="font-semibold w-32">Характер:</span> <span className="text-muted-foreground">{quizData.designCharacter}</span></li>
                      <li className="flex"><span className="font-semibold w-32">Приоритеты:</span> <span className="text-muted-foreground">{quizData.priorities.join(", ")}</span></li>
                    </ul>
                  </div>

                  <div className="flex items-start space-x-4 p-5 border-2 border-border rounded-xl bg-white hover-lift transition-smooth">
                    <Checkbox
                      id="consent"
                      checked={quizData.consentGiven}
                      onCheckedChange={(checked) => updateQuizData("consentGiven", checked)}
                      className="w-6 h-6 mt-1"
                    />
                    <Label htmlFor="consent" className="text-base cursor-pointer leading-relaxed">
                      Я даю согласие на обработку персональных данных и получение информации о проекте
                    </Label>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex flex-col sm:flex-row justify-between gap-4 mt-10 pt-8 border-t-2 border-border">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 1 || isSubmitting}
                  size="lg"
                  className="h-12 px-8 text-base border-2 hover:border-accent hover:bg-accent/5 transition-smooth"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Назад
                </Button>

                {currentStep < totalSteps ? (
                  <Button 
                    onClick={handleNext} 
                    disabled={!canProceed()}
                    size="lg"
                    variant="secondary"
                    className="h-12 px-8 text-base font-semibold shadow-hover"
                  >
                    Далее
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                ) : (
                  <Button 
                    onClick={handleSubmit} 
                    disabled={!quizData.consentGiven || isSubmitting}
                    size="lg"
                    variant="secondary"
                    className="h-12 px-8 text-base font-semibold shadow-hover"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Отправка...
                      </>
                    ) : (
                      "Отправить заявку"
                    )}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default QuizPage;
