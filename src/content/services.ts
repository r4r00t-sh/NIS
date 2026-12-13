export type Service = {
  slug: string;
  number: string;
  title: string;
  intro: string;
  capabilities: string[];
  tone: "cream" | "sand" | "sage" | "pine" | "ink";
  slab: "screens" | "stack" | "shield" | "layers" | "flow";
};

export const servicesIntro = {
  eyebrow: "Services",
  title: "Services",
};

export const services: Service[] = [
  {
    slug: "websites",
    number: "01",
    title: "Website Design and Development",
    intro:
      "We design and develop websites that help businesses communicate clearly, reach customers, and establish a professional online presence. Our work considers usability, responsiveness, performance, accessibility, and the goals of the organization.",
    capabilities: [
      "Corporate and business websites.",
      "E-commerce websites and online stores.",
      "Custom websites and web applications.",
      "Booking and enquiry platforms.",
      "Landing pages and campaign websites.",
      "Website redesign and improvement.",
      "Payment gateway and third-party integrations.",
      "Website maintenance and technical support.",
    ],
    tone: "cream",
    slab: "screens",
  },
  {
    slug: "software",
    number: "02",
    title: "Custom Software and Application Development",
    intro:
      "When off-the-shelf tools do not fit a business process, custom software can provide a more suitable approach. We develop applications around defined requirements, workflows, and users.",
    capabilities: [
      "Custom web-based applications.",
      "Business and operational management systems.",
      "Database-driven applications.",
      "API development and integration.",
      "Internal tools and dashboards.",
      "Workflow and process automation.",
      "Integration with third-party platforms.",
    ],
    tone: "sand",
    slab: "stack",
  },
  {
    slug: "security",
    number: "03",
    title: "Cybersecurity",
    intro:
      "Security is an important consideration in modern digital operations. We take a security-conscious approach to technology and help clients understand and address potential weaknesses in their systems. Depending on project scope and authorization, cybersecurity services may include the work below. All security testing is undertaken only with appropriate authorization and an agreed scope.",
    capabilities: [
      "Vulnerability assessment.",
      "Web application security assessment.",
      "Network security assessment.",
      "Security configuration review and hardening.",
      "Security monitoring solutions.",
      "Security guidance and consultation.",
    ],
    tone: "sage",
    slab: "shield",
  },
  {
    slug: "infrastructure",
    number: "04",
    title: "IT Infrastructure and Cloud Solutions",
    intro:
      "Reliable infrastructure supports the availability and performance of websites, applications, and business systems. We assist with the deployment, configuration, and ongoing technical management of IT environments.",
    capabilities: [
      "Linux server deployment and administration.",
      "VPS and hosting infrastructure.",
      "Website and application deployment.",
      "Server configuration and optimization.",
      "Infrastructure monitoring.",
      "Backup and maintenance planning.",
      "Web server and hosting-panel management.",
    ],
    tone: "pine",
    slab: "layers",
  },
  {
    slug: "automation",
    number: "05",
    title: "Business Automation and Digital Transformation",
    intro:
      "We help businesses explore ways to improve everyday operations through digital systems, integrations, and automation. The right approach depends on the client's processes, existing systems, and business objectives.",
    capabilities: [
      "Customer relationship management (CRM) implementation.",
      "Enterprise resource planning (ERP) customization.",
      "Business workflow automation.",
      "Digital record and process management.",
      "System and API integrations.",
      "Operational dashboards and reporting.",
    ],
    tone: "ink",
    slab: "flow",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
