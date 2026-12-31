
"use client";

import { useState, FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
//   Instagram,
  MessageCircle,
} from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(form.subject || "JENZI Enquiry");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href = `mailto:hello@jenzi.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#FAF6F1] px-5 py-16 text-[#38231e] sm:px-10 lg:px-16">

      {/* Heading */}
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#A37B58]">
          We'd Love To Hear From You
        </p>

        <h1 className="font-serif text-4xl font-semibold sm:text-5xl md:text-6xl">
          Get In <span className="italic text-[#8B5260]">Touch</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#927c71]">
          Whether you have a question about our collection, need styling
          assistance, or simply want to say hello, we're here for you.
        </p>
      </div>

      {/* Main Content */}
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-[#E9DDD1] bg-white shadow-[0_20px_60px_rgba(70,43,32,0.07)] lg:grid-cols-5">

        {/* Left Information */}
        <div className="relative overflow-hidden bg-[#873B50] p-8 text-white sm:p-11 lg:col-span-2">

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative z-10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D6B89C]">
              JENZI Collection
            </p>

            <h2 className="mt-6 font-serif text-3xl leading-snug">
              Let's make your
              <br />
              moments beautiful.
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/60">
              Our team would be delighted to assist you with your
              shopping experience.
            </p>

            <div className="mt-12 space-y-7">

              <div className="flex items-start gap-4">
                <div className="rounded-full bg-white/10 p-3">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-white/50">Email Us</p>
                  <p className="mt-1 text-sm">hello@jenzi.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-full bg-white/10 p-3">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-white/50">Call Us</p>
                  <p className="mt-1 text-sm">+91 XXXXX XXXXX</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-full bg-white/10 p-3">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-white/50">Our Location</p>
                  <p className="mt-1 text-sm">India</p>
                </div>
              </div>

            </div>

            <div className="mt-14 flex items-center gap-4">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="rounded-full border border-white/20 p-3 transition hover:bg-white/10"
              >
                {/* <Instagram size={17} /> */}
              </a>

              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="rounded-full border border-white/20 p-3 transition hover:bg-white/10"
              >
                <MessageCircle size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="p-7 sm:p-11 lg:col-span-3">

          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A37B58]">
            Contact Form
          </p>

          <h2 className="mt-3 font-serif text-3xl">
            Send us a message
          </h2>

          <form onSubmit={handleSubmit} className="mt-9 space-y-6">

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Your Name
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full border-b border-[#DED1C5] bg-transparent py-3 text-sm outline-none placeholder:text-[#B6A69A] focus:border-[#6E1730]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="Enter your email"
                  className="w-full border-b border-[#DED1C5] bg-transparent py-3 text-sm outline-none placeholder:text-[#B6A69A] focus:border-[#6E1730]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold">
                Subject
              </label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
                placeholder="How can we help?"
                className="w-full border-b border-[#DED1C5] bg-transparent py-3 text-sm outline-none placeholder:text-[#B6A69A] focus:border-[#6E1730]"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold">
                Your Message
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Write your message here..."
                className="w-full resize-none border-b border-[#DED1C5] bg-transparent py-3 text-sm outline-none placeholder:text-[#B6A69A] focus:border-[#6E1730]"
              />
            </div>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-lg bg-[#6E1730] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-[#38231e] sm:w-auto"
            >
              Send Message
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

            {submitted && (
              <p className="text-xs text-[#6E1730]">
                Your email application has been opened. Please send the
                prepared message to complete your enquiry.
              </p>
            )}

          </form>
        </div>
      </div>

      <p className="mt-10 text-center text-xs tracking-wide text-[#A38F82]">
        JENZI — Elegance in Every Detail.
      </p>

    </main>
  );
}
