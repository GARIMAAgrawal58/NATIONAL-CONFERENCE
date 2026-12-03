import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, CheckCircle2, FileUp } from 'lucide-react'
import { registrationService } from '../../services/registrationService'
import { paperService } from '../../services/paperService'
import { proposedTracks } from '../../config/conference'
import { Link } from 'react-router-dom'

function Field({ label, name, register, error, type = 'text', placeholder, required = true, options, rows, ...props }) {
  const common = { id: name, ...register(name), 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${name}-error` : undefined, ...props }
  return <div className="form-field"><label htmlFor={name}>{label}{required && <span aria-hidden="true"> *</span>}</label>
    {options ? <select {...common}><option value="">Select {label.toLowerCase()}</option>{options.map(option => <option key={option}>{option}</option>)}</select> : rows ? <textarea {...common} rows={rows} placeholder={placeholder}/> : <input {...common} type={type} placeholder={placeholder} />}
    {error && <small className="field-error" id={`${name}-error`} role="alert">{error.message}</small>}
  </div>
}

function SuccessPanel({ title, message, reference, links = [] }) {
  return <section className="form-success" role="status"><CheckCircle2 size={32}/><span className="nc-eyebrow">DEMO CONFIRMATION</span><h2>{title}</h2><p>{message}</p>{reference && <div className="reference-number">Reference <strong>{reference}</strong></div>}<div className="success-links">{links.map(([label,to])=><Link key={to} to={to}>{label}<ArrowRight size={14}/></Link>)}</div><small>Nothing was transmitted to a server. No official submission or registration was created.</small></section>
}

const registrationSchema = z.object({
  fullName: z.string().min(2, 'Enter your full name.'), email: z.string().email('Enter a valid email address.'),
  phone: z.string().min(7, 'Enter a valid phone number.'), institution: z.string().min(2, 'Enter your institution.'),
  designation: z.string().min(2, 'Enter your designation.'), category: z.string().min(1, 'Choose a participant category.'),
  participation: z.string().min(1, 'Choose a participation type.'), country: z.string().min(2, 'Enter your country.'),
  state: z.string().min(2, 'Enter your state or region.'), city: z.string().min(2, 'Enter your city.'),
  paperTitle: z.string().optional(), consent: z.literal(true, { error: 'Please confirm the demo notice.' }),
})

export function RegistrationForm() {
  const [result, setResult] = useState(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(registrationSchema), defaultValues: { fullName: '', email: '', phone: '', institution: '', designation: '', category: '', participation: '', country: '', state: '', city: '', paperTitle: '', consent: false } })
  const onSubmit = async (values) => setResult(await registrationService.create(values))
  if (result) return <SuccessPanel title="Registration preview saved" message="Your details were accepted by the local demo flow." reference={result.reference} links={[["View author workspace", '/dashboard']]} />
  return <form className="conference-form" onSubmit={handleSubmit(onSubmit)} noValidate>
    <div className="form-section-title"><span>01</span><div><h2>Participant details</h2><p>Fields marked * are required.</p></div></div>
    <div className="form-grid"><Field label="Full name" name="fullName" register={register} error={errors.fullName} placeholder="Your full name"/><Field label="Email address" name="email" register={register} error={errors.email} type="email" placeholder="name@institution.edu"/><Field label="Phone number" name="phone" register={register} error={errors.phone} type="tel" placeholder="Include country code"/><Field label="Institution" name="institution" register={register} error={errors.institution} placeholder="University or organization"/><Field label="Designation" name="designation" register={register} error={errors.designation} placeholder="Student, faculty, researcher..."/><Field label="Participant category" name="category" register={register} error={errors.category} options={['Student', 'Research Scholar', 'Academician', 'Industry Practitioner', 'Other']}/><Field label="Participation type" name="participation" register={register} error={errors.participation} options={['Attendee', 'Author / Presenter', 'Listener']}/><Field label="Country" name="country" register={register} error={errors.country} placeholder="Country"/><Field label="State / region" name="state" register={register} error={errors.state} placeholder="State or region"/><Field label="City" name="city" register={register} error={errors.city} placeholder="City"/></div>
    <div className="form-section-title"><span>02</span><div><h2>Paper information</h2><p>Complete this if you plan to submit research.</p></div></div>
    <Field label="Paper title (optional)" name="paperTitle" register={register} error={errors.paperTitle} required={false} placeholder="Working title"/>
    <label className="checkbox-line"><input type="checkbox" {...register('consent')}/> <span>I understand that this is a frontend demonstration and my information is not sent to the conference organizers.</span></label>{errors.consent && <small className="field-error">{errors.consent.message}</small>}
    <div className="form-endnote">Participant categories, fees, and deadlines shown here are sample interface options. Official details: <strong>To Be Announced</strong></div><button className="nc-button nc-button-navy" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving preview…' : 'Continue with demo registration'} <ArrowRight size={15}/></button>
  </form>
}

const paperSchema = z.object({
  title: z.string().min(8, 'Paper title must be at least 8 characters.'), abstract: z.string().min(80, 'Please provide an abstract of at least 80 characters.'),
  keywords: z.string().min(3, 'Enter at least one keyword.'), track: z.string().min(1, 'Choose a proposed track.'),
  authorName: z.string().min(2, 'Enter the corresponding author name.'), authorEmail: z.string().email('Enter a valid email address.'),
  coauthors: z.string().optional(), pdf: z.any().refine(files => files?.length === 1, 'Choose a PDF file.').refine(files => files?.[0]?.type === 'application/pdf', 'Only PDF documents are accepted.').refine(files => files?.[0]?.size <= 10 * 1024 * 1024, 'PDF files must be 10 MB or smaller.'),
  declaration: z.literal(true, { error: 'Please accept the declaration.' }),
})

export function PaperSubmissionForm() {
  const [result, setResult] = useState(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(paperSchema), defaultValues: { title: '', abstract: '', keywords: '', track: '', authorName: '', authorEmail: '', coauthors: '', declaration: false } })
  const onSubmit = async ({ pdf, ...values }) => setResult(await paperService.submit({ ...values, fileName: pdf[0].name }))
  if (result) return <SuccessPanel title="Submission preview complete" message="Your paper details passed frontend validation and were saved only in this demonstration flow." reference={result.reference} links={[["View my papers", '/dashboard/papers'], ["Read submission guidance", '/call-for-papers']]} />
  return <form className="conference-form" onSubmit={handleSubmit(onSubmit)} noValidate>
    <div className="form-section-title"><span>01</span><div><h2>Manuscript details</h2><p>Submission deadlines: To Be Announced</p></div></div>
    <Field label="Paper title" name="title" register={register} error={errors.title} placeholder="Enter the full title"/>
    <Field label="Abstract" name="abstract" register={register} error={errors.abstract} rows={6} placeholder="Summarize the research question, approach, and contribution (minimum 80 characters)."/>
    <div className="form-grid"><Field label="Keywords" name="keywords" register={register} error={errors.keywords} placeholder="Separate keywords with commas"/><Field label="Proposed research track" name="track" register={register} error={errors.track} options={proposedTracks}/></div>
    <div className="form-section-title"><span>02</span><div><h2>Author information</h2><p>Provide the corresponding author and co-author details.</p></div></div>
    <div className="form-grid"><Field label="Corresponding author" name="authorName" register={register} error={errors.authorName}/><Field label="Corresponding author email" name="authorEmail" register={register} error={errors.authorEmail} type="email"/><Field label="Co-authors (optional)" name="coauthors" register={register} error={errors.coauthors} required={false} placeholder="Separate names with commas"/></div>
    <label className="upload-field"><FileUp size={22}/><span><strong>Upload manuscript PDF</strong><small>PDF only · maximum 10 MB · demo only</small></span><input type="file" accept="application/pdf,.pdf" {...register('pdf')}/></label>{errors.pdf && <small className="field-error">{errors.pdf.message}</small>}
    <label className="checkbox-line"><input type="checkbox" {...register('declaration')}/> <span>I confirm that I am authorized to submit this work and understand this prototype does not send files to a server.</span></label>{errors.declaration && <small className="field-error">{errors.declaration.message}</small>}
    <div className="form-endnote">Paper status after preview: <strong>DEMO · Not submitted</strong></div><button className="nc-button nc-button-navy" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Validating preview…' : 'Preview paper submission'} <ArrowRight size={15}/></button>
  </form>
}

const contactSchema = z.object({ name: z.string().min(2, 'Enter your name.'), email: z.string().email('Enter a valid email.'), subject: z.string().min(3, 'Enter a subject.'), message: z.string().min(20, 'Please provide a little more detail.') })
export function ContactForm() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(contactSchema) })
  if (sent) return <SuccessPanel title="Message preview ready" message="Your message passed frontend validation. This demonstration does not send email." />
  return <form className="conference-form compact-form" onSubmit={handleSubmit(() => setSent(true))} noValidate><div className="form-grid"><Field label="Your name" name="name" register={register} error={errors.name}/><Field label="Email" name="email" register={register} error={errors.email} type="email"/></div><Field label="Subject" name="subject" register={register} error={errors.subject}/><Field label="Message" name="message" register={register} error={errors.message} rows={5}/><p className="form-endnote">Contact email and phone: To Be Announced</p><button className="nc-button nc-button-navy" type="submit">Preview message <ArrowRight size={15}/></button></form>
}
