"use client"

import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  MapPin, 
  Heart, 
  BookOpen, 
  Users, 
  Bot,
  ArrowRight 
} from "lucide-react"

export function QuickActions() {
  const t = useTranslations("dashboard")

  const actions = [
    {
      title: t("myCareerPath"),
      description: "Explore your recommended career paths",
      icon: MapPin,
      href: "/careers",
      color: "from-blue-500 to-blue-600"
    },
    {
      title: t("myDream"),
      description: "Set and track your career goals",
      icon: Heart,
      href: "/goals",
      color: "from-pink-500 to-pink-600"
    },
    {
      title: t("courses"),
      description: "Find courses to develop your skills",
      icon: BookOpen,
      href: "/courses",
      color: "from-green-500 to-green-600"
    },
    {
      title: t("communities"),
      description: "Connect with like-minded people",
      icon: Users,
      href: "/community",
      color: "from-purple-500 to-purple-600"
    },
    {
      title: t("aiAssistant"),
      description: "Get personalized career advice",
      icon: Bot,
      href: "/ai-assistant",
      color: "from-orange-500 to-orange-600"
    }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>⚡</span>
          <span>{t("quickActions")}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {actions.map((action, index) => {
            const IconComponent = action.icon
            return (
              <Button
                key={index}
                variant="outline"
                className="h-auto p-4 flex flex-col items-start space-y-2 hover:shadow-md transition-all group"
                onClick={() => window.location.href = action.href}
              >
                <div className="flex items-center justify-between w-full">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${action.color} text-white`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
                <div className="text-left">
                  <h3 className="font-medium text-gray-900">{action.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{action.description}</p>
                </div>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

