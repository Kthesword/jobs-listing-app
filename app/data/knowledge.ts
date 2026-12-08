export interface KnowledgeChunk {
  id: string;
  category: string;
  keywords: string[];
  content: string;
  priority: number;
}

export const KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: "about-platform",
    category: "platform",
    keywords: ["what", "about", "platform", "site", "website", "app", "this"],
    content: "This is a Job Listing Platform that helps connect talented professionals with exciting opportunities across Africa. We feature positions in tech, design, marketing, data science, customer support, and more.",
    priority: 10,
  },
  {
    id: "how-to-apply",
    category: "guide",
    keywords: ["apply", "how", "application", "submit", "send", "resume", "cv"],
    content: "To apply for a job: 1) Browse the listings on the main page. 2) Click on a job card to see full details. 3) Review the responsibilities, ideal candidate traits, and required skills. 4) Note the deadline and location details. Currently, applications are handled externally — contact the company directly using the information provided.",
    priority: 9,
  },
  {
    id: "job-categories",
    category: "categories",
    keywords: ["categories", "types", "kind", "fields", "sectors", "departments", "area"],
    content: "We have jobs across multiple categories: Marketing, Design, IT, Development, Art, Data Science, Analytics, Customer Service, and Support. You can filter by these categories on the main page.",
    priority: 8,
  },
  {
    id: "locations",
    category: "locations",
    keywords: ["location", "where", "city", "country", "africa", "remote", "place", "addis", "lagos", "cape", "accra", "ghana", "nigeria", "ethiopia", "south africa"],
    content: "Our job listings span across major African cities including Addis Ababa (Ethiopia), Lagos (Nigeria), Cape Town (South Africa), and Accra (Ghana). Each listing specifies whether the role is in-person or remote.",
    priority: 8,
  },
  {
    id: "search-tips",
    category: "guide",
    keywords: ["search", "find", "filter", "look", "browse", "navigate"],
    content: "You can search for jobs using the search bar at the top of the page. Filter by keywords in job titles or company names. You can also filter by categories like Marketing, Design, IT, Development, Data Science, and more using the filter chips below the search bar.",
    priority: 7,
  },
  {
    id: "skills",
    category: "skills",
    keywords: ["skills", "requirements", "qualifications", "need", "required", "experience"],
    content: "Each job listing shows required skills. Common skills we see include: Social Media Marketing, HTML, CSS, JavaScript, PHP, Adobe Photoshop, Illustrator, SQL, Python, Excel, Statistical Analysis, Communication Skills, and Problem Solving. Check individual listings for specific requirements.",
    priority: 7,
  },
  {
    id: "companies",
    category: "companies",
    keywords: ["company", "companies", "employer", "hiring", "who", "organization"],
    content: "Companies posting on our platform include ABC Media, Tech Innovators, Creative Designs Co., Data Insights Inc., and Customer Care Ltd. These are organizations across Africa looking for talented professionals.",
    priority: 7,
  },
  {
    id: "help",
    category: "help",
    keywords: ["help", "support", "assist", "question", "issue", "problem", "contact"],
    content: "I'm here to help you navigate the job listings! I can answer questions about available positions, how to apply, job categories, locations, required skills, and more. Just ask me anything about the platform.",
    priority: 6,
  },
  {
    id: "greeting",
    category: "social",
    keywords: ["hello", "hi", "hey", "good", "morning", "afternoon", "evening", "greet"],
    content: "Hello! 👋 Welcome to the Job Listing Platform. I'm your AI assistant and I can help you find the right opportunity. Ask me about available jobs, categories, locations, or how to apply!",
    priority: 5,
  },
  {
    id: "thanks",
    category: "social",
    keywords: ["thank", "thanks", "appreciate", "great", "awesome", "cool", "nice"],
    content: "You're welcome! I'm glad I could help. Feel free to ask me anything else about the job listings. Good luck with your job search! 🍀",
    priority: 5,
  },
  {
    id: "salary",
    category: "salary",
    keywords: ["salary", "pay", "compensation", "money", "wage", "income", "stipend"],
    content: "Salary information varies by position and company. While not all listings display salary ranges publicly, you can inquire about compensation directly with the hiring company during the application process. Many of our listed positions are volunteer or internship-based with potential stipends.",
    priority: 6,
  },
  {
    id: "timeline",
    category: "timeline",
    keywords: ["deadline", "when", "date", "timeline", "start", "end", "duration", "how long"],
    content: "Each job listing includes key dates: Posted date, Application deadline, Start date, and End date. Make sure to check the deadline before applying! Most positions run for 5-6 months. Visit the job detail page for specific dates.",
    priority: 7,
  },
];

export function retrieveRelevantChunks(query: string, topK: number = 3): KnowledgeChunk[] {
  const queryLower = query.toLowerCase();
  const queryWords = queryLower.split(/\s+/).filter((w) => w.length > 2);

  const scored = KNOWLEDGE_BASE.map((chunk) => {
    let score = 0;
    for (const word of queryWords) {
      for (const keyword of chunk.keywords) {
        if (keyword.includes(word) || word.includes(keyword)) {
          score += 2;
        }
      }
      if (chunk.content.toLowerCase().includes(word)) {
        score += 1;
      }
    }
    score += chunk.priority * 0.1;
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK).filter((s) => s.score > 0.5).map((s) => s.chunk);
}

export function generateResponse(query: string): string {
  const chunks = retrieveRelevantChunks(query);

  if (chunks.length === 0) {
    return "I'm not sure about that specific question, but I can help you with information about job listings, categories, locations, required skills, how to apply, and more. What would you like to know?";
  }

  if (chunks.length === 1) {
    return chunks[0].content;
  }

  const combined = chunks.map((c) => c.content).join("\n\n");
  return combined;
}

export const SUGGESTED_QUESTIONS = [
  "What jobs are available?",
  "How do I apply?",
  "What categories exist?",
  "Where are jobs located?",
  "What skills do I need?",
];
