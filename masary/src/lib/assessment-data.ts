import type { Assessment, AssessmentQuestion, PersonalityType, RIASECType } from "@/types"

// Personality Types (Fitrah-based G1-G8 model)
export const personalityTypes: PersonalityType[] = [
  {
    code: "G1",
    nameEn: "The Innovator",
    nameAr: "المبدع",
    descriptionEn: "Creative problem-solvers who thrive on innovation and new ideas. They see possibilities where others see obstacles.",
    descriptionAr: "حلول إبداعية للمشاكل يزدهرون بالابتكار والأفكار الجديدة. يرون الإمكانيات حيث يرى الآخرون العقبات.",
    traits: ["Creative", "Innovative", "Visionary", "Independent", "Risk-taker"],
    careers: ["Software Developer", "Entrepreneur", "Designer", "Researcher", "Architect"]
  },
  {
    code: "G2",
    nameEn: "The Organizer",
    nameAr: "المنظم",
    descriptionEn: "Detail-oriented individuals who excel at planning, organizing, and ensuring everything runs smoothly.",
    descriptionAr: "أفراد موجهون للتفاصيل يتفوقون في التخطيط والتنظيم وضمان سير كل شيء بسلاسة.",
    traits: ["Organized", "Reliable", "Systematic", "Efficient", "Detail-oriented"],
    careers: ["Project Manager", "Administrator", "Accountant", "Operations Manager", "Analyst"]
  },
  {
    code: "G3",
    nameEn: "The Helper",
    nameAr: "المساعد",
    descriptionEn: "Empathetic and caring individuals who find fulfillment in helping and supporting others.",
    descriptionAr: "أفراد متعاطفون ومهتمون يجدون الإشباع في مساعدة ودعم الآخرين.",
    traits: ["Empathetic", "Supportive", "Patient", "Understanding", "Collaborative"],
    careers: ["Teacher", "Counselor", "Social Worker", "Healthcare Professional", "HR Specialist"]
  },
  {
    code: "G4",
    nameEn: "The Leader",
    nameAr: "القائد",
    descriptionEn: "Natural leaders who inspire and motivate others to achieve common goals and vision.",
    descriptionAr: "قادة طبيعيون يلهمون ويحفزون الآخرين لتحقيق الأهداف والرؤية المشتركة.",
    traits: ["Charismatic", "Decisive", "Confident", "Motivating", "Strategic"],
    careers: ["Executive", "Team Leader", "Politician", "Sales Manager", "CEO"]
  },
  {
    code: "G5",
    nameEn: "The Analyzer",
    nameAr: "المحلل",
    descriptionEn: "Logical thinkers who excel at analyzing complex problems and finding systematic solutions.",
    descriptionAr: "مفكرون منطقيون يتفوقون في تحليل المشاكل المعقدة وإيجاد حلول منهجية.",
    traits: ["Analytical", "Logical", "Methodical", "Precise", "Objective"],
    careers: ["Data Scientist", "Financial Analyst", "Engineer", "Researcher", "Consultant"]
  },
  {
    code: "G6",
    nameEn: "The Communicator",
    nameAr: "المتواصل",
    descriptionEn: "Excellent communicators who build relationships and connect with people effectively.",
    descriptionAr: "متواصلون ممتازون يبنون العلاقات ويتواصلون مع الناس بفعالية.",
    traits: ["Communicative", "Persuasive", "Social", "Influential", "Networking"],
    careers: ["Marketing Manager", "Sales Representative", "Public Relations", "Journalist", "Diplomat"]
  },
  {
    code: "G7",
    nameEn: "The Implementer",
    nameAr: "المنفذ",
    descriptionEn: "Practical individuals who excel at turning ideas into reality through focused execution.",
    descriptionAr: "أفراد عمليون يتفوقون في تحويل الأفكار إلى واقع من خلال التنفيذ المركز.",
    traits: ["Practical", "Focused", "Persistent", "Results-oriented", "Hands-on"],
    careers: ["Operations Specialist", "Production Manager", "Technician", "Craftsperson", "Engineer"]
  },
  {
    code: "G8",
    nameEn: "The Harmonizer",
    nameAr: "المنسق",
    descriptionEn: "Diplomatic individuals who excel at creating harmony and balance in teams and relationships.",
    descriptionAr: "أفراد دبلوماسيون يتفوقون في خلق الانسجام والتوازن في الفرق والعلاقات.",
    traits: ["Diplomatic", "Balanced", "Peaceful", "Mediating", "Cooperative"],
    careers: ["Mediator", "Human Resources", "Customer Service", "Counselor", "Coordinator"]
  }
]

// RIASEC Interest Types
export const riasecTypes: RIASECType[] = [
  {
    code: "R",
    nameEn: "Realistic",
    nameAr: "واقعي",
    descriptionEn: "Hands-on people who like to work with tools, machines, and physical objects.",
    descriptionAr: "أشخاص عمليون يحبون العمل مع الأدوات والآلات والأشياء المادية.",
    activities: ["Building", "Fixing", "Operating machinery", "Working outdoors", "Athletic activities"],
    careers: ["Engineer", "Mechanic", "Electrician", "Carpenter", "Farmer"]
  },
  {
    code: "I",
    nameEn: "Investigative",
    nameAr: "استقصائي",
    descriptionEn: "Analytical people who like to investigate and understand how things work.",
    descriptionAr: "أشخاص تحليليون يحبون الاستقصاء وفهم كيفية عمل الأشياء.",
    activities: ["Research", "Problem-solving", "Analyzing data", "Scientific experiments", "Studying"],
    careers: ["Scientist", "Doctor", "Researcher", "Analyst", "Professor"]
  },
  {
    code: "A",
    nameEn: "Artistic",
    nameAr: "فني",
    descriptionEn: "Creative people who enjoy expressing themselves through various forms of art.",
    descriptionAr: "أشخاص مبدعون يستمتعون بالتعبير عن أنفسهم من خلال أشكال مختلفة من الفن.",
    activities: ["Creating", "Designing", "Writing", "Performing", "Expressing ideas"],
    careers: ["Artist", "Writer", "Designer", "Musician", "Actor"]
  },
  {
    code: "S",
    nameEn: "Social",
    nameAr: "اجتماعي",
    descriptionEn: "People-oriented individuals who enjoy helping and working with others.",
    descriptionAr: "أفراد موجهون نحو الناس يستمتعون بمساعدة والعمل مع الآخرين.",
    activities: ["Teaching", "Helping", "Counseling", "Caring", "Communicating"],
    careers: ["Teacher", "Counselor", "Social Worker", "Nurse", "Therapist"]
  },
  {
    code: "E",
    nameEn: "Enterprising",
    nameAr: "مبادر",
    descriptionEn: "Ambitious people who like to lead, persuade, and take on challenges.",
    descriptionAr: "أشخاص طموحون يحبون القيادة والإقناع وتولي التحديات.",
    activities: ["Leading", "Selling", "Managing", "Persuading", "Competing"],
    careers: ["Manager", "Entrepreneur", "Sales Person", "Lawyer", "Executive"]
  },
  {
    code: "C",
    nameEn: "Conventional",
    nameAr: "تقليدي",
    descriptionEn: "Detail-oriented people who like structure, rules, and organized environments.",
    descriptionAr: "أشخاص موجهون للتفاصيل يحبون البنية والقواعد والبيئات المنظمة.",
    activities: ["Organizing", "Recording", "Following procedures", "Working with data", "Managing details"],
    careers: ["Accountant", "Secretary", "Banker", "Librarian", "Administrator"]
  }
]

// Assessment Questions
export const personalityQuestions: AssessmentQuestion[] = [
  {
    id: "p1",
    assessmentId: "personality",
    questionText: "I enjoy coming up with new and creative solutions to problems",
    questionType: "scale",
    options: null,
    order: 1
  },
  {
    id: "p2",
    assessmentId: "personality",
    questionText: "I prefer to have detailed plans and schedules for my work",
    questionType: "scale",
    options: null,
    order: 2
  },
  {
    id: "p3",
    assessmentId: "personality",
    questionText: "I feel energized when helping others solve their problems",
    questionType: "scale",
    options: null,
    order: 3
  },
  {
    id: "p4",
    assessmentId: "personality",
    questionText: "I naturally take charge in group situations",
    questionType: "scale",
    options: null,
    order: 4
  },
  {
    id: "p5",
    assessmentId: "personality",
    questionText: "I enjoy analyzing data and finding patterns",
    questionType: "scale",
    options: null,
    order: 5
  },
  {
    id: "p6",
    assessmentId: "personality",
    questionText: "I am comfortable speaking in front of large groups",
    questionType: "scale",
    options: null,
    order: 6
  },
  {
    id: "p7",
    assessmentId: "personality",
    questionText: "I prefer practical, hands-on work over theoretical discussions",
    questionType: "scale",
    options: null,
    order: 7
  },
  {
    id: "p8",
    assessmentId: "personality",
    questionText: "I work well in team environments and value harmony",
    questionType: "scale",
    options: null,
    order: 8
  },
  // Additional questions for more accurate typing
  {
    id: "p9",
    assessmentId: "personality",
    questionText: "I often think outside the box and challenge conventional approaches",
    questionType: "scale",
    options: null,
    order: 9
  },
  {
    id: "p10",
    assessmentId: "personality",
    questionText: "I like to double-check my work and ensure accuracy",
    questionType: "scale",
    options: null,
    order: 10
  },
  {
    id: "p11",
    assessmentId: "personality",
    questionText: "I feel satisfied when I can make a positive difference in someone's life",
    questionType: "scale",
    options: null,
    order: 11
  },
  {
    id: "p12",
    assessmentId: "personality",
    questionText: "I enjoy making decisions that affect the direction of projects",
    questionType: "scale",
    options: null,
    order: 12
  },
  {
    id: "p13",
    assessmentId: "personality",
    questionText: "I prefer to understand the logic behind decisions before implementing them",
    questionType: "scale",
    options: null,
    order: 13
  },
  {
    id: "p14",
    assessmentId: "personality",
    questionText: "I can easily build rapport with people from different backgrounds",
    questionType: "scale",
    options: null,
    order: 14
  },
  {
    id: "p15",
    assessmentId: "personality",
    questionText: "I focus on getting things done efficiently and effectively",
    questionType: "scale",
    options: null,
    order: 15
  },
  {
    id: "p16",
    assessmentId: "personality",
    questionText: "I prefer to avoid conflict and find win-win solutions",
    questionType: "scale",
    options: null,
    order: 16
  }
]

export const interestQuestions: AssessmentQuestion[] = [
  {
    id: "i1",
    assessmentId: "interests",
    questionText: "I enjoy working with tools and building things with my hands",
    questionType: "scale",
    options: null,
    order: 1
  },
  {
    id: "i2",
    assessmentId: "interests",
    questionText: "I like conducting experiments and research to understand how things work",
    questionType: "scale",
    options: null,
    order: 2
  },
  {
    id: "i3",
    assessmentId: "interests",
    questionText: "I enjoy creative activities like drawing, writing, or performing",
    questionType: "scale",
    options: null,
    order: 3
  },
  {
    id: "i4",
    assessmentId: "interests",
    questionText: "I feel fulfilled when teaching or helping others learn",
    questionType: "scale",
    options: null,
    order: 4
  },
  {
    id: "i5",
    assessmentId: "interests",
    questionText: "I enjoy leading projects and persuading others to follow my vision",
    questionType: "scale",
    options: null,
    order: 5
  },
  {
    id: "i6",
    assessmentId: "interests",
    questionText: "I prefer working with organized systems and detailed procedures",
    questionType: "scale",
    options: null,
    order: 6
  },
  {
    id: "i7",
    assessmentId: "interests",
    questionText: "I like working outdoors and with nature",
    questionType: "scale",
    options: null,
    order: 7
  },
  {
    id: "i8",
    assessmentId: "interests",
    questionText: "I enjoy solving complex mathematical or scientific problems",
    questionType: "scale",
    options: null,
    order: 8
  },
  {
    id: "i9",
    assessmentId: "interests",
    questionText: "I like expressing my ideas through various forms of media",
    questionType: "scale",
    options: null,
    order: 9
  },
  {
    id: "i10",
    assessmentId: "interests",
    questionText: "I enjoy counseling and supporting people through difficult times",
    questionType: "scale",
    options: null,
    order: 10
  },
  {
    id: "i11",
    assessmentId: "interests",
    questionText: "I like taking risks and starting new business ventures",
    questionType: "scale",
    options: null,
    order: 11
  },
  {
    id: "i12",
    assessmentId: "interests",
    questionText: "I prefer working with numbers, records, and filing systems",
    questionType: "scale",
    options: null,
    order: 12
  }
]

// Scoring logic for personality assessment
export function calculatePersonalityType(answers: Record<string, number>): { coreType: string, supportingTypes: string[], scores: Record<string, number> } {
  const typeScores = {
    G1: 0, // Innovator
    G2: 0, // Organizer  
    G3: 0, // Helper
    G4: 0, // Leader
    G5: 0, // Analyzer
    G6: 0, // Communicator
    G7: 0, // Implementer
    G8: 0  // Harmonizer
  }

  // Map questions to personality types
  const questionMapping = {
    p1: 'G1', p9: 'G1',   // Innovator
    p2: 'G2', p10: 'G2',  // Organizer
    p3: 'G3', p11: 'G3',  // Helper
    p4: 'G4', p12: 'G4',  // Leader
    p5: 'G5', p13: 'G5',  // Analyzer
    p6: 'G6', p14: 'G6',  // Communicator
    p7: 'G7', p15: 'G7',  // Implementer
    p8: 'G8', p16: 'G8'   // Harmonizer
  }

  // Calculate scores
  Object.entries(answers).forEach(([questionId, score]) => {
    const type = questionMapping[questionId as keyof typeof questionMapping]
    if (type) {
      typeScores[type as keyof typeof typeScores] += score
    }
  })

  // Find core type (highest score)
  const sortedTypes = Object.entries(typeScores).sort(([,a], [,b]) => b - a)
  const coreType = sortedTypes[0][0]
  
  // Find supporting types (scores > 70% of max score)
  const maxScore = sortedTypes[0][1]
  const threshold = maxScore * 0.7
  const supportingTypes = sortedTypes
    .slice(1)
    .filter(([,score]) => score >= threshold)
    .map(([type]) => type)

  return {
    coreType,
    supportingTypes,
    scores: typeScores
  }
}

// Scoring logic for interests assessment
export function calculateInterestType(answers: Record<string, number>): { coreType: string, supportingTypes: string[], scores: Record<string, number> } {
  const typeScores = {
    R: 0, // Realistic
    I: 0, // Investigative
    A: 0, // Artistic
    S: 0, // Social
    E: 0, // Enterprising
    C: 0  // Conventional
  }

  // Map questions to RIASEC types
  const questionMapping = {
    i1: 'R', i7: 'R',   // Realistic
    i2: 'I', i8: 'I',   // Investigative
    i3: 'A', i9: 'A',   // Artistic
    i4: 'S', i10: 'S',  // Social
    i5: 'E', i11: 'E',  // Enterprising
    i6: 'C', i12: 'C'   // Conventional
  }

  // Calculate scores
  Object.entries(answers).forEach(([questionId, score]) => {
    const type = questionMapping[questionId as keyof typeof questionMapping]
    if (type) {
      typeScores[type as keyof typeof typeScores] += score
    }
  })

  // Find core type (highest score)
  const sortedTypes = Object.entries(typeScores).sort(([,a], [,b]) => b - a)
  const coreType = sortedTypes[0][0]
  
  // Find supporting types (top 3 codes for Holland code)
  const supportingTypes = sortedTypes
    .slice(1, 3)
    .map(([type]) => type)

  return {
    coreType,
    supportingTypes,
    scores: typeScores
  }
}

