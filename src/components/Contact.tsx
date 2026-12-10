"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Globe, MapPin, Send, CheckCircle } from "lucide-react";
import MotionWrapper from "./MotionWrapper";

const contactInfo = [
  { icon: Mail, label: "Email Us", value: "info@mskptechnology.com", href: "mailto:info@mskptechnology.com" },
  { icon: Globe, label: "Website", value: "www.mskptechnology.com", href: "https://www.mskptechnology.com" },
  { icon: MapPin, label: "Location", value: "Noida, Uttar Pradesh, India", href: "#" },
];

export default function Contact({ showHeader = true }: { showHeader?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-mskp-gray relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
        <MotionWrapper className="text-center mb-16">
          <span className="text-mskp-orange font-semibold tracking-widest text-sm uppercase">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-mskp-navy mt-3">Contact <span className="text-mskp-orange">Us</span></h2>
          <p className="text-mskp-text-light mt-4 max-w-2xl mx-auto text-lg">Have a project in mind or want to learn more about our services? We&apos;d love to hear from you.</p>
        </MotionWrapper>
        )}
        <div className="grid lg:grid-cols-2 gap-12">
          <MotionWrapper direction="left" delay={0.2}>
            <div className="space-y-6">
              {contactInfo.map((info, i) => (<motion.a key={info.label} href={info.href} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.15 }} whileHover={{ x: 8, boxShadow: "0 12px 40px rgba(10,30,61,0.12)" }} className="flex items-center gap-5 bg-white rounded-2xl p-6 shadow-mskp-card border border-gray-100 transition-all"><div className="w-14 h-14 rounded-2xl bg-mskp-navy flex items-center justify-center shadow-mskp-medium shrink-0"><info.icon className="w-6 h-6 text-mskp-orange" /></div><div><p className="text-mskp-text-light text-sm font-medium">{info.label}</p><p className="text-mskp-navy font-bold text-base mt-0.5">{info.value}</p></div></motion.a>))}
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.6 }} className="bg-mskp-navy rounded-2xl p-8 shadow-mskp-heavy text-white">
                <h3 className="text-xl font-bold mb-3">Let&apos;s Build <span className="text-mskp-orange">Together</span></h3>
                <p className="text-white/70 text-sm leading-relaxed mb-4">Partner with MSKP Technologies for innovative web, mobile, cloud, and AI solutions tailored to your business needs.</p>
                <motion.a href="mailto:info@mskptechnology.com?subject=Project Inquiry - MSKP Technologies" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 bg-mskp-orange text-white px-6 py-3 rounded-full font-semibold shadow-mskp-orange text-sm"><Send className="w-4 h-4" />Start a Project</motion.a>
              </motion.div>
            </div>
          </MotionWrapper>
          <MotionWrapper direction="right" delay={0.3}>
            <motion.form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-mskp-heavy border border-gray-100">
              <h3 className="text-xl font-bold text-mskp-navy mb-6">Send us a Message</h3>
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { name: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
                  { name: "email", label: "Email", type: "email", placeholder: "john@email.com" },
                  { name: "phone", label: "Phone", type: "tel", placeholder: "+91 98765 43210" },
                  { name: "subject", label: "Subject", type: "text", placeholder: "Project Inquiry" },
                ].map((field) => (<div key={field.name}><label className="block text-sm font-medium text-mskp-navy mb-1.5">{field.label}</label><input type={field.type} required={field.name === "name" || field.name === "email"} placeholder={field.placeholder} value={form[field.name as keyof typeof form]} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-mskp-orange focus:ring-2 focus:ring-mskp-orange/20 outline-none transition-all text-sm shadow-mskp-soft" /></div>))}
              </div>
              <div className="mt-5"><label className="block text-sm font-medium text-mskp-navy mb-1.5">Message</label><textarea rows={4} placeholder="Tell us about your project..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-mskp-orange focus:ring-2 focus:ring-mskp-orange/20 outline-none transition-all text-sm resize-none shadow-mskp-soft" /></div>
              <motion.button type="submit" whileHover={{ scale: 1.02, boxShadow: "0 12px 40px rgba(247,143,30,0.4)" }} whileTap={{ scale: 0.97 }} disabled={submitted} className="mt-6 w-full flex items-center justify-center gap-2 bg-mskp-orange text-white py-4 rounded-full font-bold shadow-mskp-orange transition-all disabled:opacity-80">{submitted ? <><CheckCircle className="w-5 h-5" />Message Sent!</> : <><Send className="w-5 h-5" />Send Message</>}</motion.button>
            </motion.form>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
