import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON requests
app.use(express.json());

// Initialize Gemini SDK with User-Agent header for tracking
const apiKey = process.env.GEMINI_API_KEY;

// Check API key configuration lazily, so the server boots up fine even if temporarily missing.
function getGeminiClient() {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in the environment. Please add it via the Settings > Secrets menu.");
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Define response schema for Career Blueprint to ensure reliable JSON parsing
const careerBlueprintSchema = {
  type: Type.OBJECT,
  properties: {
    role: { type: Type.STRING },
    educationLevel: { type: Type.STRING },
    availableHoursPerWeek: { type: Type.INTEGER },
    readinessScore: { type: Type.INTEGER },
    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
    improvementAreas: { type: Type.ARRAY, items: { type: Type.STRING } },
    existingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
    missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
    recommendedTechnologies: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          category: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ["name", "category", "reason"],
      },
    },
    prioritizedSkills: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          skill: { type: Type.STRING },
          priority: { type: Type.STRING },
          timeToAcquire: { type: Type.STRING },
        },
        required: ["skill", "priority", "timeToAcquire"],
      },
    },
    learningRoadmap: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          month: { type: Type.STRING },
          phaseName: { type: Type.STRING },
          topics: { type: Type.ARRAY, items: { type: Type.STRING } },
          milestones: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendedResources: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                type: { type: Type.STRING },
                description: { type: Type.STRING },
              },
              required: ["title", "type"],
            },
          },
        },
        required: ["month", "phaseName", "topics", "milestones", "recommendedResources"],
      },
    },
    projects: {
      type: Type.OBJECT,
      properties: {
        beginner: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              keyTech: { type: Type.ARRAY, items: { type: Type.STRING } },
              outcome: { type: Type.STRING },
            },
            required: ["title", "description", "keyTech", "outcome"],
          },
        },
        intermediate: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              keyTech: { type: Type.ARRAY, items: { type: Type.STRING } },
              outcome: { type: Type.STRING },
            },
            required: ["title", "description", "keyTech", "outcome"],
          },
        },
        advanced: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              keyTech: { type: Type.ARRAY, items: { type: Type.STRING } },
              outcome: { type: Type.STRING },
            },
            required: ["title", "description", "keyTech", "outcome"],
          },
        },
      },
      required: ["beginner", "intermediate", "advanced"],
    },
    interviewPrep: {
      type: Type.OBJECT,
      properties: {
        technicalTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
        dsaStrategy: { type: Type.ARRAY, items: { type: Type.STRING } },
        behavioralStrategy: { type: Type.ARRAY, items: { type: Type.STRING } },
        mockPlan: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["technicalTopics", "dsaStrategy", "behavioralStrategy", "mockPlan"],
    },
    actionPlan: {
      type: Type.OBJECT,
      properties: {
        thirtyDays: { type: Type.ARRAY, items: { type: Type.STRING } },
        sixtyDays: { type: Type.ARRAY, items: { type: Type.STRING } },
        ninetyDays: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["thirtyDays", "sixtyDays", "ninetyDays"],
    },
    industryInsights: {
      type: Type.OBJECT,
      properties: {
        marketTrends: { type: Type.ARRAY, items: { type: Type.STRING } },
        inDemandSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
        emergingTech: { type: Type.ARRAY, items: { type: Type.STRING } },
        hiringOutlook: { type: Type.STRING },
      },
      required: ["marketTrends", "inDemandSkills", "emergingTech", "hiringOutlook"],
    },
  },
  required: [
    "role",
    "educationLevel",
    "availableHoursPerWeek",
    "readinessScore",
    "strengths",
    "improvementAreas",
    "existingSkills",
    "missingSkills",
    "recommendedTechnologies",
    "prioritizedSkills",
    "learningRoadmap",
    "projects",
    "interviewPrep",
    "actionPlan",
    "industryInsights",
  ],
};

// Sub-schema definitions for individual section regeneration
const roadmapSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      month: { type: Type.STRING },
      phaseName: { type: Type.STRING },
      topics: { type: Type.ARRAY, items: { type: Type.STRING } },
      milestones: { type: Type.ARRAY, items: { type: Type.STRING } },
      recommendedResources: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            type: { type: Type.STRING },
            description: { type: Type.STRING },
          },
          required: ["title", "type"],
        },
      },
    },
    required: ["month", "phaseName", "topics", "milestones", "recommendedResources"],
  },
};

const skillGapSchema = {
  type: Type.OBJECT,
  properties: {
    readinessScore: { type: Type.INTEGER },
    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
    improvementAreas: { type: Type.ARRAY, items: { type: Type.STRING } },
    existingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
    missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
    recommendedTechnologies: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          category: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ["name", "category", "reason"],
      },
    },
    prioritizedSkills: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          skill: { type: Type.STRING },
          priority: { type: Type.STRING },
          timeToAcquire: { type: Type.STRING },
        },
        required: ["skill", "priority", "timeToAcquire"],
      },
    },
  },
  required: [
    "readinessScore",
    "strengths",
    "improvementAreas",
    "existingSkills",
    "missingSkills",
    "recommendedTechnologies",
    "prioritizedSkills",
  ],
};

// API Endpoint: Generate Career Blueprint
app.post("/api/generate-blueprint", async (req, res) => {
  try {
    const { educationLevel, currentSkills, targetRole, targetCompanyType, availableHoursPerWeek } = req.body;

    if (!educationLevel || !targetRole || !targetCompanyType) {
      return res.status(400).json({ error: "Missing required parameters (educationLevel, targetRole, targetCompanyType)" });
    }

    const client = getGeminiClient();

    const skillsString = currentSkills && currentSkills.length > 0 
      ? currentSkills.join(", ") 
      : "None listed / Beginner status";

    const prompt = `
      You are an expert tech education and career planning consultant. 
      Analyze the candidate profile and construct a comprehensive, custom "Career Blueprint" with high-quality, practical advice.

      Candidate Profile:
      - Current Education/Experience level: ${educationLevel}
      - Current Skills: ${skillsString}
      - Target Role: ${targetRole}
      - Target Company Type: ${targetCompanyType}
      - Available Study Committment: ${availableHoursPerWeek} hours per week

      Instructions:
      1. Calculate an overall "Career Readiness Score" (out of 100) comparing their current skills and education with their target role. Be realistic but helpful.
      2. Provide a concrete months-by-month Roadmap (usually 3 to 6 phases/months) where they progress systematically from existing skills into target role competence.
      3. For each recommended technology or priority skill, explain *exactly* why they need it.
      4. Suggest highly specific beginner, intermediate, and advanced resume-worthy projects tailored to the Target Role.
      5. Formulate precise Interview prep schedules (technical, DSA, behavioral, mock interviews).
      6. Define a granular action plan with goals mapped to 30, 60, and 90 day milestones.
      7. Share genuine, current industry insights for the target role and company type.
    `;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: careerBlueprintSchema,
        temperature: 0.2, // Keep it precise and structured
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini AI. Please try again.");
    }

    const parsedBlueprint = JSON.parse(text);
    return res.json(parsedBlueprint);
  } catch (error: any) {
    console.error("Error generating career blueprint:", error);
    return res.status(500).json({ 
      error: error?.message || "Internal server error occurred while processing career insights. Please try again later." 
    });
  }
});

// API Endpoint: Chat Career Mentor
app.post("/api/chat-mentor", async (req, res) => {
  try {
    const { message, history, blueprint } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Missing 'message' field in body." });
    }

    const client = getGeminiClient();

    const blueprintContext = blueprint 
      ? `User's Career Blueprint background:
         Target Role: ${blueprint.role || "N/A"}
         Education Level: ${blueprint.educationLevel || "N/A"}
         Target Company Type: ${blueprint.targetCompanyType || "SaaS/FAANG/Startup"}
         Strengths: ${(blueprint.strengths || []).join(", ")}
         Study Hours: ${blueprint.availableHoursPerWeek || 10} hours/week`
      : "No direct blueprint generated yet.";

    const systemInstruction = `
      You are "Co-pilot Mentor", an empathetic, expert technical career advisor and technical recruiter.
      Your goal is to answer questions objectively and supportively, avoiding fluffy marketing statements. Give action-oriented steps with exact references.
      Format your response beautifully in clear, professional Markdown. Use lists, code blocks or tables if helpful.
      
      ${blueprintContext}
    `;

    const chatContents = [
      ...(Array.isArray(history) ? history : []).map((msg: any) => ({
        role: msg.role === "assistant" || msg.role === "model" ? "model" : "user",
        parts: [{ text: msg.text || msg.content || "" }]
      })),
      {
        role: "user",
        parts: [{ text: message }]
      }
    ];

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const reply = response.text || "I was unable to formulate a solution. Please try asking again.";
    return res.json({ text: reply });
  } catch (error: any) {
    console.error("Mentor chat error:", error);
    return res.status(500).json({ error: error?.message || "Error during AI mentor response." });
  }
});

// API Endpoint: Regenerate Individual Section
app.post("/api/regenerate-section", async (req, res) => {
  try {
    const { section, blueprintInput } = req.body;

    if (!section || !blueprintInput) {
      return res.status(400).json({ error: "Missing standard target fields 'section' or 'blueprintInput'" });
    }

    let targetSchema: any = null;
    let sectionPrompt = "";

    const userProfileStr = `
      Current EducationLevel: ${blueprintInput.educationLevel}
      Skills: ${(blueprintInput.currentSkills || []).join(", ")}
      TargetRole: ${blueprintInput.targetRole}
      CompanyType: ${blueprintInput.targetCompanyType}
      Commitment: ${blueprintInput.availableHoursPerWeek} hours/week
    `;

    if (section === "projects") {
      targetSchema = careerBlueprintSchema.properties.projects;
      sectionPrompt = `Construct a totally new, highly unique list of 3 tailored projects (1 Beginner, 1 Intermediate, 1 Advanced) for this profile: ${userProfileStr}. Make the ideas realistic, innovative, and clear.`;
    } else if (section === "roadmap") {
      targetSchema = roadmapSchema;
      sectionPrompt = `Generate a fresh, alternative month-by-month learning roadmap sequence with action-focused milestones and high-value, specific textbook, documentation, or certification resources for: ${userProfileStr}.`;
    } else if (section === "interview") {
      targetSchema = careerBlueprintSchema.properties.interviewPrep;
      sectionPrompt = `Formulate a renewed, highly targeted technical interview prep schedule. Highlight precise mock planning, behavioral talking points using STAR, and algorithmic topics for: ${userProfileStr}.`;
    } else if (section === "scoreAnalysis") {
      targetSchema = skillGapSchema;
      sectionPrompt = `Evaluate the readiness core score out of 100, outline key strengths, critical growth areas, recommended libraries with detailed technical reasonings, and prioritizations for: ${userProfileStr}.`;
    } else if (section === "insights") {
      targetSchema = careerBlueprintSchema.properties.industryInsights;
      sectionPrompt = `Generate current, deep market predictions and critical company trends, and high-tech skill definitions for: ${userProfileStr}.`;
    } else if (section === "actionPlan") {
      targetSchema = careerBlueprintSchema.properties.actionPlan;
      sectionPrompt = `Construct a realistic, highly operational 30-60-90 Day Action Plan with bullet-point checklists for: ${userProfileStr}.`;
    } else {
      return res.status(400).json({ error: `Unsupported section for separate regeneration: '${section}'` });
    }

    const client = getGeminiClient();
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: sectionPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: targetSchema,
        temperature: 0.4,
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Section generation returned empty response.");
    }

    return res.json(JSON.parse(text));
  } catch (error: any) {
    console.error("Section regeneration error:", error);
    return res.status(500).json({ error: error?.message || "Failed to regenerate section. Please retry." });
  }
});

// API Endpoint: Smart Role Suggestions
app.post("/api/suggest-roles", async (req, res) => {
  try {
    const { educationLevel, currentSkills } = req.body;

    const skillsString = Array.isArray(currentSkills) && currentSkills.length > 0
      ? currentSkills.join(", ")
      : "Basic / General interest in tech";

    const client = getGeminiClient();

    const prompt = `
      Recommend exactly 5 highly suitable target tech careers matching a candidate with:
      - Education level: ${educationLevel || "Undergraduate"}
      - Current skills & familiarity: ${skillsString}

      Do not use placeholder responses. Be realistic, specific, and describe salary potential ($ USD ranges) and demand levels (Critical, High, Steady).
    `;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              role: { type: Type.STRING },
              matchReason: { type: Type.STRING },
              demandLevel: { type: Type.STRING },
              averageSalary: { type: Type.STRING },
              matchPercentage: { type: Type.INTEGER }
            },
            required: ["role", "matchReason", "demandLevel", "averageSalary", "matchPercentage"]
          }
        },
        temperature: 0.3,
      }
    });

    const data = JSON.parse(response.text || "[]");
    return res.json(data);
  } catch (error: any) {
    console.error("Suggest roles error:", error);
    return res.status(500).json({ error: error?.message || "Unable to retrieve role recommendations." });
  }
});

// API Endpoint: Optimize GitHub Profile Evaluation
app.post("/api/improve-github", async (req, res) => {
  try {
    const { targetRole } = req.body;

    if (!targetRole) {
      return res.status(400).json({ error: "Missing required parameter 'targetRole'" });
    }

    const client = getGeminiClient();

    const prompt = `
      Generate a premium, completely detailed markdown-formatted guide on optimizing a modern developer's GitHub profile tailored specifically to secure a role as a "${targetRole}".
      Include:
      1. Tailored Pinned Repositories configuration (What specific types of codebases to showcase).
      2. Perfect profile README template with structured tags and status panels.
      3. Guidelines for daily contribution rhythm and open-source contributions.
      4. Tips to make a portfolio page look professional (documentation, clean READMEs, GIF/screenshots in projects, license setup).
      Format the response purely in clean Markdown (no surrounding triple-backticks json wrapper, just return standard raw markdown text).
    `;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.5
      }
    });

    return res.json({ markdown: response.text || "# GitHub Portfolio Optimizer\nUnable to generate. Please try again." });
  } catch (error: any) {
    console.error("Improve Github error:", error);
    return res.status(500).json({ error: error?.message || "Failed to evaluate portfolio ideas." });
  }
});

// Start server and handle Vit/Express distribution
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Started Vite Server middleware in Development Mode");
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static files in Production Mode from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Career Co-pilot server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

