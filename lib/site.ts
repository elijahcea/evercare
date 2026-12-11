export const SITE = {
  name: "EverCare",
  phoneDisplay: "1 (866) 861-1120",
  phoneTel: "+18668611120",
  tty: "711",
  // TODO: replace with the real contact email
  email: "info@example.com",
  hours: "Mon – Fri, 9 a.m. – 6 p.m. EST",
} as const;

export const PHONE_LABEL = `${SITE.phoneDisplay} | TTY ${SITE.tty}`;
