export interface CareerBlueprintInput {
  educationLevel: string;
  currentSkills: Array<string>;
  targetRole: string;
  targetCompanyType: string;
  availableHoursPerWeek: number;
}

export interface TechnologyRecommendation {
  name: string;
  category: string;
  reason: string;
}

export interface SkillPriority {
  skill: string;
  priority: 'High' | 'Medium' | 'Low';
  timeToAcquire: string;
}

export interface LearningResource {
  title: string;
  type: 'Course' | 'Book' | 'Doc' | 'Tutorial' | 'Project' | 'Other';
  description?: string;
}

export interface RoadmapMonth {
  month: string;
  phaseName: string;
  topics: Array<string>;
  milestones: Array<string>;
  recommendedResources: Array<LearningResource>;
}

export interface CareerProject {
  title: string;
  description: string;
  keyTech: Array<string>;
  outcome: string;
}

export interface CareerBlueprint {
  id?: string;
  createdAt?: string;
  role: string;
  educationLevel: string;
  availableHoursPerWeek: number;
  
  // 1. Career Readiness Score
  readinessScore: number;
  strengths: Array<string>;
  improvementAreas: Array<string>;
  
  // 2. Skill Gap Analysis
  existingSkills: Array<string>;
  missingSkills: Array<string>;
  recommendedTechnologies: Array<TechnologyRecommendation>;
  prioritizedSkills: Array<SkillPriority>;
  
  // 3. Personalized Learning Roadmap
  learningRoadmap: Array<RoadmapMonth>;
  
  // 4. Project Recommendations
  projects: {
    beginner: Array<CareerProject>;
    intermediate: Array<CareerProject>;
    advanced: Array<CareerProject>;
  };
  
  // 5. Interview Preparation Hub
  interviewPrep: {
    technicalTopics: Array<string>;
    dsaStrategy: Array<string>;
    behavioralStrategy: Array<string>;
    mockPlan: Array<string>;
  };
  
  // 6. 30-60-90 Day Action Plan
  actionPlan: {
    thirtyDays: Array<string>;
    sixtyDays: Array<string>;
    ninetyDays: Array<string>;
  };
  
  // 7. Industry Insights
  industryInsights: {
    marketTrends: Array<string>;
    inDemandSkills: Array<string>;
    emergingTech: Array<string>;
    hiringOutlook: string;
  };
}
