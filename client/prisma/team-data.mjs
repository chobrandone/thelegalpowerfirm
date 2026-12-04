// LEGAL POWER FIRM team. Used by seed.mjs (fresh databases) and import-team.mjs
// (replaces the team on an existing database). Photos live in ./team-photos.
// After import, edit everything (bios, roles, photos) in /admin/team.

const ASSOCIATE = {
  roleEn: 'Associate', roleFr: 'Collaborateur',
};
const associateBio = (name) => ({
  bioEn: `${name} is an Associate at LEGAL POWER FIRM, advising and representing the firm’s clients across its practice areas, in English and French, under the OHADA and OAPI legal frameworks.`,
  bioFr: `${name} est collaborateur au sein de LEGAL POWER FIRM. Il conseille et représente les clients du cabinet dans ses différents domaines d’intervention, en français et en anglais, dans le cadre des systèmes juridiques OHADA et OAPI.`,
});

export const TEAM = [
  {
    photo: 'angoh-jacob-angoh.jpg',
    name: 'Angoh Jacob Angoh', initials: 'AJ', email: 'info@legalpowerfirm.cm', featured: true,
    roleEn: 'Founder & CEO · Senior Managing Partner', roleFr: 'Fondateur & PDG · Associé gérant principal',
    bioEn: [
      'ANGOH JACOB ANGOH is the Founder, Chief Executive Officer and Senior Managing Partner of LEGAL POWER FIRM. He leads the firm’s legal and advisory practice with extensive expertise in OHADA business law, corporate transactions, and cross-border dispute resolution across Africa.',
      'Under his leadership, LEGAL POWER FIRM has successfully handled complex multi-jurisdictional transactions, regulatory matters, and high-value disputes for clients across diverse sectors — from financial institutions and real estate developers to multinational corporations and government entities.',
      'His bilingual capacity in English and French, combined with his deep understanding of both Common Law and Civil Law systems, positions him uniquely to advise clients on cross-border legal matters throughout the African continent.',
    ].join('\n\n'),
    bioFr: [
      'ANGOH JACOB ANGOH est le fondateur, président-directeur général et associé gérant principal de LEGAL POWER FIRM. Il dirige l’activité de conseil et de contentieux du cabinet grâce à une vaste expertise en droit des affaires OHADA, en transactions d’entreprise et en règlement des litiges transfrontaliers en Afrique.',
      'Sous sa direction, LEGAL POWER FIRM a mené à bien des transactions multi-juridictionnelles complexes, des dossiers réglementaires et des litiges à forts enjeux pour des clients de secteurs variés — institutions financières, promoteurs immobiliers, multinationales et entités publiques.',
      'Sa maîtrise de l’anglais et du français, alliée à sa connaissance approfondie des systèmes de Common Law et de droit civil, lui permet de conseiller ses clients sur les questions juridiques transfrontalières à travers tout le continent africain.',
    ].join('\n\n'),
    specialtiesEn: 'OHADA Law, Corporate Transactions, Dispute Resolution, Intellectual Property (OAPI), Real Estate Law, Regulatory Compliance',
    specialtiesFr: 'Droit OHADA, Transactions d’entreprise, Règlement des litiges, Propriété intellectuelle (OAPI), Droit immobilier, Conformité réglementaire',
  },
  { photo: 'bidjoh-wilfred-romaric.jpg', name: 'Bidjoh Wilfred Romaric', initials: 'BW', ...ASSOCIATE, ...associateBio('Bidjoh Wilfred Romaric') },
  { photo: 'kaldjob-salomon.jpg', name: 'Kaldjob Salomon', initials: 'KS', ...ASSOCIATE, ...associateBio('Kaldjob Salomon') },
  { photo: 'noupoue-ngaffa-richard.jpg', name: 'Noupoue Ngaffa Richard', initials: 'NN', ...ASSOCIATE, ...associateBio('Noupoue Ngaffa Richard') },
  { photo: 'nsah-rodrigue.jpg', name: 'Nsah Rodrigue', initials: 'NR', ...ASSOCIATE, ...associateBio('Nsah Rodrigue') },
  {
    photo: 'mopoh-naah-beron-joel-marcel.jpg', name: 'Mopoh Naah Beron Joel Marcel', initials: 'MN',
    roleEn: 'Paralegal', roleFr: 'Juriste assistant',
    bioEn: 'Mopoh Naah Beron Joel Marcel is a Paralegal at LEGAL POWER FIRM, supporting the legal team with research, drafting, case files and filings.',
    bioFr: 'Mopoh Naah Beron Joel Marcel est juriste assistant au sein de LEGAL POWER FIRM. Il appuie l’équipe juridique dans la recherche, la rédaction, le suivi des dossiers et les formalités.',
  },
  {
    photo: 'wirsy-hamill-perky-nta.jpg', name: 'Wirsy Hamill Perky Nta', initials: 'WH',
    roleEn: 'Paralegal & Legal Secretary', roleFr: 'Juriste assistante & secrétaire juridique',
    bioEn: 'Wirsy Hamill Perky Nta is a Paralegal and Legal Secretary at LEGAL POWER FIRM, coordinating client files, correspondence and appointments, and supporting the lawyers on research and drafting.',
    bioFr: 'Wirsy Hamill Perky Nta est juriste assistante et secrétaire juridique au sein de LEGAL POWER FIRM. Elle coordonne les dossiers clients, la correspondance et les rendez-vous, et appuie les avocats en recherche et en rédaction.',
  },
].map((m, i) => ({ email: '', featured: false, specialtiesEn: '', specialtiesFr: '', sortOrder: i * 10, ...m }));
