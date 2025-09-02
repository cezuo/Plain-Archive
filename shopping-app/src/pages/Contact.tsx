import { useState } from "react";

type ContactFormData = {
  firstName: string;
  lastName: string;
  email: string;
  orderNumber: string;
  subject: string;
  message: string;
  honey?: string; // spam honeypot
};

function nowNYC() {
  const now = new Date();
  return (
    now
      .toLocaleString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "America/New_York",
      })
      .replace(",", "") + " NYC"
  );
}

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    orderNumber: "",
    subject: "",
    message: "",
    honey: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honey) return; // bot
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 800)); // simulate
    alert("Thank you for your message. We'll get back to you within 24 hours.");
    setFormData({ firstName: "", lastName: "", email: "", orderNumber: "", subject: "", message: "", honey: "" });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-white font-brand">
      {/* header (optional timestamp like the reference) */}
      <header className="pt-20 pb-6 text-center">
  <img
    src="/images/PlainLogo.png"   // make sure file is in public/images/
    alt="Plain"
    className="mx-auto h-40 w-auto md:h-42 select-none object-contain
               transform -rotate-6 origin-left"  // slight tilt + pivot from pin head
    draggable={false}
  />
  <div className="mt-3 font-mono text-sm text-gray-600">{nowNYC()}</div>
</header>


      <main className="mx-auto max-w-[900px] px-5 pb-24">
        <h1 className="mb-6 text-left text-[12px] font-mono font-normal text-black tracking-tight">
  Contact Plain Archive
</h1>

        <form onSubmit={onSubmit} className="space-y-4">
          {/* Honeypot */}
          <input type="text" name="honey" value={formData.honey} onChange={onChange} className="hidden" tabIndex={-1} />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              className="field"
              name="firstName"
              placeholder="first name"
              value={formData.firstName}
              onChange={onChange}
              required
              autoComplete="given-name"
            />
            <input
              className="field"
              name="lastName"
              placeholder="last name"
              value={formData.lastName}
              onChange={onChange}
              required
              autoComplete="family-name"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              className="field"
              type="email"
              name="email"
              placeholder="your email"
              value={formData.email}
              onChange={onChange}
              required
              autoComplete="email"
            />
            <input
              className="field"
              name="orderNumber"
              placeholder="order number"
              value={formData.orderNumber}
              onChange={onChange}
              inputMode="numeric"
              autoComplete="off"
            />
          </div>

          <select
            className="select"
            name="subject"
            value={formData.subject}
            onChange={onChange}
            required
          >
            <option value="">online order status requests</option>
            <option value="order-status">Order Status</option>
            <option value="shipping-inquiry">Shipping Inquiry</option>
            <option value="return-request">Return Request</option>
            <option value="product-question">Product Question</option>
            <option value="other">Other</option>
          </select>

          <textarea
            className="textarea"
            name="message"
            placeholder="message"
            rows={8}
            value={formData.message}
            onChange={onChange}
            required
          />

          <button type="submit" disabled={isSubmitting} className="btn-red">
            {isSubmitting ? "sending..." : "send"}
          </button>
        </form>
      </main>
    </div>
  );
}
