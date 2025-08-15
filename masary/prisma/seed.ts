import { PrismaClient } from '@prisma/client'
import { personalityQuestions, interestQuestions } from '../src/lib/assessment-data'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seeding...')

  // Create Assessments
  const personalityAssessment = await prisma.assessment.upsert({
    where: { type: 'personality' },
    update: {},
    create: {
      type: 'personality',
      title: 'Personality Assessment',
      description: 'Discover your personality type based on the 8-type fitrah model',
    },
  })

  const interestsAssessment = await prisma.assessment.upsert({
    where: { type: 'interests' },
    update: {},
    create: {
      type: 'interests',
      title: 'Career Interests Assessment',
      description: 'Identify your career interests using the RIASEC model',
    },
  })

  const skillsAssessment = await prisma.assessment.upsert({
    where: { type: 'skills' },
    update: {},
    create: {
      type: 'skills',
      title: 'Skills Assessment',
      description: 'Evaluate your soft and technical skills',
    },
  })

  const motivationsAssessment = await prisma.assessment.upsert({
    where: { type: 'motivations' },
    update: {},
    create: {
      type: 'motivations',
      title: 'Motivations Assessment',
      description: 'Discover what motivates you in work and life',
    },
  })

  // Create Assessment Questions
  for (const question of personalityQuestions) {
    await prisma.assessmentQuestion.upsert({
      where: { id: question.id },
      update: {},
      create: {
        id: question.id,
        assessmentId: personalityAssessment.id,
        questionText: question.questionText,
        questionType: question.questionType,
        options: question.options,
        order: question.order,
      },
    })
  }

  for (const question of interestQuestions) {
    await prisma.assessmentQuestion.upsert({
      where: { id: question.id },
      update: {},
      create: {
        id: question.id,
        assessmentId: interestsAssessment.id,
        questionText: question.questionText,
        questionType: question.questionType,
        options: question.options,
        order: question.order,
      },
    })
  }

  // Create Career Data
  const careers = [
    {
      nameEn: 'Software Developer',
      nameAr: 'مطور برمجيات',
      descriptionEn: 'Design, develop, and maintain software applications and systems. Work with various programming languages and technologies to create innovative solutions.',
      descriptionAr: 'تصميم وتطوير وصيانة تطبيقات وأنظمة البرمجيات. العمل مع لغات وتقنيات برمجة متنوعة لإنشاء حلول مبتكرة.',
      category: 'Technology',
      requiredSkills: ['Programming', 'Problem Solving', 'Algorithm Design', 'Testing', 'Version Control'],
      salaryRange: '$60,000 - $150,000',
      growthRate: 'Very High',
      demandLevel: 'high',
      personalityTypes: ['G1', 'G5'],
      interestCodes: ['I', 'C'],
    },
    {
      nameEn: 'Data Scientist',
      nameAr: 'عالم بيانات',
      descriptionEn: 'Analyze complex data sets to identify trends, patterns, and insights that inform business decisions and strategy.',
      descriptionAr: 'تحليل مجموعات البيانات المعقدة لتحديد الاتجاهات والأنماط والرؤى التي تسهم في قرارات الأعمال والاستراتيجية.',
      category: 'Technology',
      requiredSkills: ['Statistics', 'Python/R', 'Machine Learning', 'Data Visualization', 'SQL'],
      salaryRange: '$70,000 - $160,000',
      growthRate: 'Very High',
      demandLevel: 'high',
      personalityTypes: ['G5', 'G1'],
      interestCodes: ['I', 'C'],
    },
    {
      nameEn: 'UX Designer',
      nameAr: 'مصمم تجربة مستخدم',
      descriptionEn: 'Create user-friendly and intuitive digital experiences by researching user needs and designing interface solutions.',
      descriptionAr: 'إنشاء تجارب رقمية سهلة الاستخدام وبديهية من خلال بحث احتياجات المستخدمين وتصميم حلول الواجهة.',
      category: 'Design',
      requiredSkills: ['User Research', 'Prototyping', 'Design Tools', 'Psychology', 'Visual Design'],
      salaryRange: '$50,000 - $120,000',
      growthRate: 'High',
      demandLevel: 'high',
      personalityTypes: ['G1', 'G3'],
      interestCodes: ['A', 'I'],
    },
    {
      nameEn: 'Project Manager',
      nameAr: 'مدير مشروع',
      descriptionEn: 'Plan, execute, and oversee projects from conception to completion, ensuring they are delivered on time and within budget.',
      descriptionAr: 'تخطيط وتنفيذ والإشراف على المشاريع من المفهوم إلى الإنجاز، وضمان تسليمها في الوقت المحدد وضمن الميزانية.',
      category: 'Management',
      requiredSkills: ['Leadership', 'Communication', 'Planning', 'Risk Management', 'Team Management'],
      salaryRange: '$55,000 - $130,000',
      growthRate: 'High',
      demandLevel: 'high',
      personalityTypes: ['G4', 'G2'],
      interestCodes: ['E', 'S'],
    },
    {
      nameEn: 'Digital Marketing Specialist',
      nameAr: 'أخصائي تسويق رقمي',
      descriptionEn: 'Develop and execute digital marketing campaigns across various platforms to promote products and services.',
      descriptionAr: 'تطوير وتنفيذ حملات التسويق الرقمي عبر منصات مختلفة لترويج المنتجات والخدمات.',
      category: 'Marketing',
      requiredSkills: ['SEO/SEM', 'Social Media', 'Content Creation', 'Analytics', 'Marketing Strategy'],
      salaryRange: '$40,000 - $90,000',
      growthRate: 'High',
      demandLevel: 'high',
      personalityTypes: ['G6', 'G1'],
      interestCodes: ['A', 'E'],
    },
    {
      nameEn: 'Cybersecurity Analyst',
      nameAr: 'محلل أمن سيبراني',
      descriptionEn: 'Protect organizations from cyber threats by monitoring, detecting, and responding to security incidents.',
      descriptionAr: 'حماية المؤسسات من التهديدات السيبرانية من خلال مراقبة واكتشاف والاستجابة لحوادث الأمان.',
      category: 'Technology',
      requiredSkills: ['Network Security', 'Risk Assessment', 'Incident Response', 'Security Tools', 'Compliance'],
      salaryRange: '$60,000 - $140,000',
      growthRate: 'Very High',
      demandLevel: 'high',
      personalityTypes: ['G5', 'G2'],
      interestCodes: ['I', 'C'],
    },
    {
      nameEn: 'Business Analyst',
      nameAr: 'محلل أعمال',
      descriptionEn: 'Analyze business processes and systems to identify improvements and solutions that enhance efficiency and profitability.',
      descriptionAr: 'تحليل عمليات وأنظمة الأعمال لتحديد التحسينات والحلول التي تعزز الكفاءة والربحية.',
      category: 'Business',
      requiredSkills: ['Business Analysis', 'Process Improvement', 'Requirements Gathering', 'Documentation', 'Stakeholder Management'],
      salaryRange: '$50,000 - $110,000',
      growthRate: 'Medium',
      demandLevel: 'medium',
      personalityTypes: ['G5', 'G6'],
      interestCodes: ['C', 'E'],
    },
    {
      nameEn: 'Graphic Designer',
      nameAr: 'مصمم جرافيك',
      descriptionEn: 'Create visual concepts and designs for various media, including digital and print materials.',
      descriptionAr: 'إنشاء مفاهيم وتصاميم بصرية لوسائل مختلفة، بما في ذلك المواد الرقمية والمطبوعة.',
      category: 'Design',
      requiredSkills: ['Adobe Creative Suite', 'Typography', 'Color Theory', 'Brand Design', 'Layout Design'],
      salaryRange: '$35,000 - $75,000',
      growthRate: 'Medium',
      demandLevel: 'medium',
      personalityTypes: ['G1', 'A'],
      interestCodes: ['A', 'E'],
    }
  ]

  for (const career of careers) {
    await prisma.career.upsert({
      where: { nameEn: career.nameEn },
      update: {},
      create: career,
    })
  }

  // Create Sample Courses
  const courses = [
    {
      title: 'Introduction to Programming with Python',
      description: 'Learn the fundamentals of programming using Python, one of the most popular programming languages.',
      provider: 'TechAcademy',
      url: 'https://example.com/python-course',
      level: 'beginner',
      duration: '8 weeks',
      price: 'Free',
      language: 'en',
    },
    {
      title: 'Data Science Fundamentals',
      description: 'Master the basics of data science including statistics, data analysis, and visualization.',
      provider: 'DataPro',
      url: 'https://example.com/data-science',
      level: 'intermediate',
      duration: '12 weeks',
      price: '$299',
      language: 'en',
    },
    {
      title: 'UI/UX Design Masterclass',
      description: 'Learn to create beautiful and functional user interfaces and experiences.',
      provider: 'DesignHub',
      url: 'https://example.com/ux-design',
      level: 'beginner',
      duration: '10 weeks',
      price: '$199',
      language: 'en',
    },
    {
      title: 'Project Management Professional (PMP)',
      description: 'Comprehensive course preparing you for PMP certification and advanced project management.',
      provider: 'PM Institute',
      url: 'https://example.com/pmp-course',
      level: 'advanced',
      duration: '16 weeks',
      price: '$599',
      language: 'en',
    },
    {
      title: 'Digital Marketing Strategy',
      description: 'Learn modern digital marketing techniques and strategies for business growth.',
      provider: 'MarketingPro',
      url: 'https://example.com/digital-marketing',
      level: 'intermediate',
      duration: '6 weeks',
      price: '$149',
      language: 'en',
    }
  ]

  for (const course of courses) {
    await prisma.course.upsert({
      where: { title: course.title },
      update: {},
      create: course,
    })
  }

  // Create Sample Communities
  const communities = [
    {
      name: 'Tech Innovators',
      description: 'A community for technology enthusiasts and innovators to share ideas and collaborate.',
      category: 'career',
      isPrivate: false,
      memberCount: 1250,
    },
    {
      name: 'UX/UI Designers Hub',
      description: 'Connect with fellow designers, share portfolios, and get feedback on your work.',
      category: 'career',
      isPrivate: false,
      memberCount: 890,
    },
    {
      name: 'Project Management Network',
      description: 'Professional network for project managers to share best practices and resources.',
      category: 'career',
      isPrivate: false,
      memberCount: 1100,
    },
    {
      name: 'Marketing Mavericks',
      description: 'Digital marketing professionals sharing strategies, tips, and industry insights.',
      category: 'career',
      isPrivate: false,
      memberCount: 750,
    },
    {
      name: 'Career Changers Support',
      description: 'Support group for individuals transitioning to new career paths.',
      category: 'interest',
      isPrivate: false,
      memberCount: 420,
    }
  ]

  for (const community of communities) {
    await prisma.community.upsert({
      where: { name: community.name },
      update: {},
      create: community,
    })
  }

  // Create Sample Opportunities
  const opportunities = [
    {
      title: 'Junior Software Developer',
      description: 'Join our growing tech team as a junior developer. Great opportunity for recent graduates.',
      type: 'job',
      company: 'TechStart Inc.',
      location: 'Amman, Jordan',
      isRemote: false,
      salary: '$25,000 - $35,000',
      requirements: 'Bachelor in Computer Science, Basic programming knowledge, Eager to learn',
      contactEmail: 'hr@techstart.com',
      isExternal: true,
      isActive: true,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    },
    {
      title: 'UX Design Internship',
      description: 'Paid internship program for aspiring UX designers. Work on real projects with mentorship.',
      type: 'internship',
      company: 'Creative Solutions',
      location: 'Dubai, UAE',
      isRemote: true,
      salary: '$500/month',
      requirements: 'Design portfolio, Figma knowledge, Strong communication skills',
      contactEmail: 'internships@creativesolutions.ae',
      isExternal: true,
      isActive: true,
      expiresAt: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 days from now
    },
    {
      title: 'Digital Marketing Volunteer',
      description: 'Help a local NGO with their digital marketing efforts. Great for portfolio building.',
      type: 'volunteer',
      company: 'Hope Foundation',
      location: 'Remote',
      isRemote: true,
      salary: 'Unpaid',
      requirements: 'Social media knowledge, Content creation skills, Passion for social causes',
      contactEmail: 'volunteer@hopefoundation.org',
      isExternal: true,
      isActive: true,
      expiresAt: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
    },
    {
      title: 'Looking for Co-founder - EdTech Startup',
      description: 'Seeking a technical co-founder for an innovative education technology startup.',
      type: 'project',
      company: 'Self',
      location: 'Riyadh, Saudi Arabia',
      isRemote: false,
      salary: 'Equity-based',
      requirements: 'Software development experience, Startup mindset, Education background preferred',
      contactEmail: 'founder@edtechstartup.com',
      isExternal: false,
      isActive: true,
      expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
    },
    {
      title: 'Freelance Data Analyst',
      description: 'Short-term project to analyze customer data and provide insights for business strategy.',
      type: 'project',
      company: 'E-commerce Plus',
      location: 'Remote',
      isRemote: true,
      salary: '$2,000 - $3,000',
      requirements: 'Python/R proficiency, Data visualization skills, Business acumen',
      contactEmail: 'projects@ecommerceplus.com',
      isExternal: true,
      isActive: true,
      expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
    }
  ]

  for (const opportunity of opportunities) {
    await prisma.opportunity.upsert({
      where: { title: opportunity.title },
      update: {},
      create: opportunity,
    })
  }

  console.log('Database seeding completed successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

