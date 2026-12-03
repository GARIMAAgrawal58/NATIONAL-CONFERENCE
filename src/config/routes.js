export const publicRoutes = {
  home: '/', about: '/about', papers: '/call-for-papers', tracks: '/tracks', dates: '/important-dates',
  speakers: '/speakers', committee: '/committee', schedule: '/schedule', registration: '/registration',
  submitPaper: '/submit-paper', payment: '/payment', downloads: '/downloads', announcements: '/announcements', publication: '/publication', events: '/events',
  contact: '/contact', login: '/login', account: '/register-account', forgotPassword: '/forgot-password',
}

export const authorRoutes = {
  dashboard: '/dashboard', papers: '/dashboard/papers', submit: '/dashboard/submit-paper',
  registration: '/dashboard/registration', payments: '/dashboard/payments', profile: '/dashboard/profile',
}

export const adminRoutes = {
  login: '/admin/login', dashboard: '/admin/dashboard', participants: '/admin/participants',
  registrations: '/admin/registrations', papers: '/admin/papers', reviewers: '/admin/reviewers',
  payments: '/admin/payments', speakers: '/admin/speakers', committee: '/admin/committee',
  tracks: '/admin/tracks', schedule: '/admin/schedule', announcements: '/admin/announcements',
  downloads: '/admin/downloads', settings: '/admin/settings',
}

export const publicNavGroups = [
  { label: 'Conference', items: [['About', publicRoutes.about], ['Call for Papers', publicRoutes.papers], ['Research Tracks', publicRoutes.tracks], ['Important Dates', publicRoutes.dates], ['Publication information', publicRoutes.publication]] },
  { label: 'People & Program', items: [['Speakers', publicRoutes.speakers], ['Committee', publicRoutes.committee], ['Schedule', publicRoutes.schedule]] },
  { label: 'Attend', items: [['Registration', publicRoutes.registration], ['Payment information', publicRoutes.payment], ['Submit a paper', publicRoutes.submitPaper]] },
  { label: 'Resources', items: [['Upcoming events', publicRoutes.events], ['Downloads', publicRoutes.downloads], ['Announcements', publicRoutes.announcements], ['Contact', publicRoutes.contact]] },
]

export const authorNav = [
  ['Overview', authorRoutes.dashboard, 'LayoutDashboard'], ['My papers', authorRoutes.papers, 'FileText'],
  ['Submit paper', authorRoutes.submit, 'Upload'], ['Registration', authorRoutes.registration, 'ClipboardCheck'],
  ['Payments', authorRoutes.payments, 'ReceiptText'], ['Profile', authorRoutes.profile, 'UserRound'],
]

export const adminNav = [
  ['Overview', adminRoutes.dashboard, 'LayoutDashboard'], ['Participants', adminRoutes.participants, 'UsersRound'],
  ['Registrations', adminRoutes.registrations, 'ClipboardList'], ['Papers', adminRoutes.papers, 'Files'],
  ['Reviewers', adminRoutes.reviewers, 'UserRoundSearch'], ['Payments', adminRoutes.payments, 'CreditCard'],
  ['Speakers', adminRoutes.speakers, 'Mic2'], ['Committee', adminRoutes.committee, 'Users'],
  ['Tracks', adminRoutes.tracks, 'Network'], ['Schedule', adminRoutes.schedule, 'CalendarDays'],
  ['Announcements', adminRoutes.announcements, 'Megaphone'], ['Downloads', adminRoutes.downloads, 'Download'],
  ['Settings', adminRoutes.settings, 'Settings2'],
]
