import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  type: string;
  message: string;
}

// HTML escape function to prevent injection attacks
const escapeHtml = (str: string): string => {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

// Validate phone number format (digits, spaces, +, -, parentheses only)
const isValidPhone = (phone: string): boolean => {
  return /^[\d\s+\-()]+$/.test(phone);
};

// Sanitize and limit message length
const sanitizeMessage = (msg: string, maxLength = 5000): string => {
  if (!msg) return '';
  return escapeHtml(msg.slice(0, maxLength));
};

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body: ContactEmailRequest = await req.json();
    const { firstName, email, phone, message } = body;
    const lastName = body.lastName || "";
    const type = body.type || "Contacto";

    console.log("Received contact form submission from:", email);

    // Validate required fields
    if (!firstName || !email || !phone) {
      console.error("Missing required fields");
      return new Response(
        JSON.stringify({ error: "Campos obrigatórios em falta" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.error("Invalid email format");
      return new Response(
        JSON.stringify({ error: "Formato de email inválido" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate phone format
    if (!isValidPhone(phone)) {
      console.error("Invalid phone format");
      return new Response(
        JSON.stringify({ error: "Formato de telemóvel inválido" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Sanitize all user inputs
    const safeFirstName = escapeHtml(firstName.slice(0, 100));
    const safeLastName = escapeHtml(lastName.slice(0, 100));
    const safeEmail = escapeHtml(email.slice(0, 255));
    const safePhone = escapeHtml(phone.slice(0, 30));
    const safeMessage = sanitizeMessage(message);

    const typeLabel = type === "comprar" ? "Comprar" : type === "vender" ? "Vender" : type === "Avaliação de Imóvel" ? "Avaliação de Imóvel" : type === "Interesse em imóvel" ? "Interesse em imóvel" : type === "ambos" ? "Ambos" : type;

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #0a1628; border-bottom: 2px solid #d4af37; padding-bottom: 10px;">
          Novo Contacto do Website
        </h1>
        
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; color: #0a1628; width: 150px;">Nome:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee;">${safeFirstName} ${safeLastName}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; color: #0a1628;">Email:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee;"><a href="mailto:${safeEmail}">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; color: #0a1628;">Telemóvel:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee;"><a href="tel:${safePhone}">${safePhone}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; color: #0a1628;">Interesse:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee;">${escapeHtml(typeLabel)}</td>
          </tr>
        </table>
        
        ${safeMessage ? `
        <div style="margin-top: 20px;">
          <h3 style="color: #0a1628;">Mensagem:</h3>
          <p style="background: #f9f9f9; padding: 15px; border-radius: 8px; white-space: pre-wrap;">${safeMessage}</p>
        </div>
        ` : ''}
        
        <p style="margin-top: 30px; font-size: 12px; color: #666;">
          Este email foi enviado automaticamente através do formulário de contacto do website.
        </p>
      </div>
    `;

    // Send email using Resend API directly
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Website Fava do Lar <onboarding@resend.dev>",
        to: ["pfava@remax.pt"],
        reply_to: email,
        subject: `Novo contacto: ${safeFirstName} ${safeLastName} - ${typeLabel}`,
        html: htmlContent,
      }),
    });

    const emailResponse = await res.json();

    if (!res.ok) {
      console.error("Resend API error:", emailResponse);
      throw new Error(emailResponse.message || "Failed to send email");
    }

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ error: "Erro ao processar o pedido. Por favor, tente novamente." }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
