export const demoMode = true

export const mockPapers = [
  { id: 'NC-2026-014', title: 'Interdisciplinary research proposal', track: 'Engineering & Technology', status: 'Under Review', submitted: 'Demo record' },
  { id: 'NC-2026-009', title: 'Emerging methods in applied research', track: 'Science & Research', status: 'Submitted', submitted: 'Demo record' },
  { id: 'NC-2026-004', title: 'A study in digital innovation', track: 'Computer Science & IT', status: 'Revision Requested', submitted: 'Demo record' },
]

export const mockParticipant = { name: 'Alex Morgan', email: 'author@example.com', institution: 'Example Institution', designation: 'Research Scholar', category: 'Student / Research Scholar' }

export const mockAdminStats = [
  ['Participants', '248', '+12%'], ['Registrations', '186', '74.9%'], ['Paper submissions', '92', '—'], ['Payments recorded', '—', 'DEMO'],
]

export const mockRegistrations = [
  { id: 'REG-1042', name: 'Sample Participant A', institution: 'Sample University', category: 'Academic', status: 'Pending' },
  { id: 'REG-1041', name: 'Sample Participant B', institution: 'Example Institute', category: 'Research Scholar', status: 'Confirmed' },
  { id: 'REG-1040', name: 'Sample Participant C', institution: 'Demo College', category: 'Student', status: 'Pending' },
  { id: 'REG-1039', name: 'Sample Participant D', institution: 'Sample University', category: 'Industry', status: 'Under Review' },
  { id: 'REG-1038', name: 'Sample Participant E', institution: 'Example Institute', category: 'Academic', status: 'Confirmed' },
]

export const mockAdminPapers = mockPapers.map((paper, index) => ({ ...paper, author: `Sample Author ${String.fromCharCode(65 + index)}` }))

export const mockActivity = [
  ['09:42', 'New registration received', 'Sample Participant A · DEMO DATA'],
  ['09:18', 'Paper submitted for review', 'NC-2026-014 · DEMO DATA'],
  ['Yesterday', 'Registration marked confirmed', 'Sample Participant B · DEMO DATA'],
]

export const mockAdminCollections = {
  participants: mockRegistrations,
  registrations: mockRegistrations,
  papers: mockAdminPapers,
  reviewers: [{ id: 'REV-01', name: 'Reviewer placeholder A', expertise: 'Engineering', status: 'Invited' }, { id: 'REV-02', name: 'Reviewer placeholder B', expertise: 'Computing', status: 'Pending' }],
  payments: [{ id: 'PAY-DEMO-01', name: 'Sample Participant B', amount: 'To Be Announced', status: 'Simulated' }],
  speakers: [{ id: 'SPK-01', name: 'To Be Announced', role: 'Keynote speaker', status: 'Placeholder' }],
  committee: [{ id: 'COM-01', name: 'To Be Announced', role: 'Patron', status: 'Placeholder' }],
  tracks: [{ id: 'TRK-01', name: 'Computer Science & Information Technology', status: 'Proposed' }, { id: 'TRK-02', name: 'Engineering & Technology', status: 'Proposed' }],
  schedule: [{ id: 'SCH-01', name: 'Opening session', time: 'To Be Announced', status: 'Demo' }],
  announcements: [{ id: 'ANN-01', name: 'Sample conference update', date: 'To Be Announced', status: 'Sample' }],
  downloads: [{ id: 'DOC-01', name: 'Paper template', file: 'Not available yet', status: 'Placeholder' }],
}
