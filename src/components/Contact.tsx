import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Реализуйте ваш идеальный интерьер
            </h2>
            <p className="text-lg text-white/80">
              Оставьте заявку, и мы свяжемся с вами в течение 24 часов
            </p>
          </div>

          {/* Form */}
          <form className="space-y-6 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white">
                  Ваше имя
                </Label>
                <Input
                  id="name"
                  placeholder="Иван Иванов"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@mail.com"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-white">
                  Телефон
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+7 (999) 999-99-99"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                  required
                />
              </div>

              {/* Object Type */}
              <div className="space-y-2">
                <Label htmlFor="object-type" className="text-white">
                  Тип объекта
                </Label>
                <Select>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Выберите тип" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="apartment">Квартира</SelectItem>
                    <SelectItem value="house">Дом / Коттедж</SelectItem>
                    <SelectItem value="office">Офис</SelectItem>
                    <SelectItem value="commercial">
                      Коммерческое помещение
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="message" className="text-white">
                Расскажите о вашем проекте
              </Label>
              <Textarea
                id="message"
                placeholder="Опишите ваши пожелания, площадь объекта, сроки..."
                className="bg-white/20 border-white/30 text-white placeholder:text-white/50 min-h-32"
              />
            </div>

            {/* Consent */}
            <div className="flex items-start space-x-2">
              <Checkbox id="consent" className="mt-1 border-white/30" />
              <label
                htmlFor="consent"
                className="text-sm text-white/80 leading-relaxed"
              >
                Я согласен на обработку персональных данных и принимаю условия
                политики конфиденциальности
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              variant="secondary"
              className="w-full md:w-auto shadow-lg group"
            >
              Отправить заявку
              <ArrowRight className="ml-2 h-5 w-5 transition-smooth group-hover:translate-x-1" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
