"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { AssessmentCard } from "@/components/assessments/assessment-card"
import type { AssessmentType, AssessmentStatus } from "@/types"

export default function AssessmentsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const t = useTranslations("assessments")
  
  const [assessmentStatuses, setAssessmentStatuses] = useState<Record<AssessmentType, AssessmentStatus>>({
    personality: "not_started",
    interests: "not_started",
    skills: "not_started",
    motivations: "not_started"
  })
  
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === "loading") return
    
    if (!session) {
      router.push("/auth/signin")
      return
    }

    fetchAssessmentStatuses()
  }, [session, status])

  const fetchAssessmentStatuses = async () => {
    try {
      const response = await fetch("/api/assessments")
      if (response.ok) {
        const data = await response.json()
        setAssessmentStatuses(data.statuses)
      }
    } catch (error) {
      console.error("Failed to fetch assessment statuses:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleStartAssessment = (type: AssessmentType) => {
    router.push(`/assessments/${type}`)
  }

  const handleContinueAssessment = (type: AssessmentType) => {
    router.push(`/assessments/${type}`)
  }

  const handleRetakeAssessment = (type: AssessmentType) => {
    router.push(`/assessments/${type}?retake=true`)
  }

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const assessmentTypes: AssessmentType[] = ["personality", "interests", "skills", "motivations"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {t("title")}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete these assessments to discover your ideal career path and unlock personalized recommendations.
            </p>
          </div>

          {/* Assessment Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {assessmentTypes.map((type) => (
              <AssessmentCard
                key={type}
                type={type}
                status={assessmentStatuses[type]}
                onStart={() => handleStartAssessment(type)}
                onContinue={() => handleContinueAssessment(type)}
                onRetake={() => handleRetakeAssessment(type)}
              />
            ))}
          </div>

          {/* Progress Summary */}
          <div className="mt-12 bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Your Progress
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {assessmentTypes.map((type) => {
                const completed = assessmentStatuses[type] === "completed"
                return (
                  <div 
                    key={type}
                    className={`text-center p-4 rounded-lg ${
                      completed ? "bg-green-50 border border-green-200" : "bg-gray-50 border border-gray-200"
                    }`}
                  >
                    <div className={`text-2xl mb-2 ${completed ? "text-green-600" : "text-gray-400"}`}>
                      {completed ? "✓" : "○"}
                    </div>
                    <div className="font-medium capitalize">{type}</div>
                    <div className={`text-sm ${completed ? "text-green-600" : "text-gray-500"}`}>
                      {completed ? "Completed" : "Pending"}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

