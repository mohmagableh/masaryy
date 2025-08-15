import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"
import { calculatePersonalityType, calculateInterestType } from "@/lib/assessment-data"

const submitAssessmentSchema = z.object({
  assessmentType: z.enum(["personality", "interests", "skills", "motivations"]),
  answers: z.record(z.number().min(1).max(5))
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { assessmentType, answers } = submitAssessmentSchema.parse(body)

    // Calculate results based on assessment type
    let result
    if (assessmentType === "personality") {
      result = calculatePersonalityType(answers)
    } else if (assessmentType === "interests") {
      result = calculateInterestType(answers)
    } else {
      // For skills and motivations, we'll implement simpler scoring for now
      result = {
        coreType: "general",
        supportingTypes: [],
        scores: answers
      }
    }

    // Find or create assessment
    let assessment = await prisma.assessment.findFirst({
      where: { type: assessmentType }
    })

    if (!assessment) {
      assessment = await prisma.assessment.create({
        data: {
          type: assessmentType,
          title: `${assessmentType.charAt(0).toUpperCase() + assessmentType.slice(1)} Assessment`,
          description: `Assessment for ${assessmentType}`
        }
      })
    }

    // Save or update assessment result
    const existingResult = await prisma.assessmentResult.findUnique({
      where: {
        userId_assessmentId: {
          userId: session.user.id,
          assessmentId: assessment.id
        }
      }
    })

    let assessmentResult
    if (existingResult) {
      assessmentResult = await prisma.assessmentResult.update({
        where: { id: existingResult.id },
        data: {
          coreType: result.coreType,
          supportingTypes: result.supportingTypes,
          scores: result.scores,
          completedAt: new Date()
        }
      })
    } else {
      assessmentResult = await prisma.assessmentResult.create({
        data: {
          userId: session.user.id,
          assessmentId: assessment.id,
          coreType: result.coreType,
          supportingTypes: result.supportingTypes,
          scores: result.scores
        }
      })
    }

    // Award points for completing assessment
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        points: {
          increment: 100 // 100 points per assessment
        }
      }
    })

    return NextResponse.json({
      success: true,
      result: {
        coreType: result.coreType,
        supportingTypes: result.supportingTypes,
        scores: result.scores
      }
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.errors },
        { status: 400 }
      )
    }

    console.error("Submit assessment error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

