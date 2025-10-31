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
    <section className="py-20 text-primary" style={{ padding: '80px 40px', backgroundColor: 'hsl(192, 15%, 94%)' }}>
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold mb-4" style={{ fontSize: '36px' }}>
              Реализуйте ваш идеальный интерьер
            </h2>
            <p className="text-muted-foreground" style={{ fontSize: '18px' }}>
              Оставьте заявку, и мы свяжемся с вами в течение 24 часов
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5 bg-white rounded-lg p-8 shadow-elegant" style={{ borderRadius: '8px' }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="font-semibold" style={{ fontSize: '14px' }}>
                  Ваше имя
                </Label>
                <Input
                  id="name"
                  placeholder="Иван Иванов"
                  className="focus-visible:ring-accent"
                  style={{ padding: '12px 15px', fontSize: '16px', borderRadius: '4px' }}
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="font-semibold" style={{ fontSize: '14px' }}>
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@mail.com"
                  className="focus-visible:ring-accent"
                  style={{ padding: '12px 15px', fontSize: '16px', borderRadius: '4px' }}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="font-semibold" style={{ fontSize: '14px' }}>
                  Телефон
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+7 (999) 999-99-99"
                  className="focus-visible:ring-accent"
                  style={{ padding: '12px 15px', fontSize: '16px', borderRadius: '4px' }}
                  required
                />
              </div>

              {/* Object Type */}
              <div className="space-y-2">
                <Label htmlFor="object-type" className="font-semibold" style={{ fontSize: '14px' }}>
                  Тип объекта
                </Label>
                <Select>
                  <SelectTrigger className="focus:ring-accent" style={{ padding: '12px 15px', fontSize: '16px', borderRadius: '4px' }}>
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
              <Label htmlFor="message" className="font-semibold" style={{ fontSize: '14px' }}>
                Расскажите о вашем проекте
              </Label>
              <Textarea
                id="message"
                placeholder="Опишите ваши пожелания, площадь объекта, сроки..."
                className="focus-visible:ring-accent resize-vertical"
                style={{ padding: '12px 15px', fontSize: '16px', borderRadius: '4px', minHeight: '120px' }}
              />
            </div>

            {/* Consent */}
            <div className="flex items-start space-x-3">
              <Checkbox id="consent" className="mt-1" />
              <label
                htmlFor="consent"
                className="text-sm text-muted-foreground leading-relaxed"
              >
                Я согласен на обработку персональных данных и принимаю условия
                политики конфиденциальности
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              className="w-full hover-lift font-semibold"
              style={{ padding: '14px 30px', fontSize: '16px', borderRadius: '4px' }}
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
