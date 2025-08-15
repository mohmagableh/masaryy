"use client"

import { useState, useEffect } from "react"
import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, TrendingUp, DollarSign, MapPin } from "lucide-react"

export default function CareersPage() {
  const t = useTranslations("careers")
  const [careers, setCareers] = useState<any[]>([])
  const [filteredCareers, setFilteredCareers] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [loading, setLoading] = useState(true)

  // Mock career data for demonstration
  const mockCareers = [
    {
      id: "1",
      nameEn: "Software Developer",
      nameAr: "مطور برمجيات",
      descriptionEn: "Design, develop, and maintain software applications and systems.",
      descriptionAr: "تصميم وتطوير وصيانة تطبيقات وأنظمة البرمجيات.",
      category: "Technology",
      requiredSkills: ["Programming", "Problem Solving", "Algorithm Design"],
      salaryRange: "$60,000 - $150,000",
      growthRate: "Very High",
      demandLevel: "high"
    },
    {
      id: "2",
      nameEn: "UX Designer",
      nameAr: "مصمم تجربة مستخدم",
      descriptionEn: "Create user-friendly and intuitive digital experiences.",
      descriptionAr: "إنشاء تجارب رقمية سهلة الاستخدام وبديهية.",
      category: "Design",
      requiredSkills: ["User Research", "Prototyping", "Design Tools"],
      salaryRange: "$50,000 - $120,000",
      growthRate: "High",
      demandLevel: "high"
    },
    {
      id: "3",
      nameEn: "Data Scientist",
      nameAr: "عالم بيانات",
      descriptionEn: "Analyze complex data sets to identify trends and insights.",
      descriptionAr: "تحليل مجموعات البيانات المعقدة لتحديد الاتجاهات والرؤى.",
      category: "Technology",
      requiredSkills: ["Statistics", "Python/R", "Machine Learning"],
      salaryRange: "$70,000 - $160,000",
      growthRate: "Very High",
      demandLevel: "high"
    },
    {
      id: "4",
      nameEn: "Project Manager",
      nameAr: "مدير مشروع",
      descriptionEn: "Plan, execute, and oversee projects from conception to completion.",
      descriptionAr: "تخطيط وتنفيذ والإشراف على المشاريع من المفهوم إلى الإنجاز.",
      category: "Management",
      requiredSkills: ["Leadership", "Communication", "Planning"],
      salaryRange: "$55,000 - $130,000",
      growthRate: "High",
      demandLevel: "medium"
    }
  ]

  useEffect(() => {
    // In a real app, this would be an API call
    setTimeout(() => {
      setCareers(mockCareers)
      setFilteredCareers(mockCareers)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = careers.filter(career => {
      const matchesSearch = career.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           career.nameAr.includes(searchTerm) ||
                           career.descriptionEn.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCategory = selectedCategory === "all" || career.category === selectedCategory
      
      return matchesSearch && matchesCategory
    })
    
    setFilteredCareers(filtered)
  }, [searchTerm, selectedCategory, careers])

  const categories = ["all", "Technology", "Design", "Management", "Healthcare", "Education", "Business"]

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case "high": return "bg-green-100 text-green-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "low": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900">Loading careers...</h2>
        </div>
      </div>
    )
  }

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
              Explore career opportunities and find the perfect path that matches your personality and interests.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder={t("searchPlaceholder")}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="rounded-md border border-gray-300 px-3 py-2 bg-white"
                >
                  <option value="all">{t("allCategories")}</option>
                  {categories.slice(1).map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Found {filteredCareers.length} career{filteredCareers.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Career Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCareers.map((career) => (
              <Card key={career.id} className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl">{career.nameEn}</CardTitle>
                    <Badge className={getDemandColor(career.demandLevel)}>
                      {career.demandLevel} demand
                    </Badge>
                  </div>
                  <p className="text-gray-600">{career.nameAr}</p>
                  <Badge variant="outline" className="w-fit">
                    {career.category}
                  </Badge>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {career.descriptionEn}
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <DollarSign className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{career.salaryRange}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm">
                      <TrendingUp className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{career.growthRate} Growth</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 text-sm">Key Skills:</h4>
                    <div className="flex flex-wrap gap-1">
                      {career.requiredSkills.slice(0, 3).map((skill: string, index: number) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {career.requiredSkills.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{career.requiredSkills.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Button className="w-full gradient-primary">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCareers.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No careers found
              </h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search criteria or browse all categories
              </p>
              <Button onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

