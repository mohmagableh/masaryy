import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    // Get user's assessment results
    const results = await prisma.assessmentResult.findMany({
      where: {
        userId: session.user.id
      },
      include: {
        assessment: {
          select: {
            type: true,
            title: true
          }
        }
      }
    })

    // Transform results to include status
    const assessmentStatuses = {
      personality: "not_started",
      interests: "not_started", 
      skills: "not_started",
      motivations: "not_started"
    }

    results.forEach(result => {
      const type = result.assessment.type as keyof typeof assessmentStatuses
      if (type in assessmentStatuses) {
        assessmentStatuses[type] = "completed"
      }
    })

    return NextResponse.json({
      statuses: assessmentStatuses,
      results: results
    })

  } catch (error) {
    console.error("Get assessments error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

