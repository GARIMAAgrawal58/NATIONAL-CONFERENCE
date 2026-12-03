import { conference, importantDates, previewItems, proposedTracks } from '../config/conference'

const tba = 'To Be Announced'

export const publicPageContent = {
  about: {
    eyebrow: 'The conference', title: 'A shared space for new perspectives.',
    lead: 'A national academic gathering hosted by BSA College of Engineering & Technology, Mathura. The conference is intended to bring research, practice, and teaching into a multidisciplinary conversation.',
    sections: [
      { title: 'Our purpose', body: 'Create a welcoming forum where researchers, students, academicians, and practitioners can exchange ideas across disciplines.' },
      { title: 'Objectives', list: ['Encourage dialogue across academic and technical fields', 'Share emerging research and applied perspectives', 'Support meaningful connections among participants', 'Create space for early-career researchers and students'] },
      { title: 'Who can participate', body: 'Researchers, students, academicians, authors, industry practitioners, and visitors with an interest in the conference areas are invited to follow future participation updates.' },
      { title: 'Institution', body: `${conference.institution} is located in ${conference.city}, ${conference.region}. Additional institutional information for this conference will be published when confirmed.` },
    ],
  },
  papers: {
    eyebrow: 'For authors', title: 'Contribute to the conversation.',
    lead: 'Researchers and practitioners are invited to prepare work for consideration. Submission dates, formatting requirements, and review details will be announced after confirmation.',
    sections: [
      { title: 'Research areas', list: proposedTracks },
      { title: 'Paper requirements', body: `Manuscript length, citation style, anonymization, file naming, and review requirements are ${tba}. The official template will be published when approved.` },
      { title: 'Preparation guidance', body: 'A paper template and detailed formatting requirements are not yet available. Please check the Downloads page for updates. Do not submit confidential or unpublished material until official instructions are released.' },
      { title: 'Submission process', steps: ['Review the final author guidelines when published', 'Prepare your manuscript using the official template', 'Submit through the author portal once submissions open', 'Watch for an acknowledgement and future status updates'] },
      { title: 'Important deadlines', list: [`Submission opens — ${tba}`, `Submission deadline — ${tba}`, `Acceptance notification — ${tba}`] },
      { title: 'Important instructions', body: 'Follow only the final author instructions published by the organizers. Submission does not imply acceptance or publication; review criteria and publication information are To Be Announced.' },
    ],
  },
  tracks: {
    eyebrow: 'Research areas', title: 'Many disciplines. One conversation.',
    lead: 'The multidisciplinary categories below are proposed for planning and discussion. They are editable suggestions and are not confirmed official conference tracks.',
    sections: [{ title: 'Proposed tracks', list: proposedTracks.map((track) => `${track} · PROPOSED`) }, { title: 'Suggest an interdisciplinary fit', body: 'Authors can select the closest proposed area in the demonstration submission form. Final track names and scopes remain subject to organizer approval.' }],
  },
  dates: {
    eyebrow: 'Plan ahead', title: 'Important dates', lead: 'All milestones remain To Be Announced until officially confirmed.',
    sections: [{ title: 'Conference timeline', list: importantDates.map(([label, date]) => `${label} — ${date}`) }],
  },
  speakers: {
    eyebrow: 'The people', title: 'Voices to shape the conversation.', lead: 'Speaker invitations and profiles will be published here after official confirmation.',
    sections: [{ title: 'Invited speakers', people: previewItems.speakers }, { title: 'Speaker information', body: 'Names, affiliations, biographies, and talk titles have not been announced. Placeholder profiles are shown for layout demonstration only.' }],
  },
  committee: {
    eyebrow: 'Academic leadership', title: 'Organizing committee', lead: 'Committee roles are shown as placeholders. Names and affiliations will be added after confirmation.',
    sections: [{ title: 'Conference leadership', people: ['Patron', 'General Chair', 'Chairperson', 'Conference Chair', 'Convenor'] }, { title: 'Committees', people: ['Organizing Committee', 'Technical Committee', 'Advisory Committee'] }],
  },
  schedule: {
    eyebrow: 'Program', title: 'Conference schedule', lead: 'DEMONSTRATION DATA — this illustrative interface is not an official program. Session details, timing, rooms, and speakers are To Be Announced.',
    sections: [],
  },
  downloads: {
    eyebrow: 'Resources', title: 'Downloads & documents', lead: 'Official files will be added when they are available. Placeholder items are marked clearly and do not link to missing documents.',
    sections: [{ title: 'Document library', downloads: ['Conference brochure', 'Paper template', 'Registration guidelines', 'Payment information', 'Conference schedule', 'Registration form'] }],
  },
  announcements: {
    eyebrow: 'Conference updates', title: 'Announcements', lead: 'The items below are sample entries for interface demonstration and are not official announcements.',
    sections: [{ title: 'Updates', announcements: [
      { title: 'Conference information', category: 'General', date: tba, detail: 'Sample notice - final conference details will be shared when confirmed.' },
      { title: 'Paper submission', category: 'For authors', date: tba, detail: 'Sample notice - paper submission opening date is not yet confirmed.' },
      { title: 'Registration', category: 'Participation', date: tba, detail: 'Sample notice - registration dates and fees are to be announced.' },
    ] }],
  },
  publication: {
    eyebrow: 'Research outcomes', title: 'Publication information',
    lead: 'Proceedings, publication partners, indexing, and publication arrangements have not been confirmed. No publication outcome is promised by this prototype.',
    sections: [
      { title: 'Proceedings', body: 'Proceedings information will be shared here after the organizers confirm the publication format and process. Authors should wait for official instructions before preparing work for a specific publisher or venue.' },
      { title: 'Publication partners', body: 'Publication partners and any indexing arrangements are To Be Announced. This site does not make indexing, acceptance, or publication guarantees.' },
      { title: 'Author guidance', body: 'The official submission template and publication guidelines are not yet available. Please refer to the Call for Papers and Downloads pages for updates.' },
    ],
  },
  events: {
    eyebrow: 'Upcoming events', title: 'Conference calendar',
    lead: 'The upcoming National Conference is the first event in this calendar. Dates and program details will appear after official confirmation.',
    sections: [{ title: 'Upcoming', announcements: [
      { title: 'National Conference', category: 'Upcoming event', date: tba, detail: 'BSA College of Engineering & Technology · Mathura, Uttar Pradesh, India.' },
    ] }],
  },
}
