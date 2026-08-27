export type TipCategory = 'work' | 'learning' | 'lifestyle' | 'creative' | 'system_hack';

export type TipDifficulty = 'beginner' | 'intermediate' | 'advanced' | 'mastery';

export interface PromptVariable {
  name: string;
  label: string;
  defaultValue: string;
  placeholder?: string;
  description?: string;
  type?: 'text' | 'textarea' | 'select';
  options?: string[];
}

export interface GeminiTip {
  id: string;
  title: string;
  tagline: string;
  category: TipCategory;
  difficulty: TipDifficulty;
  secretAdvantage: string;
  mechanism: string;
  promptTemplate: string;
  variables: PromptVariable[];
  sampleOutputDemo: string;
  howToUse: string[];
  followUpTricks: string[];
  tags: string[];
  icon: string;
  isFeatured?: boolean;
  isCommunityFavorite?: boolean;
  rating?: number;
  votesCount?: number;
}

export interface WorkflowChainStep {
  title: string;
  instruction: string;
  expectedRole?: string;
}

export interface WorkflowChain {
  id: string;
  title: string;
  description: string;
  category: TipCategory;
  steps: WorkflowChainStep[];
  initialSampleInput: string;
  badge?: string;
}

export interface FileAttachment {
  name: string;
  type: string; // mime type
  size: number;
  dataUrl?: string; // base64 data url for images/docs
  textContent?: string; // parsed text for txt/csv/json/code/md
  category?: 'image' | 'document' | 'code' | 'data';
  relativePath?: string; // relative path within uploaded folder e.g. "src/utils/api.ts"
  folderName?: string; // root folder name if uploaded as folder
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  attachments?: FileAttachment[];
}

export interface PromptEnhanceResult {
  enhancedPrompt: string;
  techniquesApplied: string[];
  whyItIsSuperior: string;
  recommendedSystemInstruction?: string;
  exampleInputTest?: string;
}

export interface TestExecutionResult {
  promptRun: string;
  output: string;
  executedAt: number;
  durationMs?: number;
}

export interface SharedReport {
  id: string;
  title: string;
  analysisMode: string;
  content: string;
  createdAt: number;
  filesCount: number;
  folderName?: string;
  tags: string[];
  chartData?: Array<{ name: string; value: number; [key: string]: any }>;
}

export type IndustrySector = 
  | 'marketing' 
  | 'real_estate' 
  | 'legal' 
  | 'finance' 
  | 'procurement' 
  | 'education' 
  | 'healthcare' 
  | 'tech_architecture' 
  | 'supply_chain';

export type IndustryTier = 'executive' | 'specialist' | 'operational';

export interface IndustryPromptTemplate {
  id: string;
  industry: IndustrySector;
  tier?: IndustryTier;
  standardCompliance?: string;
  title: string;
  badge: string;
  role: string;
  contextDesc: string;
  promptText: string;
  inputs: { key: string; label: string; placeholder: string; defaultValue: string; type?: 'text' | 'textarea' }[];
  expectedOutputFormat: string;
  tags: string[];
  followUpChains?: string[];
  keyRiskAuditChecklist?: string[];
}

export type ComparisonMode = 'contract_redline' | 'vendor_quote' | 'general_diff' | 'financial_comparison';

export interface DocumentComparisonResult {
  title: string;
  summary: string;
  deltaMatrix: Array<{
    category: string;
    itemA: string;
    itemB: string;
    impact: 'critical' | 'moderate' | 'minor' | 'positive';
    analysis: string;
    recommendation: string;
  }>;
  overallRiskLevel: 'high' | 'medium' | 'low';
  strategicRecommendations: string[];
  rawMarkdown: string;
}


