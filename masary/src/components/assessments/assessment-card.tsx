"use client"

import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Clock, Play } from "lucide-react"
import type { AssessmentType, AssessmentStatus } from "@/types"

interface AssessmentCardProps {
  type: AssessmentType
  status: AssessmentStatus
  progress?: number
  onStart: () => void
  onContinue: () => void
  onRetake: () => void
}

export function AssessmentCard({ 
  type, 
  status, 
  progress = 0, 
  onStart, 
  onContinue, 
  onRetake 
}: AssessmentCardProps) {
  const t = useTranslations("assessments")

  const getStatusIcon = () => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "in_progress":
        return <Clock className="w-5 h-5 text-yellow-500" />
      default:
        return <Play className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusText = () => {
    switch (status) {
      case "completed":
        return t("completed")
      case "in_progress":
        return t("inProgress")
      default:
        return t("notStarted")
    }
  }

  const getActionButton = () => {
    switch (status) {
      case "completed":
        return (
          <Button onClick={onRetake} variant="outline" className="w-full">
            {t("retake")}
          </Button>
        )
      case "in_progress":
        return (
          <Button onClick={onContinue} className="w-full gradient-primary">
            {t("continue")}
          </Button>
        )
      default:
        return (
          <Button onClick={onStart} className="w-full gradient-primary">
            {t("startNow")}
          </Button>
        )
    }
  }

  const getAssessmentInfo = () => {
    const assessmentInfo = {
      personality: {
        title: t("personality"),
        description: t("personalityDesc"),
        icon: "🧠",
        color: "from-purple-500 to-pink-500"
      },
      interests: {
        title: t("interests"),
        description: t("interestsDesc"),
        icon: "❤️",
        color: "from-red-500 to-orange-500"
      },
      skills: {
        title: t("skills"),
        description: t("skillsDesc"),
        icon: "⚡",
        color: "from-blue-500 to-cyan-500"
      },
      motivations: {
        title: t("motivations"),
        description: t("motivationsDesc"),
        icon: "🎯",
        color: "from-green-500 to-teal-500"
      }
    }

    return assessmentInfo[type]
  }

  const info = getAssessmentInfo()

  return (
    <Card className="h-full transition-all duration-300 hover:shadow-lg hover:scale-105">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${info.color} flex items-center justify-center text-white text-xl`}>
              {info.icon}
            </div>
            <div>
              <CardTitle className="text-lg">{info.title}</CardTitle>
              <div className="flex items-center space-x-2 mt-1">
                {getStatusIcon()}
                <span className="text-sm text-muted-foreground">{getStatusText()}</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <CardDescription className="text-sm leading-relaxed">
          {info.description}
        </CardDescription>

        {status === "in_progress" && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {getActionButton()}
      </CardContent>
    </Card>
  )
}

