import { lazy, Suspense, useEffect } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import PublicLayout from '../layouts/PublicLayout'
import AuthorLayout from '../layouts/AuthorLayout'
import AdminLayout from '../layouts/AdminLayout'

const HomePage = lazy(() => import('../pages/HomePage'))
const PublicInfoPage = lazy(() => import('../pages/PublicInfoPage'))
const RegistrationPage = lazy(() => import('../pages/WorkflowPages').then(module => ({ default: module.RegistrationPage })))
const PaperSubmissionPage = lazy(() => import('../pages/WorkflowPages').then(module => ({ default: module.PaperSubmissionPage })))
const PaymentPage = lazy(() => import('../pages/WorkflowPages').then(module => ({ default: module.PaymentPage })))
const ContactPage = lazy(() => import('../pages/WorkflowPages').then(module => ({ default: module.ContactPage })))
const LoginPage = lazy(() => import('../pages/AuthPages').then(module => ({ default: module.LoginPage })))
const RegisterAccountPage = lazy(() => import('../pages/AuthPages').then(module => ({ default: module.RegisterAccountPage })))
const ForgotPasswordPage = lazy(() => import('../pages/AuthPages').then(module => ({ default: module.ForgotPasswordPage })))
const AuthorRoutePage = lazy(() => import('../pages/author/AuthorPages'))
const AdminRoutePage = lazy(() => import('../pages/admin/AdminPages'))
const AdminLoginPage = lazy(() => import('../pages/admin/AdminPages').then(module => ({ default: module.AdminLoginPage })))

function RouteFallback() { return <div className="route-loading" role="status"><span className="gold-dot"/>Loading conference workspace…</div> }
const routeTitles = {
  '/': 'Home', '/about': 'About the Conference', '/call-for-papers': 'Call for Papers', '/tracks': 'Research Tracks',
  '/important-dates': 'Important Dates', '/speakers': 'Speakers', '/committee': 'Organizing Committee', '/schedule': 'Schedule',
  '/registration': 'Registration', '/submit-paper': 'Paper Submission', '/payment': 'Payment Information', '/downloads': 'Downloads',
  '/announcements': 'Announcements', '/publication': 'Publication Information', '/events': 'Upcoming Events', '/contact': 'Contact',
  '/login': 'Author Sign In', '/register-account': 'Create Account', '/forgot-password': 'Forgot Password',
  '/dashboard': 'Author Overview', '/dashboard/papers': 'My Papers', '/dashboard/submit-paper': 'Submit Paper',
  '/dashboard/registration': 'Registration Status', '/dashboard/payments': 'Payments', '/dashboard/profile': 'Profile',
  '/admin/login': 'Organizer Sign In', '/admin/dashboard': 'Organizer Overview', '/admin/participants': 'Participants',
  '/admin/registrations': 'Registrations', '/admin/papers': 'Paper Submissions', '/admin/reviewers': 'Reviewers',
  '/admin/payments': 'Payments', '/admin/speakers': 'Speakers', '/admin/committee': 'Committee', '/admin/tracks': 'Tracks',
  '/admin/schedule': 'Schedule', '/admin/announcements': 'Announcements', '/admin/downloads': 'Downloads', '/admin/settings': 'Settings',
}
function RouteMeta() {
  const { pathname } = useLocation()
  useEffect(() => { document.title = `${routeTitles[pathname] || 'Page Not Found'} | National Conference` }, [pathname])
  return null
}

const publicPages = [
  ['about','about'], ['papers','call-for-papers'], ['tracks','tracks'], ['dates','important-dates'],
  ['speakers','speakers'], ['committee','committee'], ['schedule','schedule'],
  ['downloads','downloads'], ['announcements','announcements'], ['publication','publication'], ['events','events'],
]

function NotFound() {
  return <div className="not-found"><span className="nc-eyebrow">404 · PAGE NOT FOUND</span><h1>This page is not<br/><em>on the program.</em></h1><p>The address may have changed, or this page is not part of the conference site.</p><Link className="nc-button nc-button-navy" to="/">Return to homepage</Link></div>
}

export default function AppRouter() {
  return <><RouteMeta/><Suspense fallback={<RouteFallback/>}><Routes>
    <Route element={<PublicLayout/>}>
      <Route path="/" element={<HomePage/>}/>
      {publicPages.map(([pageKey,path])=><Route key={path} path={path} element={<PublicInfoPage pageKey={pageKey}/>}/>)}
      <Route path="registration" element={<RegistrationPage/>}/>
      <Route path="submit-paper" element={<PaperSubmissionPage/>}/>
      <Route path="payment" element={<PaymentPage/>}/>
      <Route path="contact" element={<ContactPage/>}/>
    </Route>
    <Route path="/login" element={<LoginPage/>}/>
    <Route path="/register-account" element={<RegisterAccountPage/>}/>
    <Route path="/forgot-password" element={<ForgotPasswordPage/>}/>
    <Route path="/dashboard" element={<AuthorLayout/>}>
      <Route index element={<AuthorRoutePage/>}/>
      <Route path="papers" element={<AuthorRoutePage/>}/><Route path="submit-paper" element={<AuthorRoutePage/>}/>
      <Route path="registration" element={<AuthorRoutePage/>}/><Route path="payments" element={<AuthorRoutePage/>}/><Route path="profile" element={<AuthorRoutePage/>}/>
    </Route>
    <Route path="/admin/login" element={<AdminLoginPage/>}/>
    <Route path="/admin" element={<AdminLayout/>}>
      <Route index element={<Navigate to="dashboard" replace/>}/><Route path="dashboard" element={<AdminRoutePage/>}/>
      <Route path="participants" element={<AdminRoutePage/>}/><Route path="registrations" element={<AdminRoutePage/>}/><Route path="papers" element={<AdminRoutePage/>}/>
      <Route path="reviewers" element={<AdminRoutePage/>}/><Route path="payments" element={<AdminRoutePage/>}/><Route path="speakers" element={<AdminRoutePage/>}/>
      <Route path="committee" element={<AdminRoutePage/>}/><Route path="tracks" element={<AdminRoutePage/>}/><Route path="schedule" element={<AdminRoutePage/>}/>
      <Route path="announcements" element={<AdminRoutePage/>}/><Route path="downloads" element={<AdminRoutePage/>}/><Route path="settings" element={<AdminRoutePage/>}/>
    </Route>
    <Route path="*" element={<NotFound/>}/>
  </Routes></Suspense></>
}
