export const routes = {
  home: "/",
  about: "/about",
  services: "/services",
  industries: "/industries",
  resources: "/resources",
  career: "/career",
  contact: "/contact",
} as const;

export const navLinks = [
  { label: "Home", href: routes.home },
  { label: "About", href: routes.about },
  { label: "Contact", href: routes.contact },
];

export const footerLinks = [
  { label: "Home", href: routes.home },
  { label: "About", href: routes.about },
  { label: "Services", href: routes.services },
  { label: "Industries", href: routes.industries },
  { label: "Resources", href: routes.resources },
  { label: "Career", href: routes.career },
  { label: "Contact", href: routes.contact },
];
