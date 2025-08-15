"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { AssessmentQuestionComponent } from "@/components/assessments/assessment-question"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { personalityQuestions, interestQuestions } from "@/lib/assessment-data"
import type { AssessmentQuestion, AssessmentType } from "@/types"

interface AssessmentPageProps {
  params: {
    type: AssessmentType
  }
}

export default function AssessmentPage({ params }: AssessmentPageProps) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const t = useTranslations("assessments")
  
  const [questions, setQuestions] = useState<AssessmentQuestion[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [results, setResults] = useState<any>(null)

  const isRetake = searchParams.get("retake") === "true"

  useEffect(() => {
    if (status === "loading") return
    
    if (!session) {
      router.push("/auth/signin")
      return
    }

    loadQuestions()
  }, [session, status, params.type])

  const loadQuestions = () => {
    let questionData: AssessmentQuestion[] = []
    
    switch (params.type) {
      case "personality":
        questionData = personalityQuestions
        break
      case "interests":
        questionData = interestQuestions
        break
      case "skills":
        // For MVP, we'll use a subset of questions
        questionData = personalityQuestions.slice(0, 8).map((q, i) => ({
          ...q,
          id: `s${i + 1}`,
          assessmentId: "skills",
          questionText: `Rate your skill level: ${q.questionText.replace("I ", "").replace("enjoy ", "")}`
        }))
        break
      case "motivations":
        // For MVP, we'll use a subset of questions
        questionData = interestQuestions.slice(0, 6).map((q, i) => ({
          ...q,
          id: `m${i + 1}`,
          assessmentId: "motivations",
          questionText: `How motivated are you by: ${q.questionText.replace("I ", "").replace("enjoy ", "")}`
        }))
        break
      default:
        router.push("/assessments")
        return
    }

    setQuestions(questionData)
  }

  const handleAnswer = (questionId: string, answer: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    } else {
      submitAssessment()
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const submitAssessment = async () => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch("/api/assessments/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          assessmentType: params.type,
          answers
        })
      })

      if (response.ok) {
        const data = await response.json()
        setResults(data.result)
        setShowResults(true)
      } else {
        throw new Error("Failed to submit assessment")
      }
    } catch (error) {
      console.error("Submit assessment error:", error)
      alert("Failed to submit assessment. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Loading Assessment...</h2>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        </div>
      </div>
    )
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-green-600 mb-2">
              🎉 Assessment Complete!
            </CardTitle>
            <p className="text-gray-600">
              Thank you for completing the {params.type} assessment
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">Your Results:</h3>
              <p className="text-gray-700">
                Core Type: <span className="font-bold text-blue-600">{results?.coreType}</span>
              </p>
              {results?.supportingTypes?.length > 0 && (
                <p className="text-gray-700 mt-2">
                  Supporting Types: <span className="font-medium">{results.supportingTypes.join(", ")}</span>
                </p>
              )}
            </div>
            
            <div className="flex space-x-4">
              <Button 
                onClick={() => router.push("/dashboard")}
                className="flex-1 gradient-primary"
              >
                View Dashboard
              </Button>
              <Button 
                onClick={() => router.push("/assessments")}
                variant="outline"
                className="flex-1"
              >
                Take Another Assessment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isSubmitting) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Processing Your Results...</h2>
          <p className="text-gray-600">This will just take a moment</p>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="container mx-auto py-8">
        <AssessmentQuestionComponent
          question={currentQuestion}
          currentQuestion={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onPrevious={handlePrevious}
          currentAnswer={answers[currentQuestion.id]}
          canGoNext={true}
          canGoPrevious={currentQuestionIndex > 0}
        />
      </div>
    </div>
  )
}

