import React, { useEffect, useState } from 'react';
import { ArrowRight, BadgeAlert, Check, ChevronRight, FileLock2, Fingerprint, HeartHandshake, LifeBuoy, LockKeyhole, Mail, Menu, Phone, ShieldCheck, ShieldAlert, Upload, X, CreditCard, KeyRound, UserRound, ShoppingBag, AtSign, Smartphone } from 'lucide-react';
import { incidentTypes } from '../data/mockData.js';
import { apiConfig } from '../config/api.js';

const navItems = [['Home', 'home'], ['Report Cybercrime', 'report'], ['Track Complaint', 'track'], ['Cyber Safety', 'safety'], ['Contact Us', 'contact']];
const crimeIcons = [AtSign, CreditCard, KeyRound, UserRound, ShoppingBag, Smartphone, ShieldAlert, Fingerprint];
const incidentPhotos = {
  'Phishing': '/incident-phishing.jpg',
  'Malware': '/incident-malware.jpg',
  'Ransomware': '/incident-ransomware.jpg',
  'Unauthorized Access': '/incident-access.jpg',
  'Data Breach': '/incident-breach.jpg',
  'Password Attack': '/incident-password.jpg',
  'Cyberstalking': '/incident-stalking.jpg',
  'Insider Threat': '/incident-insider.jpg',
};

export default function ClientPortal({ page, reports, onNavigate, onOpenStaff, onSubmit }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const [selectedIncidentType, setSelectedIncidentType] = useState('');
  const [confirmation, setConfirmation] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [trackForm, setTrackForm] = useState({ reference: '', phone: '', lookup: 'reference' });
  const [trackResult, setTrackResult] = useState(null);
  const [trackError, setTrackError] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroVisible(false), 2600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (page !== 'home' || !('IntersectionObserver' in window)) return;
    const sections = document.querySelectorAll('.client-site .client-section, .client-site .client-safety-strip, .client-site .client-page-wrap');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    sections.forEach((section) => { section.classList.add('scroll-reveal'); observer.observe(section); });
    return () => observer.disconnect();
  }, [page]);

  const navigate = (next) => { setMobileOpen(false); setConfirmation(null); onNavigate(next); };
  const submitReport = async (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setSubmitError('');
    const report = await onSubmit({
      reference: `CS-${new Date().getFullYear()}-${String(Math.floor(100000 + Math.random() * 900000))}`,
      name: String(form.get('name')).trim(),
      email: String(form.get('email')).trim(),
      phone: String(form.get('phone') || '').trim(),
      type: String(form.get('type')),
      device: String(form.get('device') || ''),
      date: String(form.get('date')),
      description: String(form.get('description')).trim(),
      loss: Number(form.get('loss') || 0),
      evidenceName: form.get('evidence')?.name || '',
      status: 'Received',
      createdAt: new Date().toISOString(),
    });
    setConfirmation(report);
    formElement.reset();
  };
  const track = (event) => {
    event.preventDefault();
    const phoneQuery = trackForm.phone.replace(/\D/g, '');
    const found = reports.find((report) => trackForm.lookup === 'reference'
      ? report.reference.toLowerCase() === trackForm.reference.trim().toLowerCase()
      : phoneQuery && String(report.phone || '').replace(/\D/g, '') === phoneQuery);
    setTrackResult(found || null);
    setTrackError(found ? '' : 'No matching complaint was found. Check the detail you entered and try again.');
  };

  return <div className="client-site">
    {introVisible && <div className="cyber-intro" role="status" aria-label="CyberShield introduction"><div className="cyber-intro-content"><span className="cyber-intro-mark"><ShieldCheck size={35}/></span><div className="cyber-intro-name">CYBERSHIELD</div><p>Safer choices. Stronger digital communities.</p><div className="cyber-intro-loader" aria-hidden="true"><span/></div><small>CYBER SAFETY &amp; INCIDENT SUPPORT</small></div><button className="cyber-intro-skip" onClick={() => setIntroVisible(false)}>Skip intro <ArrowRight size={14}/></button></div>}
    <header className="client-header">
      <button className="client-brand" onClick={() => navigate('home')}><span className="client-brand-mark"><ShieldCheck size={23}/></span><span><b>CYBERSHIELD</b><small>CYBER SAFETY & SUPPORT</small></span></button>
      <nav className={`client-nav ${mobileOpen ? 'is-open' : ''}`} aria-label="Main navigation">{navItems.map(([label, target]) => <button key={target} className={`${page === target ? 'active ' : ''}${target === 'report' ? 'client-nav-report' : ''}`} onClick={() => { setMobileOpen(false); const section = target === 'home' ? document.getElementById('home') : document.getElementById(target === 'report' ? 'report-form' : target === 'track' ? 'track-form-section' : target); section?.scrollIntoView({behavior:'smooth', block:'start'}); }}>{target === 'report' && <ShieldAlert size={15} aria-hidden="true"/>}{label}</button>)}</nav>
      <button className="client-staff-link" onClick={onOpenStaff}><UserRound size={15}/> Staff access <ArrowRight size={14}/></button>
      <button className="client-menu-toggle" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={20}/> : <Menu size={20}/>}</button>
    </header>
    <div className="cyber-ticker" aria-label="Cyber safety reminders"><div className="cyber-ticker-track"><span>Pause before you click <i>&bull;</i> Keep one-time codes private <i>&bull;</i> Save useful evidence <i>&bull;</i> Report suspicious activity <i>&bull;</i> Secure your accounts <i>&bull;</i></span><span aria-hidden="true">Pause before you click <i>&bull;</i> Keep one-time codes private <i>&bull;</i> Save useful evidence <i>&bull;</i> Report suspicious activity <i>&bull;</i> Secure your accounts <i>&bull;</i></span></div></div>

    {<>
      <main>
        <section id="home" className="client-hero"><div className="client-hero-copy"><div className="client-kicker"><span/> DIGITAL SAFETY & INCIDENT SUPPORT</div><h1>When something feels wrong online, <em>we can help.</em></h1><p>Report cybercrime safely and get clear guidance on what to do next. Your information matters, and taking the first step can help protect you and others.</p><div className="client-hero-actions"><button className="client-primary" onClick={() => document.getElementById('report-form')?.scrollIntoView({behavior:'smooth'})}>Report a Cybercrime <ArrowRight size={17}/></button><button className="client-secondary" onClick={() => document.getElementById('track-form-section')?.scrollIntoView({behavior:'smooth'})}><Fingerprint size={17}/> Track Your Complaint</button></div><div className="client-trust-note"><LockKeyhole size={14}/> Your report is handled with care. This form is not connected to a response service.</div></div></section>
        <section id="report" className="client-section crime-section"><div className="client-section-head"><div><div className="client-kicker">KNOW WHAT TO REPORT</div><h2>Cybercrime takes many forms.</h2></div><button className="client-text-link" onClick={() => navigate('report')}>Start a report <ArrowRight size={15}/></button></div><div className="crime-grid">{incidentTypes.map((item, index) => { const Icon = crimeIcons[index % crimeIcons.length]; return <details className={`crime-card crime-card-detail crime-card-${index % crimeIcons.length}`} key={item.incident_type_id} onClick={(event) => { event.preventDefault(); setSelectedIncidentType(item.type_name); document.getElementById('report-form')?.scrollIntoView({behavior:'smooth', block:'start'}); }}><summary><span className="crime-card-photo"><img src={incidentPhotos[item.type_name]} alt={`${item.type_name} incident`} loading="lazy"/></span><span className={`crime-icon crime-icon-${index}`}><Icon size={21}/></span><h3>{item.type_name}</h3><p>{item.description}</p><span className="crime-card-hint">Use this incident type <ArrowRight size={15}/></span></summary><div className="crime-card-expanded"><div className="incident-illustration"><Icon size={42}/><span><i/><i/><i/></span></div><div><b>What to do</b><p>Save relevant messages, dates, and screenshots. Avoid responding to suspicious requests and report the incident so it can be reviewed.</p><button className="client-text-link" onClick={() => navigate('report')}>Report this incident <ArrowRight size={14}/></button></div></div></details>; })}</div></section>
        <section className="client-section response-guide-section"><div className="client-section-head"><div><div className="client-kicker">START WITH THESE STEPS</div><h2>Take practical action right away.</h2></div></div><div className="response-guide-grid"><article><span className="response-step">01</span><div className="response-icon"><FileLock2 size={24}/></div><h3>Keep the evidence</h3><p>Save relevant emails, messages, receipts, links, and screenshots. Note when the incident happened.</p></article><article><span className="response-step">02</span><div className="response-icon"><LockKeyhole size={24}/></div><h3>Secure affected accounts</h3><p>Change passwords from a trusted device and turn on multi-factor authentication where available.</p></article><article><span className="response-step">03</span><div className="response-icon"><Phone size={24}/></div><h3>Contact your provider</h3><p>If money or a payment card is involved, contact your bank using its official app or phone number.</p></article></div></section>        <section className="client-safety-strip"><div className="safety-strip-icon"><HeartHandshake size={28}/></div><div><div className="client-kicker">YOU ARE NOT ALONE</div><h2>Take a breath. Preserve what you can.</h2><p>Do not delete messages or files that may help explain what happened. If you feel in immediate danger, contact local emergency services.</p></div><button className="client-secondary" onClick={() => navigate('safety')}>Cyber safety guidance <ArrowRight size={16}/></button></section>
      </main>

    </>}

    {true && <section id="report-form" className="client-page-wrap"><div className="client-page-intro"><div className="client-kicker">REPORT AN INCIDENT</div><h1>Report a cybercrime</h1><p>Share what happened. Fields marked required help us organize your report. This form is not connected to an official reporting service. Do not enter real personal or financial information.</p><div className="demo-warning"><ShieldAlert size={17}/><span><b>Privacy information</b><br/>Do not enter real sensitive, financial, or identifying information here.</span></div></div>
      {confirmation ? <section className="report-confirmation"><span className="confirmation-check"><Check size={28}/></span><div className="client-kicker">REPORT RECEIVED</div><h2>Your complaint reference</h2><p>Keep this reference to check your report status. {apiConfig.useSeedData ? 'This demo stores reports in this browser session only.' : 'Your report was saved to the connected case management service.'}</p><div className="reference-card"><small>COMPLAINT REFERENCE</small><b>{confirmation.reference}</b></div><div className="confirmation-meta"><span>Reporter <b>{confirmation.name}</b></span><span>Incident <b>{confirmation.type}</b></span></div><div className="client-hero-actions"><button className="client-primary" onClick={() => { setTrackForm({ reference: confirmation.reference, phone: confirmation.phone || '', lookup: 'reference' }); setTrackResult(confirmation); setConfirmation(null); navigate('track'); }}>Track this complaint <ArrowRight size={16}/></button><button className="client-secondary" onClick={() => setConfirmation(null)}>Submit another report</button></div></section> : <form className="client-report-form" onSubmit={(event) => { submitReport(event).catch((error) => setSubmitError(error.message || 'The report could not be saved. Please try again.')); }}>
        {submitError && <p className="track-message error" role="alert">{submitError}</p>}
        <div className="report-form-heading"><span>01</span><div><b>Your contact details</b><small>Each reporting person enters their own information.</small></div></div>
        <div className="client-form-grid client-contact-grid"><label><span className="field-label">Full name <span>*</span></span><input name="name" autoComplete="name" required maxLength={120} placeholder="Enter your name"/></label><label><span className="field-label">Email address <span>*</span></span><input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com"/></label><label><span className="field-label">Contact number <span>**</span></span><input name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="Include country code"/></label></div>
        <div className="report-form-heading"><span>02</span><div><b>Incident details</b><small>Share the facts you remember. You can leave unknown details blank.</small></div></div>
        <div className="client-form-grid client-incident-grid"><label><span className="field-label">Type of cybercrime <span>*</span></span><select name="type" required value={selectedIncidentType} onChange={(event) => setSelectedIncidentType(event.target.value)}><option value="" disabled>Select a type</option>{incidentTypes.map((item) => <option key={item.incident_type_id}>{item.type_name}</option>)}</select></label><label><span className="field-label">Date it happened <span>*</span></span><input name="date" type="date" required max={new Date().toISOString().slice(0, 10)}/></label><label><span className="field-label">Device involved <small>Optional</small></span><input name="device" type="text" maxLength={120} placeholder="e.g., Android phone, Windows laptop"/></label><label><span className="field-label">Approximate financial loss</span><small>Optional · amount in your local currency</small><input name="loss" type="number" min="0" step="0.01" placeholder="0.00"/></label><label className="client-form-wide"><span className="field-label">What happened? <span>*</span></span><textarea name="description" required minLength={10} maxLength={5000} rows={6} placeholder="Describe what happened, including relevant dates, accounts, or messages. Avoid sharing passwords or full payment card numbers."/></label><label className="client-form-wide">Evidence file <small>Optional · PDF or image · selection only</small><span className="evidence-input"><Upload size={19}/><span>Select a file from your device<input name="evidence" type="file" accept="image/*,.pdf,application/pdf"/></span></span></label></div>
        <div className="report-form-submit"><p><FileLock2 size={15}/> Your file stays in this browser form and is not uploaded.</p><button className="client-primary">Submit report <ArrowRight size={16}/></button></div>
      </form>}
    </section>}

    {true && <section className="client-section workflow-section"><div className="client-section-head"><div><div className="client-kicker">HOW TO USE THIS PORTAL</div><h2>A clear path through reporting.</h2></div></div><div className="workflow-grid"><article><span>01</span><h3>Prepare your details</h3><p>Record dates, account names, messages, and any steps you have already taken.</p></article><article><span>02</span><h3>Complete the report</h3><p>Choose the closest incident type and describe what happened as clearly as you can.</p></article><article><span>03</span><h3>Keep your reference</h3><p>Use the reference number or the contact number entered on the report to find its status.</p></article></div><p className="workflow-note"><LockKeyhole size={16}/> This site demonstrates the reporting flow. It does not send reports to an official service.</p></section>}
    {true && <section id="track-form-section" className="client-page-wrap track-page"><div className="client-page-intro"><div className="client-kicker">COMPLAINT STATUS</div><h1>Track your complaint</h1><p>Enter the reference number or contact number used when you submitted your report.</p></div><div className="demo-warning"><LockKeyhole size={17}/><span><b>Privacy limitation</b><br/>Use the reference or contact number entered on your report.</span></div><form className="track-form" onSubmit={track}><fieldset className="track-lookup"><legend>Find your complaint using</legend><label><input type="radio" name="lookup" checked={trackForm.lookup==='reference'} onChange={()=>setTrackForm({...trackForm,lookup:'reference'})}/> Reference number</label><label><input type="radio" name="lookup" checked={trackForm.lookup==='phone'} onChange={()=>setTrackForm({...trackForm,lookup:'phone'})}/> Contact number</label></fieldset>{trackForm.lookup==='reference'?<label>Complaint reference<input required value={trackForm.reference} onChange={e=>setTrackForm({...trackForm,reference:e.target.value})} placeholder="CS-2026-123456"/></label>:<label>Contact number<input required type="tel" value={trackForm.phone} onChange={e=>setTrackForm({...trackForm,phone:e.target.value})} placeholder="Enter the number used on your report"/></label>}<button className="client-primary">Find complaint <ArrowRight size={16}/></button></form>{trackError&&<div className="track-message error" role="alert">{trackError}</div>}{trackResult&&<article className="track-result"><div className="track-result-top"><div><small>COMPLAINT STATUS</small><h2>{trackResult.reference}</h2></div><span className="demo-status"><i/>{trackResult.status}</span></div><dl><div><dt>Incident type</dt><dd>{trackResult.type}</dd></div><div><dt>Reported on</dt><dd>{new Date(trackResult.createdAt).toLocaleDateString()}</dd></div><div><dt>Summary</dt><dd>{trackResult.description}</dd></div></dl><p className="track-status-copy">{trackResult.status==='Received'?'Your complaint has been received and is waiting for staff review.':trackResult.status==='Under Investigation'?'Staff have started reviewing your complaint.':'Staff have marked this complaint resolved.'}</p>{trackResult.updates?.length>0&&<div className="client-progress-updates"><h3>Staff progress updates</h3>{trackResult.updates.map((update,index)=><div key={`${update.date}-${index}`}><span>{update.date}</span><p>{update.description}</p></div>)}</div>}<p className="track-demo-note">Status reflects this browser session and is not an official case update.</p></article>}</section>}

    {true && <section id="safety" className="client-page-wrap"><div className="client-page-intro"><div className="client-kicker">PRACTICAL CYBER SAFETY</div><h1>Small steps can make a difference.</h1><p>Use these steps to protect your accounts and preserve useful information if something happens.</p></div><div className="safety-guide-grid">{[[LockKeyhole,'Secure your accounts','Use a unique password for each important account and turn on multi-factor authentication where available.'],[FileLock2,'Preserve evidence','Keep original emails, messages, URLs, payment receipts, and screenshots. Record when and where you found them.'],[ShieldAlert,'Act quickly on payments','Contact your bank or payment provider through its official website or phone number if you sent money.'],[HeartHandshake,'Get support','Tell a trusted person. If someone is threatening you or you are in immediate danger, contact local emergency services.'],[Fingerprint,'Protect personal details','Do not share passwords, one-time codes, or full card details with someone who contacts you unexpectedly.'],[ShieldCheck,'Verify before you click','Type a known website address yourself and check unexpected links or attachments through a trusted channel.']].map(([Icon,title,copy])=><article className="safety-guide-card" key={title}><span><Icon size={20}/></span><h2>{title}</h2><p>{copy}</p></article>)}</div><div className="safety-next-step"><h2>Need to report an incident?</h2><p>This site is not monitored by an incident response team. For urgent help, contact your local authorities.</p><button className="client-primary" onClick={() => navigate('report')}>Open report form <ArrowRight size={16}/></button></div></section>}

    {true && <section id="contact" className="client-page-wrap"><div className="client-page-intro"><div className="client-kicker">CONTACT & SUPPORT</div><h1>Find the right next step.</h1><p>This site is not monitored by a response team. For urgent help, contact local authorities.</p></div><div className="contact-info-card"><span><Mail size={22}/></span><div><div className="client-kicker">SUPPORT CONTACT</div><h2>Support contact information not configured</h2><p>Your organization has not configured a verified support phone number, email address, or reporting links.</p></div></div><div className="contact-guidance-grid"><article><Phone size={20}/><h3>Immediate danger</h3><p>Call your local emergency services if a person is at immediate risk.</p></article><article><ShieldAlert size={20}/><h3>Financial fraud</h3><p>Contact your bank using the number on your card or official website as soon as possible.</p></article><article><LifeBuoy size={20}/><h3>Need a report form?</h3><p>Use the report form above to submit an incident.</p><button className="client-text-link" onClick={() => navigate('report')}>Open report form <ArrowRight size={14}/></button></article></div></section>}

    {page === 'not-found' && <main className="client-page-wrap"><section className="report-confirmation"><div className="client-kicker">ERROR 404</div><h2>We could not find that page.</h2><p>Use the navigation or return to the CyberShield homepage.</p><div className="client-hero-actions"><button className="client-primary" onClick={() => navigate('home')}>Return home <ArrowRight size={16}/></button><button className="client-secondary" onClick={() => window.history.back()}>Go back</button></div></section></main>}

    {page === 'home' && <section className="client-section faq-section"><div className="client-section-head"><div><div className="client-kicker">COMMON QUESTIONS</div><h2>What should I know?</h2></div></div><div className="faq-list"><details><summary>What information should I include?<ChevronRight size={18}/></summary><p>Include the dates, services or accounts involved, what you noticed, and actions already taken. Never include passwords or one-time security codes.</p></details><details><summary>Can I attach evidence?<ChevronRight size={18}/></summary><p>The form lets you select a file locally, but this frontend does not upload or store it. Keep your original evidence somewhere safe.</p></details><details><summary>How does complaint tracking work here?<ChevronRight size={18}/></summary><p>For this project, tracking matches a report created in the same browser session by reference number or contact number.</p></details></div></section>}
    <ClientFooter/>
  </div>;
}

function ClientFooter() {
  const scrollTo = (target) => {
    const id = target === 'report' ? 'report-form' : target === 'track' ? 'track-form-section' : target;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return <footer className="client-footer">
    <div className="client-footer-main">
      <div className="client-footer-about">
        <div className="client-brand footer-brand"><span className="client-brand-mark"><ShieldCheck size={22}/></span><span><b>CYBERSHIELD</b><small>CYBERCRIME SUPPORT</small></span></div>
        <p>Clear, practical guidance for reporting cybercrime and taking safer next steps online.</p>
        <span className="footer-note"><LockKeyhole size={14}/> A local case workspace demonstration</span>
      </div>
      <div className="client-footer-column"><h3>PORTAL</h3><div className="client-footer-links">{navItems.slice(1).map(([label, target]) => <button key={target} onClick={() => scrollTo(target)}>{label}</button>)}</div></div>
      <div className="client-footer-column"><h3>SAFETY GUIDANCE</h3><div className="client-footer-links"><button onClick={() => scrollTo('safety')}>Secure your accounts</button><button onClick={() => scrollTo('safety')}>Preserve evidence</button><button onClick={() => scrollTo('safety')}>Respond to payment fraud</button><button onClick={() => scrollTo('safety')}>Protect personal details</button></div></div>
      <div className="client-footer-column footer-disclaimer"><h3>REPORTING NOTE</h3><p>This frontend does not send reports to an official service. Do not enter real personal, financial, or identifying information.</p><button className="footer-report-link" onClick={() => scrollTo('report')}>Start a report <ArrowRight size={15}/></button></div>
    </div>
    <div className="client-footer-bottom"><span>© 2026 CyberShield · Local case workspace</span><span>For urgent danger, contact your local emergency services.</span></div>
  </footer>;
}
