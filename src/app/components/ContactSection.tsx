import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Leaf } from "lucide-react";
import { TranslationDict } from "../utils/translations";

interface ContactSectionProps {
  t: TranslationDict;
}

export function ContactSection({ t }: ContactSectionProps) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Persist enquiry in simulated localStorage database
    const saved = localStorage.getItem("suaadi_enquiries");
    const currentEnquiries = saved ? JSON.parse(saved) : [];
    
    const newEnquiry = {
      ...form,
      date: new Date().toISOString().replace("T", " ").substring(0, 19),
    };
    
    const updated = [newEnquiry, ...currentEnquiries];
    localStorage.setItem("suaadi_enquiries", JSON.stringify(updated));
    
    // Dispatch a custom event to notify components like the Admin Dashboard
    window.dispatchEvent(new CustomEvent("suaadi_enquiry_submitted"));

    setSent(true);
    setTimeout(() => setSent(false), 4500);
    setForm({ firstName: "", lastName: "", email: "", subject: "", message: "" });
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.7)",
    border: "1px solid rgba(79,125,27,0.18)",
    borderRadius: "12px",
    padding: "12px 16px",
    fontFamily: "'Inter', sans-serif",
    fontSize: "14px",
    color: "#333",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  const contactCards = [
    {
      icon: <MapPin size={20} />,
      title: t.contact.visitUs,
      content: (
        <>
          {t.contact.addressLines.map((line) => (
            <div key={line} style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#666" }}>
              {line}
            </div>
          ))}
        </>
      ),
    },
    {
      icon: <Phone size={20} />,
      title: t.contact.callUs,
      content: (
        <a
          href="tel:+918108005539"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "12px",
            color: "#4F7D1B",
            fontWeight: 500,
            textDecoration: "none",
            transition: "color 0.2s",
          }}
          className="hover:underline hover:text-[#2E5B1C]"
        >
          +91 81080 05539
        </a>
      ),
    },
    {
      icon: <Mail size={20} />,
      title: t.contact.emailUs,
      content: (
        <a
          href="mailto:adityaherbaldelights@gmail.com"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "12px",
            color: "#4F7D1B",
            fontWeight: 500,
            textDecoration: "none",
            wordBreak: "break-all",
            transition: "color 0.2s",
          }}
          className="hover:underline hover:text-[#2E5B1C]"
        >
          adityaherbaldelights@gmail.com
        </a>
      ),
    },
    {
      icon: <Clock size={20} />,
      title: t.contact.businessHours,
      content: (
        <>
          {t.contact.hoursLines.map((line) => (
            <div key={line} style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#666" }}>
              {line}
            </div>
          ))}
        </>
      ),
    },
  ];

  return (
    <section
      id="contact"
      style={{ background: "#FFF8F0", padding: "100px 0", position: "relative", overflow: "hidden" }}
    >
      {/* Decorative leaf backgrounds */}
      <div className="absolute top-10 right-[-5%] opacity-[0.03] text-[#4F7D1B] pointer-events-none rotate-[35deg] hidden md:block">
        <Leaf size={220} strokeWidth={0.5} />
      </div>
      <div className="absolute bottom-10 left-[-5%] opacity-[0.03] text-[#4F7D1B] pointer-events-none rotate-[-20deg] hidden md:block">
        <Leaf size={200} strokeWidth={0.5} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              color: "#C8A96A",
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}
          >
            {t.contact.tagline}
          </p>
          <h2
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 44px)",
              color: "#2E5B1C",
              marginBottom: "8px",
            }}
          >
            {t.contact.title}
          </h2>
          <div className="flex items-center justify-center gap-1.5 mb-6 text-[#4F7D1B]/30">
            <div className="h-[1px] w-12 bg-current" />
            <Leaf size={16} className="text-[#C8A96A]" />
            <div className="h-[1px] w-12 bg-current" />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — Map + Contact Info */}
          <div>
            {/* Map placeholder */}
            <div
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                height: "280px",
                background: "linear-gradient(135deg, #FFF8F0, #FFFcf7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "32px",
                border: "1px solid rgba(79,125,27,0.12)",
                position: "relative",
              }}
            >
              <div style={{ textAlign: "center", zIndex: 2 }}>
                <div style={{ display: "flex", justifyContent: "center", color: "#4F7D1B", marginBottom: "14px" }}>
                  <MapPin size={48} strokeWidth={1.5} />
                </div>
                <div
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    fontSize: "16px",
                    color: "#2E5B1C",
                    marginBottom: "4px",
                  }}
                >
                  {t.lang === "mr" ? "सुआदि हर्बल डिलाइट्स" : "SuAadi Herbal Delights"}
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#666" }}>
                  {t.lang === "mr" ? "महाराष्ट्र, भारत" : "Maharashtra, India"}
                </div>
              </div>
              
              {/* Premium Google Map Mockup Background */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `linear-gradient(rgba(79,125,27,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(79,125,27,0.05) 1px, transparent 1px)`,
                  backgroundSize: "30px 30px",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "30%",
                  left: "20%",
                  width: "120px",
                  height: "8px",
                  borderRadius: "4px",
                  background: "rgba(79,125,27,0.1)",
                  transform: "rotate(-15deg)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "30%",
                  right: "15%",
                  width: "180px",
                  height: "8px",
                  borderRadius: "4px",
                  background: "rgba(79,125,27,0.1)",
                  transform: "rotate(35deg)",
                }}
              />
            </div>

            {/* Contact info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactCards.map((info, i) => (
                <div
                  key={i}
                  style={{
                    background: "#fff",
                    borderRadius: "16px",
                    padding: "20px",
                    border: "1px solid rgba(79,125,27,0.1)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.03)",
                    display: "flex",
                    gap: "14px",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      background: "rgba(79,125,27,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#4F7D1B",
                      flexShrink: 0,
                    }}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 600,
                        fontSize: "13px",
                        color: "#2E5B1C",
                        marginBottom: "4px",
                      }}
                    >
                      {info.title}
                    </div>
                    {info.content}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Contact Form */}
          <div>
            <div
              style={{
                background: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(79,125,27,0.12)",
                borderRadius: "24px",
                padding: "40px 36px",
                boxShadow: "0 8px 40px rgba(79,125,27,0.06)",
              }}
            >
              {sent ? (
                <div className="text-center py-12">
                  <CheckCircle size={56} color="#4F7D1B" style={{ margin: "0 auto 16px" }} />
                  <div
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 700,
                      fontSize: "22px",
                      color: "#2E5B1C",
                      marginBottom: "8px",
                    }}
                  >
                    {t.contact.success}
                  </div>
                  <p style={{ fontFamily: "'Inter', sans-serif", color: "#666" }}>
                    {t.contact.successSub}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 700,
                      fontSize: "22px",
                      color: "#2E5B1C",
                      marginBottom: "24px",
                    }}
                  >
                    {t.contact.formTitle}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 600, color: "#444", display: "block", marginBottom: "6px" }}>
                        {t.contact.firstName}
                      </label>
                      <input
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        placeholder={t.lang === "mr" ? "प्रिया" : "Priya"}
                        required
                        style={inputStyle}
                        onFocus={(e) => { e.target.style.borderColor = "#4F7D1B"; e.target.style.boxShadow = "0 0 0 3px rgba(79,125,27,0.1)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "rgba(79,125,27,0.18)"; e.target.style.boxShadow = "none"; }}
                      />
                    </div>
                    <div>
                      <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 600, color: "#444", display: "block", marginBottom: "6px" }}>
                        {t.contact.lastName}
                      </label>
                      <input
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        placeholder={t.lang === "mr" ? "शर्मा" : "Sharma"}
                        required
                        style={inputStyle}
                        onFocus={(e) => { e.target.style.borderColor = "#4F7D1B"; e.target.style.boxShadow = "0 0 0 3px rgba(79,125,27,0.1)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "rgba(79,125,27,0.18)"; e.target.style.boxShadow = "none"; }}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 600, color: "#444", display: "block", marginBottom: "6px" }}>
                      {t.contact.email}
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="priya@example.com"
                      required
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = "#4F7D1B"; e.target.style.boxShadow = "0 0 0 3px rgba(79,125,27,0.1)"; }}
                      onBlur={(e) => { e.target.style.borderColor = "rgba(79,125,27,0.18)"; e.target.style.boxShadow = "none"; }}
                    />
                  </div>

                  <div className="mb-4">
                    <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 600, color: "#444", display: "block", marginBottom: "6px" }}>
                      {t.contact.subject}
                    </label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder={t.lang === "mr" ? "उत्पादन चौकशी" : "Product enquiry"}
                      required
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = "#4F7D1B"; e.target.style.boxShadow = "0 0 0 3px rgba(79,125,27,0.1)"; }}
                      onBlur={(e) => { e.target.style.borderColor = "rgba(79,125,27,0.18)"; e.target.style.boxShadow = "none"; }}
                    />
                  </div>

                  <div className="mb-6">
                    <label style={{ fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 600, color: "#444", display: "block", marginBottom: "6px" }}>
                      {t.contact.message}
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t.lang === "mr" ? "तुमचा संदेश येथे लिहा..." : "Write your message here..."}
                      required
                      rows={5}
                      style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={(e) => { e.target.style.borderColor = "#4F7D1B"; e.target.style.boxShadow = "0 0 0 3px rgba(79,125,27,0.1)"; }}
                      onBlur={(e) => { e.target.style.borderColor = "rgba(79,125,27,0.18)"; e.target.style.boxShadow = "none"; }}
                    />
                  </div>

                  <button
                    type="submit"
                    style={{
                      width: "100%",
                      background: "linear-gradient(135deg, #4F7D1B, #2E5B1C)",
                      color: "#fff",
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: "15px",
                      fontWeight: 600,
                      padding: "14px",
                      borderRadius: "12px",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      boxShadow: "0 4px 20px rgba(79,125,27,0.25)",
                      transition: "opacity 0.2s, transform 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = "0.95";
                      e.currentTarget.style.transform = "translateY(-1px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = "1";
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    <Send size={18} /> {t.contact.send}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
