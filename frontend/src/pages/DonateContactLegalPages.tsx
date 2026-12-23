import { useState, type FormEvent } from "react";
import { MainLayout } from "@/layouts/MainLayout";
import { SEVA_CATEGORIES } from "@/data/sanghaData";
import { submitContactEnquiry } from "@/services/api";

export function DonatePage() {
  const [selectedCategory, setSelectedCategory] = useState(SEVA_CATEGORIES[0].id);

  return (
    <MainLayout>
      <section className="bg-[#010737] pt-36 pb-24 text-[#FCF2D1]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#FCF2D1]/65">
            Seva &amp; Stewardship
          </p>
          <h1 className="mt-4 font-editorial text-5xl sm:text-7xl font-normal">
            Donate &amp; Offerings
          </h1>
          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#FCF2D1]/80">
            Online Razorpay integration is prepared in the backend architecture
            for a later phase. Live payments are not activated at this stage.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SEVA_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`border p-6 text-left cursor-pointer transition-colors ${
                    active
                      ? "border-[#FCF2D1] bg-[#22396E]"
                      : "border-[#FCF2D1]/20 bg-[#0E1C42] hover:border-[#FCF2D1]/50"
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#FCF2D1]/65">
                    {cat.subtitle}
                  </p>
                  <h2 className="mt-2 font-editorial text-3xl font-normal">
                    {cat.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#FCF2D1]/80">
                    {cat.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-8 border border-[#FCF2D1]/25 bg-[#0E1C42] p-7">
            <h3 className="font-editorial text-2xl">
              Payment Gateway Integration Pending Phase 2 Activation
            </h3>
            <p className="mt-2 text-sm text-[#FCF2D1]/80 leading-relaxed">
              No card details or live payment transactions are processed here.
              For official Seva inquiries, please contact{" "}
              <a
                href="mailto:seva@gaudiyasangha.org"
                className="underline text-[#FCF2D1]"
              >
                seva@gaudiyasangha.org
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || message.trim().length < 10) {
      setStatus({
        type: "error",
        text: "Please provide your name, a valid email, and a message (at least 10 characters).",
      });
      return;
    }

    setStatus({ type: "submitting" });
    try {
      const res = await submitContactEnquiry({
        name,
        email,
        phone: phone || undefined,
        subject,
        message,
      });
      setStatus({ type: "success", text: res.message });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Unable to reach the backend API. Ensure the backend server is running on port 5000.",
      });
    }
  };

  return (
    <MainLayout>
      <section className="bg-[#FCF2D1] pt-36 pb-24 text-[#010737]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#22396E]">
              Connect With Us
            </p>
            <h1 className="mt-4 font-editorial text-5xl sm:text-6xl font-normal">
              Contact &amp; Enquiries
            </h1>
            <div className="mt-8 space-y-3 text-sm text-[#0E1C42]/85">
              <p>
                <strong>General:</strong> info@gaudiyasangha.org
              </p>
              <p>
                <strong>Seva:</strong> seva@gaudiyasangha.org
              </p>
              <p>
                <strong>Headquarters:</strong> Sri Chaitanya Math Road, Sri Dham
                Mayapur, Nadia, West Bengal 741313
              </p>
              <p>
                <strong>Phone:</strong> +91 3472 245 218
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#010737]/20 p-7 sm:p-10">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.16em]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full border border-[#010737]/25 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#010737] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.16em]">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full border border-[#010737]/25 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#010737] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.16em]">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full border border-[#010737]/25 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#010737] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.16em]">
                    Enquiry Type
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 w-full border border-[#010737]/25 bg-[#FCF2D1] px-3.5 py-2.5 text-sm focus:border-[#010737] focus:outline-none"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Seva & Prasadam">Seva &amp; Prasadam</option>
                    <option value="Pilgrimage / Visit">Pilgrimage / Visit</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.16em]">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full border border-[#010737]/25 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#010737] focus:outline-none"
                />
              </div>

              {status.type === "error" && (
                <p className="text-xs font-semibold text-[#22396E]">
                  {status.text}
                </p>
              )}
              {status.type === "success" && (
                <p className="text-xs font-semibold text-[#010737]">
                  {status.text}
                </p>
              )}

              <button
                type="submit"
                disabled={status.type === "submitting"}
                className="border border-[#010737] bg-[#010737] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#FCF2D1] hover:bg-[#22396E] cursor-pointer disabled:opacity-50"
              >
                {status.type === "submitting" ? "Sending..." : "Submit Enquiry"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export function PrivacyPolicyPage() {
  return (
    <MainLayout>
      <section className="bg-[#010737] pt-36 pb-24 text-[#FCF2D1]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12 space-y-6">
          <h1 className="font-editorial text-5xl font-normal">Privacy Policy</h1>
          <p className="text-sm leading-relaxed text-[#FCF2D1]/80">
            Information submitted via contact enquiries is used solely to
            respond to pilgrim, Seva, and general requests addressed to
            International Gaudiya Sangha. Official legal policy text is pending
            final review by Sangha trustees.
          </p>
        </div>
      </section>
    </MainLayout>
  );
}

export function TermsPage() {
  return (
    <MainLayout>
      <section className="bg-[#010737] pt-36 pb-24 text-[#FCF2D1]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12 space-y-6">
          <h1 className="font-editorial text-5xl font-normal">Terms of Use</h1>
          <p className="text-sm leading-relaxed text-[#FCF2D1]/80">
            This portal presents verified information for International Gaudiya
            Sangha. Unverified branch, centre, and schedule records remain
            marked pending official confirmation.
          </p>
        </div>
      </section>
    </MainLayout>
  );
}
