"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { inquirySchema, InquiryInput } from "@/lib/validations";
import { submitInquiry } from "@/app/actions/inquiry";
import { Send, CheckCircle2, AlertCircle, Sparkles, Mail, User, MessageSquare, Tag } from "lucide-react";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverStatus, setServerStatus] = useState<{
    success?: boolean;
    message?: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "Boutique Retail & General Concierge",
      message: "",
    },
  });

  const onSubmit = async (data: InquiryInput) => {
    setIsSubmitting(true);
    setServerStatus(null);

    try {
      const response = await submitInquiry(data);
      if (response.success) {
        setServerStatus({
          success: true,
          message: response.message,
        });
        reset();
      } else {
        setServerStatus({
          success: false,
          message: response.message || "Failed to send inquiry. Please try again.",
        });
      }
    } catch (err) {
      setServerStatus({
        success: false,
        message: "An unexpected network error occurred.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-cream-50 rounded-3xl p-8 sm:p-12 border border-cream-300 shadow-luxury space-y-8">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-600">
          <Sparkles className="w-3.5 h-3.5" /> Concierge Desk
        </div>
        <h3 className="font-serif text-3xl text-forest-900 font-normal">
          Send Us a Private Message
        </h3>
        <p className="text-forest-700 text-xs sm:text-sm leading-relaxed">
          Whether inquiring about small-batch reserve availability, boutique wholesale stockist opportunities, or press features, our concierge team is delighted to assist.
        </p>
      </div>

      {serverStatus && (
        <div
          className={`p-4 rounded-2xl flex items-start gap-3 text-xs sm:text-sm border ${
            serverStatus.success
              ? "bg-forest-50 border-forest-500/30 text-forest-900"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          {serverStatus.success ? (
            <CheckCircle2 className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          )}
          <span>{serverStatus.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name & Email Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider font-semibold text-forest-900 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-gold-600" /> Full Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Eleanor Vance"
              {...register("name")}
              className="w-full bg-cream-100 border border-cream-300 rounded-xl px-4 py-3 text-sm text-forest-900 placeholder-forest-400 focus:outline-none focus:border-gold-500 transition-colors"
            />
            {errors.name && (
              <p className="text-[11px] text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider font-semibold text-forest-900 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-gold-600" /> Email Address *
            </label>
            <input
              type="email"
              placeholder="e.g. eleanor@maison.com"
              {...register("email")}
              className="w-full bg-cream-100 border border-cream-300 rounded-xl px-4 py-3 text-sm text-forest-900 placeholder-forest-400 focus:outline-none focus:border-gold-500 transition-colors"
            />
            {errors.email && (
              <p className="text-[11px] text-red-600">{errors.email.message}</p>
            )}
          </div>
        </div>

        {/* Subject */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider font-semibold text-forest-900 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-gold-600" /> Subject / Inquiry Type
          </label>
          <select
            {...register("subject")}
            className="w-full bg-cream-100 border border-cream-300 rounded-xl px-4 py-3 text-sm text-forest-900 focus:outline-none focus:border-gold-500 transition-colors"
          >
            <option value="Boutique Retail & Wholesale Inquiry">
              Boutique Retail & Wholesale Inquiry
            </option>
            <option value="Reserve Harvest Availability">
              Reserve Harvest Availability
            </option>
            <option value="Press & Media Relations">
              Press & Media Relations
            </option>
            <option value="General Concierge Question">
              General Concierge Question
            </option>
          </select>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider font-semibold text-forest-900 flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-gold-600" /> Message *
          </label>
          <textarea
            rows={5}
            placeholder="Describe your inquiry or store details..."
            {...register("message")}
            className="w-full bg-cream-100 border border-cream-300 rounded-xl p-4 text-sm text-forest-900 placeholder-forest-400 focus:outline-none focus:border-gold-500 transition-colors resize-none"
          />
          {errors.message && (
            <p className="text-[11px] text-red-600">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 rounded-full bg-forest-500 hover:bg-forest-800 disabled:opacity-50 text-cream-50 font-semibold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 group"
        >
          {isSubmitting ? (
            <span>Transmitting Inquiry...</span>
          ) : (
            <>
              <span>Transmit Message</span>
              <Send className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
