import { useState } from 'react'
import { ArrowRight, CheckCircle2, CreditCard, Download, ShieldCheck } from 'lucide-react'
import PageIntro from '../components/ui/PageIntro'
import { ContactForm, PaperSubmissionForm, RegistrationForm } from '../components/forms/ConferenceForms'
import { conference } from '../config/conference'
import { paymentService } from '../services/paymentService'

export function RegistrationPage() {
  return <div className="workflow-page"><PageIntro eyebrow="Attend the conference" title="Registration" lead="Start a local preview of the participant registration flow. Dates, categories, and fees remain subject to official confirmation." crumbs={['Registration']}/><div className="workflow-grid"><div className="workflow-main"><RegistrationForm/></div><aside className="workflow-aside"><span className="nc-eyebrow">Before you begin</span><h2>Participation details</h2><ul><li>Conference dates <strong>{conference.date}</strong></li><li>Registration dates <strong>{conference.registration}</strong></li><li>Registration fee <strong>To Be Announced</strong></li></ul><p>Submitting this form only demonstrates frontend validation. It does not create an official registration.</p></aside></div></div>
}

export function PaperSubmissionPage() {
  return <div className="workflow-page"><PageIntro eyebrow="Author services" title="Paper submission" lead="Preview the manuscript submission workflow. Files and form data remain in your browser and are not transmitted to a server." crumbs={['Call for Papers','Paper submission']}/><div className="workflow-grid"><div className="workflow-main"><PaperSubmissionForm/></div><aside className="workflow-aside"><span className="nc-eyebrow">Submission status</span><h2>Not yet open</h2><p>Submission dates and official formatting instructions are To Be Announced. Use this page to preview the future workflow only.</p><div className="workflow-aside-rule"/><strong>File requirements</strong><small>PDF format · 10 MB maximum in this frontend demo.</small><strong>Research tracks</strong><small>All tracks shown are proposed and subject to confirmation.</small></aside></div></div>
}

export function ContactPage() {
  return <div className="workflow-page"><PageIntro eyebrow="Get in touch" title="Contact" lead="Use the message preview to see form validation. Official email and phone details will be added after confirmation." crumbs={['Contact']}/><div className="contact-page-grid"><div><span className="nc-eyebrow">Host institution</span><h2>{conference.institution}</h2><p>{conference.address}</p><div className="contact-placeholder-map"><span className="map-pin-shape"/>MATHURA · UTTAR PRADESH · INDIA</div><div className="contact-info-pair"><div><small>Email</small><strong>{conference.contactEmail}</strong></div><div><small>Phone</small><strong>{conference.contactPhone}</strong></div></div></div><div><span className="nc-eyebrow">Send an enquiry</span><h2>Message the conference team</h2><ContactForm/></div></div></div>
}

export function PaymentPage() {
  const [category, setCategory] = useState('Student / Research Scholar')
  const [method, setMethod] = useState('Card (demo)')
  const [participantName, setParticipantName] = useState('')
  const [participantEmail, setParticipantEmail] = useState('')
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [receipt, setReceipt] = useState(false)
  const runSimulation = async () => { setBusy(true); const response = await paymentService.simulate({ category, method, participantName, participantEmail }); setResult(response); setBusy(false) }
  const downloadReceipt = () => {
    const content = `DEMO RECEIPT\n${conference.title}\nParticipant: ${participantName || 'Not provided'}\nCategory: ${category}\nFee: To Be Announced\nPayment status: Simulation only; no payment processed\nThis is not proof of payment.`
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain' }))
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'conference-demo-receipt.txt'; anchor.click(); URL.revokeObjectURL(url); setReceipt(true)
  }
  return <div className="workflow-page"><PageIntro eyebrow="Participant services" title="Payment information" lead="Explore the payment interface prototype. No payment gateway is connected and no charge can be made." crumbs={['Payment']}/>
    <div className="payment-demo"><div className="payment-main">
      <span className="nc-eyebrow">01 / PARTICIPANT CATEGORY</span><label className="payment-label" htmlFor="payment-category">Registration category</label>
      <select id="payment-category" value={category} onChange={event=>setCategory(event.target.value)}>{['Student / Research Scholar','Academician','Industry Practitioner','International Participant'].map(item=><option key={item}>{item}</option>)}</select>
      <div className="payment-breakdown"><h2>Fee breakdown</h2><div><span>{category}</span><strong>To Be Announced</strong></div><div><span>Processing charges</span><strong>To Be Announced</strong></div><div className="payment-total"><span>Total</span><strong>To Be Announced</strong></div></div>
      <span className="nc-eyebrow">02 / PARTICIPANT DETAILS</span><div className="form-grid payment-participant-fields">
        <label className="form-field">Full name<input value={participantName} onChange={event=>setParticipantName(event.target.value)} placeholder="Participant name"/></label>
        <label className="form-field">Email<input type="email" value={participantEmail} onChange={event=>setParticipantEmail(event.target.value)} placeholder="name@institution.edu"/></label>
      </div>
      <span className="nc-eyebrow">03 / PAYMENT METHOD</span><div className="payment-methods">{['Card (demo)','UPI (demo)','Net banking (demo)'].map(item=><label className={method===item?'selected':''} key={item}><input type="radio" name="method" checked={method===item} onChange={()=>setMethod(item)}/><CreditCard size={17}/>{item}</label>)}</div>
      <button className="nc-button nc-button-navy" type="button" onClick={runSimulation} disabled={busy}>{busy?'Preparing demo...':'Continue to demo payment'} <ArrowRight size={15}/></button>
    </div><aside className="payment-summary"><ShieldCheck size={20}/><span className="nc-eyebrow">SECURE FLOW PREVIEW</span><h2>Order summary</h2><p>Fee information is awaiting official confirmation.</p><div className="summary-line"><span>Category</span><b>{category}</b></div><div className="summary-line"><span>Participant</span><b>{participantName||'Not provided'}</b></div><div className="summary-line"><span>Payment status</span><b>{result?'DEMO · NOT PROCESSED':'Not started'}</b></div>{result && <div className="payment-result" role="status"><CheckCircle2 size={19}/><strong>{result.status}</strong><small>Demo only · no payment processed</small><button type="button" onClick={downloadReceipt}><Download size={15}/> Download demo receipt</button>{receipt && <small>Receipt downloaded. It is not proof of payment.</small>}</div>}<small className="payment-disclaimer">No payment gateway, bank, or wallet is connected.</small></aside></div></div>
}
