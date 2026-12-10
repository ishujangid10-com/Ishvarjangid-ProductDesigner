const base = (props) => ({
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  ...props,
});

export const Instagram = (p) => (
  <svg {...base(p)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

export const LinkedIn = (p) => (
  <svg {...base({ ...p, fill: 'currentColor', stroke: 'none' })}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6V21h-4v-5.1c0-1.22-.02-2.8-1.7-2.8-1.71 0-1.97 1.33-1.97 2.7V21h-4z" />
  </svg>
);

export const Behance = (p) => (
  <svg {...base({ ...p, fill: 'currentColor', stroke: 'none' })}>
    <path d="M8.2 11.4c.9-.4 1.5-1.2 1.5-2.4C9.7 6.8 8.1 6 6 6H1.5v12H6.2c2.2 0 4.1-1 4.1-3.4 0-1.5-.7-2.7-2.1-3.2zM3.9 8h1.9c.8 0 1.5.2 1.5 1.1 0 .9-.6 1.2-1.4 1.2h-2zm2.1 7.9H3.9v-3.4h2.2c.9 0 1.6.4 1.6 1.7 0 1.3-.8 1.7-1.7 1.7zM15 7h5.4v1.4H15zm2.8 2.4c-2.6 0-4.3 1.9-4.3 4.4 0 2.6 1.6 4.4 4.3 4.4 2 0 3.4-.9 4-2.9h-2.1c-.2.7-1 1.1-1.8 1.1-1.3 0-2-.8-2-2.1h6c.2-2.7-1.2-4.9-4.1-4.9zm-1.9 3.5c.1-1.1.8-1.8 1.9-1.8 1.1 0 1.7.7 1.8 1.8z" />
  </svg>
);

export const Dribbble = (p) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.6 3.7c2.9 3.6 5 8.3 6.4 16.5M3.1 10.4c5.4.2 10.3-.9 14.1-4.3M5.6 18.4c3-4.4 8-6.4 15.1-5.4" />
  </svg>
);

export const Mail = (p) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const Phone = (p) => (
  <svg {...base(p)}>
    <path d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);

export const Pin = (p) => (
  <svg {...base(p)}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const ArrowUpRight = (p) => (
  <svg {...base(p)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ArrowRight = (p) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const Download = (p) => (
  <svg {...base(p)}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);

export const Plus = (p) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Close = (p) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const Sparkle = (p) => (
  <svg {...base(p)}>
    <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z" />
  </svg>
);

export const UxIcon = (p) => (
  <svg {...base(p)}>
    <rect x="3" y="4" width="18" height="14" rx="2.5" />
    <path d="M3 8h18M7 12h5M7 15h3" />
    <circle cx="16.5" cy="13.5" r="2" />
  </svg>
);

export const ToolsIcon = (p) => (
  <svg {...base(p)}>
    <path d="M14 4l6 6-10 10H4v-6z" />
    <path d="M12 6l6 6" />
  </svg>
);

export const AiIcon = (p) => (
  <svg {...base(p)}>
    <path d="M12 3c.5 3.8 2 5.3 5.8 5.8-3.8.5-5.3 2-5.8 5.8-.5-3.8-2-5.3-5.8-5.8C10 8.3 11.5 6.8 12 3z" />
    <path d="M18.5 14.5c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5zM6 15.5c.2 1.3.7 1.8 2 2-1.3.2-1.8.7-2 2-.2-1.3-.7-1.8-2-2 1.3-.2 1.8-.7 2-2z" />
  </svg>
);

export const GradCap = (p) => (
  <svg {...base(p)}>
    <path d="M2 9.5 12 5l10 4.5L12 14z" />
    <path d="M6 11.5V16c2.5 2 9.5 2 12 0v-4.5M22 9.5V15" />
  </svg>
);

export const socialIcon = { instagram: Instagram, linkedin: LinkedIn, behance: Behance, dribbble: Dribbble };
