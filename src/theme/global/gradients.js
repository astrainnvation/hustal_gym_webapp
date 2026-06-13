const gradients = {
  primary:
    "linear-gradient(135deg,#ff1f3d 0%,#ff0055 100%)",

  dark:
    "linear-gradient(180deg,#0f0f10 0%,#050505 100%)",

  glass:
    `
      linear-gradient(
        135deg,
        rgba(255,255,255,0.06),
        rgba(255,255,255,0.02)
      )
    `,

  heroOverlay:
    `
      linear-gradient(
        90deg,
        rgba(0,0,0,0.92) 0%,
        rgba(0,0,0,0.65) 45%,
        rgba(0,0,0,0.35) 100%
      )
    `,

  redGlow:
    `
      radial-gradient(
        circle,
        rgba(255,31,61,0.25),
        transparent 70%
      )
    `,

  cardGlow:
    `
      linear-gradient(
        180deg,
        rgba(255,31,61,0.08),
        rgba(255,255,255,0.02)
      )
    `,
};

export default gradients;