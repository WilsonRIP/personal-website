"use client";

import { useMounted } from "@/lib/useMounted";
import PageHeader from "@/app/components/PageHeader";
import React, { useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { socialLinks } from "@/app/data/socials";
import Image from "next/image";
import { EMAIL } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  MapPin,
  Send,
  Copy,
  Check,
  User,
  MessageCircle,
  ExternalLink,
  Globe,
  Star,
  Heart,
  Zap
} from "lucide-react";



// Types
interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

// Simple loading skeleton
const ContactSkeleton = () => (
  <div className="min-h-screen bg-background">
    <div className="container mx-auto px-4 sm:px-6 py-12">
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <div className="h-16 bg-muted rounded-lg w-full max-w-xs sm:max-w-sm mx-auto animate-pulse"></div>
          <div className="h-6 bg-muted rounded w-full max-w-md sm:max-w-lg mx-auto animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="h-96 bg-muted rounded-lg animate-pulse"></div>
          <div className="lg:col-span-2 h-96 bg-muted rounded-lg animate-pulse"></div>
        </div>
      </div>
    </div>
  </div>
);

export default function ContactPage() {
  const mounted = useMounted();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);

  const copyToClipboard = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error("Could not copy text: ", err);
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);

      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  }, []);

  const handleChange = useCallback((
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear errors for this field when user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }, [errors]);

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    } else if (formData.subject.trim().length < 5) {
      newErrors.subject = "Subject must be at least 5 characters";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setFormStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setFormStatus("idle"), 5000);
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 5000);
    }
  }, [formData, validateForm]);

  const contactInfo = useMemo(() => [
    {
      icon: Mail,
      label: "Email",
      value: EMAIL,
      action: () => copyToClipboard(EMAIL),
      color: "text-primary",
      bgColor: "bg-secondary",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "United States",
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      icon: Globe,
      label: "Available",
      value: "Open to opportunities",
      color: "text-primary",
      bgColor: "bg-secondary",
    }
  ], [copyToClipboard]);

  if (!mounted) {
    return <ContactSkeleton />;
  }

  return (
    <main className="mx-auto w-full max-w-[1120px] px-4 pb-24 sm:px-6">
      <div>
        <motion.div
          className="space-y-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <PageHeader
            className="pb-0"
            eyebrow="Contact"
            title="Get in touch"
            description="Have a project in mind, want to collaborate or just want to say hello? Send a message and I'll usually reply within a day."
          />

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Contact Information */}
            <motion.div
              className="lg:col-span-1 space-y-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              {/* Contact Info Card */}
              <div className="bg-card border rounded-lg shadow-sm p-5 sm:p-6 overflow-hidden">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-secondary">
                      <MessageCircle className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
                      Contact Info
                    </h2>
                  </div>

                  <p className="leading-7 [&:not(:first-child)]:mt-6">
                    I&apos;m passionate about creating exceptional digital experiences and love connecting with fellow developers, creators, and innovators.
                    Drop me a line through any of these channels - I&apos;d love to hear from you!
                  </p>

                  <div className="space-y-4">
                    {contactInfo.map((info, index) => {
                      const IconComponent = info.icon;
                      const Row = info.action ? motion.button : motion.div;
                      return (
                        <Row
                          key={info.label}
                          {...(info.action
                            ? {
                                type: "button" as const,
                                onClick: info.action,
                                "aria-label": copied ? `${info.label} copied` : `Copy ${info.label.toLowerCase()}: ${info.value}`,
                                title: info.value,
                              }
                            : {})}
                          className={cn(
                            "flex w-full items-center gap-3 p-3 sm:p-4 rounded-lg text-left transition-colors duration-300",
                            "bg-muted/50 border",
                            info.action ? "cursor-pointer hover:border-primary/40 hover:bg-secondary/40" : ""
                          )}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + index * 0.1 }}
                          whileHover={info.action ? { scale: 1.02 } : {}}
                          whileTap={info.action ? { scale: 0.98 } : {}}
                        >
                          <div className={cn(
                            "p-3 rounded-lg shadow-sm shrink-0",
                            info.bgColor
                          )}>
                            <IconComponent className={`h-5 w-5 ${info.color}`} aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-muted-foreground">
                              {info.label}
                            </p>
                            <p className="text-[0.9375rem] font-semibold text-foreground [overflow-wrap:anywhere]">
                              {/* Prefer wrapping an email right after the "@" */}
                              {info.value.includes("@") ? (
                                <>
                                  {info.value.split("@")[0]}@<wbr />
                                  {info.value.split("@")[1]}
                                </>
                              ) : (
                                info.value
                              )}
                            </p>
                          </div>
                          {info.action && (
                            <span className="shrink-0" aria-hidden="true">
                              {copied ? (
                                <Check className="h-4 w-4 text-success" />
                              ) : (
                                <Copy className="h-4 w-4 text-muted-foreground" />
                              )}
                            </span>
                          )}
                        </Row>
                      );
                    })}
                    <span className="sr-only" role="status">
                      {copied ? "Email address copied" : ""}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Media Card */}
              <div className="bg-card border rounded-lg shadow-sm p-5 sm:p-6 overflow-hidden">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-secondary">
                      <Heart className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
                      Let&apos;s stay connected
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 p-3 rounded-lg bg-muted/50 border transition-colors duration-300"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <div className="relative">
                          <Image
                            src={social.icon}
                            alt={social.name}
                            width={24}
                            height={24}
                            className="w-6 h-6 group-hover:scale-110 transition-transform duration-200"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {social.name}
                          </p>
                        </div>
                        <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors duration-200" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="bg-card border rounded-lg shadow-sm p-6 sm:p-8 overflow-hidden">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 rounded-lg bg-secondary">
                    <Send className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
                    Send a Message
                  </h2>
                </div>

                {/* Form Status Messages */}
                {formStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="mb-6 p-4 rounded-lg bg-success/10 border border-success/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-success/10">
                        <Check className="h-5 w-5 text-success" />
                      </div>
                      <div>
                        <p className="font-semibold text-success">
                          Message sent successfully! 🎉
                        </p>
                        <p className="text-sm text-success">
                          I&apos;ll get back to you within 24 hours with next steps and ideas!
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {formStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-destructive/10">
                        <Zap className="h-5 w-5 text-destructive" />
                      </div>
                      <div>
                        <p className="font-semibold text-destructive">
                          Oops! Something went wrong
                        </p>
                        <p className="text-sm text-destructive">
                          Please try again or reach out directly via email - I&apos;m here to help!
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    {/* Name Field */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <User className="h-4 w-4" />
                        Your Name
                      </label>
                      <Input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}

                        placeholder="John Doe"
                        className={cn(
                          "h-12 text-base",
                          errors.name && "border-destructive focus-visible:ring-destructive/20"
                        )}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-destructive"
                        >
                          {errors.name}
                        </motion.p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <Mail className="h-4 w-4" />
                        Your Email
                      </label>
                      <Input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}

                        placeholder="you@example.com"
                        className={cn(
                          "h-12 text-base",
                          errors.email && "border-destructive focus-visible:ring-destructive/20"
                        )}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-destructive"
                        >
                          {errors.email}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Star className="h-4 w-4" />
                      Subject
                    </label>
                    <Input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}

                      placeholder="What can I help you build today?"
                      className={cn(
                        "h-12 text-base",
                        errors.subject && "border-destructive focus-visible:ring-destructive/20"
                      )}
                      aria-invalid={!!errors.subject}
                    />
                    {errors.subject && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-destructive"
                      >
                        {errors.subject}
                      </motion.p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <MessageCircle className="h-4 w-4" />
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}

                      placeholder="Share your vision, ask questions, or just introduce yourself! I&apos;m excited to learn about your project and see how we can work together to create something incredible..."
                      className={cn(
                        "resize-none",
                        errors.message && "border-destructive focus-visible:ring-destructive/20"
                      )}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-destructive"
                      >
                        {errors.message}
                      </motion.p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={formStatus === "submitting"}
                    className="w-full h-12 text-lg font-semibold"
                    size="lg"
                  >
                    {formStatus === "submitting" ? (
                      <>
                        <div className="w-5 h-5 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                        Sending your message...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Send Message
                        <span>✨</span>
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}