"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { AssessmentQuestion } from "@/types"

interface AssessmentQuestionProps {
  question: AssessmentQuestion
  currentQuestion: number
  totalQuestions: number
  onAnswer: (questionId: string, answer: number) => void
  onNext: () => void
  onPrevious: () => void
  currentAnswer?: number
  canGoNext: boolean
  canGoPrevious: boolean
}

export function AssessmentQuestionComponent({
  question,
  currentQuestion,
  totalQuestions,
  onAnswer,
  onNext,
  onPrevious,
  currentAnswer,
  canGoNext,
  canGoPrevious
}: AssessmentQuestionProps) {
  const t = useTranslations("assessments")
  const [selectedAnswer, setSelectedAnswer] = useState<number>(currentAnswer || 0)

  const handleAnswerChange = (value: number) => {
    setSelectedAnswer(value)
    onAnswer(question.id, value)
  }

  const progress = (currentQuestion / totalQuestions) * 100

  const scaleOptions = [
    { value: 1, label: t("stronglyDisagree"), color: "bg-red-500" },
    { value: 2, label: t("disagree"), color: "bg-orange-500" },
    { value: 3, label: t("neutral"), color: "bg-yellow-500" },
    { value: 4, label: t("agree"), color: "bg-blue-500" },
    { value: 5, label: t("stronglyAgree"), color: "bg-green-500" }
  ]

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{t("question", { current: currentQuestion, total: totalQuestions })}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Card */}
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="text-xl leading-relaxed text-center">
            {question.questionText}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Answer Options */}
          <div className="space-y-3">
            {scaleOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswerChange(option.value)}
                className={`w-full p-4 rounded-lg border-2 transition-all duration-200 hover:scale-105 ${
                  selectedAnswer === option.value
                    ? `border-blue-500 bg-blue-50 ${option.color} text-white`
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      selectedAnswer === option.value 
                        ? "border-white bg-white" 
                        : "border-gray-400"
                    }`}>
                      {selectedAnswer === option.value && (
                        <div className="w-full h-full rounded-full bg-blue-500"></div>
                      )}
                    </div>
                    <span className={`font-medium ${
                      selectedAnswer === option.value ? "text-white" : "text-gray-700"
                    }`}>
                      {option.label}
                    </span>
                  </div>
                  <div className={`text-lg ${
                    selectedAnswer === option.value ? "text-white" : "text-gray-400"
                  }`}>
                    {option.value}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6">
            <Button
              onClick={onPrevious}
              disabled={!canGoPrevious}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t("previous")}</span>
            </Button>

            <Button
              onClick={onNext}
              disabled={!canGoNext || !selectedAnswer}
              className="flex items-center space-x-2 gradient-primary"
            >
              <span>{currentQuestion === totalQuestions ? t("submit") : t("next")}</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Helper Text */}
      <div className="text-center text-sm text-muted-foreground">
        Choose the response that best describes you. There are no right or wrong answers.
      </div>
    </div>
  )
}

