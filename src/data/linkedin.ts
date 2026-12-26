import type { Loc } from '../i18n/useLoc'

export const linkedinProfile = 'https://www.linkedin.com/in/cshunderlick/'

const post = (id: string) => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`

export type LinkedInPost = {
  /** URL do post (deixe o perfil como fallback até ter o link do post). */
  url: string
  /** AAAA-MM-DD */
  date: string
  /** Impressões do post, foto de 26/12/2026 na página de atividade do perfil. */
  views: number
  title: Loc
  excerpt: Loc
  tags: string[]
}

/**
 * Feed curado. Site estático não acessa a API do LinkedIn, então mantemos
 * destaques aqui. Para automatizar: o bot `automacao-linkedin` pode anexar
 * cada publicação a este arquivo (ou a um posts.json) a cada post.
 */
/** Mais visto primeiro. Fora da lista: posts de busca de vaga e repetidos. */
export const linkedinPosts: LinkedInPost[] = [
  {
    url: post('7349209058123444224'),
    date: '2025-07-10',
    views: 7301,
    title: { pt: 'Como eu reinventei meu acesso remoto', en: 'How I reinvented my remote access' },
    excerpt: {
      pt: 'Do RDP preso à rede local a uma malha privada com Tailscale e WireGuard: acesso de qualquer lugar, sem abrir porta no roteador.',
      en: 'From RDP stuck on the local network to a private mesh with Tailscale and WireGuard: access from anywhere, with no open ports on the router.',
    },
    tags: ['Tailscale', 'WireGuard'],
  },
  {
    url: post('7402470697442127873'),
    date: '2025-12-04',
    views: 7188,
    title: { pt: 'Relatório de pentest público: root shell em menos de 2 horas', en: 'Public pentest report: root shell in under 2 hours' },
    excerpt: {
      pt: 'Relatório de 24 páginas da máquina Poster (TryHackMe): RCE via PostgreSQL exposto, escalada até root e plano de remediação.',
      en: 'A 24-page report on the Poster machine (TryHackMe): RCE through an exposed PostgreSQL, escalation to root and a remediation plan.',
    },
    tags: ['Pentest', 'PostgreSQL'],
  },
  {
    url: post('7403579271824179200'),
    date: '2025-12-07',
    views: 1496,
    title: { pt: 'Relatório de invasão: máquina Meow, do Hack The Box', en: 'Pentest report: the Meow machine from Hack The Box' },
    excerpt: {
      pt: 'Telnet exposto com login de root sem senha, CVSS 10.0 e comprometimento total em cerca de 5 minutos.',
      en: 'Exposed Telnet with passwordless root login, CVSS 10.0 and full compromise in about 5 minutes.',
    },
    tags: ['RedTeam', 'HackTheBox'],
  },
  {
    url: post('7386701360810950656'),
    date: '2025-10-22',
    views: 975,
    title: { pt: 'Ethical Hacking: um dos 56 concluintes entre 180 inscritos', en: 'Ethical Hacking: one of 56 graduates out of 180 applicants' },
    excerpt: {
      pt: 'Conclusão da turma 06 do curso de Introdução ao Ethical Hacking da Academia do Hacker Ético (EHA/IFRN).',
      en: 'Completed class 06 of the Introduction to Ethical Hacking course by Academia do Hacker Ético (EHA/IFRN).',
    },
    tags: ['EthicalHacking', 'IFRN'],
  },
  {
    url: post('7389334628211290112'),
    date: '2025-10-29',
    views: 699,
    title: { pt: '60 horas de Ethical Hacking na prática', en: '60 hands-on hours of Ethical Hacking' },
    excerpt: {
      pt: 'Reconhecimento, scanning, exploração e relatório de vulnerabilidades, com estudo de pentest web em paralelo.',
      en: 'Recon, scanning, exploitation and vulnerability reporting, with web pentest study alongside.',
    },
    tags: ['EthicalHacking', 'Pentest'],
  },
  {
    url: post('7345240665812807680'),
    date: '2025-06-29',
    views: 588,
    title: { pt: '1º lugar na Liga de Ouro do TryHackMe', en: '1st place in the TryHackMe Gold League' },
    excerpt: {
      pt: 'Uma semana de labs de segurança ofensiva e defensiva contra cerca de 30 participantes.',
      en: 'A week of offensive and defensive security labs against about 30 participants.',
    },
    tags: ['TryHackMe', 'CTF'],
  },
  {
    url: post('7398086519829286913'),
    date: '2025-11-22',
    views: 418,
    title: { pt: 'As 4 principais escolas de pentest e como diferem na prática', en: 'The 4 main schools of pentesting and how they differ in practice' },
    excerpt: {
      pt: 'OSSTMM, NIST, OWASP e outras: filosofia, foco, estrutura do relatório e público ideal de cada uma.',
      en: 'OSSTMM, NIST, OWASP and more: philosophy, focus, report structure and ideal audience for each.',
    },
    tags: ['OSSTMM', 'OWASP'],
  },
]
