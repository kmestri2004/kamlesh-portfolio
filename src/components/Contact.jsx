import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "../data/portfolio";
import {
  AlertIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "./Icons";
import SectionHeader from "./SectionHeader";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const ERROR_MESSAGES = {
  name: "Please enter your name.",
  email: "Enter an email address in the format you@example.com.",
  subject: "Please enter a subject for your message.",
  message: "Please write a brief message.",
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [invalidFields, setInvalidFields] = useState({});
  const [touchedFields, setTouchedFields] = useState({});
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [liveError, setLiveError] = useState("");
  const formRef = useRef(null);
  const announceTimerRef = useRef(null);

  const hasEmail = Boolean(SITE_CONFIG.email && SITE_CONFIG.email.trim());
  const { socials } = SITE_CONFIG;

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) {
        clearTimeout(announceTimerRef.current);
      }
    };
  }, []);

  const queueAnnouncement = (text) => {
    if (announceTimerRef.current) {
      clearTimeout(announceTimerRef.current);
    }
    announceTimerRef.current = setTimeout(() => {
      setLiveError(text);
    }, 350);
  };

  const syncFieldValidity = (input) => {
    const { name } = input;
    const isValid = input.validity.valid;
    setInvalidFields((prev) => ({ ...prev, [name]: !isValid }));

    // Toggle fallback class for browsers lacking native :user-invalid
    if (
      typeof CSS !== "undefined" &&
      CSS.supports &&
      !CSS.supports("selector(:user-invalid)")
    ) {
      input.classList.toggle("user-invalid-fallback", !isValid);
    }

    return isValid;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setStatusMessage("");
    setCopied(false);

    if (touchedFields[name]) {
      syncFieldValidity(event.target);
    }
  };

  const handleBlur = (event) => {
    const input = event.target;
    const { name } = input;
    if (!input.value && !touchedFields[name]) return;

    setTouchedFields((prev) => ({ ...prev, [name]: true }));
    const isValid = syncFieldValidity(input);
    if (!isValid) {
      queueAnnouncement(ERROR_MESSAGES[name] || "Please check this field.");
    } else {
      setLiveError("");
    }
  };

  const buildMessageDraft = () => {
    return [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Subject: ${formData.subject.trim()}`,
      "",
      formData.message.trim(),
    ].join("\n");
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim());
    const body = encodeURIComponent(buildMessageDraft());
    return `mailto:${hasEmail ? SITE_CONFIG.email.trim() : ""}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const controls = Array.from(form.querySelectorAll("input, textarea"));
    let firstInvalid = null;
    const nextTouched = {};
    const nextInvalid = {};

    controls.forEach((control) => {
      const { name } = control;
      nextTouched[name] = true;
      const valid = control.validity.valid;
      nextInvalid[name] = !valid;

      if (
        typeof CSS !== "undefined" &&
        CSS.supports &&
        !CSS.supports("selector(:user-invalid)")
      ) {
        control.classList.toggle("user-invalid-fallback", !valid);
      }

      if (!valid && !firstInvalid) {
        firstInvalid = control;
      }
    });

    setTouchedFields(nextTouched);
    setInvalidFields(nextInvalid);

    if (firstInvalid) {
      firstInvalid.focus();
      setStatusMessage("Please fix the highlighted fields before continuing.");
      return;
    }

    // No backend configured: honest mailto fallback
    const mailtoUrl = buildMailtoHref();
    if (hasEmail) {
      setStatusMessage(
        "Opening your email client with this message pre-filled. No data is stored on a server."
      );
      window.location.href = mailtoUrl;
    } else {
      setStatusMessage(
        "No backend or destination email is configured yet. Opening a pre-filled email draft in your mail app — or use Copy Draft below. Set SITE_CONFIG.email in src/data/portfolio.js to route drafts directly."
      );
      window.location.href = mailtoUrl;
    }
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(buildMessageDraft());
      setCopied(true);
      setStatusMessage("Message draft copied to clipboard.");
    } catch {
      setStatusMessage(
        "Could not access clipboard automatically. Please select and copy your message."
      );
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="border-t border-[#E5E5E5] bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Heading + Direct channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <SectionHeader
              index="08"
              label="Contact"
              heading="Have an idea? Let's build something."
              description="Open to technical conversations, collaboration on Cloud & DevOps projects, or discussions around Computer Science and Robotics education."
            />

            <div className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
              {/* Email row (configurable) */}
              <div className="flex items-center justify-between gap-4 py-5">
                <div className="flex items-center gap-3">
                  <MailIcon className="h-4 w-4 text-[#111111]" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                      Email
                    </p>
                    {hasEmail ? (
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-0.5 block text-sm font-medium text-[#111111] hover:underline"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-[#595959]">
                        Configurable in{" "}
                        <code className="font-mono text-xs text-[#111111]">
                          src/data/portfolio.js
                        </code>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* GitHub row */}
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-[#F7F7F7] hover:px-2"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 text-[#111111]" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                      GitHub
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#111111]">
                      github.com/kmestri2004
                    </p>
                  </div>
                </div>
                <ArrowUpRightIcon className="h-4 w-4 text-[#737373] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
              </a>

              {/* LinkedIn row (configurable) */}
              {socials.linkedin ? (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-[#F7F7F7] hover:px-2"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="h-4 w-4 text-[#111111]" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                        LinkedIn
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#111111]">
                        Connect on LinkedIn
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 text-[#737373] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
                </a>
              ) : (
                <div className="flex items-center gap-3 py-5">
                  <LinkedInIcon className="h-4 w-4 text-[#737373]" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 text-sm text-[#595959]">
                      Configurable profile URL
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right column: Accessible mailto-backed form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-7 sm:p-10">
              <p className="mb-6 border-l-2 border-[#111111] pl-3.5 text-xs leading-5 text-[#595959]">
                This form uses a client-side <code className="font-mono">mailto:</code>{" "}
                fallback — submitting opens a pre-filled draft in your email app rather
                than sending via a backend server.
              </p>

              {/* Single polite live region for deferred field validation updates */}
              <div role="status" aria-live="polite" className="sr-only">
                {liveError}
              </div>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#111111]"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={invalidFields.name ? "true" : "false"}
                      aria-describedby={
                        invalidFields.name ? "contact-name-error" : undefined
                      }
                      placeholder="Your name"
                      className="form-control mt-2 w-full border border-[#E5E5E5] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#737373] transition-colors focus:border-[#111111] focus:outline-none"
                    />
                    <p
                      id="contact-name-error"
                      className="field-error mt-2 items-center gap-1.5 text-xs font-medium text-[#111111]"
                    >
                      <AlertIcon />
                      <span>{ERROR_MESSAGES.name}</span>
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#111111]"
                    >
                      Email *
                    </label>
                    <span
                      id="contact-email-hint"
                      className="mt-1 block text-xs text-[#595959]"
                    >
                      Format: you@example.com
                    </span>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={invalidFields.email ? "true" : "false"}
                      aria-describedby={
                        invalidFields.email
                          ? "contact-email-hint contact-email-error"
                          : "contact-email-hint"
                      }
                      placeholder="you@example.com"
                      className="form-control mt-1.5 w-full border border-[#E5E5E5] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#737373] transition-colors focus:border-[#111111] focus:outline-none"
                    />
                    <p
                      id="contact-email-error"
                      className="field-error mt-2 items-center gap-1.5 text-xs font-medium text-[#111111]"
                    >
                      <AlertIcon />
                      <span>{ERROR_MESSAGES.email}</span>
                    </p>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#111111]"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={invalidFields.subject ? "true" : "false"}
                    aria-describedby={
                      invalidFields.subject ? "contact-subject-error" : undefined
                    }
                    placeholder="Project collaboration, opportunity, or question"
                    className="form-control mt-2 w-full border border-[#E5E5E5] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#737373] transition-colors focus:border-[#111111] focus:outline-none"
                  />
                  <p
                    id="contact-subject-error"
                    className="field-error mt-2 items-center gap-1.5 text-xs font-medium text-[#111111]"
                  >
                    <AlertIcon />
                    <span>{ERROR_MESSAGES.subject}</span>
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#111111]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={invalidFields.message ? "true" : "false"}
                    aria-describedby={
                      invalidFields.message ? "contact-message-error" : undefined
                    }
                    placeholder="Tell me a little about what you'd like to discuss..."
                    className="form-control mt-2 w-full resize-y border border-[#E5E5E5] bg-white px-4 py-3 text-sm leading-6 text-[#111111] placeholder:text-[#737373] transition-colors focus:border-[#111111] focus:outline-none"
                  />
                  <p
                    id="contact-message-error"
                    className="field-error mt-2 items-center gap-1.5 text-xs font-medium text-[#111111]"
                  >
                    <AlertIcon />
                    <span>{ERROR_MESSAGES.message}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 bg-[#111111] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                  >
                    <MailIcon className="h-4 w-4" />
                    <span>Open Email Draft</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    disabled={
                      !formData.name && !formData.email && !formData.subject && !formData.message
                    }
                    className="inline-flex cursor-pointer items-center gap-2 border border-[#111111] bg-white px-5 py-3.5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-4 w-4" />
                        <span>Draft Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-4 w-4" />
                        <span>Copy Draft</span>
                      </>
                    )}
                  </button>
                </div>

                {statusMessage && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="border border-[#111111] bg-white px-4 py-3 text-xs leading-5 text-[#111111]"
                  >
                    {statusMessage}
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
