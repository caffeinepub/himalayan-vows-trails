import { CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { type BudgetRange, EventType } from "../backend";
import { useActor } from "../hooks/useActor";

const BUDGET_OPTIONS = [
  {
    label: "Under ₹5 Lakhs",
    value: "under5",
    range: { min: BigInt(0), max: BigInt(500000) },
  },
  {
    label: "₹5–10 Lakhs",
    value: "5to10",
    range: { min: BigInt(500000), max: BigInt(1000000) },
  },
  {
    label: "₹10–20 Lakhs",
    value: "10to20",
    range: { min: BigInt(1000000), max: BigInt(2000000) },
  },
  {
    label: "₹20 Lakhs+",
    value: "20plus",
    range: { min: BigInt(2000000), max: BigInt(99999999) },
  },
];

const EVENT_OPTIONS = [
  { label: "Destination Wedding", value: EventType.wedding },
  { label: "Group Tour", value: EventType.groupTour },
  { label: "Corporate Event", value: EventType.corporate },
  { label: "Other", value: EventType.other },
];

interface InquiryFormProps {
  title?: string;
  subtitle?: string;
  darkBg?: boolean;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      role="img"
      aria-label="WhatsApp"
    >
      <title>WhatsApp</title>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function InquiryForm({
  title = "Send Us an Inquiry",
  subtitle = "Fill in your details and we'll get back to you within 24 hours.",
  darkBg = false,
}: InquiryFormProps) {
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    city: "",
    phone: "",
    email: "",
    budget: "",
    eventType: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.budget || !form.eventType) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      const budgetOpt = BUDGET_OPTIONS.find((b) => b.value === form.budget);
      const budget: BudgetRange = budgetOpt
        ? budgetOpt.range
        : { min: BigInt(0), max: BigInt(0) };
      const eventType = form.eventType as EventType;

      if (actor) {
        await actor.submitInquiry(
          form.name,
          form.city,
          budget,
          eventType,
          form.phone,
          form.email,
          form.message,
        );
      }
      setSubmitted(true);
      toast.success("Inquiry submitted! We'll contact you shortly.");
    } catch {
      toast.error(
        "Submission failed. Please try again or WhatsApp us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
    darkBg
      ? "bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-gold focus:ring-gold/20"
      : "bg-white border-border text-foreground placeholder:text-muted-foreground/60 focus:border-gold focus:ring-gold/20"
  }`;

  const labelClass = `block text-sm font-medium mb-1.5 ${
    darkBg ? "text-white/80" : "text-foreground/80"
  }`;

  if (submitted) {
    return (
      <div
        className={`rounded-2xl p-8 text-center ${
          darkBg
            ? "bg-white/10 border border-white/20"
            : "bg-white border border-border shadow-card"
        }`}
        data-ocid="inquiry.success_state"
      >
        <CheckCircle className="w-14 h-14 text-gold mx-auto mb-4" />
        <h3
          className={`font-serif text-2xl font-bold mb-2 ${
            darkBg ? "text-white" : "text-foreground"
          }`}
        >
          Thank You!
        </h3>
        <p
          className={`text-sm ${
            darkBg ? "text-white/70" : "text-muted-foreground"
          }`}
        >
          Your inquiry has been received. Our team will reach out within 24
          hours.
        </p>
        <a
          href="https://wa.me/918630016133"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          <WhatsAppIcon className="w-5 h-5" />
          Chat on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl p-6 sm:p-8 ${
        darkBg
          ? "bg-white/5 border border-white/10"
          : "bg-white border border-border shadow-card"
      }`}
      data-ocid="inquiry.dialog"
    >
      <div className="mb-6">
        <h3
          className={`font-serif text-2xl font-bold mb-2 ${
            darkBg ? "text-white" : "text-foreground"
          }`}
        >
          {title}
        </h3>
        <p
          className={`text-sm ${
            darkBg ? "text-white/60" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass} htmlFor="inq-name">
              Full Name *
            </label>
            <input
              id="inq-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              required
              className={inputClass}
              data-ocid="inquiry.input"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="inq-city">
              City
            </label>
            <input
              id="inq-city"
              name="city"
              type="text"
              value={form.city}
              onChange={handleChange}
              placeholder="Delhi / Mumbai / Bangalore"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass} htmlFor="inq-phone">
              Phone Number *
            </label>
            <input
              id="inq-phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 XXXXX XXXXX"
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="inq-email">
              Email
            </label>
            <input
              id="inq-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@email.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass} htmlFor="inq-budget">
              Budget Range *
            </label>
            <select
              id="inq-budget"
              name="budget"
              value={form.budget}
              onChange={handleChange}
              required
              className={inputClass}
              data-ocid="inquiry.select"
            >
              <option value="">Select budget</option>
              {BUDGET_OPTIONS.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="inq-event">
              Event Type *
            </label>
            <select
              id="inq-event"
              name="eventType"
              value={form.eventType}
              onChange={handleChange}
              required
              className={inputClass}
              data-ocid="inquiry.select"
            >
              <option value="">Select event type</option>
              {EVENT_OPTIONS.map((e) => (
                <option key={e.value} value={e.value}>
                  {e.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="inq-message">
            Message
          </label>
          <textarea
            id="inq-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            placeholder="Tell us about your event, dates, guest count, and any special requirements..."
            className={inputClass}
            data-ocid="inquiry.textarea"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 rounded-xl bg-gold text-white font-semibold text-sm hover:bg-gold-dark transition-colors disabled:opacity-60 flex items-center justify-center gap-2 shadow-gold"
          data-ocid="inquiry.submit_button"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending Inquiry...
            </>
          ) : (
            "Send Inquiry"
          )}
        </button>
      </form>
    </div>
  );
}
