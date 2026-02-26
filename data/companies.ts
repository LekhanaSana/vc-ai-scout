export type Company = {
  id: string;
  name: string;
  website: string;
  sector: string;
  stage: string;
  location: string;
  description: string;
};

export const companies: Company[] = [
  {
    id: "1",
    name: "DevFlow",
    website: "https://devflow.com",
    sector: "B2B SaaS",
    stage: "Seed",
    location: "US",
    description: "Workflow automation tools for developers",
  },
  {
    id: "2",
    name: "DataNest",
    website: "https://datanest.ai",
    sector: "Data Infrastructure",
    stage: "Pre-Seed",
    location: "Europe",
    description: "Cloud-native analytics infrastructure",
  },
  {
    id: "3",
    name: "CloudMetric",
    website: "https://cloudmetric.io",
    sector: "DevOps",
    stage: "Series A",
    location: "India",
    description: "Observability and monitoring platform for cloud teams",
  },
];
