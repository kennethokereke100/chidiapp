"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Header, HowItWorks, Questions, Footer } from "./StaticSections";
import Portfolio, { DesignStrip } from "./Portfolio";
import Pricing from "./Pricing";
import ScrollReveal from "./ScrollReveal";
import { plans } from "../lib/plans";

export default function Home() {
  const [hero,setHero] = useState("");
  const [business,setBusiness] = useState("");
  const [website,setWebsite] = useState("");
  const [plan,setPlan] = useState("");
  const [message,setMessage] = useState("");
  const [status,setStatus] = useState("Preview mode — no live inquiry endpoint connected.");
  const [inquiry,setInquiry] = useState("");
  const [fallback,setFallback] = useState(false);
  const [showTop,setShowTop] = useState(false);
  const nameInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const update = () => setShowTop(window.scrollY >= 500);
    update(); window.addEventListener("scroll",update,{passive:true});
    return () => window.removeEventListener("scroll",update);
  }, []);
  function heroSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const val = hero.trim();
    if (/^(https?:\/\/|www\.)|\.[a-z]{2,}(\/|$)/i.test(val)) setWebsite(val);
    else setBusiness(val);
    window.location.hash = "start";
    nameInput.current?.focus({preventScroll:true});
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setInquiry("ChidiApps inquiry\n" + Array.from(data.entries()).map(([k,v]) => k + ": " + v).join("\n"));
    setFallback(false); setStatus("Inquiry prepared locally. No message has been sent.");
  }
  async function copy() {
    try { await navigator.clipboard.writeText(inquiry); setStatus("Copied. No message has been sent."); }
    catch { setFallback(true); setStatus("Select and copy the inquiry below."); }
  }
  return <>
    <a className="skip" href="#main">Skip to content</a><Header />
    <main id="main">
      <section className="hero"><div className="wrap"><h1><span>Tell us about your business.</span>{" "}<span>We'll build your next website or app.</span></h1></div>
        <DesignStrip />
        <div className="wrap"><div className="hero-bottom"><p className="copy">Like it? Websites start at <em>$150 a month.</em><br />Hosting, updates and care come with it.<br />Start with a free design preview.</p><div>
          <form id="hero-form" className="hero-form" onSubmit={heroSubmit}><input id="hero-site" aria-label="Your website or business name" placeholder="yourbusiness.com" required value={hero} onChange={e => setHero(e.target.value)} /><button type="submit">Send it <b>➜</b></button></form>
          <p className="hint">Tell us what you do. We’ll discuss a design for your business.</p><a className="btn no-site" href="#start">Don’t have a website? Let’s build one. <span>➜</span></a>
        </div></div></div>
      </section>
      <HowItWorks />
      <Portfolio onChoose={name => setMessage("I like the " + name + " design concept.")} />
      <Pricing onChoose={setPlan} />
      <Questions />
      <section className="section contact" id="start"><div className="wrap split"><p className="label">05 · Let’s build</p><div>
        <h2 className="big">Your next website starts here.</h2><p className="lead">Tell us about your business. Start with a free design consultation, without a separate development fee.</p>
        <form id="inquiry" className="form-grid" onSubmit={submit}>
          <label>Your name<input ref={nameInput} name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Business name<input name="business" autoComplete="organization" required value={business} onChange={e => setBusiness(e.target.value)} /></label>
          <label>Website (optional)<input name="website" placeholder="yourbusiness.com" value={website} onChange={e => setWebsite(e.target.value)} /></label>
          <label className="full">Service<select name="plan" required value={plan} onChange={e => setPlan(e.target.value)}><option value="">Select a plan</option>{plans.map(p => <option key={p.name}>{p.name} — ${p.price}/mo</option>)}<option>Not sure yet</option></select></label>
          <label className="full">What do you need?<textarea name="message" value={message} onChange={e => setMessage(e.target.value)} /></label>
          <div className="full"><button className="btn" type="submit">Prepare inquiry <span>➜</span></button><p className="notice" role="status">{status}</p>{inquiry && <button className="btn" type="button" onClick={copy}>Copy inquiry</button>}{fallback && <textarea readOnly value={inquiry} onFocus={e => e.currentTarget.select()} aria-label="Prepared inquiry" />}</div>
        </form>
      </div></div></section>
    </main>
    <Footer /><a className="backtop" href="#" aria-label="Back to top" hidden={!showTop}>↑</a><ScrollReveal />
  </>;
}
