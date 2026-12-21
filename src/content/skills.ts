/**
 * Brand marks use simple-icons or a local SVG. Use a tint for marks that
 * would otherwise disappear against the dark background.
 */
import {
  siAngular, siAnthropic, siCelery, siDeepgram, siDjango, siDocker, siElasticsearch, siEthereum,
  siFastapi, siFfmpeg, siGithubactions, siGoogle, siHuggingface, siKubernetes, siLangchain, siLanggraph,
  siModelcontextprotocol, siMongodb, siNestjs, siNextdotjs, siNodedotjs, siOpencv,
  siPostgresql, siPython, siQdrant, siReact, siRedis, siSolidity, siTailwindcss,
  siTerraform, siTypescript,
} from "simple-icons";

export type Skill = {
  name: string;
  tint?: string;
  icon?: { path: string; hex: string };
  logo?: { src: string; width: number; height: number };
};

export const skillGroups: { title: string; skills: Skill[]; specialties?: string[] }[] = [
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "TypeScript", icon: siTypescript },
      { name: "NestJS", icon: siNestjs },
      { name: "Python", icon: siPython },
      { name: "Django", icon: siDjango, tint: "#55c99f" },
      { name: "FastAPI", icon: siFastapi },
      { name: "Celery", icon: siCelery },
      { name: "FFmpeg", icon: siFfmpeg },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "Angular", icon: siAngular, tint: "#fa577e" },
      { name: "Tailwind CSS", icon: siTailwindcss },
    ],
  },
  {
    title: "AI & agents",
    skills: [
      { name: "LangGraph", icon: siLanggraph },
      { name: "LangChain", icon: siLangchain },
      { name: "Anthropic API", icon: siAnthropic, tint: "#e39974" },
      { name: "MCP", icon: siModelcontextprotocol },
      { name: "Qdrant", icon: siQdrant },
      { name: "Google ADK", icon: siGoogle },
      { name: "LlamaIndex" },
      { name: "smolagents", icon: siHuggingface },
      { name: "Deepgram", icon: siDeepgram },
      { name: "OpenCV", icon: siOpencv },
    ],
    specialties: [
      "Retrieval-augmented generation (RAG)",
      "LLM fine-tuning",
      "Agent evaluations",
      "Agent safety",
      "Model deployment",
      "Inference cost optimization",
    ],
  },
  {
    title: "Data",
    skills: [
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "Redis", icon: siRedis },
      { name: "MongoDB", icon: siMongodb },
      { name: "Elasticsearch", icon: siElasticsearch },
    ],
  },
  {
    title: "Cloud & delivery",
    skills: [
      { name: "AWS", logo: { src: "/logos/aws.svg", width: 32, height: 19 } },
      { name: "Azure", logo: { src: "/logos/azure.svg", width: 22, height: 22 } },
      { name: "Terraform", icon: siTerraform },
      { name: "Docker", icon: siDocker },
      { name: "Kubernetes", icon: siKubernetes },
      { name: "GitHub Actions", icon: siGithubactions },
    ],
  },
  {
    title: "Blockchain",
    skills: [
      { name: "Ethereum", icon: siEthereum, tint: "#9fafff" },
      { name: "Solidity", icon: siSolidity, tint: "#b1b3c2" },
      { name: "Hyperledger Fabric" },
    ],
  },
];
