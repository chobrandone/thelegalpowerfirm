// Seeds the database with the firm's starting content (English + French).
// Safe to run repeatedly: it only adds records that don't exist yet and never
// overwrites edits made in the admin dashboard.
//
//   npm run db:seed
//
// Optional: set ADMIN_EMAIL and ADMIN_PASSWORD to create the first admin user.

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// ── Practice areas ──────────────────────────────────────────────────────────
// [slug, icon, featured, titleEn, titleFr, summaryEn, summaryFr]
const SERVICES = [
  ['agribusiness', 'fas fa-seedling', false, 'Agribusiness', 'Agro-industrie',
    'Legal support for agricultural enterprises including land rights, agri-financing, supply chain contracts, and investment structuring across the African agribusiness sector.',
    'Accompagnement juridique des entreprises agricoles : droits fonciers, financement agricole, contrats de chaîne d’approvisionnement et structuration des investissements dans le secteur agro-industriel africain.'],
  ['administrative-regulatory-compliance', 'fas fa-landmark', false, 'Administrative & Regulatory Compliance', 'Conformité administrative & réglementaire',
    'Guiding businesses through complex administrative procedures, licensing requirements, and regulatory compliance frameworks in Cameroon and across OHADA member states.',
    'Nous guidons les entreprises à travers les procédures administratives complexes, les exigences de licences et les cadres de conformité réglementaire au Cameroun et dans les États membres de l’OHADA.'],
  ['business-commercial-advisory', 'fas fa-chart-bar', true, 'Business & Commercial Advisory', 'Conseil aux entreprises & conseil commercial',
    'Strategic legal and business advisory for startups, SMEs, and established enterprises navigating commercial operations, market entry, and expansion across African markets.',
    'Conseil juridique et stratégique pour startups, PME et entreprises établies dans leurs opérations commerciales, leur entrée sur le marché et leur expansion en Afrique.'],
  ['corporate-commercial-law', 'fas fa-briefcase', true, 'Corporate & Commercial Law', 'Droit des sociétés & droit commercial',
    'Comprehensive advice on corporate governance, commercial transactions, shareholder agreements, and all aspects of business law under the OHADA Uniform Acts.',
    'Conseil complet en gouvernance d’entreprise, transactions commerciales, pactes d’associés et dans tous les aspects du droit des affaires régi par les Actes uniformes de l’OHADA.'],
  ['company-formation-restructuring', 'fas fa-city', false, 'Company Formation, Structuring & Restructuring', 'Création, structuration & restructuration de sociétés',
    'End-to-end assistance in incorporating companies, designing optimal corporate structures, reorganisations, mergers, and restructuring under OHADA and Cameroonian law.',
    'Accompagnement de bout en bout pour la constitution de sociétés, la conception de structures optimales, les réorganisations, fusions et restructurations en droit OHADA et camerounais.'],
  ['mergers-acquisitions', 'fas fa-handshake', true, 'Mergers & Acquisitions', 'Fusions & acquisitions',
    'Full transaction support for M&A deals — from target identification and due diligence to negotiation, regulatory approval, and post-closing integration across African markets.',
    'Accompagnement complet des opérations de fusions-acquisitions — de l’identification des cibles et l’audit à la négociation, aux autorisations réglementaires et à l’intégration post-acquisition.'],
  ['contract-drafting-negotiation', 'fas fa-file-contract', false, 'Contract Drafting, Negotiation & Review', 'Rédaction, négociation & revue de contrats',
    'Expert drafting, review, and negotiation of all types of commercial contracts including supply agreements, service contracts, joint ventures, and franchise agreements.',
    'Rédaction, revue et négociation de tous types de contrats commerciaux : contrats d’approvisionnement, de prestation de services, coentreprises et contrats de franchise.'],
  ['debt-asset-recovery', 'fas fa-search-dollar', false, 'Debt Recovery & Asset Recovery', 'Recouvrement de créances & d’actifs',
    'Efficient recovery of unpaid debts and assets through legal proceedings, negotiation, and enforcement of judgments under Cameroonian and OHADA law.',
    'Recouvrement efficace des créances impayées et des actifs par la négociation, les procédures judiciaires et l’exécution des décisions en droit camerounais et OHADA.'],
  ['due-diligence', 'fas fa-search', false, 'Due Diligence Investigations', 'Audits juridiques (due diligence)',
    'Comprehensive legal, financial, and commercial due diligence for M&A transactions, investment decisions, partnership arrangements, and business acquisitions across Africa.',
    'Audits juridiques, financiers et commerciaux complets pour les fusions-acquisitions, décisions d’investissement, partenariats et acquisitions d’entreprises en Afrique.'],
  ['fintech-digital-finance', 'fas fa-mobile-alt', false, 'Fintech & Digital Finance', 'Fintech & finance numérique',
    'Specialised legal counsel for fintech companies, mobile money operators, and digital payment platforms navigating regulatory requirements and licensing in Africa.',
    'Conseil juridique spécialisé pour les fintechs, opérateurs de mobile money et plateformes de paiement numérique face aux exigences réglementaires et aux agréments en Afrique.'],
  ['global-mobility-immigration', 'fas fa-passport', false, 'Global Mobility & Immigration', 'Mobilité internationale & immigration',
    'Comprehensive immigration and mobility services — work permits, residency, business visas, and relocation advisory for Cameroon.',
    'Services complets d’immigration et de mobilité — permis de travail, résidence, visas d’affaires et accompagnement à la relocalisation au Cameroun.'],
  ['intellectual-property', 'fas fa-copyright', true, 'Intellectual Property', 'Propriété intellectuelle',
    'Protection and enforcement of brands, patents, industrial designs, utility models, trade names and copyright across the 17 OAPI member states under the Bangui Agreement.',
    'Protection et défense des marques, brevets, dessins et modèles industriels, modèles d’utilité, noms commerciaux et droits d’auteur dans les 17 États membres de l’OAPI en vertu de l’Accord de Bangui.'],
  ['labour-employment-law', 'fas fa-users', true, 'Labour & Employment Law', 'Droit du travail & de l’emploi',
    'Comprehensive employment law advice including drafting contracts, HR policy compliance, disciplinary matters, redundancies, and labour dispute resolution.',
    'Conseil complet en droit du travail : rédaction de contrats, conformité des politiques RH, procédures disciplinaires, licenciements et règlement des litiges sociaux.'],
  ['litigation-dispute-resolution', 'fas fa-balance-scale', true, 'Litigation & Dispute Resolution', 'Contentieux & règlement des litiges',
    'Skilled representation before Cameroonian courts and arbitral tribunals — commercial litigation, arbitration, mediation, and enforcement of awards across Africa.',
    'Représentation devant les juridictions camerounaises et les tribunaux arbitraux — contentieux commercial, arbitrage, médiation et exécution des sentences en Afrique.'],
  ['maritime-shipping-law', 'fas fa-ship', true, 'Maritime & Shipping Law', 'Droit maritime & transport maritime',
    'Expert maritime legal services including shipping contracts, bill of lading disputes, cargo claims, port operations, and maritime regulatory compliance.',
    'Services juridiques maritimes : contrats de transport, litiges sur connaissements, réclamations sur marchandises, opérations portuaires et conformité réglementaire maritime.'],
  ['mining-oil-gas', 'fas fa-hard-hat', false, 'Mining, Oil & Gas', 'Mines, pétrole & gaz',
    'Specialised legal advice for the extractive industries — mining permits, petroleum agreements, JV structuring, regulatory compliance, and environmental obligations.',
    'Conseil juridique spécialisé pour les industries extractives — permis miniers, contrats pétroliers, structuration de coentreprises, conformité réglementaire et obligations environnementales.'],
  ['natural-resources-environmental-law', 'fas fa-leaf', false, 'Natural Resources & Environmental Law', 'Ressources naturelles & droit de l’environnement',
    'Legal counsel on environmental impact assessments, natural resource rights, conservation laws, and sustainability compliance for projects across Africa.',
    'Conseil juridique sur les études d’impact environnemental, les droits sur les ressources naturelles, les lois de conservation et la conformité en matière de durabilité.'],
  ['real-estate-property-law', 'fas fa-home', false, 'Real Estate & Property Law', 'Droit immobilier & foncier',
    'Full-spectrum real estate legal services — property acquisitions, development financing, leases, title investigations, and construction contracts in Cameroon.',
    'Services juridiques immobiliers complets — acquisitions, financement de projets, baux, vérification des titres fonciers et contrats de construction au Cameroun.'],
];

// Detailed page content for Intellectual Property (from the firm's brief)
const IP_DETAIL = {
  bodyEn: [
    'Strategically based in Cameroon, a member state of both the African Intellectual Property Organization (OAPI) and the Organization for the Harmonization of Business Law in Africa (OHADA), Legal Power Firm possesses in-depth knowledge and substantial practical experience in the application of the Bangui Agreement governing intellectual property protection within the OAPI framework, as well as the uniform legal instruments and harmonized business law regime established under OHADA.',
    'Our Firm is well positioned to advise and represent clients in matters involving intellectual property rights, commercial transactions, business law, and other related areas, with a sound understanding of the regional legal frameworks that facilitate the protection of rights and the conduct of business across member states.',
    'Recognizing Cameroon’s distinctive bijural legal system, our lawyers have a strong command of both the Common Law and Civil Law traditions applicable in the country. Our team’s proficiency in both English and French enables us to navigate the country’s diverse legal and procedural environments effectively and to serve domestic and international clients with professionalism, precision, and a clear appreciation of their legal and commercial objectives.',
  ].join('\n\n'),
  bodyFr: [
    'Stratégiquement implanté au Cameroun, État membre à la fois de l’Organisation Africaine de la Propriété Intellectuelle (OAPI) et de l’Organisation pour l’Harmonisation en Afrique du Droit des Affaires (OHADA), Legal Power Firm dispose d’une connaissance approfondie et d’une solide expérience pratique de l’application de l’Accord de Bangui régissant la protection de la propriété intellectuelle dans le cadre de l’OAPI, ainsi que des instruments juridiques uniformes et du régime harmonisé du droit des affaires institué par l’OHADA.',
    'Notre cabinet est idéalement placé pour conseiller et représenter ses clients dans les dossiers relatifs aux droits de propriété intellectuelle, aux transactions commerciales, au droit des affaires et aux domaines connexes, grâce à une parfaite compréhension des cadres juridiques régionaux qui facilitent la protection des droits et la conduite des affaires dans les États membres.',
    'Conscients du système juridique bijuridique propre au Cameroun, nos avocats maîtrisent aussi bien la tradition de Common Law que celle de droit civil applicables dans le pays. La maîtrise de l’anglais et du français par notre équipe nous permet d’évoluer efficacement dans les différents environnements juridiques et procéduraux du pays et de servir nos clients nationaux et internationaux avec professionnalisme, précision et une compréhension claire de leurs objectifs juridiques et commerciaux.',
  ].join('\n\n'),
  itemsEn: ['Brand applications', 'Patents', 'Industrial designs', 'Utility models', 'Trade names', 'Invalidation', 'Litigation', 'Copyright protections'].join('\n'),
  itemsFr: ['Dépôt de marques', 'Brevets', 'Dessins et modèles industriels', 'Modèles d’utilité', 'Noms commerciaux', 'Actions en nullité', 'Contentieux', 'Protection du droit d’auteur'].join('\n'),
};

// ── Team ────────────────────────────────────────────────────────────────────
const TEAM = [
  {
    name: 'Angoh Jacob Angoh', initials: 'AJ', email: 'info@legalpowerfirm.cm', featured: true,
    roleEn: 'Senior Managing Partner', roleFr: 'Associé gérant principal',
    bioEn: [
      'ANGOH JACOB ANGOH is the Founder and Senior Managing Partner of LEGAL POWER FIRM. He leads the firm’s legal and advisory practice with extensive expertise in OHADA business law, corporate transactions, and cross-border dispute resolution across Africa.',
      'Under his leadership, LEGAL POWER FIRM has successfully handled complex multi-jurisdictional transactions, regulatory matters, and high-value disputes for clients across diverse sectors — from financial institutions and real estate developers to multinational corporations and government entities.',
      'His bilingual capacity in English and French, combined with his deep understanding of both Common Law and Civil Law systems, positions him uniquely to advise clients on cross-border legal matters throughout the African continent.',
    ].join('\n\n'),
    bioFr: [
      'ANGOH JACOB ANGOH est le fondateur et l’associé gérant principal de LEGAL POWER FIRM. Il dirige l’activité de conseil et de contentieux du cabinet grâce à une vaste expertise en droit des affaires OHADA, en transactions d’entreprise et en règlement des litiges transfrontaliers en Afrique.',
      'Sous sa direction, LEGAL POWER FIRM a mené à bien des transactions multi-juridictionnelles complexes, des dossiers réglementaires et des litiges à forts enjeux pour des clients de secteurs variés — institutions financières, promoteurs immobiliers, multinationales et entités publiques.',
      'Sa maîtrise de l’anglais et du français, alliée à sa connaissance approfondie des systèmes de Common Law et de droit civil, lui permet de conseiller ses clients sur les questions juridiques transfrontalières à travers tout le continent africain.',
    ].join('\n\n'),
    specialtiesEn: 'OHADA Law, Corporate Transactions, Dispute Resolution, Intellectual Property (OAPI), Real Estate Law, Regulatory Compliance',
    specialtiesFr: 'Droit OHADA, Transactions d’entreprise, Règlement des litiges, Propriété intellectuelle (OAPI), Droit immobilier, Conformité réglementaire',
  },
  {
    name: 'Senior Associate', initials: 'SA', email: 'info@legalpowerfirm.cm',
    roleEn: 'Corporate & Commercial', roleFr: 'Droit des sociétés & commercial',
    bioEn: 'Expertise in corporate governance, M&A transactions, and OHADA commercial law compliance for local and international clients.',
    bioFr: 'Expertise en gouvernance d’entreprise, fusions-acquisitions et conformité au droit commercial OHADA pour des clients locaux et internationaux.',
  },
  {
    name: 'Associate Counsel', initials: 'AC', email: 'info@legalpowerfirm.cm',
    roleEn: 'Litigation & ADR', roleFr: 'Contentieux & modes alternatifs',
    bioEn: 'Specialising in commercial disputes, arbitration proceedings, and enforcement of judgments in Cameroon and across OHADA jurisdictions.',
    bioFr: 'Spécialisé dans les litiges commerciaux, les procédures d’arbitrage et l’exécution des décisions au Cameroun et dans l’espace OHADA.',
  },
  {
    name: 'Legal Consultant', initials: 'LC', email: 'info@legalpowerfirm.cm',
    roleEn: 'Real Estate & Property', roleFr: 'Immobilier & foncier',
    bioEn: 'Advising on real estate transactions, property development projects, construction contracts, and land rights across Cameroon.',
    bioFr: 'Conseil en transactions immobilières, projets de promotion, contrats de construction et droits fonciers au Cameroun.',
  },
  {
    name: 'Junior Associate', initials: 'JA', email: 'info@legalpowerfirm.cm',
    roleEn: 'Labour & Employment', roleFr: 'Droit du travail',
    bioEn: 'Supporting employers and employees on workplace compliance, HR policy review, and employment dispute resolution in Cameroon.',
    bioFr: 'Accompagnement des employeurs et salariés en matière de conformité sociale, de revue des politiques RH et de règlement des litiges du travail au Cameroun.',
  },
];

// ── FAQs ────────────────────────────────────────────────────────────────────
// [category, qEn, qFr, aEn, aFr]
const FAQS = [
  ['general', 'What is OHADA law and how does it affect my business?', 'Qu’est-ce que le droit OHADA et quel est son impact sur mon entreprise ?',
    'OHADA is a unified business law framework governing 17 African countries including Cameroon. It standardises company law, commercial law, secured transactions, debt recovery, and arbitration. Our team has deep expertise in OHADA and can advise on compliance, structuring, and dispute resolution under this framework.',
    'L’OHADA est un cadre de droit des affaires unifié qui régit 17 pays africains, dont le Cameroun. Il harmonise le droit des sociétés, le droit commercial, les sûretés, le recouvrement de créances et l’arbitrage. Notre équipe possède une solide expertise OHADA et peut vous conseiller en matière de conformité, de structuration et de règlement des litiges.'],
  ['general', 'Do you offer services in both English and French?', 'Proposez-vous vos services en anglais et en français ?',
    'Yes. LEGAL POWER FIRM is fully bilingual. Our attorneys are fluent in both English and French and can advise, draft documents, negotiate, and represent clients in either language. This is particularly important in Cameroon, which operates under both Common Law (Anglophone regions) and Civil Law (Francophone regions) systems.',
    'Oui. LEGAL POWER FIRM est entièrement bilingue. Nos avocats maîtrisent l’anglais et le français et peuvent conseiller, rédiger, négocier et représenter leurs clients dans l’une ou l’autre langue. C’est essentiel au Cameroun, où coexistent la Common Law (régions anglophones) et le droit civil (régions francophones).'],
  ['general', 'How do I start working with LEGAL POWER FIRM?', 'Comment commencer à travailler avec LEGAL POWER FIRM ?',
    'Contact us by phone, email, or through our consultation form to schedule an initial consultation. We will understand your legal needs and circumstances, then provide a clear proposal outlining our recommended approach, timelines, and fee structure — all handled with strict confidentiality.',
    'Contactez-nous par téléphone, par e-mail ou via notre formulaire de consultation pour planifier un premier rendez-vous. Nous analyserons vos besoins puis vous remettrons une proposition claire précisant l’approche recommandée, les délais et les honoraires — en toute confidentialité.'],
  ['general', 'What types of clients do you serve?', 'Quels types de clients accompagnez-vous ?',
    'We serve a diverse client base including startups, SMEs, multinational corporations, financial institutions, private investors, public entities, and individuals across sectors such as real estate, energy, fintech, manufacturing, healthcare, hospitality, and shipping.',
    'Nous accompagnons une clientèle variée : startups, PME, multinationales, institutions financières, investisseurs privés, entités publiques et particuliers, dans des secteurs tels que l’immobilier, l’énergie, la fintech, l’industrie, la santé, l’hôtellerie et le transport maritime.'],
  ['general', 'Can you protect my trademark or patent across Africa?', 'Pouvez-vous protéger ma marque ou mon brevet en Afrique ?',
    'Yes. Through the African Intellectual Property Organization (OAPI), a single filing in Cameroon protects your brand, patent, industrial design or utility model in all 17 OAPI member states. We handle searches, filings, renewals, oppositions, invalidation actions and infringement litigation.',
    'Oui. Grâce à l’Organisation Africaine de la Propriété Intellectuelle (OAPI), un dépôt unique au Cameroun protège votre marque, brevet, dessin ou modèle industriel ou modèle d’utilité dans les 17 États membres de l’OAPI. Nous gérons les recherches, dépôts, renouvellements, oppositions, actions en nullité et le contentieux en contrefaçon.'],
  ['general', 'Is my information kept confidential?', 'Mes informations restent-elles confidentielles ?',
    'Yes. Client confidentiality is a cornerstone of our professional practice. All information shared with LEGAL POWER FIRM is protected by attorney-client privilege and strict internal policies. You can share your legal concerns with us in complete confidence.',
    'Oui. La confidentialité est un pilier de notre pratique. Toutes les informations communiquées à LEGAL POWER FIRM sont protégées par le secret professionnel et des procédures internes strictes. Vous pouvez nous confier vos préoccupations en toute confiance.'],
  ['fees', 'How are your legal fees structured?', 'Comment vos honoraires sont-ils fixés ?',
    'Our fees reflect the complexity and scope of each matter. We offer fixed fees for defined scope work, hourly billing for advisory matters, and retainer arrangements for ongoing counsel — always discussed and agreed transparently before commencing work.',
    'Nos honoraires reflètent la complexité et l’étendue de chaque dossier. Nous proposons des forfaits pour les missions définies, une facturation horaire pour le conseil et des abonnements pour un accompagnement continu — toujours discutés et convenus en toute transparence avant le début de la mission.'],
  ['fees', 'Can you help with company registration in Cameroon?', 'Pouvez-vous m’aider à immatriculer une société au Cameroun ?',
    'Yes. We provide comprehensive company formation and registration services in Cameroon — selecting the appropriate legal structure under OHADA, preparing incorporation documents, registering with the CFCE, and advising on all regulatory obligations.',
    'Oui. Nous proposons un service complet de création et d’immatriculation de sociétés au Cameroun — choix de la forme juridique adaptée en droit OHADA, préparation des statuts, immatriculation auprès du CFCE et conseil sur l’ensemble des obligations réglementaires.'],
  ['fees', 'Do you assist foreign investors entering the Cameroonian market?', 'Accompagnez-vous les investisseurs étrangers au Cameroun ?',
    'Yes. We provide market entry advice, investment structuring, due diligence, regulatory approvals, joint venture agreements, and ongoing compliance support, plus immigration assistance for expatriate staff.',
    'Oui. Nous offrons des conseils d’entrée sur le marché, la structuration des investissements, des audits, l’obtention des autorisations, la rédaction d’accords de coentreprise et un suivi de conformité, ainsi qu’une assistance en immigration pour le personnel expatrié.'],
  ['fees', 'Can you assist with debt recovery in Cameroon?', 'Pouvez-vous m’aider à recouvrer des créances au Cameroun ?',
    'Yes. We handle pre-litigation recovery through negotiation and formal demand letters, full legal proceedings under the OHADA Uniform Act on Simplified Recovery Procedures, and enforcement of judgments in Cameroon and across Africa.',
    'Oui. Nous assurons le recouvrement amiable par la négociation et les mises en demeure, les procédures judiciaires prévues par l’Acte uniforme OHADA portant organisation des procédures simplifiées de recouvrement, ainsi que l’exécution des décisions au Cameroun et en Afrique.'],
];

// ── Testimonials ────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  { name: 'Kwame Asante', initials: 'KA', companyEn: 'CEO, Pan-African Capital Group', companyFr: 'PDG, Pan-African Capital Group',
    textEn: 'LEGAL POWER FIRM guided our company through a complex cross-border acquisition in Cameroon with remarkable professionalism. Their deep understanding of OHADA law was invaluable to the success of our transaction.',
    textFr: 'LEGAL POWER FIRM a accompagné notre entreprise dans une acquisition transfrontalière complexe au Cameroun avec un professionnalisme remarquable. Leur parfaite maîtrise du droit OHADA a été déterminante pour la réussite de notre opération.' },
  { name: 'Marie-Louise Tchamba', initials: 'ML', companyEn: 'Director, Immo Développement Cameroun', companyFr: 'Directrice, Immo Développement Cameroun',
    textEn: 'We relied on LEGAL POWER FIRM for our real estate development project in Yaoundé. Their bilingual capabilities and local market knowledge made the entire process smooth and legally sound.',
    textFr: 'Nous avons fait confiance à LEGAL POWER FIRM pour notre projet de promotion immobilière à Yaoundé. Leur bilinguisme et leur connaissance du marché local ont rendu tout le processus fluide et juridiquement sûr.' },
  { name: 'Jean-Baptiste Mbarga', initials: 'JB', companyEn: 'MD, Industrie Camerounaise SA', companyFr: 'DG, Industrie Camerounaise SA',
    textEn: 'Their team handled our labour dispute with efficiency and expertise. We secured a favourable outcome within a short timeframe. I highly recommend their services to any business operating in Cameroon.',
    textFr: 'Leur équipe a traité notre litige social avec efficacité et expertise. Nous avons obtenu une issue favorable en peu de temps. Je recommande vivement leurs services à toute entreprise opérant au Cameroun.' },
  { name: 'Fatima Sow', initials: 'FS', companyEn: 'Founder, FinEdge Africa', companyFr: 'Fondatrice, FinEdge Africa',
    textEn: 'From company formation to regulatory compliance, LEGAL POWER FIRM has been an indispensable partner for our fintech startup. Their expertise in digital finance law across Africa is unmatched.',
    textFr: 'De la création de la société à la conformité réglementaire, LEGAL POWER FIRM a été un partenaire indispensable pour notre startup fintech. Leur expertise en droit de la finance numérique en Afrique est inégalée.' },
];

const SETTINGS = {
  email: 'info@legalpowerfirm.cm',
  phone: '+237 653 332 269',
  whatsapp: '237653332269',
  addressEn: 'Yaoundé, Cameroon',
  addressFr: 'Yaoundé, Cameroun',
  hoursEn: 'Mon – Fri: 8:00 AM – 6:00 PM',
  hoursFr: 'Lun – Ven : 8 h 00 – 18 h 00',
  linkedin: '#', twitter: '#', facebook: '#', instagram: '#',
  notifyEmail: '',
};

async function main() {
  let created = { services: 0, team: 0, faqs: 0, testimonials: 0, settings: 0 };

  for (const [i, [slug, icon, featured, titleEn, titleFr, summaryEn, summaryFr]] of SERVICES.entries()) {
    const exists = await prisma.service.findUnique({ where: { slug } });
    if (exists) continue;
    const extra = slug === 'intellectual-property' ? IP_DETAIL : {};
    await prisma.service.create({ data: { slug, icon, featured, titleEn, titleFr, summaryEn, summaryFr, sortOrder: (i + 1) * 10, ...extra } });
    created.services++;
  }

  if ((await prisma.teamMember.count()) === 0) {
    for (const [i, m] of TEAM.entries()) {
      await prisma.teamMember.create({ data: { ...m, sortOrder: (i + 1) * 10 } });
      created.team++;
    }
  }

  if ((await prisma.faq.count()) === 0) {
    for (const [i, [category, questionEn, questionFr, answerEn, answerFr]] of FAQS.entries()) {
      await prisma.faq.create({ data: { category, questionEn, questionFr, answerEn, answerFr, sortOrder: (i + 1) * 10 } });
      created.faqs++;
    }
  }

  if ((await prisma.testimonial.count()) === 0) {
    for (const [i, t] of TESTIMONIALS.entries()) {
      await prisma.testimonial.create({ data: { ...t, sortOrder: (i + 1) * 10 } });
      created.testimonials++;
    }
  }

  for (const [key, value] of Object.entries(SETTINGS)) {
    const exists = await prisma.setting.findUnique({ where: { key } });
    if (!exists) { await prisma.setting.create({ data: { key, value } }); created.settings++; }
  }

  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
  if (ADMIN_EMAIL && ADMIN_PASSWORD) {
    const email = ADMIN_EMAIL.trim().toLowerCase();
    if (!(await prisma.adminUser.findUnique({ where: { email } }))) {
      await prisma.adminUser.create({
        data: { email, name: ADMIN_NAME || 'Administrator', passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12) },
      });
      console.log(`Created admin user ${email}`);
    }
  }

  console.log('Seed complete — created:', created);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
