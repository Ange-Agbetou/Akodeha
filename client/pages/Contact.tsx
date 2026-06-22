import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Check, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getErrorMessage, publicApi } from "@/lib/api";
import { fallbackSettings } from "@/lib/defaults";

const contactFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Adresse email invalide"),
  phone: z.string().min(8, "Numéro de téléphone invalide").optional().or(z.literal("")),
  subject: z.string().min(5, "Le sujet doit contenir au moins 5 caractères"),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function Contact() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [settings, setSettings] = useState(fallbackSettings);

  useEffect(() => {
    publicApi.getSettings().then(setSettings).catch(() => undefined);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("loading");

    try {
      await publicApi.sendMessage({
        name: data.name,
        email: data.email,
        phone: data.phone ?? "",
        subject: data.subject,
        message: data.message,
      });

      setSubmitStatus("success");
      setSubmitMessage("Merci. Votre message a bien été enregistré et sera traité par l'administration.");
      reset();

      window.setTimeout(() => {
        setSubmitStatus("idle");
        setSubmitMessage("");
      }, 5000);
    } catch (error) {
      setSubmitStatus("error");
      setSubmitMessage(getErrorMessage(error));
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-liturgy-navy">
      <Navigation />

      <section className="relative w-full bg-gradient-to-b from-liturgy-navy to-liturgy-navy/80 py-20 text-white dark:from-black dark:to-liturgy-navy">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="mb-4 text-5xl font-bold sm:text-6xl">
              Nous <span className="text-liturgy-gold">Contacter</span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-white/80">
              Nous serions heureux de vous entendre et de répondre à vos questions.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6 lg:col-span-1"
            >
              <motion.div variants={itemVariants} className="rounded-2xl border border-liturgy-gold/20 bg-gradient-to-br from-liturgy-cream to-white p-8 dark:border-liturgy-gold/30 dark:from-liturgy-navy/50 dark:to-liturgy-navy">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-liturgy-gold/20 p-3">
                    <MapPin className="h-6 w-6 text-liturgy-gold" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-bold text-liturgy-navy dark:text-white">Adresse</h3>
                    <p className="leading-relaxed text-liturgy-gray-premium dark:text-liturgy-cream/70">{settings.address}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="rounded-2xl border border-liturgy-gold/20 bg-gradient-to-br from-liturgy-cream to-white p-8 dark:border-liturgy-gold/30 dark:from-liturgy-navy/50 dark:to-liturgy-navy">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-liturgy-gold/20 p-3">
                    <Phone className="h-6 w-6 text-liturgy-gold" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-bold text-liturgy-navy dark:text-white">Téléphone</h3>
                    <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="text-liturgy-gray-premium transition-colors hover:text-liturgy-gold dark:text-liturgy-cream/70">
                      {settings.phone}
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="rounded-2xl border border-liturgy-gold/20 bg-gradient-to-br from-liturgy-cream to-white p-8 dark:border-liturgy-gold/30 dark:from-liturgy-navy/50 dark:to-liturgy-navy">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-liturgy-gold/20 p-3">
                    <Mail className="h-6 w-6 text-liturgy-gold" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-bold text-liturgy-navy dark:text-white">Email</h3>
                    <a href={`mailto:${settings.email}`} className="break-all text-liturgy-gray-premium transition-colors hover:text-liturgy-gold dark:text-liturgy-cream/70">
                      {settings.email}
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="rounded-2xl border border-liturgy-gold/30 bg-gradient-to-br from-liturgy-gold/10 to-orange-400/10 p-8">
                <h3 className="mb-4 text-lg font-bold text-liturgy-navy dark:text-white">Horaires des messes</h3>
                <div className="space-y-2 text-sm text-liturgy-gray-premium dark:text-liturgy-cream/70">
                  {settings.massSchedules.split("\n").map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-2xl border border-liturgy-gold/20 bg-gradient-to-br from-liturgy-cream to-white p-8 dark:border-liturgy-gold/30 dark:from-liturgy-navy/50 dark:to-liturgy-navy lg:col-span-2 sm:p-12"
            >
              <h2 className="mb-8 text-3xl font-bold text-liturgy-navy dark:text-white">Envoyez-nous un message</h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {[
                  { name: "name", label: "Nom *", type: "text", placeholder: "Votre nom" },
                  { name: "email", label: "Email *", type: "email", placeholder: "votre@email.com" },
                  { name: "phone", label: "Téléphone", type: "tel", placeholder: "+229 00 00 00 00" },
                  { name: "subject", label: "Sujet *", type: "text", placeholder: "Sujet de votre message" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-semibold text-liturgy-navy dark:text-white">{field.label}</label>
                    <input
                      {...register(field.name as keyof ContactFormData)}
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full rounded-xl border border-liturgy-gold/20 bg-white px-4 py-3 text-liturgy-navy transition-all placeholder-liturgy-gray-premium focus:outline-none focus:ring-2 focus:ring-liturgy-gold dark:border-liturgy-gold/30 dark:bg-liturgy-navy/30 dark:text-white dark:placeholder-liturgy-cream/50"
                    />
                    {errors[field.name as keyof ContactFormData] && (
                      <p className="mt-1 flex items-center gap-1 text-sm text-red-500">
                        <AlertCircle className="h-4 w-4" />
                        {errors[field.name as keyof ContactFormData]?.message as string}
                      </p>
                    )}
                  </div>
                ))}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-liturgy-navy dark:text-white">Message *</label>
                  <textarea
                    {...register("message")}
                    placeholder="Votre message..."
                    rows={5}
                    className="w-full resize-none rounded-xl border border-liturgy-gold/20 bg-white px-4 py-3 text-liturgy-navy transition-all placeholder-liturgy-gray-premium focus:outline-none focus:ring-2 focus:ring-liturgy-gold dark:border-liturgy-gold/30 dark:bg-liturgy-navy/30 dark:text-white dark:placeholder-liturgy-cream/50"
                  />
                  {errors.message && (
                    <p className="mt-1 flex items-center gap-1 text-sm text-red-500">
                      <AlertCircle className="h-4 w-4" />
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {submitStatus === "success" && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 rounded-xl border border-green-500 bg-green-500/10 p-4 text-green-600 dark:text-green-400">
                    <Check className="h-5 w-5" />
                    {submitMessage}
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 rounded-xl border border-red-500 bg-red-500/10 p-4 text-red-600 dark:text-red-400">
                    <AlertCircle className="h-5 w-5" />
                    {submitMessage}
                  </motion.div>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={submitStatus === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-liturgy-gold to-orange-400 py-4 font-bold text-liturgy-navy transition-all hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {submitStatus === "loading" ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-liturgy-navy border-t-transparent" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Mail className="h-5 w-5" />
                      Envoyer le message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16">
            <h2 className="mb-8 text-center text-3xl font-bold text-liturgy-navy dark:text-white">Nous localiser</h2>
            <div className="h-96 overflow-hidden rounded-2xl border border-liturgy-gold/20 bg-gradient-to-br from-liturgy-cream to-white dark:border-liturgy-gold/30 dark:from-liturgy-navy/50 dark:to-liturgy-navy">
              <iframe
                src={settings.googleMapsUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation de la paroisse"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
