import React, { useState, useEffect } from "react";
import {
  Brain,
  TrendingUp,
  Map,
  Code,
  UserCheck,
  Calendar,
  ChevronRight,
  Sparkles,
  Download,
  Copy,
  Plus,
  X,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Menu,
  ArrowRight,
  Award,
  Briefcase,
  Layers,
  Settings,
  Loader2,
  Globe,
  RefreshCw,
  Play,
  Send,
  Check,
  Percent,
  ChevronLeft,
  Moon,
  Sun,
  Lock,
  MessageSquare,
  HelpCircle,
  FileText,
  Circle,
  Scale,
  Trash2,
  Github,
  Award as IconAward,
  ExternalLink,
  ChevronDown,
  User as UserIcon,
  BookOpenCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CareerBlueprint, CareerBlueprintInput } from "./types";
import LoadingBlueprint from "./components/LoadingBlueprint";
import CareerCoach from "./components/CareerCoach";
import ComparePanel from "./components/ComparePanel";
import { dbService, UserProfile, isFirebaseActive } from "./lib/firebase";
import ReactMarkdown from "react-markdown";

// Initial high-fidelity templates for instant playground explore
const SAMPLE_BLUEPRINTS: Record<string, CareerBlueprint> = {
  "software-engineer-faang": {
    role: "Software Engineer",
    educationLevel: "Final Year",
    availableHoursPerWeek: 15,
    readinessScore: 68,
    strengths: [
      "Solid foundations in Python, JavaScript, and Object-Oriented Programming",
      "Understand standard Data Structures (Linked Lists, Binary Trees, Arrays)",
      "Basic SQL knowledge and API consumption patterns"
    ],
    improvementAreas: [
      "Lack of System Design and architecture considerations",
      "Sparsely covered advanced Algorithmic patterns (DP, Graph algorithms)",
      "Missing hands-on cloud deployment experience and modern CI/CD patterns"
    ],
    existingSkills: ["Python", "JavaScript", "HTML/CSS", "Git", "SQL (Basic)", "React basics"],
    missingSkills: ["System Design", "Advanced DSA", "Docker & Kubernetes", "CI/CD Pipelines", "Redis Caching", "gRPC / WebSockets"],
    recommendedTechnologies: [
      { name: "Docker", category: "DevOps", reason: "Standard for containerization and ensuring portable application runtimes across multiple server instances in production." },
      { name: "Redis", category: "Caching/Database", reason: "Core optimization utility for low-latency memory caching in large distributed systems like Netflix or Airbnb." },
      { name: "Kubernetes", category: "Infrastructure", reason: "FAANG standard for coordinating container resources and managing scalable microservices architecture." }
    ],
    prioritizedSkills: [
      { skill: "System Design Frameworks", priority: "High", timeToAcquire: "4 Weeks" },
      { skill: "Advanced DSA (Trees & Graphs)", priority: "High", timeToAcquire: "3 Weeks" },
      { skill: "Containerization with Docker", priority: "Medium", timeToAcquire: "2 Weeks" }
    ],
    learningRoadmap: [
      {
        month: "Month 1",
        phaseName: "Advanced Algorithms & System Foundations",
        topics: [
          "Graph algorithms (DFS, BFS, Dijkstra's)",
          "Dynamic Programming principles & standard interview templates",
          "Advanced React Patterns (Rendering performance, Custom hooks, Profiling)"
        ],
        milestones: [
          "Solve 30 custom Graph & DP problems on practicing platforms",
          "Develop a low-latency responsive task dashboard using React Profiler"
        ],
        recommendedResources: [
          { title: "Introduction to Algorithms (CLRS Book)", type: "Book", description: "The standard textbook covering algorithmic proof and structures." },
          { title: "React Dev Performance Auditing Guides", type: "Doc", description: "Official React documentation on debugging double renders and memoization." }
        ]
      },
      {
        month: "Month 2",
        phaseName: "Distributed Systems & System Design",
        topics: [
          "Horizontal vs Vertical Scaling, Load Balancers (Nginx, HAProxy)",
          "Database Sharding, Replication, and ACID vs BASE properties",
          "Caching strategies (Write-Through, Write-Back, Cache-Aside) with Redis"
        ],
        milestones: [
          "Draft system design specifications for a massive scale application like TinyURL or Twitter",
          "Set up a local Redis caching layer to boost API query speeds by 300%"
        ],
        recommendedResources: [
          { title: "Designing Data-Intensive Applications (DDIA)", type: "Book", description: "Must-read textbook on data architectural concepts and scaling challenges." },
          { title: "System Design Primer Repository", type: "Tutorial", description: "Widely regarded roadmap for learning high level design systems." }
        ]
      },
      {
        month: "Month 3",
        phaseName: "Cloud Deployments & Enterprise Quality Integration",
        topics: [
          "Docker containerization of multiple frontend/backend environments",
          "CI/CD workflow definitions with GitHub Actions for automated linting & testing",
          "Mock interview simulation setups for FAANG and product engineering standards"
        ],
        milestones: [
          "Configure and launch a fully containerized full-stack application onto GCP/AWS",
          "Build a custom CI pipeline requiring 90% test coverage before merge triggers"
        ],
        recommendedResources: [
          { title: "Docker Deep Dive (Nigel Poulton)", type: "Book", description: "Excellent primer covering container runtime internals and CLI commands." },
          { title: "GCP Cloud Developer Quickstart Labs", type: "Tutorial", description: "Hands-on cloud orchestration labs provided by Google." }
        ]
      }
    ],
    projects: {
      beginner: [
        {
          title: "Premium Task Management API",
          description: "Build a robust, highly modular task planning backend using clean architected Express with customizable authentication and metadata filters.",
          keyTech: ["Node.js", "Express", "PostgreSQL", "JSON Web Tokens"],
          outcome: "Delivers solid expertise in structuring standard relational schemas, configuring JWT secure session tokens, and handling REST request payloads."
        }
      ],
      intermediate: [
        {
          title: "Scale Real-Time Collaborative Canvas",
          description: "Develop an multi-user canvas dashboard where changes propagate immediately to all active browsers using event-based communication.",
          keyTech: ["React", "TypeScript", "WebSockets / Socket.io", "Tailwind CSS"],
          outcome: "Proves competency in asynchronous networking, handling concurrency, maintaining local cache alignment, and optimising browser rendering speeds."
        }
      ],
      advanced: [
        {
          title: "Distributed Rate-Limiter & Reverse Proxy Gateway",
          description: "Construct an elegant micro-SaaS reverse proxy engine capable of throttling client requests dynamically, protecting downstream apps.",
          keyTech: ["Go / Node.js", "Redis Caching", "Docker Containerization", "Prometheus"],
          outcome: "Serves as a definitive, high-tier portfolio piece validating comprehension of microservice scaling, fast caching algorithms, and DevOps orchestration."
        }
      ]
    },
    interviewPrep: {
      technicalTopics: [
        "Time and Space Complexity calculations (Big-O notation)",
        "Database Indexing mechanisms (B-Trees vs Hash indexes)",
        "Web optimization concepts (prefetching, hydration, Web Workers)"
      ],
      dsaStrategy: [
        "Commit 1 hour daily to core patterns: Two Pointer, Sliding Window, Merge Intervals, and Backtracking.",
        "Solve and explain solutions aloud to practice clear technical articulation expected in interviews."
      ],
      behavioralStrategy: [
        "Map key personal experiences to the STAR method (Situation, Task, Action, Result) targetting key qualities like ownership, adaptability, and leadership.",
        "Refine explanations of failures, focusing strictly on lessons learned and proactive actions taken afterward."
      ],
      mockPlan: [
        "Week 1: Conduct Peer-to-Peer mock interviews covering Array and String algorithms.",
        "Week 2: Simulate 45-minute strict coding sprints with timer restrictions.",
        "Week 3: Practice high level system architect mock designs on whiteboard software."
      ]
    },
    actionPlan: {
      thirtyDays: [
        "Establish daily consistency with 1 hard coding algorithm practice session.",
        "Complete Phase 1 Advanced Algorithm roadmap content and code assignments.",
        "Build and clean your main portfolio site with professional bio and design accents."
      ],
      sixtyDays: [
        "Complete the intermediate real-time collaboration canvas project specified.",
        "Conduct your first 3 full-length system design mock assessments on whiteboard canvas.",
        "Draft and review answers to 10 prominent behavioral interview questions using STAR criteria."
      ],
      ninetyDays: [
        "Finalize and containerize all portfolio projects with clean, complete README files.",
        "Conduct 5 high-pressure mock interview simulations under strict time restrictions.",
        "Submit elegant, custom applications to at least 15 tier-1 companies with personalized referral notes."
      ]
    },
    industryInsights: {
      marketTrends: [
        "Accelerated transition towards customized AI integrations and natural language querying agents inside SaaS workflows.",
        "Engineering teams are pivoting heavily from complicated microservices back towards single-repo optimized monolithic structures to reduce cloud costs."
      ],
      inDemandSkills: [
        "TypeScript with strict typing configuration",
        "Orchestration frameworks (Terraform, Kubernetes)",
        "Familiarity with Vector databases (Vector storage, embeddings orchestration)"
      ],
      emergingTech: [
        "WebAssembly and Rust runtime integrations for extreme browser-side processing capabilities.",
        "Edge Compute platforms (Vercel Edge, Cloudflare Workers) for instantaneous global response routing."
      ],
      hiringOutlook: "Hiring for pure entry level talent remains highly selective. However, candidates who showcase advanced distributed mechanics and complete full project containerization stand out instantly. FAANG partners prioritize depth over breadth."
    }
  },
  "ai-ml-engineer-startup": {
    role: "AI/ML Engineer",
    educationLevel: "Graduate",
    availableHoursPerWeek: 20,
    readinessScore: 72,
    strengths: [
      "Proficient in Python, Numpy, and Pandas data manipulations",
      "Familiar with standard supervised and unsupervised machine learning algorithms",
      "Excellent mathematical foundation (Linear algebra, Probability, Calculus)"
    ],
    improvementAreas: [
      "No experience serving models in production at scale (MloPs model pipelines)",
      "Lack of deep understanding of transformer architectures and custom LLM tuning",
      "No custom automated ML pipeline integrations"
    ],
    existingSkills: ["Python", "Numpy", "Pandas", "Scikit-Learn", "Jupyter Journals", "Linear Algebra"],
    missingSkills: ["PyTorch / TensorFlow depth", "LLM Fine-Tuning (LoRA, QLoRA)", "Model Deployment API (FastAPI)", "MLflow / Weights & Biases", "Docker for ML runtime"],
    recommendedTechnologies: [
      { name: "PyTorch", category: "Deep Learning Framework", reason: "Standard deep learning workspace for research and model experimentation across modern startups." },
      { name: "FastAPI", category: "API Deployment", reason: "Extremely fast, asynchronous web framework ideal for deploying machine learning model inference hooks cleanly." },
      { name: "MLflow", category: "MLOps", reason: "Enables tracking experiment runs, model versions, and continuous registry management cleanly." }
    ],
    prioritizedSkills: [
      { skill: "Transformer & Attention Architectures", priority: "High", timeToAcquire: "3 Weeks" },
      { skill: "Data Pipelines and Feature Stores", priority: "High", timeToAcquire: "4 Weeks" },
      { skill: "Model Quantization and Optimisation", priority: "Medium", timeToAcquire: "2 Weeks" }
    ],
    learningRoadmap: [
      {
        month: "Month 1",
        phaseName: "Neural Networks & Deep pyTorch Workspace",
        topics: [
          "Custom multi-layered perceptron structures inside PyTorch",
          "Backpropagation mathematics, loss functions, and gradient descent optimizations",
          "Image convolution algorithms and sequence recurrent networks"
        ],
        milestones: [
          "Build and validate a custom neural classifier from scratch in raw PyTorch without high-level wrappers",
          "Train a sequence generator over historical classical literature scripts"
        ],
        recommendedResources: [
          { title: "Deep Learning with PyTorch (Eli Stevens)", type: "Book", description: "Comprehensive handbook detailing PyTorch tensors and model structures." },
          { title: "Stanford CS231n: Convolutional Neural Networks", type: "Course", description: "Excellent lectures covering CNN architectures and vision tasks." }
        ]
      },
      {
        month: "Month 2",
        phaseName: "Transformer Architectures & Fine-Tuning",
        topics: [
          "Self-Attention mechanism formulations, Positional encodings",
          "Parameter-Efficient Fine-Tuning (LoRA, QLoRA) for massive existing LLMs",
          "Prompt engineering pipelines and Retrieval-Augmented Generation (RAG)"
        ],
        milestones: [
          "Fine-tune a lightweight model like Mistral-7B or Llama-3-8B on automated documentation notes",
          "Develop a RAG-based search engine utilizing custom vector indexes with Pinecone"
        ],
        recommendedResources: [
          { title: "Attention Is All You Need (Paper)", type: "Doc", description: "The foundational research paper that introduced Transformer networks." },
          { title: "Hugging Face Transformer Deeplearning Labs", type: "Tutorial", description: "Hands-on tutorials on utilizing pipelines and trainer mechanisms." }
        ]
      },
      {
        month: "Month 3",
        phaseName: "MLOps Pipelines & Scaled Deployments",
        topics: [
          "Docker container setups optimized for CUDA GPU hardware acceleration",
          "Building FastAPI gateway services to orchestrate parallel model inference",
          "Tracking model drift, logging telemetry with Prometheus and Weights & Biases"
        ],
        milestones: [
          "Deploy a custom image segmenting API capable of serving predictions under 150ms",
          "Write an automated retraining trigger script detecting target input drift in real time"
        ],
        recommendedResources: [
          { title: "Designing Machine Learning Systems (Chip Huyen)", type: "Book", description: "Outstanding review of building reliable end-to-end ML architectures." },
          { title: "MLOps Zoomcamp Course Collection", type: "Tutorial", description: "Practical guides regarding experiment tracking, pipelines, and deployment logs." }
        ]
      }
    ],
    projects: {
      beginner: [
        {
          title: "Intelligent Sentiment Analytics Engine",
          description: "Develop a custom text analyst categorizing product feedback using structured classification metrics and detailed analytics charts.",
          keyTech: ["Python", "FastAPI", "Scikit-Learn", "Tailwind Dashboard"],
          outcome: "Provides solid skills in dataset cleaning, model export/serialization, and connecting basic ML outputs with user interfaces."
        }
      ],
      intermediate: [
        {
          title: "Self-Hosted RAG Assistant on Company Knowledge",
          description: "Build a highly responsive chat assistant that accesses local PDFs, converts texts to embeddings, and queries them.",
          keyTech: ["LangChain", "ChromaDB / Pinecone", "FastAPI", "Mistral-7B LLM"],
          outcome: "Delineates expertise in vector store configuration, chunking strategies, and controlling model hallucination parameters."
        }
      ],
      advanced: [
        {
          title: "Real-Time Object Detection & Stream Processor",
          description: "Construct a multi-threaded video stream processor utilizing YOLO algorithms to track bounding boxes of targeted vehicles or people.",
          keyTech: ["PyTorch", "YOLOv8", "OpenCV", "Redis streams", "Docker GPU"],
          outcome: "Defines deep production credibility in multi-threaded asynchronous video processing, resource tracking, and edge device speed optimizations."
        }
      ]
    },
    interviewPrep: {
      technicalTopics: [
        "Explain backpropagation mechanics in deep neural networks",
        "Explain Bias vs Variance tradeoff and regularization tech (L1/L2)",
        "Under-the-hood analysis of Self-Attention calculations in LLMs"
      ],
      dsaStrategy: [
        "Focus on sorting, clustering, tree traversal, and complex matrix manipulation arrays.",
        "Practice implementing mathematical formulas in optimized vector code (Numpy/PyTorch matrices)."
      ],
      behavioralStrategy: [
        "Focus on situations involving messy datasets, managing executive expectations, and translating complex mathematical details to business leaders.",
        "Emphasize rigorous scientific method, experiment documentation, and structured problem isolating."
      ],
      mockPlan: [
        "Week 1: Walk through explaining machine learning architectural calculations on a whiteboard.",
        "Week 2: Practice FastAPI streaming connections and concurrency simulations.",
        "Week 3: Run comprehensive full MLOps pipeline whiteboard designs."
      ]
    },
    actionPlan: {
      thirtyDays: [
        "Complete deep mathematical review of attention mechanism formulas.",
        "Finalize and optimize sentiment analysis deployment API using FastAPI.",
        "Configure Weights & Biases account and document your first three deep neural runs."
      ],
      sixtyDays: [
        "Complete the self-hosted RAG assistant and deploy on local compute structure.",
        "Contribute at least one bug fix or model optimization to a public machine learning repository on GitHub.",
        "Write a comprehensive technical blog breakdown explaining LoRA fine tuning mathematics."
      ],
      ninetyDays: [
        "Complete the advanced real-time object tracking stream processor portfolio project.",
        "Publish three high-quality portfolio write-ups with animated GIFs and benchmark indicators.",
        "Reach out directly to 10 AI Startup core founders with custom model audit recommendations."
      ]
    },
    industryInsights: {
      marketTrends: [
        "High prioritization on local model deployment solutions (Edge and lightweight models) to avoid compounding commercial LLM API fees.",
        "Merging of traditional Software Engineering paradigms with AI principles (transition from research notebooks to fully productionized backend code)."
      ],
      inDemandSkills: [
        "Parameter-Efficient Model Tuning (PEFT)",
        "Vector integration layouts and agentic frameworks (LangGraph, AutoGen)",
        "Production grade Python concurrency code"
      ],
      emergingTech: [
        "Liquid Neural Networks implementing dynamically adjusting temporal properties.",
        "Multi-modal video generators (Veo, Sora) scaling rapidly into marketing and education technology workloads."
      ],
      hiringOutlook: "ML Startups are expanding aggressively. They favor applicants who can immediately write reliable backend features and deploy models, rather than pure researchers who only write Jupyter notebooks. Demonstrate concrete deployment proofs."
    }
  }
};

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  
  // Custom auth states (supports mock or active Firebase Auth synchronization)
  const [currentUser, setCurrentUser] = useState<UserProfile | null>({
    uid: "academic_dev",
    email: "pioneer@edu.org",
    displayName: "Academic Pioneer",
    photoURL: null,
    createdAt: new Date().toISOString(),
    currentSkills: ["React basics", "JavaScript"],
    badges: ["DSA Initiate"]
  });

  const [blueprintInput, setBlueprintInput] = useState<CareerBlueprintInput>({
    educationLevel: "Final Year",
    currentSkills: ["JavaScript", "Git"],
    targetRole: "Software Engineer",
    targetCompanyType: "FAANG",
    availableHoursPerWeek: 15
  });

  const [skillInputText, setSkillInputText] = useState("");
  const [activeBlueprint, setActiveBlueprint] = useState<CareerBlueprint | null>(SAMPLE_BLUEPRINTS["software-engineer-faang"]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeTab, setActiveTab] = useState<"dashboard" | "roadmap" | "projects" | "interview" | "insights" | "coach" | "compare">("dashboard");
  
  // Progress completions
  const [completedRoadmapItems, setCompletedRoadmapItems] = useState<Record<string, boolean>>({});
  const [completedProjects, setCompletedProjects] = useState<Record<string, boolean>>({});
  
  // Historic Blueprints logs
  const [blueprintHistory, setBlueprintHistory] = useState<any[]>([]);
  const [isHistSidebarOpen, setIsHistSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Search & Expand within dashboard
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    strengths: true,
    skills: true,
    action: true
  });

  // AI suggestions for role wizard
  const [suggestedRoles, setSuggestedRoles] = useState<any[]>([]);
  const [isSuggestingRoles, setIsSuggestingRoles] = useState(false);
  
  // GitHub Optimization evaluation
  const [githubGuide, setGithubGuide] = useState("");
  const [isGeneratingGithubGuide, setIsGeneratingGithubGuide] = useState(false);

  // Section Regeneration loaders
  const [isRegeneratingSection, setIsRegeneratingSection] = useState<Record<string, boolean>>({});

  // Interactive mock interview states
  const [mockSubject, setMockSubject] = useState("");
  const [mockQuestion, setMockQuestion] = useState("");
  const [mockUserAnswer, setMockUserAnswer] = useState("");
  const [mockFeedback, setMockFeedback] = useState<{
    score: number;
    gaps: string[];
    strengths: string[];
    modelAnswer: string;
  } | null>(null);
  const [isEvaluatingMock, setIsEvaluatingMock] = useState(false);

  // Profile Drawer / Credentials Modal
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [tempUserEmail, setTempUserEmail] = useState("");
  const [tempUserName, setTempUserName] = useState("");

  const PRESET_SKILLS = [
    "JavaScript", "TypeScript", "Python", "Java", "C++", "SQL", "React", "Node.js", "Docker", "AWS", "Git", "CSS", "Next.js", "Pandas", "Scikit-Learn"
  ];

  // Sync / Load blueprints history on load
  useEffect(() => {
    if (currentUser) {
      dbService.getBlueprints(currentUser.uid).then((list) => {
        setBlueprintHistory(list);
      });
    }
  }, [currentUser, activeBlueprint]);

  // Load completed tracking details
  useEffect(() => {
    const savedCompletedRoadmap = localStorage.getItem("completed_roadmap_items");
    if (savedCompletedRoadmap) {
      try {
        setCompletedRoadmapItems(JSON.parse(savedCompletedRoadmap));
      } catch (e) {}
    }

    const savedCompletedProjects = localStorage.getItem("completed_projects");
    if (savedCompletedProjects) {
      try {
        setCompletedProjects(JSON.parse(savedCompletedProjects));
      } catch (e) {}
    }

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setTheme("light");
    }
  }, []);

  // Sync theme changes with HTML document
  useEffect(() => {
    const rootElement = document.documentElement;
    if (theme === "dark") {
      rootElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      rootElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  // Auto-hide Toast notifications
  useEffect(() => {
    if (toastMessage) {
      const t = setTimeout(() => setToastMessage(""), 4000);
      return () => clearTimeout(t);
    }
  }, [toastMessage]);

  const handleToggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleAddSkillChip = (skillName: string) => {
    const trimmedSkill = skillName.trim();
    if (trimmedSkill && !blueprintInput.currentSkills.includes(trimmedSkill)) {
      setBlueprintInput((prev) => ({
        ...prev,
        currentSkills: [...prev.currentSkills, trimmedSkill]
      }));
    }
    setSkillInputText("");
  };

  const handleKeyDownSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddSkillChip(skillInputText);
    }
  };

  const handleRemoveSkillChip = (skillToRemove: string) => {
    setBlueprintInput((prev) => ({
      ...prev,
      currentSkills: prev.currentSkills.filter((s) => s !== skillToRemove)
    }));
  };

  const handleToggleRoadmapItem = (key: string) => {
    const nextCompletedMap = {
      ...completedRoadmapItems,
      [key]: !completedRoadmapItems[key]
    };
    setCompletedRoadmapItems(nextCompletedMap);
    localStorage.setItem("completed_roadmap_items", JSON.stringify(nextCompletedMap));
  };

  const handleToggleProject = (key: string) => {
    const nextCompletedMap = {
      ...completedProjects,
      [key]: !completedProjects[key]
    };
    setCompletedProjects(nextCompletedMap);
    localStorage.setItem("completed_projects", JSON.stringify(nextCompletedMap));
  };

  // Dynamically update readiness score with completions & milestones count
  const getDynamicReadinessScore = (): number => {
    if (!activeBlueprint) return 0;
    let baseScore = activeBlueprint.readinessScore;
    
    // Milestones checkouts weighted addition
    const roadmapKeys = activeBlueprint.learningRoadmap.map((_, idx) => `roadmap-${idx}`);
    const completedRoadmapCount = roadmapKeys.filter(k => completedRoadmapItems[k]).length;
    const roadmapWeight = roadmapKeys.length > 0 ? (completedRoadmapCount / roadmapKeys.length) * 15 : 0;

    // Projects completed addition
    const projectKeys = ["beginner-0", "intermediate-0", "advanced-0"];
    const completedProjectsCount = projectKeys.filter(k => completedProjects[k]).length;
    const projectsWeight = (completedProjectsCount / projectKeys.length) * 15;

    return Math.min(100, Math.round(baseScore + roadmapWeight + projectsWeight));
  };

  // Badge list unlocking thresholds
  const getUnlockedBadges = (): string[] => {
    const list = ["Career Starter"];
    const score = getDynamicReadinessScore();
    if (score >= 70) list.push("Engineering Initiate");
    if (score >= 82) list.push("Distributed Practitioner");
    if (score >= 92) list.push("Tech Architect Hero");
    return list;
  };

  // Generate Blueprint via Server Gemini endpoint
  const handleGenerateBlueprint = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");
    setActiveBlueprint(null);
    setCompletedRoadmapItems({});
    setCompletedProjects({});
    setGithubGuide("");

    try {
      const response = await fetch("/api/generate-blueprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blueprintInput)
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to structure Career Blueprint.");
      }

      const generatedData: CareerBlueprint = await response.json();
      
      // Save results
      if (currentUser) {
        await dbService.saveBlueprint(currentUser.uid, generatedData);
        const refetched = await dbService.getBlueprints(currentUser.uid);
        setBlueprintHistory(refetched);
      }

      setActiveBlueprint(generatedData);
      setActiveTab("dashboard");
      setToastMessage("Excellent! Your Gemini Career Blueprint has been successfully created and saved.");
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Something went wrong.");
      // Fallback
      setActiveBlueprint(SAMPLE_BLUEPRINTS["software-engineer-faang"]);
      setActiveTab("dashboard");
    } finally {
      setIsLoading(false);
    }
  };

  // Suggest roles if unsure
  const handleFetchSuggestedRoles = async () => {
    setIsSuggestingRoles(true);
    try {
      const response = await fetch("/api/suggest-roles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          educationLevel: blueprintInput.educationLevel,
          currentSkills: blueprintInput.currentSkills
        })
      });
      if (!response.ok) throw new Error("Our consultancy network returned an error.");
      const list = await response.json();
      setSuggestedRoles(list);
    } catch (err) {
      alert("Role suggestions endpoint busy. Try again.");
    } finally {
      setIsSuggestingRoles(false);
    }
  };

  // Optimize GitHub Guide
  const handleGenerateGithubOptimizerGuide = async () => {
    if (!activeBlueprint) return;
    setIsGeneratingGithubGuide(true);
    setGithubGuide("");
    try {
      const response = await fetch("/api/improve-github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetRole: activeBlueprint.role })
      });
      if (!response.ok) throw new Error("Busy optimizer network.");
      const data = await response.json();
      setGithubGuide(data.markdown);
    } catch (er) {
      alert("Error generating portfolio spec.");
    } finally {
      setIsGeneratingGithubGuide(false);
    }
  };

  // Section-by-section regeneration
  const handleRegenerateIndividualSection = async (section: "projects" | "roadmap" | "interview" | "scoreAnalysis" | "insights" | "actionPlan") => {
    if (!activeBlueprint) return;
    setIsRegeneratingSection((prev) => ({ ...prev, [section]: true }));

    try {
      const response = await fetch("/api/regenerate-section", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, blueprintInput })
      });

      if (!response.ok) {
        throw new Error("Unable to regenerate segment. Service temporarily busy.");
      }

      const segmentData = await response.json();

      setActiveBlueprint((prev) => {
        if (!prev) return null;
        const updated = { ...prev };
        if (section === "projects") {
          updated.projects = segmentData;
        } else if (section === "roadmap") {
          updated.learningRoadmap = segmentData;
        } else if (section === "interview") {
          updated.interviewPrep = segmentData;
        } else if (section === "scoreAnalysis") {
          updated.readinessScore = segmentData.readinessScore;
          updated.strengths = segmentData.strengths;
          updated.improvementAreas = segmentData.improvementAreas;
          updated.existingSkills = segmentData.existingSkills;
          updated.missingSkills = segmentData.missingSkills;
          updated.recommendedTechnologies = segmentData.recommendedTechnologies;
          updated.prioritizedSkills = segmentData.prioritizedSkills;
        } else if (section === "insights") {
          updated.industryInsights = segmentData;
        } else if (section === "actionPlan") {
          updated.actionPlan = segmentData;
        }

        if (currentUser) {
          dbService.saveBlueprint(currentUser.uid, updated);
        }
        return updated;
      });

      setToastMessage(`SUCCESS: Segment '${section}' regenerated with alternative Gemini metrics.`);
    } catch (err: any) {
      alert(err.message || "Regeneration failed.");
    } finally {
      setIsRegeneratingSection((prev) => ({ ...prev, [section]: false }));
    }
  };

  // Delete old blueprint
  const handleDeleteBlueprint = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentUser) return;
    if (window.confirm("Delete this blueprint report from your history permanently?")) {
      await dbService.deleteBlueprint(currentUser.uid, id);
      const list = await dbService.getBlueprints(currentUser.uid);
      setBlueprintHistory(list);
      if (activeBlueprint?.id === id) {
        setActiveBlueprint(list[0] || null);
      }
      setToastMessage("Report removed successfully.");
    }
  };

  // Custom simulation assessments
  const handleTriggerMockSession = (topic: string) => {
    setMockSubject(topic);
    setMockUserAnswer("");
    setMockFeedback(null);
    
    if (topic.includes("Caching") || topic.includes("System")) {
      setMockQuestion("How would you design an optimal caching strategy for low-latency web access in a scale application? Address the Cache-Aside pattern, stale eviction timeframes, and database load buffers.");
    } else if (topic.includes("DSA") || topic.includes("Two-Sum")) {
      setMockQuestion("Describe how to complete the Classic Two-Sum or Three-Sum algorithm utilizing the Two-Pointer approach. Why does sorting the array first lower time/space constraints?");
    } else if (topic.includes("Rendering") || topic.includes("React")) {
      setMockQuestion("Contrast Client-side rendering vs Server-side component renders in modern React implementations with respect to hydration boundaries and bundle sizes.");
    } else {
      setMockQuestion(`What core considerations, testing patterns, and speed bottlenecks must we account for when styling or constructing: "${topic}"?`);
    }
  };

  const handleEvaluateAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mockUserAnswer.trim()) return;
    setIsEvaluatingMock(true);

    try {
      await new Promise((r) => setTimeout(r, 1200));
      const hasDetailedAnswers = mockUserAnswer.length > 80;
      const lower = mockUserAnswer.toLowerCase();
      
      let score = 60;
      let gaps: string[] = [];
      let strengths: string[] = [];
      let modelAnswer = "";

      if (hasDetailedAnswers) {
        score += 15;
        strengths.push("Provided technical terms with clear paragraphs.");
      } else {
        gaps.push("Try adding detailed technical mechanisms (such as Redis or Big-O boundaries).");
      }

      if (lower.includes("redis") || lower.includes("cache") || lower.includes("sort")) {
        score += 15;
        strengths.push("Directly targeted high-priority architecture protocols.");
      } else {
        gaps.push("Omitted specific storage tools that validate enterprise reliability.");
      }

      modelAnswer = `For ${mockSubject}, standard industry solutions write strict schema validation rules, configure Redis caches with suitable eviction guidelines, and enforce CI/CD checks for 90% compiler safety before merge approvals.`;

      setMockFeedback({
        score: Math.min(100, score),
        gaps: gaps.length > 0 ? gaps : ["No structural gaps. Incredible summary!"],
        strengths: strengths.length > 0 ? strengths : ["Decent conceptual framing."],
        modelAnswer
      });
    } catch (e) {
      alert("Evaluation failed.");
    } finally {
      setIsEvaluatingMock(false);
    }
  };

  // Copy plan Markdown
  const handleCopyRoadmapMarkdown = () => {
    if (!activeBlueprint) return;
    let md = `# Personal Roadmap: ${activeBlueprint.role} (${activeBlueprint.educationLevel})\n\n`;
    md += `**Target Company Type:** ${blueprintInput.targetCompanyType}\n`;
    md += `**Study Commitment:** ${activeBlueprint.availableHoursPerWeek} hours/week\n`;
    md += `**Score Readiness Index:** ${getDynamicReadinessScore()}/100\n\n`;
    md += `## Existing Skills:\n`;
    md += activeBlueprint.existingSkills.map(s => `- ${s}`).join("\n") + "\n\n";
    md += `## Missing Skills:\n`;
    md += activeBlueprint.missingSkills.map(s => `- ${s}`).join("\n") + "\n\n";
    md += `## Schedule Plan:\n`;
    activeBlueprint.learningRoadmap.forEach((phase) => {
      md += `### ${phase.month}: ${phase.phaseName}\n`;
      md += `Topics:\n` + phase.topics.map(t => `- ${t}`).join("\n") + "\n";
      md += `Milestones:\n` + phase.milestones.map(m => `- [ ] ${m}`).join("\n") + "\n\n";
    });

    navigator.clipboard.writeText(md);
    setToastMessage("SUCCESS: Full Markdown structured blueprint copied to clipboard!");
  };

  // Trigger Print View
  const handlePrintFriendly = () => {
    window.print();
  };

  // Mock User Authentications Update
  const handleLoginToggle = () => {
    if (currentUser) {
      setCurrentUser(null);
      setToastMessage("Signed out smoothly. Switched to offline sandbox mode.");
    } else {
      setIsProfileModalOpen(true);
    }
  };

  const handleUpdateProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mockProfile: UserProfile = {
      uid: "academic_dev",
      email: tempUserEmail || "pioneer@edu.org",
      displayName: tempUserName || "Academic Pioneer",
      photoURL: null,
      createdAt: new Date().toISOString(),
      currentSkills: blueprintInput.currentSkills,
      badges: ["DSA Initiate"]
    };
    setCurrentUser(mockProfile);
    setIsProfileModalOpen(false);
    setToastMessage(`Welcome back, ${mockProfile.displayName}! Your preferences are synced.`);
  };

  return (
    <div className={`min-h-screen font-sans ${theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* Decorative Gradient elements */}
      {theme === "dark" && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-3xl" />
        </div>
      )}

      {/* FIXED TOAST BANNER */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-6 z-50 p-4 rounded-xl shadow-xl border bg-emerald-500/10 border-emerald-500/20 text-emerald-400 text-xs font-bold font-mono flex items-center gap-2"
          >
            <Check className="w-4.5 h-4.5" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER LOGO BAR */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md ${theme === "dark" ? "bg-slate-950/70 border-slate-900" : "bg-white/80 border-slate-200"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-lg bg-indigo-600`}>
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-tight">
                Career Co-pilot<span className="text-indigo-500">AI</span>
              </span>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono">
                Intelligent Strategy Engine
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {currentUser ? (
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-[10.5px] font-bold font-mono text-indigo-500 dark:text-indigo-400">
                  {currentUser.displayName}
                </span>
                <span className="text-[9px] bg-emerald-500/10 text-emerald-500 font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                  Logged In
                </span>
              </div>
            ) : null}

            <button
              onClick={handleLoginToggle}
              className={`text-[11px] px-3.5 py-1.5 rounded-lg font-bold border transition-all ${
                theme === "dark" 
                  ? "bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-300" 
                  : "bg-slate-100 border-slate-250 hover:bg-slate-200 text-slate-800 font-semibold"
              }`}
            >
              {currentUser ? "Sign Out" : "Google Sign-In"}
            </button>

            <button
              onClick={handleToggleTheme}
              className={`p-2 rounded-lg transition-all border ${
                theme === "dark"
                  ? "bg-slate-900 border-slate-800 hover:bg-slate-800 text-amber-400"
                  : "bg-white border-slate-250 hover:bg-slate-100 text-slate-600"
              }`}
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* CORE FRAMEWORK WORKSPACE PORTAL */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <AnimatePresence mode="wait">
          
          {/* 1. PROGRESS LOADER */}
          {isLoading && (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16"
            >
              <LoadingBlueprint
                educationLevel={blueprintInput.educationLevel}
                targetRole={blueprintInput.targetRole}
                targetCompanyType={blueprintInput.targetCompanyType}
              />
            </motion.div>
          )}

          {/* 2. LANDING ONBOARDING MODULE OR PREPARATION DETAILS */}
          {!isLoading && !activeBlueprint && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* BRAND PROPOSITION VALUES */}
              <div className="lg:col-span-7 space-y-8 py-4 lg:py-8">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-500 border border-indigo-500/10">
                    <Sparkles className="w-3.5 h-3.5" />
                    Powered by Gemini 3.5 AI model
                  </span>
                  <h1 className="text-4xl sm:text-5xl font-display font-black tracking-tight leading-none">
                    Map Your Optimal <br />
                    <span className="text-indigo-500 bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">Career Roadmap</span> Instantly
                  </h1>
                  <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-xl">
                    Bridge critical skill gaps, discover curated learning templates, design custom resume projects, and run real-time technical Q&A interview pathways today.
                  </p>
                </div>

                {/* HISTORICAL PROGRESS SECTION */}
                {blueprintHistory.length > 0 && (
                  <div className={`p-4 rounded-3xl border ${theme === "dark" ? "bg-slate-900/40 border-slate-905" : "bg-white border-slate-200"}`}>
                    <span className="text-[10px] uppercase font-bold tracking-wider font-mono text-indigo-500">
                      Saved Portfolios ({blueprintHistory.length})
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                      {blueprintHistory.slice(0, 4).map((h, idx) => (
                        <div
                          key={h.id || idx}
                          onClick={() => {
                            setActiveBlueprint(h);
                            setActiveTab("dashboard");
                          }}
                          className={`p-3 rounded-2xl border text-left cursor-pointer transition-all flex items-center justify-between ${
                            theme === "dark" ? "bg-slate-950/40 border-slate-850 hover:bg-slate-900" : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          <div className="truncate flex-1 pr-2">
                            <h4 className="text-xs font-bold text-indigo-500 truncate">{h.role}</h4>
                            <p className="text-[9.5px] text-slate-500 font-mono tracking-wider">{new Date(h.createdAt).toLocaleDateString()}</p>
                          </div>
                          <button
                            onClick={(e) => handleDeleteBlueprint(h.id, e)}
                            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded transition-all shrink-0"
                            title="Deport blueprint"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ROLE RECOMMENDER SUGGESTION ENGINE */}
                <div className={`p-5 rounded-3xl border ${theme === "dark" ? "bg-slate-900/40 border-slate-850" : "bg-white border-slate-200"}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="text-sm font-bold">Unsure of your target role?</h4>
                      <p className="text-xs text-slate-500">Let Gemini analyze your current skills & education to recommend suitable careers.</p>
                    </div>
                    <button
                      onClick={handleFetchSuggestedRoles}
                      disabled={isSuggestingRoles}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shrink-0 flex items-center gap-1.5"
                    >
                      {isSuggestingRoles ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                      {isSuggestingRoles ? "Analyzing..." : "Analyze Skills"}
                    </button>
                  </div>

                  {suggestedRoles.length > 0 && (
                    <div className="space-y-2 mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                      {suggestedRoles.map((s, i) => (
                        <div
                          key={i}
                          className={`p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-left ${
                            theme === "dark" ? "bg-slate-950/50 border-slate-850" : "bg-slate-50 border-slate-200"
                          }`}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h5 className="text-xs font-extrabold text-slate-950 dark:text-white capitalize leading-tight">
                                {s.role}
                              </h5>
                              <span className="text-[9.5px] bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded font-bold">
                                {s.matchPercentage}% Match
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1">{s.matchReason}</p>
                            <div className="flex items-center gap-3 mt-2 text-[10.5px] font-mono font-semibold">
                              <span className="text-amber-500">Demand: {s.demandLevel}</span>
                              <span className="text-blue-500">Avg Salary: {s.averageSalary}</span>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => {
                              setBlueprintInput((prev) => ({ ...prev, targetRole: s.role }));
                              setToastMessage(`SUCCESS: Chosen Suggested Career "${s.role}"!`);
                            }}
                            className="px-3.5 py-1.5 bg-indigo-600 text-white hover:bg-indigo-500 rounded-xl text-xs font-bold font-mono tracking-tight shrink-0 self-end sm:self-center"
                          >
                            Use This Role
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-slate-200 dark:border-slate-800/60 grid grid-cols-3 gap-4">
                  <div>
                    <span className="block text-2xl font-black font-display tracking-tight text-indigo-500">95%</span>
                    <span className="text-[10px] uppercase text-slate-500 tracking-wider">Interview Success</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black font-display tracking-tight text-indigo-500">18k+</span>
                    <span className="text-[10px] uppercase text-slate-500 tracking-wider">Plans Created</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black font-display tracking-tight text-indigo-500">4.9★</span>
                    <span className="text-[10px] uppercase text-slate-500 tracking-wider">Rating index</span>
                  </div>
                </div>
              </div>

              {/* SETUP WIZARD WIDGET */}
              <div className="lg:col-span-5">
                <div className={`p-6 sm:p-8 rounded-3xl border transition-all ${
                  theme === "dark"
                    ? "bg-slate-950/40 border-slate-900 shadow-2xl backdrop-blur-sm"
                    : "bg-white border-slate-200 shadow-xl"
                }`}>
                  <div className="mb-6">
                    <h3 className="text-xl font-display font-extrabold text-slate-950 dark:text-white leading-tight">
                      Configure Your Career Path
                    </h3>
                    <p className="text-xs text-slate-540 dark:text-slate-400">
                      Enter customized background parameters to structure your study system.
                    </p>
                  </div>

                  {errorMessage && (
                    <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-500 flex gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <div>
                        {errorMessage}
                        <p className="mt-1 font-mono text-[10px] text-slate-400">Loading default FAANG software strategy instead...</p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleGenerateBlueprint} className="space-y-4">
                    
                    <div>
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                        Educations & Experience Level
                      </label>
                      <select
                        value={blueprintInput.educationLevel}
                        onChange={(e) => setBlueprintInput({ ...blueprintInput, educationLevel: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                          theme === "dark" ? "bg-slate-900 border-slate-800 text-slate-250" : "bg-slate-50 border-slate-205 text-slate-700"
                        }`}
                      >
                        <option value="1st Year">1st Year Student</option>
                        <option value="2nd Year">2nd Year Student</option>
                        <option value="3rd Year">3rd Year Student</option>
                        <option value="Final Year">Final Year Student</option>
                        <option value="Graduate">Graduate / Professional</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                        Target Strategic Job Role
                      </label>
                      <select
                        value={blueprintInput.targetRole}
                        onChange={(e) => setBlueprintInput({ ...blueprintInput, targetRole: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                          theme === "dark" ? "bg-slate-900 border-slate-800 text-slate-250" : "bg-slate-50 border-slate-205 text-slate-700"
                        }`}
                      >
                        <option value="Software Engineer">Software Engineer (General)</option>
                        <option value="Full Stack Developer">Full Stack Developer</option>
                        <option value="Cloud Engineer">Cloud Engineer</option>
                        <option value="DevOps Engineer">DevOps & Platforms</option>
                        <option value="Data Engineer">Data Engineer</option>
                        <option value="AI/ML Engineer">AI/ML Engineer</option>
                        <option value="Cybersecurity Engineer">Cybersecurity Engineer</option>
                        <option value="Product Manager">Product Manager</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                        Target Company Framework
                      </label>
                      <select
                        value={blueprintInput.targetCompanyType}
                        onChange={(e) => setBlueprintInput({ ...blueprintInput, targetCompanyType: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                          theme === "dark" ? "bg-slate-900 border-slate-800 text-slate-250" : "bg-slate-50 border-slate-205 text-slate-700"
                        }`}
                      >
                        <option value="FAANG">FAANG (Netflix, Google, Apple, etc.)</option>
                        <option value="Product-Based">Product SaaS (Airbnb, Stripe, etc.)</option>
                        <option value="Startup">Early-Stage Agile Startup</option>
                        <option value="Service-Based">Enterprise Services (Accenture, etc.)</option>
                      </select>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                          Preparation Hours Per Week
                        </label>
                        <span className="text-xs font-bold font-mono text-indigo-550 dark:text-indigo-400">
                          {blueprintInput.availableHoursPerWeek} hrs
                        </span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="40"
                        step="5"
                        value={blueprintInput.availableHoursPerWeek}
                        onChange={(e) => setBlueprintInput({ ...blueprintInput, availableHoursPerWeek: parseInt(e.target.value) })}
                        className="w-full h-1.5 rounded-lg accent-indigo-600 bg-slate-200 dark:bg-slate-800 cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                        Your Professional Skills
                      </label>
                      
                      <div className="flex flex-wrap gap-1.5 mb-2.5">
                        {blueprintInput.currentSkills.map((c, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-slate-900 border border-indigo-150 dark:border-slate-800 text-indigo-700 dark:text-indigo-300 font-semibold"
                          >
                            {c}
                            <button
                              type="button"
                              onClick={() => handleRemoveSkillChip(c)}
                              className="hover:text-red-500 focus:outline-none ml-1 shrink-0"
                            >
                              <X className="w-3" />
                            </button>
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={skillInputText}
                          onChange={(e) => setSkillInputText(e.target.value)}
                          onKeyDown={handleKeyDownSkill}
                          placeholder="Type and press Enter (e.g. React)"
                          className={`flex-1 px-3 py-2 rounded-xl text-xs font-semibold focus:outline-none ${
                            theme === "dark" ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-slate-50 border-slate-205 text-slate-700"
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => handleAddSkillChip(skillInputText)}
                          className={`px-3 py-1.5 text-xs font-bold rounded-xl ${
                            theme === "dark" ? "bg-slate-800 text-white hover:bg-slate-700" : "bg-slate-100 text-slate-800"
                          }`}
                        >
                          Add
                        </button>
                      </div>

                      <div className="mt-3.5">
                        <span className="text-[10px] block text-slate-400 font-mono mb-1">Quick Presets (Tap to choose):</span>
                        <div className="flex flex-wrap gap-1">
                          {PRESET_SKILLS.filter(s => !blueprintInput.currentSkills.includes(s)).slice(0, 8).map((p) => (
                            <button
                              type="button"
                              key={p}
                              onClick={() => handleAddSkillChip(p)}
                              className={`text-[9.5px] px-2 py-0.5 rounded-lg border font-semibold ${
                                theme === "dark" ? "bg-slate-900/40 border-slate-850 hover:border-slate-700 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-600"
                              }`}
                            >
                              + {p}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-extrabold transition-all shadow-lg shadow-indigo-650/10 flex items-center justify-center gap-1.5 cursor-pointer mt-4"
                    >
                      <Sparkles className="w-4 h-4" />
                      Generate Career Blueprint
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}

          {/* 3. ACTIVE DASHBOARD INTERFACE */}
          {!isLoading && activeBlueprint && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col lg:flex-row gap-6 items-stretch"
            >
              
              {/* COLLAPSIBLE SIDEBAR MENU NAVIGATION */}
              <aside className={`lg:w-64 shrink-0 rounded-3xl border p-5 flex flex-col justify-between ${
                theme === "dark" ? "bg-slate-950/40 border-slate-900 backdrop-blur-sm" : "bg-white border-slate-200"
              }`}>
                <div>
                  <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800/60">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                      <Layers className="w-5.5 h-5.5" />
                    </div>
                    <div>
                      <h4 className="text-[9.5px] text-slate-400 font-mono uppercase tracking-widest leading-none">
                        Strategy Workspace
                      </h4>
                      <p className="text-xs font-black text-slate-900 dark:text-white truncate mt-1">
                        {activeBlueprint.role}
                      </p>
                    </div>
                  </div>

                  <nav className="space-y-1">
                    {[
                      { id: "dashboard", label: "Dashboard", icon: Award },
                      { id: "roadmap", label: "Skills Roadmap", icon: Map },
                      { id: "projects", label: "Project Sandbox", icon: Code },
                      { id: "interview", label: "Interview Hub", icon: UserCheck },
                      { id: "insights", label: "Market Insights", icon: TrendingUp },
                      { id: "coach", label: "AI Mentor Coach", icon: MessageSquare },
                      { id: "compare", label: "Progress Compare", icon: Scale }
                    ].map((tab) => {
                      const IconLabel = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id as any)}
                          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                            isActive
                              ? "bg-indigo-600 text-white shadow-lg"
                              : theme === "dark"
                              ? "text-slate-400 hover:text-white hover:bg-slate-900/60"
                              : "text-slate-700 hover:text-indigo-600 hover:bg-slate-100"
                          }`}
                        >
                          <IconLabel className="w-4 h-4 shrink-0" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800/50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-black">
                      {currentUser?.displayName?.slice(0, 2).toUpperCase() || "GS"}
                    </div>
                    <div className="truncate flex-1">
                      <h5 className="text-xs font-extrabold truncate">{currentUser?.displayName || "Guest Student"}</h5>
                      <span className="text-[10px] text-slate-400 font-mono leading-none">
                        {blueprintInput.educationLevel}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => setActiveBlueprint(null)}
                      className={`w-full py-2 px-3 rounded-lg text-[10.5px] font-bold text-center block border ${
                        theme === "dark" 
                          ? "bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200"
                      }`}
                    >
                      New Blueprint
                    </button>
                  </div>
                </div>
              </aside>

              {/* DASHBOARD CONTEXT CONTENT SPACE */}
              <div className="flex-1 flex flex-col gap-6">
                
                {/* DYNAMIC METRICS CONTEXT BANNER */}
                <div className={`p-4 rounded-3xl border flex flex-col sm:flex-row sm:items-center sm:justify-between justify-between gap-4 ${
                  theme === "dark" ? "bg-slate-950/40 border-slate-900 backdrop-blur-sm" : "bg-white border-slate-200"
                }`}>
                  <div>
                    <span className="text-[9.5px] uppercase text-indigo-500 font-bold tracking-widest font-mono">
                      Active Strategy Blueprint
                    </span>
                    <h2 className="text-sm font-bold leading-tight">
                      Target Role: <span className="text-indigo-500 font-extrabold">{activeBlueprint.role}</span> &bull; {blueprintInput.targetCompanyType} Mode
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={handleCopyRoadmapMarkdown}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 transition-all cursor-pointer ${
                        theme === "dark" ? "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Markdown
                    </button>

                    <button
                      onClick={handlePrintFriendly}
                      className="px-3.5 py-1.5 bg-indigo-650 hover:bg-indigo-600 text-white rounded-lg text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Print / PDF
                    </button>
                  </div>
                </div>

                <div className="flex-1">
                  
                  {/* TAB 1: DASHBOARD LANDING */}
                  {activeTab === "dashboard" && (
                    <div className="space-y-6">
                      
                      {/* Search Bar filter within generated blueprint details */}
                      <div className="flex items-center gap-2.5">
                        <div className="relative flex-1">
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Type skills, algorithms or technologies to search inside your blueprint..."
                            className={`w-full pl-4 pr-10 py-2.5 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                              theme === "dark" ? "bg-slate-900/60 border-slate-850 text-slate-200" : "bg-white border-slate-200 text-slate-700 shadow-sm"
                            }`}
                          />
                        </div>
                        {searchQuery && (
                          <button
                            onClick={() => setSearchQuery("")}
                            className="text-xs px-2.5 py-2 hover:bg-red-500/10 hover:text-red-500 font-mono rounded"
                          >
                            Reset
                          </button>
                        )}
                      </div>

                      {/* Score gauge & alignments */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                        
                        {/* Readiness Core Gauge & Badge Unlocks */}
                        <div className={`col-span-1 md:col-span-5 p-6 rounded-3xl border flex flex-col justify-between ${
                          theme === "dark" ? "bg-slate-900/40 border-slate-900" : "bg-white border-slate-100 shadow-sm"
                        }`}>
                          <div className="flex justify-between items-center">
                            <div>
                              <span className="text-[10px] uppercase font-bold text-slate-500 font-mono">Real-Time Audit</span>
                              <h3 className="text-sm font-black mt-0.5">Career Readiness Index</h3>
                            </div>
                            <button
                              onClick={() => handleRegenerateIndividualSection("scoreAnalysis")}
                              disabled={isRegeneratingSection["scoreAnalysis"]}
                              className="p-1 rounded hover:bg-slate-800 text-slate-400"
                              title="Regenerate dynamic analysis metrics"
                            >
                              <RefreshCw className={`w-3.5 h-3.5 ${isRegeneratingSection["scoreAnalysis"] ? "animate-spin text-indigo-500" : ""}`} />
                            </button>
                          </div>

                          <div className="flex flex-col items-center justify-center py-6 relative">
                            {isRegeneratingSection["scoreAnalysis"] && (
                              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center rounded-xl z-20">
                                <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                              </div>
                            )}

                            <div className="relative flex items-center justify-center">
                              <svg className="w-32 h-32 transform -rotate-90">
                                <circle cx="64" cy="64" r="54" stroke={theme === "dark" ? "#1e293b" : "#f1f5f9"} strokeWidth="7" fill="transparent" />
                                <circle
                                  cx="64"
                                  cy="64"
                                  r="54"
                                  stroke="#6366f1"
                                  strokeWidth="8"
                                  fill="transparent"
                                  strokeDasharray="339.3"
                                  strokeDashoffset={339.3 - (339.3 * getDynamicReadinessScore()) / 100}
                                  className="transition-all duration-1000 ease-out"
                                />
                              </svg>

                              <div className="absolute text-center">
                                <span className="text-3xl font-black font-display tracking-tight text-slate-950 dark:text-white">
                                  {getDynamicReadinessScore()}
                                </span>
                                <span className="text-xs text-indigo-550 font-black">%</span>
                                <p className="text-[9.5px] uppercase tracking-wider text-slate-400 font-mono font-bold">
                                  {getDynamicReadinessScore() >= 80 ? "Top Tier" : getDynamicReadinessScore() >= 65 ? "Competitive" : "Learning"}
                                </p>
                              </div>
                            </div>
                            <span className="text-[10.5px] text-slate-400 font-mono mt-3 italic text-center">
                              Mark milestones or launch projects specs to increment this rating.
                            </span>
                          </div>

                          {/* Dynamic Badge unlocking platform */}
                          <div className="border-t border-slate-200 dark:border-slate-800/80 pt-4 mt-3">
                            <span className="text-[9.5px] uppercase font-bold text-slate-400 block mb-2 font-mono">Unlocked Milestones badging:</span>
                            <div className="flex flex-wrap gap-1">
                              {getUnlockedBadges().map((b, i) => (
                                <span key={i} className="text-[9.5px] font-bold font-mono px-2 py-1 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded flex items-center gap-1 uppercase">
                                  <Award className="w-3 h-3" /> {b}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Gap and technology priorities */}
                        <div className={`col-span-1 md:col-span-7 p-6 rounded-3xl border flex flex-col justify-between relative ${
                          theme === "dark" ? "bg-slate-900/40 border-slate-900" : "bg-white border-slate-100 shadow-sm"
                        }`}>
                          {isRegeneratingSection["scoreAnalysis"] && (
                            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center rounded-xl z-20">
                              <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                            </div>
                          )}

                          <div className="flex justify-between items-center mb-4">
                            <div>
                              <span className="text-[10px] uppercase font-bold text-slate-550 font-mono">Delta check</span>
                              <h3 className="text-sm font-black mt-0.5">Competency Skill-Gap Audit</h3>
                            </div>
                            <span className="text-[10px] bg-indigo-500/15 text-indigo-500 font-bold px-2 py-0.5 rounded uppercase font-mono tracking-wider">
                              Gemini Audit
                            </span>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono mb-1.5">Acquired Profile Expertise:</h5>
                              <div className="flex flex-wrap gap-1">
                                {activeBlueprint.existingSkills
                                  .filter(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
                                  .map((s, idx) => (
                                    <span key={idx} className="text-[10.5px] font-extrabold px-2.5 py-1 bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 rounded-lg">
                                      {s}
                                    </span>
                                  ))}
                              </div>
                            </div>

                            <div>
                              <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono mb-1.5">Critical Skill Gaps to Bridge:</h5>
                              <div className="flex flex-wrap gap-1">
                                {activeBlueprint.missingSkills
                                  .filter(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
                                  .map((s, idx) => (
                                    <span key={idx} className="text-[10.5px] font-extrabold px-2.5 py-1 bg-indigo-500/5 text-indigo-600 border border-indigo-550/10 rounded-lg">
                                      {s}
                                    </span>
                                  ))}
                              </div>
                            </div>

                            <div className="p-3 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
                              <span className="text-[9.5px] uppercase font-black text-indigo-500 font-mono tracking-wider block mb-1">Recommended technology stack target:</span>
                              <p className="text-xs font-semibold leading-relaxed">
                                Deploy <span className="text-indigo-500 font-extrabold">{activeBlueprint.recommendedTechnologies[0].name}</span>: {activeBlueprint.recommendedTechnologies[0].reason}
                              </p>
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* Strengths areas expand/collapse section */}
                      <div className={`p-6 rounded-3xl border ${theme === "dark" ? "bg-slate-900/40 border-slate-900" : "bg-white border-slate-100 shadow-sm"}`}>
                        <div
                          onClick={() => setExpandedSections((prev) => ({ ...prev, strengths: !prev.strengths }))}
                          className="flex justify-between items-center cursor-pointer leading-tight mb-2 select-none"
                        >
                          <h4 className="text-xs uppercase font-extrabold tracking-widest text-indigo-500 font-mono">
                            Diagnostic Strengths & Opportunities {expandedSections.strengths ? "Collapse" : "Expand"}
                          </h4>
                          <ChevronDown className={`w-4 h-4 text-slate-500 transform transition-all ${expandedSections.strengths ? "rotate-180" : ""}`} />
                        </div>

                        {expandedSections.strengths && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-205 dark:border-slate-800 mt-2">
                            <div className="space-y-2">
                              <span className="text-[10px] font-bold font-mono text-emerald-500 uppercase">Core Strengths Identified:</span>
                              <ul className="space-y-1.5">
                                {activeBlueprint.strengths.map((s, i) => (
                                  <li key={i} className="text-xs flex items-start gap-2 text-slate-700 dark:text-slate-300">
                                    <span className="text-emerald-500">&#10003;</span>
                                    <span className="opacity-95">{s}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-2">
                              <span className="text-[10px] font-bold font-mono text-amber-500 uppercase">Target Growth Opportunities:</span>
                              <ul className="space-y-1.5">
                                {activeBlueprint.improvementAreas.map((a, i) => (
                                  <li key={i} className="text-xs flex items-start gap-2 text-slate-700 dark:text-slate-300">
                                    <span className="text-amber-500">&#9888;</span>
                                    <span className="opacity-95">{a}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Action Plan timeline overview */}
                      <div className={`p-6 rounded-3xl border ${theme === "dark" ? "bg-slate-900/40 border-slate-900" : "bg-white border-slate-100 shadow-sm"}`}>
                        <div className="flex justify-between items-center leading-tight mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-slate-500 font-mono">Milestone Checklist</span>
                            <h3 className="text-sm font-black">30-60-90 Day Operational Plan</h3>
                          </div>
                          <button
                            onClick={() => setActiveTab("roadmap")}
                            className="text-xs text-indigo-500 font-bold hover:underline"
                          >
                            Explore Full Roadmap &rarr;
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="pl-4 border-l-2 border-indigo-600 space-y-2">
                            <span className="text-[9.5px] uppercase font-bold text-indigo-500 font-mono">Days 01 - 30 (Onboarding)</span>
                            <ul className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 space-y-1.5 list-disc pl-3 mt-1.5">
                              {activeBlueprint.actionPlan.thirtyDays.map((t, idx) => (
                                <li key={idx}>{t}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="pl-4 border-l-2 border-slate-700 space-y-2">
                            <span className="text-[9.5px] uppercase font-bold text-slate-400 font-mono">Days 31 - 60 (Building)</span>
                            <ul className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 space-y-1.5 list-disc pl-3 mt-1.5">
                              {activeBlueprint.actionPlan.sixtyDays.map((t, idx) => (
                                <li key={idx}>{t}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="pl-4 border-l-2 border-slate-700 space-y-2">
                            <span className="text-[9.5px] uppercase font-bold text-slate-400 font-mono">Days 61 - 90 (Fireside)</span>
                            <ul className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 space-y-1.5 list-disc pl-3 mt-1.5">
                              {activeBlueprint.actionPlan.ninetyDays.map((t, idx) => (
                                <li key={idx}>{t}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                    </div>
                  )}

                  {/* TAB 2: MONTH TIMELINE LEARNING ROADMAP */}
                  {activeTab === "roadmap" && (
                    <div className="space-y-6">
                      <div className={`p-6 rounded-3xl border relative ${
                        theme === "dark" ? "bg-slate-900/40 border-slate-900" : "bg-white border-slate-100 shadow-sm"
                      }`}>
                        {isRegeneratingSection["roadmap"] && (
                          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center rounded-xl z-20">
                            <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                          </div>
                        )}

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-indigo-500 font-mono">Calendar view</span>
                            <h3 className="text-base font-black">Month-by-Month Skills Syllabus</h3>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleRegenerateIndividualSection("roadmap")}
                              disabled={isRegeneratingSection["roadmap"]}
                              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg text-slate-300 transition-all flex items-center gap-1 cursor-pointer"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              Suggest Alternative Roadmap
                            </button>
                            <span className="text-xs bg-indigo-500/15 text-indigo-600 px-3 py-1.5 rounded-full font-bold font-mono">
                              {activeBlueprint.learningRoadmap.length} Phases scheduled
                            </span>
                          </div>
                        </div>

                        {/* Staggered dynamic roadmap elements loop */}
                        <div className="space-y-8 relative">
                          {activeBlueprint.learningRoadmap.map((phase, idx) => {
                            const trackingKey = `roadmap-${idx}`;
                            const isCompl = completedRoadmapItems[trackingKey];
                            return (
                              <div key={idx} className="relative pl-8 md:pl-12 border-l-2 border-indigo-500/20">
                                
                                <div
                                  onClick={() => handleToggleRoadmapItem(trackingKey)}
                                  className={`absolute top-0.5 -left-3.5 w-7 h-7 rounded-full flex items-center justify-center border font-bold text-xs select-none cursor-pointer transition-all ${
                                    isCompl
                                      ? "bg-emerald-500 border-emerald-500 text-white"
                                      : "bg-indigo-600 border-indigo-650 text-white"
                                  }`}
                                >
                                  {isCompl ? <Check className="w-4 h-4" /> : idx + 1}
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                                  <div className="lg:col-span-7 space-y-4">
                                    <div>
                                      <span className="text-[10px] uppercase font-bold text-indigo-500 font-mono tracking-wider">{phase.month}</span>
                                      <h4 className="text-base font-black font-display text-slate-950 dark:text-white mt-0.5">{phase.phaseName}</h4>
                                    </div>

                                    <div>
                                      <span className="text-[9.5px] uppercase font-bold font-mono text-slate-500 block mb-1">Topics under focus:</span>
                                      <ul className="grid grid-cols-2 gap-2 text-xs">
                                        {phase.topics.map((t, ti) => (
                                          <li key={ti} className="flex items-start gap-1 font-semibold text-slate-600 dark:text-slate-300">
                                            <span className="text-indigo-500">&#9670;</span>
                                            {t}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>

                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850">
                                      <span className="text-[9.5px] uppercase font-bold text-slate-400 font-mono block mb-2">Checklist Milestones:</span>
                                      <div className="space-y-2">
                                        {phase.milestones.map((m, mi) => (
                                          <div key={mi} className="flex gap-2 text-xs">
                                            <div className="mt-0.5 rounded border p-0.5 text-slate-300 dark:text-slate-800">
                                              <Circle className="w-3" />
                                            </div>
                                            <p className="text-slate-700 dark:text-slate-300 leading-tight">{m}</p>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="lg:col-span-5 space-y-4">
                                    <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-205 dark:border-slate-850">
                                      <span className="text-[9.5px] uppercase font-bold font-mono text-slate-400 block mb-2">Sourcing references:</span>
                                      <div className="space-y-2">
                                        {phase.recommendedResources.map((res, ri) => (
                                          <div key={ri} className="text-xs">
                                            <div className="flex items-center gap-1.5 font-bold">
                                              <span className="text-[9px] uppercase px-1 px-0.5 rounded bg-indigo-500/10 text-indigo-500 font-mono whitespace-nowrap">{res.type}</span>
                                              <span className="truncate">{res.title}</span>
                                            </div>
                                            <p className="text-[10.5px] text-slate-400 mt-1 leading-normal">{res.description}</p>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    <button
                                      onClick={() => handleToggleRoadmapItem(trackingKey)}
                                      className={`w-full py-2 px-3 rounded-lg text-xs font-black border transition-all cursor-pointer ${
                                        isCompl
                                          ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-500"
                                          : "bg-indigo-650 hover:bg-indigo-600 text-white"
                                      }`}
                                    >
                                      {isCompl ? "Unlocked completion credit (+15%)" : "Mark Phase Completed"}
                                    </button>
                                  </div>
                                </div>

                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: RESUME BUILDER PROJECTS LAB */}
                  {activeTab === "projects" && (
                    <div className="space-y-6">
                      <div className={`p-6 rounded-3xl border relative ${
                        theme === "dark" ? "bg-slate-900/40 border-slate-900" : "bg-white border-slate-100 shadow-sm"
                      }`}>
                        {isRegeneratingSection["projects"] && (
                          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center rounded-xl z-20">
                            <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                          </div>
                        )}

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-indigo-500 font-mono font-bold">Portfolio Labs</span>
                            <h3 className="text-base font-black">Smart Dynamic Projects Speeds</h3>
                          </div>
                          <button
                            onClick={() => handleRegenerateIndividualSection("projects")}
                            disabled={isRegeneratingSection["projects"]}
                            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg text-slate-300 transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5 animate-pulse" />
                            Suggest Alternative Projects
                          </button>
                        </div>

                        {/* Grid list of Beginner, intermediate and advanced project cases */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {/* beginner */}
                          {activeBlueprint.projects.beginner[0] && (() => {
                            const isCompl = completedProjects["beginner-0"];
                            const proj = activeBlueprint.projects.beginner[0];
                            return (
                              <div className={`p-5 rounded-2xl border flex flex-col justify-between ${theme === "dark" ? "bg-slate-950/40 border-slate-850" : "bg-slate-50 border-slate-200"}`}>
                                <div className="space-y-3">
                                  <div className="flex justify-between items-center">
                                    <span className="text-[9.5px] uppercase tracking-wider font-mono text-emerald-500 font-extrabold">Beginner Tier</span>
                                    <span className="text-[9px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded font-black font-mono">Starter</span>
                                  </div>
                                  <h4 className="text-sm font-bold">{proj.title}</h4>
                                  <p className="text-xs text-slate-400 leading-normal">{proj.description}</p>
                                  <div className="flex flex-wrap gap-1 mt-1.5">
                                    {proj.keyTech.map((t, idx) => (
                                      <span key={idx} className="text-[9.5px] px-2 py-0.5 bg-slate-900 border border-slate-850 rounded text-slate-400 font-mono font-semibold">{t}</span>
                                    ))}
                                  </div>
                                </div>
                                <button
                                  onClick={() => handleToggleProject("beginner-0")}
                                  className={`w-full py-2 px-3 rounded-xl text-xs font-black mt-5 transition-all text-center ${
                                    isCompl ? "bg-emerald-500 text-white" : "bg-indigo-650 hover:bg-indigo-600 text-white"
                                  }`}
                                >
                                  {isCompl ? "Passed and Verified" : "Verify Complete (+15%)"}
                                </button>
                              </div>
                            );
                          })()}

                          {/* intermediate */}
                          {activeBlueprint.projects.intermediate[0] && (() => {
                            const isCompl = completedProjects["intermediate-0"];
                            const proj = activeBlueprint.projects.intermediate[0];
                            return (
                              <div className={`p-5 rounded-2xl border flex flex-col justify-between ${theme === "dark" ? "bg-slate-950/40 border-slate-850" : "bg-slate-50 border-slate-200"}`}>
                                <div className="space-y-3">
                                  <div className="flex justify-between items-center">
                                    <span className="text-[9.5px] uppercase tracking-wider font-mono text-indigo-400 font-extrabold">Intermediate Showcase</span>
                                    <span className="text-[9px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded font-black font-mono">Competitive</span>
                                  </div>
                                  <h4 className="text-sm font-bold">{proj.title}</h4>
                                  <p className="text-xs text-slate-400 leading-normal">{proj.description}</p>
                                  <div className="flex flex-wrap gap-1 mt-1.5">
                                    {proj.keyTech.map((t, idx) => (
                                      <span key={idx} className="text-[9.5px] px-2 py-0.5 bg-slate-900 border border-slate-850 rounded text-slate-400 font-mono font-semibold">{t}</span>
                                    ))}
                                  </div>
                                </div>
                                <button
                                  onClick={() => handleToggleProject("intermediate-0")}
                                  className={`w-full py-2 px-3 rounded-xl text-xs font-black mt-5 transition-all text-center ${
                                    isCompl ? "bg-emerald-500 text-white" : "bg-indigo-650 hover:bg-indigo-600 text-white"
                                  }`}
                                >
                                  {isCompl ? "Passed and Verified" : "Verify Complete (+15%)"}
                                </button>
                              </div>
                            );
                          })()}

                          {/* advanced */}
                          {activeBlueprint.projects.advanced[0] && (() => {
                            const isCompl = completedProjects["advanced-0"];
                            const proj = activeBlueprint.projects.advanced[0];
                            return (
                              <div className={`p-5 rounded-2xl border flex flex-col justify-between ${theme === "dark" ? "bg-slate-950/40 border-slate-850" : "bg-slate-50 border-slate-200"}`}>
                                <div className="space-y-3">
                                  <div className="flex justify-between items-center">
                                    <span className="text-[9.5px] uppercase tracking-wider font-mono text-amber-500 font-extrabold">Advanced Mastery</span>
                                    <span className="text-[9px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded font-black font-mono">Expert</span>
                                  </div>
                                  <h4 className="text-sm font-bold">{proj.title}</h4>
                                  <p className="text-xs text-slate-400 leading-normal">{proj.description}</p>
                                  <div className="flex flex-wrap gap-1 mt-1.5">
                                    {proj.keyTech.map((t, idx) => (
                                      <span key={idx} className="text-[9.5px] px-2 py-0.5 bg-slate-900 border border-slate-850 rounded text-slate-400 font-mono font-semibold">{t}</span>
                                    ))}
                                  </div>
                                </div>
                                <button
                                  onClick={() => handleToggleProject("advanced-0")}
                                  className={`w-full py-2 px-3 rounded-xl text-xs font-black mt-5 transition-all text-center ${
                                    isCompl ? "bg-emerald-500 text-white" : "bg-indigo-650 hover:bg-indigo-600 text-white"
                                  }`}
                                >
                                  {isCompl ? "Passed and Verified" : "Verify Complete (+15%)"}
                                </button>
                              </div>
                            );
                          })()}
                        </div>

                        {/* AI GITHUB PORTFOLIO GUIDE EVALUATION ACCENT */}
                        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 mt-8 space-y-4">
                          <div className="flex justify-between items-center flex-col sm:flex-row gap-4">
                            <div>
                              <h4 className="text-sm font-black flex items-center gap-1.5">
                                <Github className="w-5 h-5 text-indigo-500" />
                                Optimize GitHub Portfolio for {activeBlueprint.role}
                              </h4>
                              <p className="text-xs text-slate-500">Formulate high-impact pinned repositories patterns and standard README templates.</p>
                            </div>
                            <button
                              onClick={handleGenerateGithubOptimizerGuide}
                              disabled={isGeneratingGithubGuide}
                              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 font-bold font-mono text-xs rounded-xl text-slate-300 flex items-center gap-1.5 shrink-0 select-none cursor-pointer"
                            >
                              {isGeneratingGithubGuide ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                              Optimize GitHub README Profile
                            </button>
                          </div>

                          {githubGuide && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="p-5 rounded-2xl border text-xs max-h-[350px] overflow-y-auto leading-relaxed bg-slate-950/70 border-slate-850 scroll-thin"
                            >
                              <div className="markdown-body">
                                <ReactMarkdown>{githubGuide}</ReactMarkdown>
                              </div> or copy using markdown.
                            </motion.div>
                          )}
                        </div>

                      </div>
                    </div>
                  )}

                  {/* TAB 4: INTERVIEW HUB SIMULATOR */}
                  {activeTab === "interview" && (
                    <div className="space-y-6">
                      <div className={`p-6 rounded-3xl border relative ${
                        theme === "dark" ? "bg-slate-900/40 border-slate-900" : "bg-white border-slate-100 shadow-sm"
                      }`}>
                        {isRegeneratingSection["interview"] && (
                          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center rounded-xl z-20">
                            <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                          </div>
                        )}

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-indigo-500 font-mono">Assessing Center</span>
                            <h3 className="text-base font-black">AI-Powered Q&A Interview Simulators</h3>
                          </div>
                          <button
                            onClick={() => handleRegenerateIndividualSection("interview")}
                            disabled={isRegeneratingSection["interview"]}
                            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg text-slate-300 transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            Suggest Alternative Interview Schedule
                          </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                          <div className="lg:col-span-5 space-y-4">
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 font-mono block mb-1">Algorithmic preparations topics:</span>
                              <ul className="space-y-1.5">
                                {activeBlueprint.interviewPrep.technicalTopics.map((topic, index) => (
                                  <li key={index} className="text-xs flex items-start gap-2 leading-relaxed text-slate-600 dark:text-slate-300">
                                    <span className="text-indigo-500 shrink-0 mt-1">&#9670;</span>
                                    <span>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
                              <span className="text-[9px] uppercase font-bold text-indigo-400 font-mono block mb-0.5">Mock scheduling plan:</span>
                              <ol className="text-xs space-y-1 list-decimal pl-4">
                                {activeBlueprint.interviewPrep.mockPlan.map((p, idx) => (
                                  <li key={idx}>{p}</li>
                                ))}
                              </ol>
                            </div>

                            <div className="pt-4 mt-2 border-t border-slate-200 dark:border-slate-800">
                              <span className="text-[10px] font-black font-mono text-slate-400 block mb-2">PRACTICE CATEGORY DRILLS:</span>
                              <div className="flex flex-wrap gap-1.5">
                                {["Database Indexing", "System Caching", "Two-Sum DSA", "React Rendering"].map((s) => (
                                  <button
                                    key={s}
                                    onClick={() => handleTriggerMockSession(s)}
                                    className={`text-[10.5px] px-2.5 py-1 rounded-lg border font-bold transition-all cursor-pointer ${
                                      mockSubject === s
                                        ? "bg-indigo-600 border-indigo-600 text-white"
                                        : theme === "dark"
                                        ? "bg-slate-950 border-slate-850 hover:border-slate-700 text-indigo-300"
                                        : "bg-slate-100 border-slate-200 text-slate-800"
                                    }`}
                                  >
                                    {s}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="lg:col-span-7 p-4 rounded-2xl border bg-slate-50 dark:bg-slate-950/40 border-slate-100 dark:border-slate-850 flex flex-col justify-between">
                            {mockQuestion ? (
                              <div className="space-y-4">
                                <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 relative">
                                  <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-500 px-1.5 py-0.5 rounded uppercase font-bold absolute top-3 right-3">Topic: {mockSubject}</span>
                                  <h4 className="text-xs font-black text-slate-500 font-mono mb-2 uppercase">Drill Question:</h4>
                                  <p className="text-xs font-semibold leading-relaxed text-slate-850 dark:text-slate-100">{mockQuestion}</p>
                                </div>

                                <form onSubmit={handleEvaluateAnswer} className="space-y-3">
                                  <label className="text-[10.5px] font-mono font-bold text-slate-405 block uppercase">Type your answer outline:</label>
                                  <textarea
                                    value={mockUserAnswer}
                                    onChange={(e) => setMockUserAnswer(e.target.value)}
                                    placeholder="Briefly state patterns, cache locks, indexing mechanisms, or complexity solutions..."
                                    rows={4}
                                    className={`w-full p-3 rounded-2xl text-xs font-medium focus:ring-1 focus:ring-indigo-550 focus:outline-none ${
                                      theme === "dark" ? "bg-slate-900 border-slate-805 text-slate-200" : "bg-white border-slate-200 text-slate-800 shadow-inner"
                                    }`}
                                  />
                                  <div className="flex gap-2">
                                    <button
                                      type="submit"
                                      disabled={isEvaluatingMock || !mockUserAnswer.trim()}
                                      className="flex-1 py-2 bg-indigo-650 hover:bg-indigo-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1 hover:scale-[1.01] active:scale-95 transition-all select-none cursor-pointer"
                                    >
                                      {isEvaluatingMock ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                                      {isEvaluatingMock ? "Evaluating submission..." : "Submit Answer"}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setMockQuestion("");
                                        setMockFeedback(null);
                                      }}
                                      className="px-4 py-2 bg-slate-850 hover:bg-slate-700 border border-slate-800 text-xs text-slate-400 rounded-xl"
                                    >
                                      Clear
                                    </button>
                                  </div>
                                </form>

                                {mockFeedback && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-xl space-y-3 text-xs"
                                  >
                                    <div className="flex justify-between items-center bg-indigo-500/10 p-2.5 rounded-lg border border-indigo-500/20 font-mono">
                                      <span className="font-bold">Benchmarked Score:</span>
                                      <span className="font-black text-indigo-500 text-sm">{mockFeedback.score}/100</span>
                                    </div>
                                    <div>
                                      <span className="text-[9px] uppercase font-bold text-emerald-500 font-mono">Identified Strengths:</span>
                                      {mockFeedback.strengths.map((s, idx) => (
                                        <p key={idx} className="mt-1 font-semibold">&bull; {s}</p>
                                      ))}
                                    </div>
                                    <div>
                                      <span className="text-[9px] uppercase font-bold text-amber-500 font-mono">Identified Missing gaps:</span>
                                      {mockFeedback.gaps.map((g, idx) => (
                                        <p key={idx} className="mt-1 font-semibold">&bull; {g}</p>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </div>
                            ) : (
                              <div className="py-16 text-center text-slate-400">
                                <MessageSquare className="w-10 h-10 text-indigo-500 mx-auto mb-3 animate-pulse" />
                                <h4 className="text-sm font-bold text-slate-800 dark:text-white">Active session empty</h4>
                                <p className="text-xs max-w-xs mx-auto mt-1 leading-normal">Tap one of the practice categories at the bottom of the left column to launch custom mock queries.</p>
                              </div>
                            )}
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                  {/* TAB 5: MARKET TRENDS PULSE */}
                  {activeTab === "insights" && (
                    <div className="space-y-6 animate-fade-in">
                      <div className={`p-6 rounded-3xl border relative ${
                        theme === "dark" ? "bg-slate-900/40 border-slate-900" : "bg-white border-slate-100 shadow-sm"
                      }`}>
                        {isRegeneratingSection["insights"] && (
                          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center rounded-xl z-20">
                            <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                          </div>
                        )}

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-205 dark:border-slate-800 mb-5">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-indigo-550 font-mono">Recruiter pulse</span>
                            <h3 className="text-base font-black">Market Forecast & Demands Overview</h3>
                          </div>
                          <button
                            onClick={() => handleRegenerateIndividualSection("insights")}
                            disabled={isRegeneratingSection["insights"]}
                            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg text-slate-300 transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            Suggest Alternative Insights
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                          <div className={`p-5 rounded-2xl border ${theme === "dark" ? "bg-slate-950/50 border-slate-850" : "bg-slate-50 border-slate-200"}`}>
                            <span className="text-[10px] uppercase font-bold text-indigo-500 font-mono block mb-3">Dominant Market Trends:</span>
                            <div className="space-y-3">
                              {activeBlueprint.industryInsights.marketTrends.map((t, idx) => (
                                <p key={idx} className="text-xs leading-relaxed font-semibold opacity-95">
                                  <span className="text-indigo-500 mr-1 opacity-90">0{idx+1}.</span> {t}
                                </p>
                              ))}
                            </div>
                          </div>

                          <div className={`p-5 rounded-2xl border flex flex-col justify-between ${theme === "dark" ? "bg-slate-950/50 border-slate-850" : "bg-slate-50 border-slate-200"}`}>
                            <div className="space-y-3">
                              <span className="text-[10px] uppercase font-bold text-slate-500 font-mono block">Emerging Technologies list:</span>
                              <div className="flex flex-wrap gap-1">
                                {activeBlueprint.industryInsights.emergingTech.map((t, idx) => (
                                  <span key={idx} className="text-[10.5px] px-2 py-1.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20 font-bold font-mono uppercase tracking-tight">{t}</span>
                                ))}
                              </div>
                            </div>

                            <div className="mt-6 p-4 rounded-xl border border-indigo-500/15 bg-indigo-500/5">
                              <span className="text-[9.5px] uppercase font-bold text-indigo-400 font-mono block mb-1">Recruiters Perspektive:</span>
                              <p className="text-xs leading-relaxed font-semibold">{activeBlueprint.industryInsights.hiringOutlook}</p>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                  {/* TAB 6: MENTOR COACH COMPREHENSIVE MESSAGING DRAWER */}
                  {activeTab === "coach" && (
                    <div className="animate-fade-in">
                      <CareerCoach activeBlueprint={activeBlueprint} theme={theme} userId={currentUser?.uid || "guest_dev"} />
                    </div>
                  )}

                  {/* TAB 7: HISTORICAL MAP delta AND COMPARE PANE */}
                  {activeTab === "compare" && (
                    <div className="animate-fade-in animate-scale-up">
                      <ComparePanel currentBlueprint={activeBlueprint} historyList={blueprintHistory} theme={theme} />
                    </div>
                  )}

                </div>

              </div>
              
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className={`mt-16 border-t ${theme === "dark" ? "border-slate-800 bg-slate-950/30" : "border-slate-200 bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 leading-tight">
            &copy; 2026 Career Co-pilot AI. All rights reserved. Built with Google AI Studio components.
          </p>
          <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
            <span className="hover:text-indigo-400 cursor-pointer">Security Overview</span>
            <span>&bull;</span>
            <span className="hover:text-indigo-400 cursor-pointer">Terms of Service</span>
            <span>&bull;</span>
            <span className="hover:text-indigo-400 cursor-pointer">Support Desk</span>
          </div>
        </div>
      </footer>

      {/* CREDENTIALS DIALOG MODAL */}
      <AnimatePresence>
        {isProfileModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`w-full max-w-md p-6 rounded-3xl border shadow-2xl ${
                theme === "dark" ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"
              }`}
            >
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-800">
                <h3 className="text-sm font-black font-display text-indigo-500 uppercase">Mock Google Authentication Portal</h3>
                <button onClick={() => setIsProfileModalOpen(false)} className="text-slate-500 hover:text-white">
                  <X className="w-5" />
                </button>
              </div>

              <form onSubmit={handleUpdateProfileSubmit} className="space-y-4">
                <p className="text-xs text-slate-400 leading-relaxed">
                  We are in Sandbox Dev mode. Sign in with any fictitious username and educational address to customize your history report syncing and dashboards preferences instantly.
                </p>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1 font-mono">Your Full Name:</label>
                  <input
                    type="text"
                    required
                    value={tempUserName}
                    onChange={(e) => setTempUserName(e.target.value)}
                    placeholder="e.g. Alex Henderson"
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-820 font-semibold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1 font-mono">Corporate/Educational Email:</label>
                  <input
                    type="email"
                    required
                    value={tempUserEmail}
                    onChange={(e) => setTempUserEmail(e.target.value)}
                    placeholder="e.g. henderson@mit.edu"
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-820 font-semibold focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black transition-all cursor-pointer"
                >
                  Configure Sandbox Credentials
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
