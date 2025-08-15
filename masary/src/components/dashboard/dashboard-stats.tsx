"use client"

import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Target, Star, TrendingUp } from "lucide-react"

interface DashboardStatsProps {
  user: {
    points: number
    rank: string
  }
  assessmentCount: number
  recommendationCount: number
}

export function DashboardStats({ user, assessmentCount, recommendationCount }: DashboardStatsProps) {
  const t = useTranslations("dashboard")

  const stats = [
    {
      title: t("points"),
      value: user.points.toLocaleString(),
      icon: Star,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50"
    },
    {
      title: t("rank"),
      value: user.rank,
      icon: Trophy,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      title: "Assessments",
      value: `${assessmentCount}/4`,
      icon: Target,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Recommendations",
      value: recommendationCount.toString(),
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50"
    }
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const IconComponent = stat.icon
        return (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <IconComponent className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

