import type { NextConfig } from "next";

const config: NextConfig = {
  // Keep the repository's Graffino instructions as the managed agent rules.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
