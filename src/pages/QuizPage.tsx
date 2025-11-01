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
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Дизайн-квиз</h1>
            <p className="text-muted-foreground">
              Ответьте на несколько вопросов, и мы подберем оптимальное решение для вашего проекта
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Шаг {currentStep} из {totalSteps}</span>
              <span className="text-sm font-medium">{Math.round((currentStep / totalSteps) * 100)}%</span>
            </div>
            <Progress value={(currentStep / totalSteps) * 100} />
          </div>

          <div className="bg-card p-8 rounded-lg shadow-lg border">
            {/* Step 1: Preferred Style */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Какой стиль вам нравится?</h2>
                <RadioGroup value={quizData.preferredStyle} onValueChange={(value) => updateQuizData("preferredStyle", value)}>
                  {["Современный", "Классический", "Минимализм", "Лофт", "Скандинавский", "Эклектика"].map((style) => (
                    <div key={style} className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent cursor-pointer">
                      <RadioGroupItem value={style} id={style} />
                      <Label htmlFor={style} className="cursor-pointer flex-1">{style}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Step 2: Object Type */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Тип объекта</h2>
                <RadioGroup value={quizData.objectType} onValueChange={(value) => updateQuizData("objectType", value)}>
                  {["Квартира", "Дом", "Офис", "Ресторан/Кафе", "Магазин", "Другое"].map((type) => (
                    <div key={type} className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent cursor-pointer">
                      <RadioGroupItem value={type} id={type} />
                      <Label htmlFor={type} className="cursor-pointer flex-1">{type}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Step 3: Project Area */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Площадь проекта (м²)</h2>
                <div className="space-y-2">
                  <Input
                    type="number"
                    placeholder="Введите площадь"
                    value={quizData.projectArea || ""}
                    onChange={(e) => updateQuizData("projectArea", parseInt(e.target.value) || 0)}
                    className="text-lg"
                    min="1"
                  />
                  <p className="text-sm text-muted-foreground">Укажите общую площадь помещения</p>
                </div>
              </div>
            )}

            {/* Step 4: Design Character */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Характер дизайна</h2>
                <RadioGroup value={quizData.designCharacter} onValueChange={(value) => updateQuizData("designCharacter", value)}>
                  {["Уютный", "Стильный", "Функциональный", "Премиум", "Творческий"].map((character) => (
                    <div key={character} className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent cursor-pointer">
                      <RadioGroupItem value={character} id={character} />
                      <Label htmlFor={character} className="cursor-pointer flex-1">{character}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Step 5: Priorities */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Что для вас важнее всего?</h2>
                <p className="text-sm text-muted-foreground">Выберите несколько вариантов</p>
                <div className="space-y-3">
                  {["Дизайн", "Бюджет", "Скорость", "Качество материалов", "Функциональность", "Экологичность"].map((priority) => (
                    <div key={priority} className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent cursor-pointer"
                         onClick={() => togglePriority(priority)}>
                      <Checkbox
                        id={priority}
                        checked={quizData.priorities.includes(priority)}
                        onCheckedChange={() => togglePriority(priority)}
                      />
                      <Label htmlFor={priority} className="cursor-pointer flex-1">{priority}</Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 6: Contact Info */}
            {currentStep === 6 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Контактная информация</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Имя *</Label>
                    <Input
                      id="name"
                      placeholder="Ваше имя"
                      value={quizData.name}
                      onChange={(e) => updateQuizData("name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={quizData.email}
                      onChange={(e) => updateQuizData("email", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Телефон *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+7 (999) 123-45-67"
                      value={quizData.phone}
                      onChange={(e) => updateQuizData("phone", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Описание проекта (опционально)</Label>
                    <Textarea
                      id="description"
                      placeholder="Расскажите подробнее о вашем проекте..."
                      value={quizData.projectDescription}
                      onChange={(e) => updateQuizData("projectDescription", e.target.value)}
                      rows={4}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 7: Results */}
            {currentStep === 7 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h2 className="text-3xl font-bold mb-2">Ваш результат</h2>
                  <p className="text-muted-foreground">На основе ваших ответов мы подобрали оптимальное решение</p>
                </div>

                <div className="bg-primary/10 p-6 rounded-lg border-2 border-primary">
                  <h3 className="text-xl font-semibold mb-2">Рекомендованный пакет</h3>
                  <p className="text-3xl font-bold text-primary mb-4">{quizData.recommendedPackage}</p>
                  <p className="text-lg">
                    Примерный бюджет: <span className="font-semibold">
                      {quizData.estimatedBudgetMin.toLocaleString()} - {quizData.estimatedBudgetMax.toLocaleString()} ₽
                    </span>
                  </p>
                </div>

                <div className="bg-accent p-6 rounded-lg">
                  <h3 className="font-semibold mb-3">Детали вашего проекта:</h3>
                  <ul className="space-y-2 text-sm">
                    <li><span className="font-medium">Стиль:</span> {quizData.preferredStyle}</li>
                    <li><span className="font-medium">Тип объекта:</span> {quizData.objectType}</li>
                    <li><span className="font-medium">Площадь:</span> {quizData.projectArea} м²</li>
                    <li><span className="font-medium">Характер:</span> {quizData.designCharacter}</li>
                    <li><span className="font-medium">Приоритеты:</span> {quizData.priorities.join(", ")}</li>
                  </ul>
                </div>

                <div className="flex items-start space-x-3 p-4 border rounded-lg">
                  <Checkbox
                    id="consent"
                    checked={quizData.consentGiven}
                    onCheckedChange={(checked) => updateQuizData("consentGiven", checked)}
                  />
                  <Label htmlFor="consent" className="text-sm cursor-pointer">
                    Я даю согласие на обработку персональных данных и получение информации о проекте
                  </Label>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1 || isSubmitting}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Назад
              </Button>

              {currentStep < totalSteps ? (
                <Button onClick={handleNext} disabled={!canProceed()}>
                  Далее
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={!quizData.consentGiven || isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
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
      </main>

      <Footer />
    </div>
  );
};

export default QuizPage;
