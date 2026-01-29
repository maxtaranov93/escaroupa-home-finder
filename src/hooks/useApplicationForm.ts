import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface ApplicationFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  currentlyInRealEstate: string;
  experienceYears: string;
  currentSituation: string;
  teamExpectations: string[];
  commitmentLevel: string;
  startAvailability: string;
  additionalInfo: string;
}

const initialFormData: ApplicationFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  currentlyInRealEstate: "",
  experienceYears: "",
  currentSituation: "",
  teamExpectations: [],
  commitmentLevel: "",
  startAvailability: "",
  additionalInfo: "",
};

export const useApplicationForm = () => {
  const [formData, setFormData] = useState<ApplicationFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckboxChange = (value: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      teamExpectations: checked
        ? [...prev.teamExpectations, value]
        : prev.teamExpectations.filter(item => item !== value)
    }));
  };

  const handleRadioChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke("send-application-email", {
        body: formData,
      });

      if (error) {
        console.error("Error sending application:", error);
        toast.error("Erro ao enviar candidatura. Por favor, tente novamente.");
        return;
      }

      toast.success("Candidatura enviada com sucesso! Entrarei em contacto brevemente.");
      setFormData(initialFormData);
    } catch (error) {
      console.error("Error submitting application:", error);
      toast.error("Erro ao enviar candidatura. Por favor, tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    isSubmitting,
    handleChange,
    handleRadioChange,
    handleCheckboxChange,
    handleSubmit,
  };
};
