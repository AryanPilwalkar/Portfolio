// src/data/creativeNodeData.js
// Derived from about.js, skills.js, projects.js, constants.js
// Each entry has: label (short), body (one line), detail (optional extra)

import { about } from './about'
import { skillCategories } from './skills'
import { projects } from './projects'
import { SOCIAL } from './constants'

// ── About nodes ───────────────────────────────────────────────────────────────
// We pull from about.highlights + education + role summary.
// Capped at CORE_SIZE (9) — only the first N entries are used.
export const aboutNodes = [
  {
    label: 'Role',
    body: about.role,
    detail: about.tagline,
  },
  {
    label: 'Location',
    body: about.location,
    detail: about.available ? 'Open to internships' : null,
  },
  ...about.highlights.map((highlight) => ({
    label: highlight.title,
    body:
      highlight.description.slice(0, 72) +
      (highlight.description.length > 72 ? '…' : ''),
    detail: null,
  })),
  {
    label: 'Education',
    body: about.education[0]?.degree ?? '',
    detail: about.education[0]?.grade ?? '',
  },
  {
    label: 'Currently learning',
    body: about.currentlyLearning.join(', '),
    detail: null,
  },
]

// ── Skills nodes ──────────────────────────────────────────────────────────────
// Flatten all skill categories, pick the top 9 by level.
const allSkills = skillCategories.flatMap((category) =>
  category.skills.map((skill) => ({
    ...skill,
    category: category.label,
  }))
)

allSkills.sort((a, b) => b.level - a.level)

export const skillNodes = allSkills.slice(0, 9).map((skill) => ({
  label: skill.name,
  body: `${skill.proficiency} · ${skill.level}%`,
  detail: skill.category,
}))

// ── Project nodes ─────────────────────────────────────────────────────────────
// One node per project. Max 9.
export const projectNodes = projects.slice(0, 9).map((project) => ({
  label: project.title,
  body: project.tagline,
  detail: `Tools: ${project.tools.slice(0, 3).join(', ')}`,
  url: project.githubUrl ?? project.liveUrl ?? null,
}))

// ── Contact nodes ─────────────────────────────────────────────────────────────
export const contactNodes = [
  {
    label: 'Email',
    body: SOCIAL.email,
    detail: 'Direct inquiries & opportunities',
    url: `mailto:${SOCIAL.email}`,
  },
  {
    label: 'LinkedIn',
    body: 'Professional Network',
    detail: 'Connect with Aryan Pilwalkar',
    url: SOCIAL.linkedin,
  },
  {
    label: 'GitHub',
    body: 'Open Source Code',
    detail: 'Analytics repositories & notebooks',
    url: SOCIAL.github,
  },
]

// ── Section map ───────────────────────────────────────────────────────────────
// Used by ScrollConstellation and App to look up data per section.
export const SECTION_NODE_DATA = {
  about: aboutNodes,
  skills: skillNodes,
  projects: projectNodes,
  contact: contactNodes,
}
