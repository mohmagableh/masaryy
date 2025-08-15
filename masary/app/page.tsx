"use client"

import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Target, 
  Users, 
  BookOpen, 
  TrendingUp,
  Star,
  ChevronRight,
  Play
} from "lucide-react"

export default function HomePage() {
  const { data: session } = useSession()

  const features = [
    {
      icon: Target,
      title: "Personalized Assessments",
      titleAr: "تقييمات شخصية",
      description: "Discover your personality, interests, skills, and motivations through comprehensive assessments."
    },
    {
      icon: TrendingUp,
      title: "Career Recommendations",
      titleAr: "توصيات مهنية",
      description: "Get personalized career path recommendations based on your unique profile and market demands."
    },
    {
      icon: Users,
      title: "Community & Mentorship",
      titleAr: "مجتمع وإرشاد",
      description: "Connect with like-minded peers and experienced mentors in your field of interest."
    },
    {
      icon: BookOpen,
      title: "Learning Opportunities",
      titleAr: "فرص التعلم",
      description: "Access curated courses and resources to develop the skills needed for your dream career."
    }
  ]

  const stats = [
    { number: "10,000+", label: "Young Professionals Guided", labelAr: "شاب موجه مهنياً" },
    { number: "500+", label: "Career Paths Covered", labelAr: "مسار مهني مغطى" },
    { number: "50+", label: "Industry Partners", labelAr: "شريك صناعي" },
    { number: "95%", label: "Success Rate", labelAr: "معدل نجاح" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Discover Your{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Ideal Career
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-600 mb-8 font-arabic">
              اكتشف مسارك المهني المثالي
            </h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Masary helps Arab youth aged 16-30 discover their ideal career path through 
              personalized assessments, AI-powered recommendations, and community support.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {session ? (
                <Button size="lg" className="gradient-primary text-lg px-8 py-4" asChild>
                  <a href="/dashboard">
                    Go to Dashboard
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </a>
                </Button>
              ) : (
                <>
                  <Button size="lg" className="gradient-primary text-lg px-8 py-4" asChild>
                    <a href="/auth/signup">
                      Start Your Journey
                      <ChevronRight className="ml-2 w-5 h-5" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="text-lg px-8 py-4" asChild>
                    <a href="/dashboard?guest=true">
                      <Play className="mr-2 w-5 h-5" />
                      Try as Guest
                    </a>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose Masary?
              </h2>
              <p className="text-xl text-gray-600">
                Comprehensive career guidance designed specifically for Arab youth
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => {
                const IconComponent = feature.icon
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
                    <CardHeader>
                      <div className="mx-auto w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl">
                        {feature.title}
                      </CardTitle>
                      <p className="text-lg text-gray-600 font-arabic">
                        {feature.titleAr}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                Trusted by Thousands
              </h2>
              <p className="text-xl opacity-90">
                Join the growing community of successful young professionals
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-lg opacity-90">
                    {stat.label}
                  </div>
                  <div className="text-sm opacity-75 font-arabic">
                    {stat.labelAr}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                How Masary Works
              </h2>
              <p className="text-xl text-gray-600">
                Your path to career clarity in 4 simple steps
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: "1",
                  title: "Take Assessments",
                  description: "Complete our comprehensive personality, interests, skills, and motivations assessments."
                },
                {
                  step: "2", 
                  title: "Get Recommendations",
                  description: "Receive personalized career path recommendations based on your unique profile."
                },
                {
                  step: "3",
                  title: "Explore & Learn",
                  description: "Discover courses, mentors, and opportunities in your recommended career fields."
                },
                {
                  step: "4",
                  title: "Connect & Grow",
                  description: "Join communities, find opportunities, and accelerate your career journey."
                }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Ready to Discover Your Future?
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              Join thousands of Arab youth who have found their ideal career path with Masary
            </p>
            
            {!session && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="gradient-primary text-lg px-8 py-4" asChild>
                  <a href="/auth/signup">
                    Get Started Free
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-4" asChild>
                  <a href="/dashboard?guest=true">
                    Explore as Guest
                  </a>
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

