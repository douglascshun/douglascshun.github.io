import type { Loc } from '../i18n/useLoc'

export const profile = {
  name: 'Douglas Cshunderlick',
  handle: 'douglascshun',
  alias: 'r4bbi7',
  avatar: 'https://github.com/douglascshun.png',
  role: {
    pt: 'Desenvolvedor de Software · Backend e Full Stack · Segurança Ofensiva e AppSec',
    en: 'Software Developer · Backend and Full Stack · Offensive Security and AppSec',
  } as Loc,
  bio: {
    pt: [
      'Desenvolvedor de software backend e full stack, com foco em APIs REST, integrações entre sistemas, ERP e automação de processos. Atuo de ponta a ponta: entendo a regra de negócio, modelo os dados, construo as APIs e integro os sistemas que precisam conversar entre si. O diferencial é a segurança: venho de pentest e AppSec e desenvolvo pensando como atacante desde o código.',
      'Top 6% no ranking global do TryHackMe e em preparação para o OSCP. Gosto de automatizar o tedioso, documentar o achado e transformar conhecimento técnico em conteúdo que a comunidade usa.',
    ],
    en: [
      'Backend and full stack software developer, focused on REST APIs, system integrations, ERP and process automation. I work end to end: I understand the business rules, model the data, build the APIs and integrate the systems that need to talk to each other. My edge is security: I come from pentest and AppSec and build with an attacker mindset from the code up.',
      'Top 6% on TryHackMe worldwide and preparing for the OSCP. I automate the tedious, document the finding, and turn technical knowledge into content the community actually uses.',
    ],
  } as Loc<string[]>,
  stats: [
    { value: 6, suffix: '%', label: { pt: 'Top TryHackMe', en: 'Top TryHackMe' } as Loc },
    { value: 5, suffix: '', label: { pt: 'Projetos públicos', en: 'Public projects' } as Loc },
    { value: 256, suffix: '+', label: { pt: 'Aulas documentadas', en: 'Lessons documented' } as Loc },
    { value: 40, suffix: '', label: { pt: 'Certificações', en: 'Certifications' } as Loc },
  ],
  contacts: [
    { kind: 'github', label: { pt: 'GitHub', en: 'GitHub' } as Loc, value: '@douglascshun', href: 'https://github.com/douglascshun' },
    {
      kind: 'linkedin',
      label: { pt: 'LinkedIn', en: 'LinkedIn' } as Loc,
      value: 'cshunderlick',
      href: 'https://www.linkedin.com/in/cshunderlick/',
    },
    { kind: 'tryhackme', label: { pt: 'TryHackMe', en: 'TryHackMe' } as Loc, value: 'D.r4bbi7', href: 'https://tryhackme.com/p/D.r4bbi7' },
    { kind: 'email', label: { pt: 'E-mail', en: 'Email' } as Loc, value: 'douglascshunderlick@gmail.com', href: 'mailto:douglascshunderlick@gmail.com' },
    { kind: 'whatsapp', label: { pt: 'WhatsApp', en: 'WhatsApp' } as Loc, value: '(12) 98237-1002', href: 'https://wa.me/5512982371002' },
    { kind: 'services', label: { pt: 'Serviços', en: 'Services' } as Loc, value: 'site-servicos.douglascshunderlick.workers.dev', href: 'https://site-servicos.douglascshunderlick.workers.dev' },
  ],
}

export type TimelineItem = {
  year: string
  title: Loc
  body: Loc
  tag: 'edu' | 'offensive' | 'build' | 'win'
}

export const timeline: TimelineItem[] = [
  {
    year: '2025',
    tag: 'offensive',
    title: { pt: 'Imersão em Segurança Ofensiva', en: 'Diving into Offensive Security' },
    body: {
      pt: 'Início da jornada prática em pentest: labs no TryHackMe e HackTheBox, enumeração, exploração e privilege escalation em Linux.',
      en: 'Hands-on pentest journey begins: TryHackMe and HackTheBox labs, enumeration, exploitation and Linux privilege escalation.',
    },
  },
  {
    year: '2025',
    tag: 'win',
    title: { pt: 'Top 6% no TryHackMe', en: 'Top 6% on TryHackMe' },
    body: {
      pt: 'Entrada no top 6% global do ranking, com relatórios profissionais de comprometimento (Poster, Meow) documentados.',
      en: 'Reached the global top 6%, with professional compromise reports (Poster, Meow) documented.',
    },
  },
  {
    year: '2026',
    tag: 'edu',
    title: { pt: 'MBA em Segurança da Informação', en: 'MBA in Information Security' },
    body: {
      pt: 'Pós-graduação cobrindo do networking à governança (LGPD/GDPR), CyberOps, CSIRT, Cloud e IoT security. Concluído em 2026.',
      en: 'Graduate program spanning networking to governance (LGPD/GDPR), CyberOps, CSIRT, Cloud and IoT security. Completed in 2026.',
    },
  },
  {
    year: '2026',
    tag: 'edu',
    title: { pt: 'Pós em Engenharia de Software', en: 'Postgraduate in Software Engineering' },
    body: {
      pt: 'Segunda pós na União das Américas: Java, dados, BI, nuvem AWS, UX/UI e gestão de projetos, com o caderno publicado sozinho no GitHub.',
      en: 'Second postgraduate program at União das Américas: Java, data, BI, AWS cloud, UX/UI and project management, with the notebook auto-published to GitHub.',
    },
  },
  {
    year: '2026',
    tag: 'build',
    title: { pt: 'Ferramentas & automação própria', en: 'Custom tooling & automation' },
    body: {
      pt: 'Desenvolvimento de ferramentas: automação de conteúdo com IA, cyber range P2P monitorado e scanner de bug hunting.',
      en: 'Built tooling: AI content automation, a monitored P2P cyber range and a bug-hunting scanner.',
    },
  },
  {
    year: 'now',
    tag: 'offensive',
    title: { pt: 'Preparação OSCP', en: 'OSCP preparation' },
    body: {
      pt: 'Foco atual: aprofundar exploração, Active Directory e web pentest rumo à certificação OSCP.',
      en: 'Current focus: deepening exploitation, Active Directory and web pentest toward the OSCP.',
    },
  },
]
