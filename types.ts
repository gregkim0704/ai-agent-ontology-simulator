export enum AppView {
  DOMAIN_DEFINITION = 'DOMAIN_DEFINITION',
  DATA_GENERATION = 'DATA_GENERATION',
  ONTOLOGY_MODELING = 'ONTOLOGY_MODELING',
  AGENT_SIMULATION = 'AGENT_SIMULATION',
}

export enum Industry {
  SUPPLY_CHAIN = 'supply_chain',
  HEALTHCARE = 'healthcare',
  FINANCE = 'finance',
  SMART_FACTORY = 'smart_factory',
}

export interface SimulationLog {
  step: number;
  message: string;
  type: 'thought' | 'action' | 'result' | 'error' | 'kpi';
}

export type Language = 'en' | 'ko';
