import React, { useEffect, useState } from "react";
import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy, FiCpu, FiDownload, FiLayers, FiMail, FiMapPin, FiPhone, FiSmartphone, FiUsers } from "react-icons/fi";
import { SiGithub, SiHackerrank, SiLeetcode } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { profile, services } from "../data/profile";
import { useScrollTo } from "../hooks/useLenis";
import { Magnetic, Reveal, SectionHeader } from "./ui";
import { Tilt } from "./Tilt";

const icons = { cpu: FiCpu, layers: FiLayers, phone: FiSmartphone, users: FiUsers };

export function Services() {
  return (
    <section id="services" className="section section--tight">
      <div className="wrap">
        <SectionHeader index="07" label="Work with me" title={<>How I can <em>help your team</em> ship.</>}>
          Open to full-time roles and selected client engagements.
        </SectionHeader>
        <div className="services">
          {services.map((s, i) => {
            const Icon = icons[s.icon] || FiCpu;
            return (
              <Reveal key={s.title} delay={0.05 * i}>
                <Tilt className="card service">
                  <span className="service__icon"><Icon aria-hidden="true" /></span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const subject = `Portfolio enquiry from ${form.name || "a visitor"}`;
    const body = `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <section id="contact" className="section contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="eyebrow"><span className="eyebrow__idx">08</span> Contact</Reveal>
        <Reveal as="h2" className="contact__title" delay={0.05}>
          Let's build something <em>intelligent.</em>
        </Reveal>
        <Reveal as="p" className="contact__lede" delay={0.1}>
          Hiring for a full-stack or AI role, or have a product that needs a dependable engineer? I reply to every message.
        </Reveal>

        <Reveal className="contact__cta" delay={0.15}>
          <Magnetic>
            <a className="btn btn--primary btn--lg" href={`mailto:${profile.email}`}>
              <FiMail aria-hidden="true" /> {profile.email}
            </a>
          </Magnetic>
          <button className="btn btn--ghost btn--lg" onClick={copy} aria-live="polite">
            {copied ? <><FiCheck aria-hidden="true" /> Copied</> : <><FiCopy aria-hidden="true" /> Copy email</>}
          </button>
          <a className="btn btn--ghost btn--lg" href={profile.resume} download={profile.resumeFile}>
            <FiDownload aria-hidden="true" /> Resume
          </a>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__links" delay={0.1}>
            <ul>
              <li><FiMapPin aria-hidden="true" /><span>{profile.location}</span></li>
              <li><FiPhone aria-hidden="true" /><a href={profile.phoneHref}>{profile.phone}</a></li>
            </ul>
            <div className="social">
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn"><FaLinkedinIn /><span>LinkedIn</span><FiArrowUpRight aria-hidden="true" /></a>
              <a href={profile.socials.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub"><SiGithub /><span>GitHub</span><FiArrowUpRight aria-hidden="true" /></a>
              <a href={profile.socials.hackerrank} target="_blank" rel="noreferrer noopener" aria-label="HackerRank"><SiHackerrank /><span>HackerRank</span><FiArrowUpRight aria-hidden="true" /></a>
              <a href={profile.socials.leetcode} target="_blank" rel="noreferrer noopener" aria-label="LeetCode"><SiLeetcode /><span>LeetCode</span><FiArrowUpRight aria-hidden="true" /></a>
            </div>
          </Reveal>

          <Reveal className="contact__form glass" delay={0.18}>
            <form onSubmit={submit}>
              <h3>Send a quick note</h3>
              <label>
                <span>Name</span>
                <input value={form.name} onChange={set("name")} required autoComplete="name" placeholder="Your name" />
              </label>
              <label>
                <span>Email</span>
                <input type="email" value={form.email} onChange={set("email")} required autoComplete="email" placeholder="you@company.com" />
              </label>
              <label>
                <span>Message</span>
                <textarea rows="4" value={form.message} onChange={set("message")} required placeholder="Tell me about the role or project…" />
              </label>
              <button className="btn btn--primary btn--block" type="submit">Open in my mail app <FiArrowUpRight aria-hidden="true" /></button>
              <small>Opens your email client with the message pre-filled, so nothing is stored on this site.</small>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  return new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: profile.timezone }).format(now);
}

export function Footer() {
  const goTo = useScrollTo();
  const time = useClock();
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="footer__time"><i aria-hidden="true" /> {time} IST · {profile.location.split(",")[0]}</span>
        <button onClick={() => goTo("top")} className="footer__top">Back to top <FiArrowUp aria-hidden="true" /></button>
      </div>
    </footer>
  );
}
