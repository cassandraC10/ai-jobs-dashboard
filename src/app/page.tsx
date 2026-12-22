"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { jobs, sourceCheckedOn, type Job } from "@/lib/jobs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table } from "@/components/ui/table";
import { siDeepmind, siHuggingface, siMistralai, siX } from "simple-icons";

const companies = ["Anthropic", "OpenAI", "Cursor", "Google DeepMind", "Mistral AI", "xAI", "Hugging Face", "Scale AI"] as const;
const companyStyle: Record<Job["company"], string> = { Anthropic: "anthropic-mark", OpenAI: "openai-mark", Cursor: "cursor-mark", "Google DeepMind": "deepmind-mark", "Mistral AI": "mistral-mark", xAI: "xai-mark", "Hugging Face": "huggingface-mark", "Scale AI": "scale-mark" };
const companyInitials: Record<Job["company"], string> = { Anthropic: "A", OpenAI: "✳", Cursor: "⌁", "Google DeepMind": "G", "Mistral AI": "M", xAI: "x", "Hugging Face": "H", "Scale AI": "S" };
const directListingCompanies = new Set<Job["company"]>(["Anthropic", "OpenAI"]);
const simpleBrandIcons: Partial<Record<Job["company"], { path: string; hex: string }>> = { "Google DeepMind": siDeepmind, "Mistral AI": siMistralai, xAI: siX, "Hugging Face": siHuggingface };
function shuffle<T>(items: T[]) {
  const shuffled = [...items];
  let seed = 73491;
  for (let i = shuffled.length - 1; i > 0; i--) {
    seed = (seed * 48271) % 2147483647;
    const j = seed % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
function formatSynced(value: string | null) {
  if (!value) return "Local seed catalog";
  return `Neon synced ${new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value))}`;
}
function Mark({ company }: { company: Job["company"] }) {
  return <span className={`brand-mark ${companyStyle[company]}`} aria-hidden="true">
    {company === "Anthropic" || company === "Cursor" || company === "OpenAI" || company === "Scale AI" ? <Image className="brand-image" src={company === "Scale AI" ? "/logos/scale.svg" : `/logos/${company.toLowerCase()}.svg`} alt="" width={24} height={24} /> : simpleBrandIcons[company] ? <svg className="brand-svg" viewBox="0 0 24 24" aria-hidden="true"><path d={simpleBrandIcons[company]!.path} fill="currentColor" /></svg> : companyInitials[company]}
  </span>;
}
function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d={diagonal ? "M4.5 11.5 11.5 4.5M5 4.5h6.5V11" : "M2.75 8h10.5M8.5 3.25 13.25 8 8.5 12.75"} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function JobDialog({ job, onClose }: { job: Job | null; onClose: () => void }) {
  return <Dialog open={Boolean(job)} onOpenChange={(open) => !open && onClose()}>
    {job && <DialogContent className="job-dialog" showCloseButton={false}>
      <DialogClose className="dialog-close" aria-label="Close job details">×</DialogClose>
      <div className="dialog-company"><Mark company={job.company} /><span>{job.company}</span><span className="verified-dot" /></div>
      <DialogTitle id="dialog-title">{job.title}</DialogTitle><div className="dialog-meta"><span>{job.location}</span><i /><span>{job.type}</span></div>
      <div className="dialog-pay"><span>{job.payBasis === "Market estimate" ? "Annual pay" : "Posted annual pay"}</span><strong>{job.payBasis === "Market estimate" ? "Not published" : job.pay}</strong><small>{job.payBasis === "Market estimate" ? "The employer does not publish a salary range on the source page." : "Annual salary range published by the employer"}</small></div>
      <div className="dialog-section"><h3>About the role</h3><p>{job.description}</p></div>
      <div className="dialog-section"><h3>Focus areas</h3><div className="tag-list">{job.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div>
      <a className="source-button" href={job.url} target="_blank" rel="noreferrer">{job.company === "Cursor" ? "View Cursor careers page" : "View original listing"} <Arrow diagonal /></a>
      <p className="dialog-footnote">You’ll leave this board to view the company’s original listing.</p>
    </DialogContent>}
  </Dialog>;
}

export default function Home() {
  const [catalog, setCatalog] = useState(jobs);
  const [lastSynced, setLastSynced] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All locations");
  const [type, setType] = useState("All types");
  const [company, setCompany] = useState("All companies");
  const [activeJob, setActiveJob] = useState<Job | null>(null);
  useEffect(() => { fetch("/api/jobs").then((response) => response.json()).then((data) => { if (Array.isArray(data.jobs) && data.jobs.length) setCatalog(data.jobs); setLastSynced(data.lastSynced ?? null); }).catch(() => undefined); }, []);
  const carouselJobs = useMemo(() => shuffle(catalog), [catalog]);
  const locations = useMemo(() => Array.from(new Set(catalog.flatMap((job) => job.location.split(" · ")))).sort(), [catalog]);
  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((job) => (!q || [job.title, job.company, job.location, job.description, ...job.tags].join(" ").toLowerCase().includes(q))
      && (location === "All locations" || job.location.toLowerCase().includes(location.toLowerCase()))
      && (type === "All types" || job.type === type) && (company === "All companies" || job.company === company));
  }, [catalog, company, location, query, type]);

  return <main className="app-shell">
    <header className="topbar">
      <a href="#top" className="wordmark"><span className="wordmark-icon">s</span><span>signal<span className="wordmark-dot">.</span></span></a>
      <nav className="top-nav" aria-label="Main navigation"><a className="nav-active" href="#jobs">Discover</a><a href="#companies">Companies</a><a href="#about">About</a></nav>
      <a className="top-cta" href="#jobs">Explore roles <Arrow /></a>
    </header>

    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line" />THE NEXT WAVE OF WORK</div>
        <h1>Find your place<br />in the <span>AI era.</span></h1>
        <p className="hero-description">A considered collection of roles at the companies building what comes next.</p>
        <div className="hero-actions"><a className="primary-button" href="#jobs">Explore open roles <Arrow /></a></div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="signal-field">
          <div className="signal-grid" />
          <span className="signal-axis signal-axis-x" />
          <span className="signal-axis signal-axis-y" />
          <span className="signal-node signal-node-one" />
          <span className="signal-node signal-node-two" />
          <span className="signal-node signal-node-three" />
          <span className="signal-node signal-node-four" />
          <span className="signal-sweep" />
          <div className="signal-core"><span>01</span><span>AI</span><span>03</span></div>
        </div>
        <div className="hero-art-label"><span className="pulse-dot" />SIGNAL MAP · HOVER TO PAUSE</div>
        <div className="hero-art-caption"><span>01 — 03</span><span>Intelligence, in motion</span></div>
      </div>
      <div className="hero-bottom"><span>01 / 03</span><div className="hero-progress"><i /></div><span>SCROLL TO EXPLORE <b>↓</b></span></div>
    </section>

    <section className="signal-strip" id="companies">
      <div className="strip-intro"><span className="section-kicker">THE SIGNAL</span><p>Where the work is<br />happening now.</p></div>
      {companies.map((name) => <div className="company-stat" key={name}><Mark company={name} /><div><strong>{name}</strong><span>{catalog.filter((job) => job.company === name).length} open roles</span></div></div>)}
      <div className="strip-total"><strong>{catalog.length}</strong><span>curated roles</span></div>
    </section>

    <section className="featured-section" aria-labelledby="featured-title">
      <div className="section-heading"><div><span className="section-kicker">A FEW TO START</span><h2 id="featured-title">On the horizon</h2></div><span className="carousel-hint"><span className="hint-dot" /><span className="desktop-hint">HOVER TO PAUSE</span><span className="mobile-hint">SWIPE TO EXPLORE</span></span></div>
      <div className="carousel-viewport" role="region" aria-roledescription="carousel" aria-label="Featured jobs, scrolling horizontally. Hover to pause."><div className="carousel-track">
        {[...carouselJobs, ...carouselJobs].map((job, i) => <button className="featured-card" key={job.id + i} aria-hidden={i >= carouselJobs.length} tabIndex={i >= carouselJobs.length ? -1 : undefined} onClick={() => setActiveJob(job)}>
          <div className="featured-top"><Mark company={job.company} /><span className="featured-type">{job.type}</span></div>
          <div className="featured-body"><span className="featured-company">{job.company}</span><strong>{job.title}</strong><span className="featured-location">{job.location.split(" · ")[0]}</span></div>
          <div className="featured-bottom"><span>{job.pay}</span><span className="card-arrow"><Arrow /></span></div>
        </button>)}
      </div></div>
    </section>

    <section className="jobs-section" id="jobs" aria-labelledby="jobs-title">
      <div className="jobs-heading"><div><span className="section-kicker">THE OPEN BOARD</span><h2 id="jobs-title">Roles worth a look<span>.</span></h2></div><div className="jobs-count"><strong>{filteredJobs.length.toString().padStart(2, "0")}</strong><span>roles available</span></div></div>
      <div className="filter-bar">
        <label className="search-field"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.5"/><path d="m13.2 13.2 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg><Input className="search-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search roles, skills, companies..." aria-label="Search jobs" /></label>
        <div className="filter-selects">
          <label><Select value={company} onValueChange={(value) => value && setCompany(value)}><SelectTrigger className="filter-select" aria-label="Company filter"><SelectValue /></SelectTrigger><SelectContent><SelectGroup>{["All companies", ...companies].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectGroup></SelectContent></Select></label>
          <label><Select value={location} onValueChange={(value) => value && setLocation(value)}><SelectTrigger className="filter-select" aria-label="Location filter"><SelectValue /></SelectTrigger><SelectContent><SelectGroup>{["All locations", ...locations].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectGroup></SelectContent></Select></label>
          <label><Select value={type} onValueChange={(value) => value && setType(value)}><SelectTrigger className="filter-select" aria-label="Job type filter"><SelectValue /></SelectTrigger><SelectContent><SelectGroup>{["All types", "Engineering", "Research", "Product"].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectGroup></SelectContent></Select></label>
        </div>
      </div>
      <div className="table-wrap"><Table className="job-table"><thead><tr><th>ROLE / COMPANY</th><th>DESCRIPTION</th><th>LOCATION</th><th>TYPE</th><th>ESTIMATED PAY <span title="Pay ranges are employer-published or market estimates">ⓘ</span></th><th><span className="sr-only">Source link</span></th></tr></thead><tbody>
        {filteredJobs.map((job) => <tr key={job.id} onClick={() => setActiveJob(job)} tabIndex={0} aria-haspopup="dialog" onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setActiveJob(job); } }} className="job-row">
          <td><div className="role-cell"><Mark company={job.company} /><div><strong>{job.title}</strong><span>{job.company} <b className="verified-label">{job.sourceVerified && directListingCompanies.has(job.company) ? "✓ verified listing" : "official employer page"}</b></span></div></div></td><td><span className="description-cell">{job.description}</span></td><td><span className="location-cell">{job.location}</span></td><td><Badge variant="outline" className="type-pill">{job.type}</Badge></td><td><span className="pay-cell">{job.payBasis === "Market estimate" ? "Not published" : job.pay}</span><small className="pay-basis">{job.payBasis === "Market estimate" ? "Not published" : "Posted range"}</small></td>
          <td><a className="row-link" href={job.url} target="_blank" rel="noreferrer" aria-label={`View ${job.title} at ${job.company}`} onClick={(e) => e.stopPropagation()}><Arrow diagonal /></a></td>
        </tr>)}
        {filteredJobs.length === 0 && <tr><td colSpan={6}><div className="empty-state"><span className="empty-icon">⌕</span><strong>No roles found</strong><p>Try a different keyword or adjust your filters.</p><button onClick={() => { setQuery(""); setLocation("All locations"); setType("All types"); setCompany("All companies"); }}>Clear filters</button></div></td></tr>}
      </tbody></Table></div>
      <div className="mobile-job-list">{filteredJobs.map((job) => <article className="mobile-job-card" key={`mobile-${job.id}`} onClick={() => setActiveJob(job)} tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveJob(job); } }}><div className="mobile-job-top"><Mark company={job.company} /><span>{job.type}</span></div><strong>{job.title}</strong><span className="mobile-company">{job.company} · {job.location.split(" · ")[0]}</span><div className="mobile-job-bottom"><b>{job.payBasis === "Market estimate" ? "Not published" : job.pay}</b><span>{job.payBasis === "Market estimate" ? "Employer page" : "Posted range"}</span></div><a href={job.url} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>View source ↗</a></article>)}</div>
      <div className="table-foot"><span>Showing <strong>{filteredJobs.length}</strong> of {catalog.length} curated roles</span><span>{lastSynced ? formatSynced(lastSynced) : sourceCheckedOn} · <span className="live-dot" />Official source links</span></div>
    </section>
    <footer className="footer" id="about"><a href="#top" className="wordmark"><span className="wordmark-icon">s</span><span>signal<span className="wordmark-dot">.</span></span></a><p>A clearer view of what’s next.</p><span>Curated from official company career pages.</span><a href="#top" className="footer-top">BACK TO TOP ↑</a></footer>
    <JobDialog job={activeJob} onClose={() => setActiveJob(null)} />
  </main>;
}
