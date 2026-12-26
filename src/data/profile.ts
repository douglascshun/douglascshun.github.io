import type { Loc } from '../i18n/useLoc'
import { certifications } from './certifications'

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
      'Top 6% no ranking global do TryHackMe e 1º lugar na Liga de Ouro semanal da plataforma. Aberto a oportunidades como Desenvolvedor de Software, Backend ou Full Stack. Gosto de automatizar o tedioso, documentar o achado e transformar conhecimento técnico em conteúdo que a comunidade usa.',
    ],
    en: [
      'Backend and full stack software developer, focused on REST APIs, system integrations, ERP and process automation. I work end to end: I understand the business rules, model the data, build the APIs and integrate the systems that need to talk to each other. My edge is security: I come from pentest and AppSec and build with an attacker mindset from the code up.',
      'Top 6% on TryHackMe worldwide and 1st place in the platform\'s weekly Gold League. Open to Software Developer, Backend or Full Stack roles. I automate the tedious, document the finding, and turn technical knowledge into content the community actually uses.',
    ],
  } as Loc<string[]>,
  stats: [
    { value: 6, suffix: '%', label: { pt: 'Top TryHackMe', en: 'Top TryHackMe' } as Loc },
    { value: 5, suffix: '', label: { pt: 'Projetos públicos', en: 'Public projects' } as Loc },
    { value: 256, suffix: '+', label: { pt: 'Aulas documentadas', en: 'Lessons documented' } as Loc },
    { value: certifications.length, suffix: '', label: { pt: 'Certificações', en: 'Certifications' } as Loc },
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
    year: '2024',
    tag: 'offensive',
    title: { pt: 'Bug Hunter na Bugcrowd (trainee)', en: 'Bug Hunter at Bugcrowd (trainee)' },
    body: {
      pt: 'De nov/2024 a set/2025: bug bounty em aplicações web e APIs, com reconhecimento, validação de impacto e relatórios com evidências.',
      en: 'Nov 2024 to Sep 2025: bug bounty on web apps and APIs, with recon, impact validation and evidence-backed reports.',
    },
  },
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
    year: '2025',
    tag: 'build',
    title: { pt: 'Analista de Segurança pelo CNPJ próprio', en: 'Security Analyst through my own company' },
    body: {
      pt: 'Desde jun/2025: pentests internos e externos em Linux, Windows, web e APIs (OWASP Top 10), automação em Python, Bash e PowerShell e relatórios com base na ISO 27001.',
      en: 'Since Jun 2025: internal and external pentests on Linux, Windows, web and APIs (OWASP Top 10), automation in Python, Bash and PowerShell, and ISO 27001 based reports.',
    },
  },
  {
    year: '2026',
    tag: 'build',
    title: { pt: 'Full Stack em proptech (temporário)', en: 'Full Stack at a proptech (temporary)' },
    body: {
      pt: 'De fev a mai/2026, empresa confidencial: plataforma de ponta a ponta com feeds XML no padrão VRSync, rate limiting, auditoria append-only, deploy blue/green, Playwright e AWS.',
      en: 'Feb to May 2026, confidential company: end-to-end platform with VRSync XML feeds, rate limiting, append-only auditing, blue/green deploys, Playwright and AWS.',
    },
  },
  {
    year: '2026',
    tag: 'build',
    title: { pt: 'Engenheiro de Software Full Stack na Atol Incorporadora', en: 'Full Stack Software Engineer at Atol Incorporadora' },
    body: {
      pt: 'De mai a out/2026: intranet corporativa (RH, acessos, obras) com FastAPI, PostgreSQL e Next.js, LLMs para OCR de documentos e SAST e testes como gates de merge.',
      en: 'May to Oct 2026: corporate intranet (HR, access, construction sites) with FastAPI, PostgreSQL and Next.js, LLMs for document OCR, and SAST and tests as merge gates.',
    },
  },
  {
    year: '2026',
    tag: 'build',
    title: { pt: 'ERP em Odoo para a Be Happy Tabacaria (freelance)', en: 'Odoo ERP for Be Happy Tabacaria (freelance)' },
    body: {
      pt: 'De jul a set/2026: ERP em Odoo 18 com PDV e conciliação de caixa, RBAC, transferência e reabastecimento de estoque, em Docker com PostgreSQL.',
      en: 'Jul to Sep 2026: Odoo 18 ERP with POS and cash reconciliation, RBAC, stock transfers and replenishment, on Docker with PostgreSQL.',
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
    tag: 'build',
    title: { pt: 'Backend e Full Stack, com segurança como diferencial', en: 'Backend and Full Stack, with security as my edge' },
    body: {
      pt: 'Atendo projetos pelo meu CNPJ e estou aberto a oportunidades como Desenvolvedor de Software, Backend ou Full Stack.',
      en: 'I take on projects through my own company and I am open to Software Developer, Backend or Full Stack roles.',
    },
  },
]
