import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface QuizEmailRequest {
  name: string;
  email: string;
  phone: string;
  recommendedPackage: string;
  estimatedBudgetMin: number;
  estimatedBudgetMax: number;
  preferredStyle: string;
  objectType: string;
  projectArea: number;
  designCharacter: string;
  priorities: string[];
  projectDescription?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Received quiz email request");
    
    const data: QuizEmailRequest = await req.json();
    console.log("Processing email for:", data.email);

    // Send email to the customer
    const customerEmail = await resend.emails.send({
      from: "VPROEKTE <onboarding@resend.dev>",
      to: [data.email],
      subject: "Результаты вашего дизайн-квиза",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #333;">Здравствуйте, ${data.name}!</h1>
          
          <p style="font-size: 16px; line-height: 1.6;">
            Спасибо за прохождение нашего дизайн-квиза! На основе ваших ответов мы подобрали для вас оптимальное решение.
          </p>

          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #333; margin-top: 0;">Рекомендованный пакет</h2>
            <p style="font-size: 24px; font-weight: bold; color: #007bff; margin: 10px 0;">
              ${data.recommendedPackage}
            </p>
            <p style="font-size: 16px; color: #666;">
              Примерный бюджет: ${data.estimatedBudgetMin.toLocaleString()} - ${data.estimatedBudgetMax.toLocaleString()} ₽
            </p>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #333;">Детали вашего проекта:</h3>
            <ul style="line-height: 1.8;">
              <li><strong>Предпочитаемый стиль:</strong> ${data.preferredStyle}</li>
              <li><strong>Тип объекта:</strong> ${data.objectType}</li>
              <li><strong>Площадь проекта:</strong> ${data.projectArea} м²</li>
              <li><strong>Характер дизайна:</strong> ${data.designCharacter}</li>
              <li><strong>Приоритеты:</strong> ${data.priorities.join(", ")}</li>
            </ul>
          </div>

          ${data.projectDescription ? `
          <div style="margin: 20px 0;">
            <h3 style="color: #333;">Описание проекта:</h3>
            <p style="font-size: 16px; line-height: 1.6; color: #666;">
              ${data.projectDescription}
            </p>
          </div>
          ` : ''}

          <div style="background-color: #007bff; color: white; padding: 15px; border-radius: 8px; margin: 30px 0; text-align: center;">
            <p style="margin: 0; font-size: 16px;">
              Наш менеджер свяжется с вами в ближайшее время по телефону:<br>
              <strong style="font-size: 20px;">${data.phone}</strong>
            </p>
          </div>

          <p style="font-size: 14px; color: #999; margin-top: 30px;">
            С уважением,<br>
            Команда VPROEKTE
          </p>
        </div>
      `,
    });

    console.log("Customer email sent:", customerEmail);

    // Send notification to the company
    const companyEmail = await resend.emails.send({
      from: "VPROEKTE <onboarding@resend.dev>",
      to: ["info@vproekte.com"], // Replace with actual company email
      subject: `Новая заявка из квиза: ${data.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #333;">Новая заявка из дизайн-квиза</h1>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #333; margin-top: 0;">Контактная информация</h2>
            <ul style="line-height: 1.8;">
              <li><strong>Имя:</strong> ${data.name}</li>
              <li><strong>Email:</strong> ${data.email}</li>
              <li><strong>Телефон:</strong> ${data.phone}</li>
            </ul>
          </div>

          <div style="background-color: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffc107;">
            <h3 style="color: #333; margin-top: 0;">Рекомендованный пакет</h3>
            <p style="font-size: 20px; font-weight: bold; color: #333; margin: 10px 0;">
              ${data.recommendedPackage}
            </p>
            <p style="font-size: 16px; color: #666;">
              Бюджет: ${data.estimatedBudgetMin.toLocaleString()} - ${data.estimatedBudgetMax.toLocaleString()} ₽
            </p>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #333;">Детали проекта:</h3>
            <ul style="line-height: 1.8;">
              <li><strong>Стиль:</strong> ${data.preferredStyle}</li>
              <li><strong>Тип объекта:</strong> ${data.objectType}</li>
              <li><strong>Площадь:</strong> ${data.projectArea} м²</li>
              <li><strong>Характер:</strong> ${data.designCharacter}</li>
              <li><strong>Приоритеты:</strong> ${data.priorities.join(", ")}</li>
            </ul>
          </div>

          ${data.projectDescription ? `
          <div style="margin: 20px 0;">
            <h3 style="color: #333;">Описание проекта:</h3>
            <p style="font-size: 16px; line-height: 1.6; color: #666; background-color: #f8f9fa; padding: 15px; border-radius: 4px;">
              ${data.projectDescription}
            </p>
          </div>
          ` : ''}
        </div>
      `,
    });

    console.log("Company notification sent:", companyEmail);

    return new Response(
      JSON.stringify({ 
        success: true,
        customerEmailId: customerEmail.data?.id,
        companyEmailId: companyEmail.data?.id 
      }), 
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-quiz-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
