"use client"

import { useState, useEffect } from "react"
import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, DollarSign, Building, ExternalLink } from "lucide-react"

export default function OpportunitiesPage() {
  const t = useTranslations("opportunities")
  const [opportunities, setOpportunities] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedType, setSelectedType] = useState("all")

  // Mock opportunities data
  const mockOpportunities = [
    {
      id: "1",
      title: "Junior Software Developer",
      description: "Join our growing tech team as a junior developer. Great opportunity for recent graduates.",
      type: "job",
      company: "TechStart Inc.",
      location: "Amman, Jordan",
      isRemote: false,
      salary: "$25,000 - $35,000",
      requirements: "Bachelor in Computer Science, Basic programming knowledge",
      contactEmail: "hr@techstart.com",
      isExternal: true,
      isActive: true,
      expiresAt: "2024-03-15"
    },
    {
      id: "2",
      title: "UX Design Internship",
      description: "Paid internship program for aspiring UX designers. Work on real projects with mentorship.",
      type: "internship",
      company: "Creative Solutions",
      location: "Dubai, UAE",
      isRemote: true,
      salary: "$500/month",
      requirements: "Design portfolio, Figma knowledge",
      contactEmail: "internships@creativesolutions.ae",
      isExternal: true,
      isActive: true,
      expiresAt: "2024-03-01"
    },
    {
      id: "3",
      title: "Digital Marketing Volunteer",
      description: "Help a local NGO with their digital marketing efforts. Great for portfolio building.",
      type: "volunteer",
      company: "Hope Foundation",
      location: "Remote",
      isRemote: true,
      salary: "Unpaid",
      requirements: "Social media knowledge, Content creation skills",
      contactEmail: "volunteer@hopefoundation.org",
      isExternal: true,
      isActive: true,
      expiresAt: "2024-04-01"
    },
    {
      id: "4",
      title: "Looking for Co-founder - EdTech Startup",
      description: "Seeking a technical co-founder for an innovative education technology startup.",
      type: "project",
      company: "Self",
      location: "Riyadh, Saudi Arabia",
      isRemote: false,
      salary: "Equity-based",
      requirements: "Software development experience, Startup mindset",
      contactEmail: "founder@edtechstartup.com",
      isExternal: false,
      isActive: true,
      expiresAt: "2024-04-15"
    }
  ]

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setOpportunities(mockOpportunities)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredOpportunities = selectedType === "all" 
    ? opportunities 
    : opportunities.filter(opp => opp.type === selectedType)

  const getTypeColor = (type: string) => {
    switch (type) {
      case "job": return "bg-blue-100 text-blue-800"
      case "internship": return "bg-green-100 text-green-800"
      case "volunteer": return "bg-purple-100 text-purple-800"
      case "project": return "bg-orange-100 text-orange-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900">Loading opportunities...</h2>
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
              Discover job opportunities, internships, volunteer work, and exciting projects in your field.
            </p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex flex-wrap gap-3">
              {["all", "job", "internship", "volunteer", "project"].map(type => (
                <Button
                  key={type}
                  variant={selectedType === type ? "default" : "outline"}
                  onClick={() => setSelectedType(type)}
                  className="capitalize"
                >
                  {type === "all" ? "All Types" : t(type)}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Found {filteredOpportunities.length} opportunit{filteredOpportunities.length !== 1 ? 'ies' : 'y'}
            </p>
          </div>

          {/* Opportunities Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredOpportunities.map((opportunity) => (
              <Card key={opportunity.id} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl pr-4">{opportunity.title}</CardTitle>
                    <div className="flex space-x-2">
                      <Badge className={getTypeColor(opportunity.type)}>
                        {opportunity.type}
                      </Badge>
                      {opportunity.isRemote && (
                        <Badge variant="outline">Remote</Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-gray-600 leading-relaxed">
                    {opportunity.description}
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <Building className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{opportunity.company}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{opportunity.location}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm">
                      <DollarSign className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{opportunity.salary}</span>
                    </div>

                    <div className="flex items-center space-x-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">
                        Expires: {new Date(opportunity.expiresAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 text-sm">Requirements:</h4>
                    <p className="text-sm text-gray-600">{opportunity.requirements}</p>
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <Button className="flex-1 gradient-primary">
                      {t("apply")}
                    </Button>
                    <Button variant="outline" size="icon">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredOpportunities.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Building className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No opportunities found
              </h3>
              <p className="text-gray-600 mb-4">
                Try selecting a different type or check back later for new postings
              </p>
              <Button onClick={() => setSelectedType("all")}>
                View All Types
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

