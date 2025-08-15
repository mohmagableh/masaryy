"use client"

import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, DollarSign, MapPin } from "lucide-react"
import type { AssessmentResult } from "@/types"

interface RecommendedCareersProps {
  personalityResult?: AssessmentResult
  interestResult?: AssessmentResult
}

export function RecommendedCareers({ personalityResult, interestResult }: RecommendedCareersProps) {
  const t = useTranslations("dashboard")

  // Mock career recommendations based on assessment results
  const getCareerRecommendations = () => {
    if (!personalityResult && !interestResult) {
      return []
    }

    // This would normally come from a more sophisticated matching algorithm
    const allRecommendations = [
      {
        id: "1",
        title: "Software Developer",
        titleAr: "مطور برمجيات",
        match: 95,
        description: "Create innovative software solutions and applications",
        salaryRange: "$60,000 - $120,000",
        demand: "High",
        skills: ["Programming", "Problem Solving", "Creativity"]
      },
      {
        id: "2", 
        title: "UX Designer",
        titleAr: "مصمم تجربة مستخدم",
        match: 88,
        description: "Design user-friendly and intuitive digital experiences",
        salaryRange: "$50,000 - $100,000",
        demand: "High",
        skills: ["Design", "Research", "Empathy"]
      },
      {
        id: "3",
        title: "Project Manager",
        titleAr: "مدير مشروع",
        match: 82,
        description: "Lead teams and manage complex projects to success",
        salaryRange: "$55,000 - $110,000", 
        demand: "Medium",
        skills: ["Leadership", "Organization", "Communication"]
      },
      {
        id: "4",
        title: "Data Analyst",
        titleAr: "محلل بيانات",
        match: 78,
        description: "Extract insights from data to drive business decisions",
        salaryRange: "$45,000 - $85,000",
        demand: "High",
        skills: ["Analytics", "Statistics", "Critical Thinking"]
      }
    ]

    return allRecommendations.slice(0, 3)
  }

  const recommendations = getCareerRecommendations()

  if (recommendations.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>🎯</span>
            <span>{t("recommendedCareers")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">{t("completeAssessments")}</p>
            <Button 
              onClick={() => window.location.href = "/assessments"}
              className="gradient-primary"
            >
              {t("startAssessment")}
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span>🎯</span>
            <span>{t("recommendedCareers")}</span>
          </div>
          <Button variant="outline" size="sm" onClick={() => window.location.href = "/careers"}>
            View All
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendations.map((career, index) => (
            <div 
              key={career.id}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => window.location.href = `/careers/${career.id}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{career.title}</h3>
                  <p className="text-sm text-gray-600">{career.titleAr}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {career.match}% Match
                  </Badge>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-3">{career.description}</p>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1 text-gray-500">
                    <DollarSign className="w-4 h-4" />
                    <span>{career.salaryRange}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-500">
                    <TrendingUp className="w-4 h-4" />
                    <span>{career.demand} Demand</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mt-3">
                {career.skills.map((skill, skillIndex) => (
                  <Badge key={skillIndex} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

