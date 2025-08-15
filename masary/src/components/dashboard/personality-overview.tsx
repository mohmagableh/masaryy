"use client"

import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { personalityTypes } from "@/lib/assessment-data"
import type { AssessmentResult } from "@/types"

interface PersonalityOverviewProps {
  personalityResult?: AssessmentResult
}

export function PersonalityOverview({ personalityResult }: PersonalityOverviewProps) {
  const t = useTranslations("dashboard")

  if (!personalityResult) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>🧠</span>
            <span>{t("personalityType")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">{t("completeAssessments")}</p>
            <button 
              onClick={() => window.location.href = "/assessments"}
              className="text-blue-600 hover:underline font-medium"
            >
              {t("startAssessment")}
            </button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const personalityType = personalityTypes.find(type => type.code === personalityResult.coreType)
  const supportingTypes = personalityTypes.filter(type => 
    personalityResult.supportingTypes?.includes(type.code)
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🧠</span>
          <span>{t("personalityType")}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {personalityType && (
          <div className="space-y-3">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-blue-600 mb-1">
                {personalityType.nameEn}
              </h3>
              <p className="text-lg text-gray-600">{personalityType.nameAr}</p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                {personalityType.descriptionEn}
              </p>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-2">Key Traits:</h4>
              <div className="flex flex-wrap gap-2">
                {personalityType.traits.map((trait, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {trait}
                  </Badge>
                ))}
              </div>
            </div>

            {supportingTypes.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">{t("supportingTypes")}:</h4>
                <div className="space-y-2">
                  {supportingTypes.map((type, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        {type.code}
                      </Badge>
                      <span className="text-sm text-gray-600">{type.nameEn}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

