export interface User {
  id: string
  name: string | null
  email: string
  nickname: string | null
  gender: string | null
  dateOfBirth: Date | null
  city: string | null
  educationStatus: string | null
  isGuest: boolean
  points: number
  rank: string
  image: string | null
  createdAt: Date
  updatedAt: Date
}

export interface AssessmentResult {
  id: string
  userId: string
  assessmentId: string
  coreType: string | null
  supportingTypes: any
  scores: any
  completedAt: Date
}

export interface Career {
  id: string
  nameEn: string
  nameAr: string
  descriptionEn: string
  descriptionAr: string
  category: string
  requiredSkills: any
  salaryRange: string | null
  growthRate: string | null
  demandLevel: string | null
  personalityTypes: any
  interestCodes: any
  createdAt: Date
}

export interface Community {
  id: string
  name: string
  description: string
  category: string
  isPrivate: boolean
  memberCount: number
  createdAt: Date
}

export interface Post {
  id: string
  userId: string
  communityId: string
  title: string | null
  content: string
  imageUrl: string | null
  likesCount: number
  commentsCount: number
  createdAt: Date
  updatedAt: Date
  user?: User
  community?: Community
}

export interface Opportunity {
  id: string
  title: string
  description: string
  type: string
  company: string | null
  location: string | null
  isRemote: boolean
  salary: string | null
  requirements: string | null
  contactEmail: string | null
  url: string | null
  isExternal: boolean
  careerId: string | null
  isActive: boolean
  createdAt: Date
  expiresAt: Date | null
}

export interface Assessment {
  id: string
  type: string
  title: string
  description: string | null
  questions: AssessmentQuestion[]
  createdAt: Date
}

export interface AssessmentQuestion {
  id: string
  assessmentId: string
  questionText: string
  questionType: string
  options: any
  order: number
}

export interface PersonalityType {
  code: string
  nameEn: string
  nameAr: string
  descriptionEn: string
  descriptionAr: string
  traits: string[]
  careers: string[]
}

export interface RIASECType {
  code: string
  nameEn: string
  nameAr: string
  descriptionEn: string
  descriptionAr: string
  activities: string[]
  careers: string[]
}

export interface Skill {
  id: string
  name: string
  category: string
  level: number
}

export interface SignUpData {
  name: string
  email: string
  password: string
  nickname?: string
  gender?: "male" | "female" | "other"
  dateOfBirth?: string
  city?: string
  educationStatus?: string
}

export interface SignInData {
  email: string
  password: string
  rememberMe?: boolean
}

export type AssessmentType = "personality" | "interests" | "skills" | "motivations"
export type AssessmentStatus = "not_started" | "in_progress" | "completed"

