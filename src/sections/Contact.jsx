import { motion } from "framer-motion";
import Title from "../components/Title";
import { SiGithub, SiLinkedin, SiGmail } from "react-icons/si";
import { ArrowUpRight, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import emailjs from "emailjs-com";
import { card, btnPrimary, fadeUp } from "../ui";

const links = [
  {
    label: "LinkedIn",
    value: "Mark Joseph Abaño",
    href: "https://www.linkedin.com/in/markabaño",
    icon: SiLinkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "markabano",
    href: "https://github.com/markabano",
    icon: SiGithub,
    external: true,
  },
  {
    label: "Email",
    value: "markabanomain@gmail.com",
    href: "mailto:markabanomain@gmail.com",
    icon: SiGmail,
    external: false,
  },
];

const input =
  "w-full rounded-2xl border border-white/15 bg-black/20 px-4 py-2.5 text-gray-100 placeholder:text-gray-500 outline-none transition focus:border-orange-400/60 focus:ring-2 focus:ring-orange-400/30";

const emptyForm = { name: "", email: "", message: "", website: "" };

function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const sending = status.type === "sending";

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setFormData((currData) => ({ ...currData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot: real people never see or fill the "website" field, bots do
    if (formData.website) {
      setStatus({ type: "success", message: "Message sent successfully!" });
      setFormData(emptyForm);
      return;
    }

    setStatus({ type: "sending", message: "Sending..." });

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          // kept so your current EmailJS template ({{subject}}) still works
          subject: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus({ type: "success", message: "Message sent successfully!" });
      setFormData(emptyForm);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus({ type: "error", message: "Failed to send. Try again." });
    }
  };

  const statusColor = {
    success: "text-green-300",
    error: "text-red-300",
    sending: "text-gray-400",
  }[status.type];

  return (
    <motion.section
      id="contact"
      className="flex w-full flex-col items-center gap-3 px-2 mb-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      viewport={{ once: true }}
    >
      <Title
        name={"Get in Touch"}
        sub={"Have a project, a role, or a process that needs automating?"}
      />

      <div className="grid w-full max-w-7xl grid-cols-1 gap-3 md:grid-cols-2">
        {/* Contact Links */}
        <motion.div {...fadeUp(0.1)} className={card}>
          <h2 className="text-2xl md:text-3xl font-semibold text-white">
            Connect with me
          </h2>
          <p className="mt-1 text-sm text-gray-400">Find me on any of these.</p>

          <div className="mt-5 flex flex-col gap-3">
            {links.map(({ label, value, href, icon: Icon, external }) => (
              <motion.a
                key={label}
                href={href}
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 transition-colors hover:border-orange-400/40 hover:bg-white/10"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-400/15 text-xl text-orange-300">
                  <Icon />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wide text-gray-400">
                    {label}
                  </p>
                  <p className="truncate text-gray-100">{value}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-gray-500 transition-colors group-hover:text-orange-300" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div {...fadeUp(0.2)} className={card}>
          <h2 className="text-2xl md:text-3xl font-semibold text-white">
            Send a Message
          </h2>
          <p className="mt-1 text-sm text-gray-400">
            Want my CV? Mention it in your message and I'll send it over.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm text-gray-300">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Juan Dela Cruz"
                  autoComplete="name"
                  className={input}
                  onChange={handleChange}
                  value={formData.name}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="your.email@example.com"
                  autoComplete="email"
                  className={input}
                  onChange={handleChange}
                  value={formData.email}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-sm text-gray-300">
                Message
              </label>
              <textarea
                name="message"
                id="message"
                placeholder="Tell me about your project, role, or inquiry..."
                className={`${input} resize-none`}
                rows={5}
                onChange={handleChange}
                value={formData.message}
                required
              />
            </div>

            {/* Honeypot field, hidden from people */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              onChange={handleChange}
              value={formData.website}
            />

            <motion.button
              type="submit"
              disabled={sending}
              whileHover={sending ? {} : { scale: 1.02 }}
              whileTap={sending ? {} : { scale: 0.98 }}
              className={`${btnPrimary} h-11 w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-60`}
            >
              {sending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </motion.button>
          </form>

          {status.message && !sending && (
            <p className={`mt-3 text-sm ${statusColor}`} role="status">
              {status.message}
            </p>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Contact;
