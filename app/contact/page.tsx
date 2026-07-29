import { ContactForm } from "@/components/sections/contact-form";
import { Retailers } from "@/components/sections/retailers";
import { Sparkles, MapPin, Mail, Phone, Clock } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Concierge & Inquiries | L'Elixir du Coco",
  description:
    "Get in touch with our luxury brand concierge desk for retail stockist partnerships, private reserves, or press features.",
};

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-24 bg-cream-100 min-h-screen space-y-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream-200 text-forest-800 text-xs font-semibold uppercase tracking-widest border border-gold-500/20">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            Atelier Concierge
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-forest-900 font-normal">
            Private Inquiries & <br />
            <span className="italic font-light gold-gradient-text">
              Stockist Relations.
            </span>
          </h1>
          <p className="text-forest-800/80 text-sm sm:text-base leading-relaxed">
            Our concierge desk is at your service. For wholesale inquiries, private collection reservations, or press opportunities, kindly submit your details below.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-cream-50 p-8 rounded-3xl border border-cream-300 shadow-luxury space-y-6">
              <h3 className="font-serif text-2xl text-forest-900">
                Atelier Directory
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-forest-800">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-serif text-forest-900 text-sm">Headquarters & Atelier</strong>
                    <p className="text-forest-600">750 Ocean Drive, Suite 1200<br />Santa Monica, CA 90402</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-serif text-forest-900 text-sm">Electronic Inquiry</strong>
                    <p className="text-forest-600">concierge@lelixirducoco.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-serif text-forest-900 text-sm">Concierge Desk</strong>
                    <p className="text-forest-600">+1 (800) 482-COCO [2626]</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-serif text-forest-900 text-sm">Operating Hours</strong>
                    <p className="text-forest-600">Monday – Friday: 9:00 AM – 6:00 PM PST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Note Card */}
            <div className="bg-forest-900 text-cream-50 p-8 rounded-3xl space-y-3 shadow-luxury">
              <span className="text-gold-400 font-serif text-xs uppercase tracking-widest font-semibold">
                Wholesale Commitment
              </span>
              <h4 className="font-serif text-xl">Boutique & Spa Partners</h4>
              <p className="text-forest-400 text-xs leading-relaxed">
                We accommodate bespoke opening orders and custom display apothecary units for accredited boutique partners.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>

      </div>

      {/* Stockists Section */}
      <Retailers />
    </div>
  );
}
