/** Featured work, with the longer technical notes shown in the project viewer. */
export type Project = {
  title: string;
  tag: string;
  url: string;
  summary: string;
  detail: string;
  metric: { value: string; label: string };
  stack: string[];
  art: "wave" | "layers" | "orbit" | "helix";
};

export const projects: Project[] = [
  {
    title: "Cur8IQ",
    url: "https://www.cur8iq.ai/",
    tag: "PhoenixLabs · AI video platform",
    summary:
      "I built a platform that finds highlights in long videos and podcasts, scores each clip and reframes it for vertical screens.",
    detail:
      "As the sole engineer, I built the creator portal, video pipeline and cloud infrastructure. For automatic reframing, I read H.264 frames in sequence and ran face detection on smaller frames. That brought analysis down from 180 to 7 CPU-seconds per clip.",
    metric: { value: "25×", label: "less CPU time per clip" },
    stack: ["Python", "Django", "LangGraph", "Qdrant", "Next.js", "AWS"],
    art: "wave",
  },
  {
    title: "Workflow engine",
    url: "https://www.dpworld.com/en",
    tag: "DP World · Enterprise platform",
    summary:
      "I designed a configurable engine for approvals that span multiple departments and levels of management.",
    detail:
      "I led the architecture of the web and mobile applications and built the approval engine. I also set up automated deployments on AWS EKS with Terraform and mentored the team through design and code reviews.",
    metric: { value: "Technical lead", label: "Web and mobile architecture" },
    stack: ["AWS EKS", "Terraform", "CI/CD"],
    art: "layers",
  },
  {
    title: "RareEdition",
    url: "https://www.rareedition.com/",
    tag: "Product engineering · Cloud delivery",
    summary:
      "I led a team of engineers, designers and QA specialists and automated the setup of new cloud environments.",
    detail:
      "I owned the AWS infrastructure and deployment pipeline while building core product features. Moving provisioning to CloudFormation and the Serverless Framework cut setup time from three weeks to two hours.",
    metric: { value: "3 weeks → 2 hours", label: "infrastructure setup" },
    stack: ["TypeScript", "NestJS", "Angular", "PostgreSQL", "AWS"],
    art: "orbit",
  },
  {
    title: "Oral Genome",
    url: "https://www.oralgenome.com/",
    tag: "Digital health · Engineering leadership",
    summary:
      "As VP of Engineering, I led the team building Oral Genome’s saliva testing platform, from the web application to cloud infrastructure and ML deployment.",
    detail:
      "I worked directly with the CEO and CTO on engineering priorities. Alongside hands-on product work, I designed failover strategies for the platform and managed vendors for penetration testing and SOC 2 audits.",
    metric: { value: "VP of Engineering", label: "Contract engagement" },
    stack: ["AWS", "Machine learning", "Application security", "SOC 2"],
    art: "helix",
  },
];

export const earlier = [
  {
    title: "ZenSmartBlox",
    summary: "Platform for provisioning Hyperledger Fabric networks on Kubernetes.",
  },
  {
    title: "Smart Digital Cloning",
    summary: "Real-time IoT vehicle data connected to a digital twin.",
  },
  {
    title: "Supply-chain traceability",
    summary: "Immutable product tracking with Hyperledger Fabric, IPFS, and IoT data.",
  },
  {
    title: "Cryptocurrency exchange integrations",
    summary: "Connected Ethereum tokens to wallets and cryptocurrency exchanges using Web3.js.",
  },
  {
    title: "CAVO",
    summary: "Integrated Epic and Cerner data into searchable medical records for Advent Health Partners.",
    url: "https://trendhealthpartners.com/payer-solutions/how-cavo-works/",
  },
];
