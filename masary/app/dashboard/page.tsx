"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { PersonalityOverview } from "@/components/dashboard/personality-overview"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { RecommendedCareers } from "@/components/dashboard/recommended-careers"
import type { AssessmentResult } from "@/types"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const t = useTranslations("dashboard")
  
  const [user, setUser] = useState<any>(null)
  const [assessmentResults, setAssessmentResults] = useState<AssessmentResult[]>([])
  const [loading, setLoading] = useState(true)

  const isGuest = searchParams.get("guest") === "true"

  useEffect(() => {
    if (status === "loading") return
    
    if (!session && !isGuest) {
      router.push("/auth/signin")
      return
    }

    if (isGuest) {
      setUser({
        name: "Guest User",
        points: 0,
        rank: "Explorer"
      })
      setLoading(false)
    } else if (session?.user) {
      fetchDashboardData()
    }
  }, [session, status, isGuest])

  const fetchDashboardData = async () => {
    try {
      const [userResponse, assessmentsResponse] = await Promise.all([
        fetch("/api/user/profile"),
        fetch("/api/assessments")
      ])

      if (userResponse.ok) {
        const userData = await userResponse.json()
        setUser(userData.user)
      }

      if (assessmentsResponse.ok) {
        const assessmentsData = await assessmentsResponse.json()
        setAssessmentResults(assessmentsData.results || [])
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900">Loading your dashboard...</h2>
        </div>
      </div>
    )
  }

  const personalityResult = assessmentResults.find(r => r.assessment?.type === "personality")
  const interestResult = assessmentResults.find(r => r.assessment?.type === "interests")
  const assessmentCount = assessmentResults.length
  const recommendationCount = assessmentCount > 0 ? Math.min(assessmentCount * 2, 8) : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {t("welcome", { name: user?.name || "there" })}
            </h1>
            <p className="text-xl text-gray-600">
              {isGuest 
                ? "Explore Masary as a guest to discover your career potential"
                : "Your personalized career guidance dashboard"
              }
            </p>
            {isGuest && (
              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800">
                  You're browsing as a guest. 
                  <button 
                    onClick={() => router.push("/auth/signup")}
                    className="ml-2 text-yellow-900 underline font-medium"
                  >
                    Create an account
                  </button> 
                  to save your progress and get personalized recommendations.
                </p>
              </div>
            )}
          </div>

          {/* Stats Overview */}
          <div className="mb-8">
            <DashboardStats 
              user={user || { points: 0, rank: "Explorer" }}
              assessmentCount={assessmentCount}
              recommendationCount={recommendationCount}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Personality Overview */}
              <PersonalityOverview personalityResult={personalityResult} />
              
              {/* Recommended Careers */}
              <RecommendedCareers 
                personalityResult={personalityResult}
                interestResult={interestResult}
              />
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Quick Actions */}
              <QuickActions />

              {/* Recent Activity */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {assessmentResults.length > 0 ? (
                    assessmentResults.slice(0, 3).map((result, index) => (
                      <div key={index} className="flex items-center space-x-3 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-600">
                          Completed {result.assessment?.type} assessment
                        </span>
                        <span className="text-gray-400">
                          {new Date(result.completedAt).toLocaleDateString()}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-gray-500 text-sm">No recent activity</p>
                      <button 
                        onClick={() => router.push("/assessments")}
                        className="text-blue-600 hover:underline text-sm mt-2"
                      >
                        Start your first assessment
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Next Steps */}
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
                <h3 className="text-lg font-semibold mb-3">Next Steps</h3>
                <div className="space-y-2 text-sm">
                  {assessmentCount < 4 && (
                    <div className="flex items-center space-x-2">
                      <span>•</span>
                      <span>Complete remaining assessments ({4 - assessmentCount} left)</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <span>•</span>
                    <span>Explore recommended career paths</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>•</span>
                    <span>Join relevant communities</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>•</span>
                    <span>Browse learning opportunities</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

