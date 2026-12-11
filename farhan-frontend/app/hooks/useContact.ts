import { useState, useEffect } from "react";
import { submitContactForm } from "../services/contactService";

export interface ContactDraft {
  text: string;
  sourceLabel?: string;
  key: number;
}

export const useContact = (draft?: ContactDraft | null) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("Silakan isi form");
  const [isNotif, setIsNotif] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeDraftSource, setActiveDraftSource] = useState<string | null>(
    null,
  );

  // Terapkan draf pesan otomatis ketika pengunjung klik CTA dari AI Matcher / Project
  useEffect(() => {
    if (draft?.text) {
      setFormData((prev) => ({
        ...prev,
        message: draft.text,
      }));
      setActiveDraftSource(draft.sourceLabel ?? "AI Recommendation");
      setStatus("Draft pesan disiapkan otomatis — lengkapi nama & email Anda.");
    }
  }, [draft?.key, draft?.text, draft?.sourceLabel]);

  // Auto-hide notifikasi dalam 3 detik
  useEffect(() => {
    if (isNotif) {
      const timer = setTimeout(() => setIsNotif(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isNotif]);

  const clearDraft = () => {
    setFormData((prev) => ({ ...prev, message: "" }));
    setActiveDraftSource(null);
    setStatus("Silakan isi form");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Mengirim pesan...");
    setIsLoading(true);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus("Email tidak valid");
      setIsLoading(false);
      return;
    }

    try {
      await submitContactForm(formData);
      setIsNotif(true);
      setFormData({ name: "", email: "", message: "" });
      setActiveDraftSource(null);
      setStatus("Pesan berhasil dikirim!");
    } catch (error: unknown) {
      console.log(error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat mengirim data";
      setStatus(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formData,
    status,
    isNotif,
    isLoading,
    activeDraftSource,
    clearDraft,
    handleChange,
    handleSubmit,
  };
};
