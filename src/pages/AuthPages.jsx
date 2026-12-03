import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, CheckCircle2, LockKeyhole } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'

const emailSchema = z.object({ email: z.string().email('Enter a valid email address.') })
const loginSchema = emailSchema.extend({ password: z.string().min(8, 'Password must contain at least 8 characters.') })
const registerSchema = loginSchema.extend({ name: z.string().min(2, 'Enter your name.'), institution: z.string().min(2, 'Enter your institution.'), terms: z.literal(true, { error: 'Please accept the demo account notice.' }) })

function AuthField({ label, name, register, error, type = 'text', placeholder }) {
  return <div className="form-field"><label htmlFor={name}>{label}</label><input id={name} type={type} placeholder={placeholder} {...register(name)} aria-invalid={Boolean(error)}/>{error && <small className="field-error" role="alert">{error.message}</small>}</div>
}

function AuthShell({ eyebrow, title, description, children, footnote }) {
  return <div className="auth-page"><div className="auth-aside"><Link to="/" className="auth-back"><ArrowLeft size={15}/> Conference website</Link><div className="auth-aside-content"><span className="nc-eyebrow">BSA COLLEGE OF ENGINEERING & TECHNOLOGY · MATHURA</span><h1>Research moves<br />forward <em>together.</em></h1><p>Access the frontend preview for conference registration and paper workflows.</p><div className="auth-ornament"><span>NC</span></div></div><small>National Conference · Official details To Be Announced</small></div><main className="auth-card"><span className="auth-icon"><LockKeyhole size={18}/></span><span className="nc-eyebrow">{eyebrow}</span><h2>{title}</h2><p className="auth-description">{description}</p>{children}<small className="auth-footnote">{footnote}</small></main></div>
}

export function LoginPage() {
  const [message, setMessage] = useState('')
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(loginSchema) })
  const submit = async (values) => { await authService.login(values); setMessage('Demo sign-in complete. Authentication is simulated.'); setTimeout(()=>navigate('/dashboard'), 700) }
  return <AuthShell eyebrow="Author portal" title="Welcome back." description="Sign in to preview your paper and registration workspace." footnote="This prototype has no real authentication or account data.">
    <form className="conference-form auth-form" onSubmit={handleSubmit(submit)} noValidate><AuthField label="Email address" name="email" register={register} error={errors.email} type="email" placeholder="name@institution.edu"/><AuthField label="Password" name="password" register={register} error={errors.password} type="password" placeholder="At least 8 characters"/><div className="auth-form-meta"><label className="checkbox-line"><input type="checkbox"/> <span>Remember me</span></label><Link to="/forgot-password">Forgot password?</Link></div>{message && <div className="inline-success" role="status"><CheckCircle2 size={16}/>{message}</div>}<button className="nc-button nc-button-navy" type="submit" disabled={isSubmitting}>Sign in to demo portal <ArrowRight size={15}/></button></form><p className="auth-switch">New to the portal? <Link to="/register-account">Create a demo account</Link></p>
  </AuthShell>
}

export function RegisterAccountPage() {
  const [done, setDone] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(registerSchema) })
  return <AuthShell eyebrow="Author portal" title={done?'Demo account preview ready':'Create your account.'} description={done?'The prototype account flow is complete. No account was created on a server.':'Set up a local preview profile for registration and paper workflows.'} footnote="Simulated account creation · No credentials are stored or transmitted.">{done ? <div className="auth-complete"><CheckCircle2 size={29}/><p>Your demo profile is ready in the author portal.</p><Link className="nc-button nc-button-navy" to="/dashboard">Open author workspace <ArrowRight size={15}/></Link></div> : <form className="conference-form auth-form" onSubmit={handleSubmit(async()=>{await authService.register();setDone(true)})} noValidate><AuthField label="Full name" name="name" register={register} error={errors.name}/><AuthField label="Email address" name="email" register={register} error={errors.email} type="email"/><AuthField label="Institution" name="institution" register={register} error={errors.institution}/><AuthField label="Create password" name="password" register={register} error={errors.password} type="password" placeholder="At least 8 characters"/><label className="checkbox-line"><input type="checkbox" {...register('terms')}/> <span>I understand this is a simulated frontend account flow.</span></label>{errors.terms && <small className="field-error">{errors.terms.message}</small>}<button className="nc-button nc-button-navy" type="submit">Create demo account <ArrowRight size={15}/></button><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></form>}</AuthShell>
}

export function ForgotPasswordPage() {
  const [done,setDone] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(emailSchema) })
  return <AuthShell eyebrow="Account support" title="Reset password." description="Preview the password recovery form. No email will be sent." footnote="This is a frontend simulation only.">{done ? <div className="inline-success reset-success" role="status"><CheckCircle2 size={18}/>Demo confirmation shown. Email delivery is not connected.</div> : <form className="conference-form auth-form" onSubmit={handleSubmit(async()=>{await authService.requestPasswordReset();setDone(true)})} noValidate><AuthField label="Email address" name="email" register={register} error={errors.email} type="email" placeholder="name@institution.edu"/><button className="nc-button nc-button-navy" type="submit">Preview reset request <ArrowRight size={15}/></button></form>}<p className="auth-switch"><Link to="/login"><ArrowLeft size={14}/> Back to sign in</Link></p></AuthShell>
}
