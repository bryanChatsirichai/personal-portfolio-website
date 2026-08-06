"use client";

import { useState, type FormEvent } from "react";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import revealStyles from "@/components/ScrollReveal/ScrollReveal.module.scss";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { ContactInfo } from "@/types/portfolio";
import styles from "./Contact.module.scss";

interface ContactProps {
  contact: ContactInfo;
}

export function Contact({ contact }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="contact-heading"
    >
      <div className={styles.inner}>
        <ScrollReveal className={revealStyles.reveal}>
          <SectionHeading
            id="contact-heading"
            label="05 — Contact"
            title="Get in touch"
          />
        </ScrollReveal>

        <div className={styles.grid}>
          <ScrollReveal className={revealStyles.reveal} delay={80}>
            <div className={styles.info}>
              <p className={styles.lead}>
                Open to interesting problems, collaborations, and conversations
                about engineering craft.
              </p>

              <button
                type="button"
                className={styles.emailButton}
                onClick={handleCopyEmail}
              >
                <span className={styles.emailLabel}>Email</span>
                <span className={styles.emailValue}>{contact.email}</span>
                <span className={styles.copyHint}>
                  {copied ? "Copied!" : "Click to copy"}
                </span>
              </button>

              <div className={styles.socials}>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  GitHub
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  LinkedIn
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className={revealStyles.reveal} delay={160}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, name: e.target.value }))
                  }
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, email: e.target.value }))
                  }
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                />
              </div>

              <button type="submit" className={styles.submit}>
                Send message
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
