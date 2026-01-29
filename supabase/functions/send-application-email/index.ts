import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ApplicationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  currentlyInRealEstate: string;
  experienceYears: string;
  currentSituation: string;
  teamExpectations: string[] | string;
  commitmentLevel: string;
  startAvailability: string;
  additionalInfo: string;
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

// Validate phone number format
const isValidPhone = (phone: string): boolean => {
  return /^[\d\s+\-()]+$/.test(phone);
};

const realEstateLabels: Record<string, string> = {
  ativo: "Sim, sou consultor imobiliário ativo",
  ex: "Já trabalhei no imobiliário",
  comercial: "Não, mas tenho experiência comercial",
  nunca: "Não, nunca trabalhei na área",
};

const experienceLabels: Record<string, string> = {
  "3+": "Mais de 3 anos",
  "1-3": "Entre 1 e 3 anos",
  "<1": "Menos de 1 ano",
  nunca: "Nunca trabalhei diretamente com vendas",
};

const situationLabels: Record<string, string> = {
  abaixo_potencial: "Trabalho muito e sinto que ganho abaixo do meu potencial",
  falta_acompanhamento: "Falta-me acompanhamento e estratégia",
  quero_crescer: "Estou confortável, mas quero crescer mais",
  mudar_equipa: "Quero mudar de equipa",
  nova_fase: "Estou a iniciar uma nova fase profissional",
};

const expectationsLabels: Record<string, string> = {
  acompanhamento: "Acompanhamento real e método",
  resultados: "Mais resultados e reconhecimento",
  crescimento: "Crescimento rápido e exigente",
  ambiente: "Ambiente de equipa forte",
  leads: "Leads",
  estabilidade: "Apenas estabilidade",
};

const commitmentLabels: Record<string, string> = {
  sim: "Sim, estou pronto para dar o próximo passo",
  talvez: "Talvez, quero perceber melhor",
  nao: "Não, procuro algo mais tranquilo",
};

const availabilityLabels: Record<string, string> = {
  imediatamente: "Imediatamente",
  "1_mes": "Dentro de 1 mês",
  medio_prazo: "A médio prazo",
  explorar: "Apenas a explorar possibilidades",
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const data: ApplicationData = await req.json();

    console.log("Received application from:", data.email);

    // Validate required fields
    if (!data.firstName || !data.lastName || !data.email || !data.phone) {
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
    if (!emailRegex.test(data.email)) {
      return new Response(
        JSON.stringify({ error: "Formato de email inválido" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate phone format
    if (!isValidPhone(data.phone)) {
      return new Response(
        JSON.stringify({ error: "Formato de telemóvel inválido" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Sanitize inputs
    const safeFirstName = escapeHtml(data.firstName.slice(0, 100));
    const safeLastName = escapeHtml(data.lastName.slice(0, 100));
    const safeEmail = escapeHtml(data.email.slice(0, 255));
    const safePhone = escapeHtml(data.phone.slice(0, 30));
    const safeAdditionalInfo = escapeHtml((data.additionalInfo || '').slice(0, 2000));

    // Parse team expectations
    let teamExpectationsList = "Não especificado";
    if (Array.isArray(data.teamExpectations) && data.teamExpectations.length > 0) {
      teamExpectationsList = data.teamExpectations
        .map((e) => expectationsLabels[e] || escapeHtml(e))
        .join(", ");
    } else if (typeof data.teamExpectations === "string" && data.teamExpectations) {
      teamExpectationsList = data.teamExpectations
        .split(",")
        .map((e) => expectationsLabels[e.trim()] || escapeHtml(e.trim()))
        .join(", ");
    }

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #1a2d4e; border-bottom: 2px solid #c9a962; padding-bottom: 10px;">
          Nova Candidatura - Trabalha Comigo
        </h1>
        
        <div style="background-color: #f5f3ef; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h2 style="color: #1a2d4e; margin-top: 0;">Dados do Candidato</h2>
          <p><strong>Nome:</strong> ${safeFirstName} ${safeLastName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <p><strong>Telemóvel:</strong> <a href="tel:${safePhone}">${safePhone}</a></p>
        </div>

        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
          <h3 style="color: #1a2d4e; margin-top: 0;">1. Atualmente, trabalhas na área imobiliária?</h3>
          <p style="color: #333;">${realEstateLabels[data.currentlyInRealEstate] || escapeHtml(data.currentlyInRealEstate || 'Não respondido')}</p>
        </div>

        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
          <h3 style="color: #1a2d4e; margin-top: 0;">2. Há quanto tempo trabalhas com vendas ou mediação imobiliária?</h3>
          <p style="color: #333;">${experienceLabels[data.experienceYears] || escapeHtml(data.experienceYears || 'Não respondido')}</p>
        </div>

        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
          <h3 style="color: #1a2d4e; margin-top: 0;">3. Como descreves a tua situação profissional atual?</h3>
          <p style="color: #333;">${situationLabels[data.currentSituation] || escapeHtml(data.currentSituation || 'Não respondido')}</p>
        </div>

        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
          <h3 style="color: #1a2d4e; margin-top: 0;">4. O que procuras numa equipa imobiliária?</h3>
          <p style="color: #333;">${teamExpectationsList}</p>
        </div>

        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
          <h3 style="color: #1a2d4e; margin-top: 0;">5. Estarias disponível para te comprometer a sério com um projeto exigente?</h3>
          <p style="color: #333;">${commitmentLabels[data.commitmentLevel] || escapeHtml(data.commitmentLevel || 'Não respondido')}</p>
        </div>

        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; margin-bottom: 15px;">
          <h3 style="color: #1a2d4e; margin-top: 0;">6. Quando poderias iniciar uma nova etapa profissional?</h3>
          <p style="color: #333;">${availabilityLabels[data.startAvailability] || escapeHtml(data.startAvailability || 'Não respondido')}</p>
        </div>

        ${safeAdditionalInfo ? `
        <div style="background-color: #f5f3ef; padding: 20px; border-radius: 8px; margin-top: 20px;">
          <h3 style="color: #1a2d4e; margin-top: 0;">Informação Adicional</h3>
          <p style="color: #333; white-space: pre-wrap;">${safeAdditionalInfo}</p>
        </div>
        ` : ""}

        <p style="color: #666; font-size: 12px; margin-top: 30px; text-align: center;">
          Esta candidatura foi enviada através do website danielescaroupa.pt
        </p>
      </div>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Website Daniel Escaroupa <onboarding@resend.dev>",
        to: ["descaroupa@remax.pt"],
        reply_to: data.email,
        subject: `Nova Candidatura - ${safeFirstName} ${safeLastName}`,
        html: emailHtml,
      }),
    });

    const emailResponse = await res.json();

    if (!res.ok) {
      console.error("Resend API error:", emailResponse);
      throw new Error("Failed to send email");
    }

    console.log("Application email sent successfully");

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error) {
    console.error("Error in send-application-email function");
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
