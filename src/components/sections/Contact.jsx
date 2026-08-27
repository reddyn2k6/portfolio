import React, { useState } from "react";
import { Mail, MapPin, Send, Check, Copy, Clock, Code2, ArrowUpRight, MessageSquare } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Toast } from "../ui/Toast";
import { useClipboard } from "../../hooks/useClipboard";
import { profile } from "../../data/profile";
import { socials } from "../../data/socials";

export function Contact() {
  const { copied, copy } = useClipboard();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    // Create mailto link
    const subject = encodeURIComponent(formData.subject || `Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoUrl;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }, 500);
  };

  return (
    <SectionWrapper id="contact" withDivider>
      <SectionHeading
        kicker="11 // GET IN TOUCH"
        title="Let's Build Something Exceptional"
        subtitle="Open to full-time engineering roles, AI agent architecture consulting, and high-impact technical collaborations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="bg-[#111422]/90 border-slate-800/80 p-6 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">
                Direct Contact & Availability
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Whether you have an engineering role opening, a project discussion, or an AI research idea, feel free to reach out directly.
              </p>
            </div>

            {/* Email copy block */}
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
              <span className="text-[11px] font-mono uppercase text-slate-400 block">
                Primary Email
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-mono text-slate-200 truncate">
                  {profile.email}
                </span>
                <button
                  onClick={() => copy(profile.email)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-400" />
                  )}
                </button>
              </div>
            </div>

            {/* Status & Location Info */}
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-sky-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Location</span>
                  <span className="font-medium text-slate-200">{profile.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Response Time</span>
                  <span className="font-medium text-slate-200">Usually within 24 hours</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-slate-800/80">
              <span className="text-[11px] font-mono uppercase text-slate-400 block mb-3">
                Engineering Profiles
              </span>
              <div className="flex flex-wrap gap-2">
                <Button
                  href={socials.github}
                  target="_blank"
                  variant="outline"
                  size="sm"
                  iconLeft="Github"
                >
                  GitHub
                </Button>
                <Button
                  href={socials.linkedin}
                  target="_blank"
                  variant="outline"
                  size="sm"
                  iconLeft="Linkedin"
                >
                  LinkedIn
                </Button>
                <Button
                  href={socials.leetcode}
                  target="_blank"
                  variant="outline"
                  size="sm"
                  iconLeft="Code2"
                >
                  LeetCode
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7">
          <Card className="bg-[#111422]/90 border-slate-800/80 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-100 mb-1 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-sky-400" />
              Send a Direct Message
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Fill out the form below and I'll receive your note directly.
            </p>

            {error && (
              <div className="mb-5 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium">
                {error}
              </div>
            )}

            {submitted && (
              <div className="mb-5 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium flex items-center gap-2">
                <Check className="w-4 h-4" />
                Thank you! Your message has been recorded. I will get back to you shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                    Your Name <span className="text-sky-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Rivera"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 placeholder:text-slate-600 text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                    Your Email <span className="text-sky-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 placeholder:text-slate-600 text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  Subject / Topic
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Software Engineer Role / AI Agent Collaboration"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 placeholder:text-slate-600 text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  Message <span className="text-sky-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share details about the role, technical challenge, or opportunity..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 placeholder:text-slate-600 text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors resize-y"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto"
                  iconRight="Send"
                >
                  {isSubmitting ? "Transmitting Message..." : "Send Message"}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>

      <Toast
        show={copied}
        message="Email copied to clipboard!"
      />
    </SectionWrapper>
  );
}
