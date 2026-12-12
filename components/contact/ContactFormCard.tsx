"use client";

import { RollText } from "@/components/ui/Roll";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Paperclip,
  CheckCircle2,
  X,
  ChevronDown,
} from "lucide-react";
import { MOTION } from "@/app/lib/motion";

interface CountryOption {
  code: string;
  name: string;
  flag: string;
  dialCode: string;
}

const countryOptions: CountryOption[] = [
  { code: "US", name: "United States", flag: "🇺🇸", dialCode: "+1" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", dialCode: "+44" },
  { code: "CA", name: "Canada", flag: "🇨🇦", dialCode: "+1" },
  { code: "AU", name: "Australia", flag: "🇦🇺", dialCode: "+61" },
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪", dialCode: "+971" },
  { code: "BD", name: "Bangladesh", flag: "🇧🇩", dialCode: "+880" },
  { code: "DE", name: "Germany", flag: "🇩🇪", dialCode: "+49" },
  { code: "NL", name: "Netherlands", flag: "🇳🇱", dialCode: "+31" },
  { code: "SG", name: "Singapore", flag: "🇸🇬", dialCode: "+65" },
];

const teamSizeOptions = [
  "1–2 FTEs",
  "3–5 FTEs",
  "6–10 FTEs",
  "10–20 FTEs",
  "20+ FTEs",
];

export default function ContactFormCard() {
  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(
    countryOptions[0],
  );
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  const [projectDescription, setProjectDescription] = useState("");
  const [selectedTeamSize, setSelectedTeamSize] = useState<string>("3–5 FTEs");
  const [attachedFile, setAttachedFile] = useState<File | null>(null);

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setErrorMsg("Please fill in your name and company email.");
      return;
    }
    setErrorMsg("");
    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 20 * 1024 * 1024) {
        alert("File size exceeds 20MB limit.");
        return;
      }
      setAttachedFile(file);
    }
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setProjectDescription("");
    setSelectedTeamSize("3–5 FTEs");
    setAttachedFile(null);
    setStep(1);
    setIsSubmitted(false);
    setErrorMsg("");
  };

  return (
    <div className="relative mx-auto w-full max-w-[560px] select-text rounded-[32px] border border-line bg-surface p-8 text-foreground sm:rounded-[40px] sm:p-11 lg:p-10 xl:p-12">
      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: MOTION.signature.framer }}
          className="flex flex-col items-center justify-center space-y-4 px-2 py-12 text-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-canvas text-primary">
            <CheckCircle2 className="h-9 w-9 text-primary" />
          </div>

          <div className="max-w-md space-y-2">
            <h3 className="font-bricolage text-2xl sm:text-3xl font-bold text-foreground">
              Request Received!
            </h3>
            <p className="text-sm sm:text-base font-medium leading-relaxed text-muted">
              Thank you,{" "}
              <span className="font-semibold text-foreground">{fullName}</span>.
              We have received your operations brief. Our logistics lead will
              review your requirements and reach out within 24 hours.
            </p>
          </div>

          <button
            onClick={resetForm}
            className="mt-2 cursor-pointer rounded-full bg-primary px-8 py-4 font-bricolage text-xs font-bold uppercase tracking-wider text-accent transition-all duration-300 hover:bg-primary-hover active:scale-95"
          >
            Send Another Request
          </button>
        </motion.div>
      ) : (
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.25 }}
            >
              {/* Header */}
              <div className="mb-7 sm:mb-8">
                <h1 className="font-bricolage text-3xl sm:text-4xl lg:text-[34px] xl:text-[38px] font-bold leading-[1.12] tracking-tight text-foreground">
                  <RollText text="Let's build your" /> <br />
                  <RollText text="offshore desk together" />
                </h1>
              </div>

              {/* Step 1 Form */}
              <form onSubmit={handleStep1Submit} className="space-y-6">
                {/* Full Name */}
                <div className="relative">
                  <label
                    htmlFor="fullName"
                    className="mb-1 block text-[13px] font-medium text-muted"
                  >
                    Full name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full border-b border-line bg-transparent pt-1 pb-3 text-[16px] font-medium text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>

                {/* Company Email */}
                <div className="relative">
                  <label
                    htmlFor="email"
                    className="mb-1 block text-[13px] font-medium text-muted"
                  >
                    Company email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border-b border-line bg-transparent pt-1 pb-3 text-[16px] font-medium text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>

                {/* Phone Number with Country Select */}
                <div className="relative">
                  <div className="flex items-center gap-2 border-b border-line pt-2 pb-2.5 transition-colors focus-within:border-primary">
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() =>
                          setShowCountryDropdown(!showCountryDropdown)
                        }
                        className="flex cursor-pointer items-center gap-1.5 rounded px-1.5 py-0.5 text-sm font-semibold text-foreground transition-colors hover:bg-canvas"
                      >
                        <span className="text-base">{selectedCountry.flag}</span>
                        <span className="text-xs font-semibold text-foreground">
                          {selectedCountry.dialCode}
                        </span>
                        <ChevronDown className="h-3.5 w-3.5 text-muted" />
                      </button>

                      {showCountryDropdown && (
                        <>
                          <div
                            className="fixed inset-0 z-20"
                            onClick={() => setShowCountryDropdown(false)}
                          />
                          <div className="absolute top-full left-0 z-30 mt-1.5 max-h-56 w-56 overflow-y-auto rounded-xl border border-line bg-surface py-1">
                            {countryOptions.map((c) => (
                              <button
                                key={c.code}
                                type="button"
                                onClick={() => {
                                  setSelectedCountry(c);
                                  setShowCountryDropdown(false);
                                }}
                                className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left text-xs text-foreground transition-colors hover:bg-canvas"
                              >
                                <span>{c.flag}</span>
                                <span className="flex-1 truncate font-medium">
                                  {c.name}
                                </span>
                                <span className="text-[10px] font-semibold text-muted">
                                  {c.dialCode}
                                </span>
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </div>

                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="201-555-0123"
                      className="w-full bg-transparent text-[16px] font-medium text-foreground outline-none placeholder:text-muted/40"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-500">{errorMsg}</p>
                )}

                {/* Submit Step 1 Button & 1/2 Indicator */}
                <div className="flex items-center gap-4 pt-3">
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-primary px-8 py-4 font-bricolage text-xs sm:text-sm font-bold uppercase tracking-wider text-accent transition-all duration-200 hover:bg-primary-hover active:scale-95"
                  >
                    DESCRIBE YOUR NEEDS
                  </button>
                  <span className="text-xs sm:text-sm font-bold text-muted/60">
                    1/2
                  </span>
                </div>

                {/* Consent notice */}
                <p className="pt-1 text-[12px] font-medium leading-relaxed text-muted">
                  By submitting this form, you agree to receive a response from
                  our operations team regarding your staffing and BPO inquiry.
                </p>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.25 }}
            >
              {/* Back button & Step 2 Header */}
              <div className="mb-5">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="mb-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back
                </button>
                <h2 className="font-bricolage text-2xl sm:text-3xl font-bold leading-snug tracking-tight text-foreground">
                  Tell us about your operations
                </h2>
              </div>

              {/* Step 2 Form */}
              <form onSubmit={handleStep2Submit} className="space-y-5">
                {/* Scope Description */}
                <div>
                  <label
                    htmlFor="projectDesc"
                    className="mb-1.5 block text-xs font-medium text-muted"
                  >
                    Workflows / systems / coverage hours{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="projectDesc"
                    required
                    rows={3}
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="e.g., Air & Ocean import files in CargoWise, EST hours..."
                    className="w-full resize-none rounded-2xl border border-line bg-background p-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-primary"
                  />
                </div>

                {/* Team Size Pills */}
                <div>
                  <label className="mb-2 block text-xs font-medium text-muted">
                    Estimated Desk Size
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {teamSizeOptions.map((size) => {
                      const isSelected = selectedTeamSize === size;
                      return (
                        <button
                          type="button"
                          key={size}
                          onClick={() => setSelectedTeamSize(size)}
                          className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                            isSelected
                              ? "bg-primary text-accent"
                              : "bg-canvas text-foreground/75 hover:bg-line"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* File Upload Trigger */}
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.xlsx,.csv"
                  />

                  {attachedFile ? (
                    <div className="flex items-center justify-between rounded-xl border border-primary/20 bg-canvas p-3 text-xs">
                      <div className="flex items-center gap-2 truncate">
                        <Paperclip className="h-4 w-4 shrink-0 text-primary" />
                        <span className="truncate text-xs font-medium text-foreground">
                          {attachedFile.name}
                        </span>
                        <span className="text-[10px] font-medium text-muted">
                          ({(attachedFile.size / (1024 * 1024)).toFixed(1)} MB)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAttachedFile(null)}
                        className="cursor-pointer p-1 text-muted hover:text-foreground"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-background px-3.5 py-2.5 text-xs font-medium text-muted transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      <Paperclip className="h-4 w-4" />
                      <span>Attach SOPs or brief (up to 20MB)</span>
                    </button>
                  )}
                </div>

                {/* Submit Step 2 Button & 2/2 Indicator */}
                <div className="flex items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cursor-pointer rounded-full bg-primary px-8 py-4 font-bricolage text-xs font-bold uppercase tracking-wider text-accent transition-all duration-200 hover:bg-primary-hover active:scale-95 disabled:opacity-70"
                  >
                    {isSubmitting ? "SENDING..." : "SEND REQUEST"}
                  </button>
                  <span className="text-xs font-bold text-muted/60">2/2</span>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
