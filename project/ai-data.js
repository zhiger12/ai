// Global AI tools database used by catalog.html + script.js
// Categories must match exactly the sidebar chips:
// "Text / Chat AI", "Image generation", "Video generation",
// "Programming / Code", "Voice / TTS", "Music",
// "Business / Productivity", "Learning / Tutoring", "Multi-tools / Platforms"

window.AI_TOOLS = [
  // =========================
  // TEXT / CHAT / WRITING
  // =========================
  {
    name: "ChatGPT",
    category: "Text / Chat AI",
    pricing: "freemium",
    url: "https://chat.openai.com/",
    description:
      "General-purpose chat AI for writing, coding, learning and exploration.",
    tags: ["chatbot", "writing", "assistant"],
  },
  {
    name: "Claude",
    category: "Text / Chat AI",
    pricing: "freemium",
    url: "https://claude.ai/",
    description:
      "Helpful, harmless and honest AI assistant focused on reasoning and long context.",
    tags: ["chatbot", "reasoning", "long context"],
  },
  {
    name: "Gemini",
    category: "Text / Chat AI",
    pricing: "freemium",
    url: "https://gemini.google.com/",
    description:
      "Google’s multimodal AI assistant for chat, coding and content creation.",
    tags: ["multimodal", "google", "assistant"],
  },
  {
    name: "Mistral",
    category: "Text / Chat AI",
    pricing: "freemium",
    url: "https://mistral.ai/",
    description:
      "Open and efficient large language models for chat and custom assistants.",
    tags: ["open-source", "LLM", "chat"],
  },
  {
    name: "Perplexity",
    category: "Text / Chat AI",
    pricing: "freemium",
    url: "https://www.perplexity.ai/",
    description:
      "AI search assistant that answers with cited sources from the web.",
    tags: ["search", "answers", "citations"],
  },
  {
    name: "Grok",
    category: "Text / Chat AI",
    pricing: "paid",
    url: "https://grok.x.ai/",
    description:
      "Conversational AI with internet-aware answers and a witty personality.",
    tags: ["chatbot", "search", "x.ai"],
  },
  {
    name: "Pi.ai",
    category: "Text / Chat AI",
    pricing: "freemium",
    url: "https://pi.ai/",
    description:
      "Personal AI companion focused on supportive, calm conversations.",
    tags: ["companion", "chat", "wellbeing"],
  },
  {
    name: "DeepSeek",
    category: "Text / Chat AI",
    pricing: "freemium",
    url: "https://www.deepseek.com/",
    description:
      "LLM assistant optimized for reasoning, coding and research workflows.",
    tags: ["reasoning", "coding", "assistant"],
  },
  {
    name: "Llama",
    category: "Text / Chat AI",
    pricing: "free",
    url: "https://ai.meta.com/llama/",
    description:
      "Meta’s family of open-source LLMs for chat, apps and local deployments.",
    tags: ["open-source", "LLM", "meta"],
  },
  {
    name: "CharacterAI",
    category: "Text / Chat AI",
    pricing: "freemium",
    url: "https://character.ai/",
    description: "Chat with AI characters, personalities and role-play agents.",
    tags: ["roleplay", "characters", "fun"],
  },
  {
    name: "Jasper AI",
    category: "Text / Chat AI",
    pricing: "paid",
    url: "https://www.jasper.ai/",
    description: "AI marketing and copywriting assistant for teams and brands.",
    tags: ["copywriting", "marketing", "content"],
  },
  {
    name: "Copy.ai",
    category: "Text / Chat AI",
    pricing: "freemium",
    url: "https://www.copy.ai/",
    description: "AI copy generator for ads, blogs, emails and social media.",
    tags: ["copy", "marketing", "automation"],
  },
  {
    name: "Writesonic",
    category: "Text / Chat AI",
    pricing: "freemium",
    url: "https://writesonic.com/",
    description:
      "AI platform for blog posts, ads, product descriptions and chatbots.",
    tags: ["SEO", "content", "generation"],
  },
  {
    name: "Notion AI",
    category: "Text / Chat AI",
    pricing: "paid",
    url: "https://www.notion.so/product/ai",
    description:
      "Built-in AI inside Notion for summaries, rewrites and idea generation.",
    tags: ["notes", "docs", "productivity"],
  },
  {
    name: "Cohere Command",
    category: "Text / Chat AI",
    pricing: "paid",
    url: "https://cohere.com/command",
    description:
      "Enterprise-grade language models for chatbots and text generation.",
    tags: ["enterprise", "LLM", "APIs"],
  },
  {
    name: "Rytr",
    category: "Text / Chat AI",
    pricing: "freemium",
    url: "https://rytr.me/",
    description:
      "Lightweight AI writing assistant for quick marketing and creative text.",
    tags: ["writing", "short-form", "copy"],
  },

  // =========================
  // IMAGE GENERATION
  // =========================
  {
    name: "Midjourney",
    category: "Image generation",
    pricing: "paid",
    url: "https://www.midjourney.com/",
    description:
      "High-quality AI image generation for art, concepts and aesthetics.",
    tags: ["art", "concept art", "stylized"],
  },
  {
    name: "DALL·E",
    category: "Image generation",
    pricing: "paid",
    url: "https://openai.com/dall-e",
    description:
      "Text-to-image model for detailed, creative illustrations and designs.",
    tags: ["illustration", "creative", "images"],
  },
  {
    name: "Stable Diffusion",
    category: "Image generation",
    pricing: "free",
    url: "https://stability.ai/",
    description:
      "Open-source diffusion model for local image generation and fine-tuning.",
    tags: ["open-source", "local", "diffusion"],
  },
  {
    name: "Ideogram",
    category: "Image generation",
    pricing: "freemium",
    url: "https://ideogram.ai/",
    description:
      "Image generator with strong typography and text rendering in pictures.",
    tags: ["typography", "logos", "posters"],
  },
  {
    name: "Recraft",
    category: "Image generation",
    pricing: "freemium",
    url: "https://www.recraft.ai/",
    description:
      "Vector-style and illustration-focused AI image generation tool.",
    tags: ["vector", "illustration", "branding"],
  },
  {
    name: "Leonardo AI",
    category: "Image generation",
    pricing: "freemium",
    url: "https://leonardo.ai/",
    description:
      "Image generation platform for game assets, concept art and design.",
    tags: ["game assets", "concept art", "design"],
  },
  {
    name: "Firefly",
    category: "Image generation",
    pricing: "freemium",
    url: "https://www.adobe.com/products/firefly.html",
    description:
      "Adobe’s generative AI tools for Photoshop, Illustrator and more.",
    tags: ["adobe", "photoshop", "design"],
  },
  {
    name: "Playground AI",
    category: "Image generation",
    pricing: "freemium",
    url: "https://playgroundai.com/",
    description:
      "Browser-based image generator and editor with multiple models.",
    tags: ["editor", "web", "images"],
  },
  {
    name: "BlueWillow",
    category: "Image generation",
    pricing: "freemium",
    url: "https://www.bluewillow.ai/",
    description:
      "Discord-based AI image generation for logos, artwork and UI concepts.",
    tags: ["discord", "logo", "art"],
  },
  {
    name: "Pika Art",
    category: "Image generation",
    pricing: "freemium",
    url: "https://pika.art/",
    description: "AI tool for animated images, short clips and visual effects.",
    tags: ["animation", "clips", "visuals"],
  },
  {
    name: "Krea.ai",
    category: "Image generation",
    pricing: "freemium",
    url: "https://www.krea.ai/",
    description: "Real-time generative design and image tool for creatives.",
    tags: ["real-time", "design", "concepts"],
  },
  {
    name: "Scenario.gg",
    category: "Image generation",
    pricing: "paid",
    url: "https://www.scenario.com/",
    description:
      "AI-powered game asset creation for characters, props and environments.",
    tags: ["gaming", "assets", "concept art"],
  },
  {
    name: "Fotor AI",
    category: "Image generation",
    pricing: "freemium",
    url: "https://www.fotor.com/",
    description:
      "Photo editor with AI filters, enhancements and image generation.",
    tags: ["photo", "editor", "filters"],
  },
  {
    name: "DreamStudio",
    category: "Image generation",
    pricing: "paid",
    url: "https://dreamstudio.ai/",
    description:
      "Official Stable Diffusion interface for generating AI images.",
    tags: ["stable diffusion", "web", "images"],
  },

  // =========================
  // VIDEO
  // =========================
  {
    name: "Runway ML",
    category: "Video generation",
    pricing: "freemium",
    url: "https://runwayml.com/",
    description:
      "AI video editor and generator for VFX, text-to-video and motion tools.",
    tags: ["video", "editor", "gen-2"],
  },
  {
    name: "Pika Labs",
    category: "Video generation",
    pricing: "freemium",
    url: "https://pika.art/",
    description: "AI platform to generate and edit short videos from prompts.",
    tags: ["shorts", "animation", "edit"],
  },
  {
    name: "Luma Dream Machine",
    category: "Video generation",
    pricing: "freemium",
    url: "https://lumalabs.ai/dream-machine",
    description: "High-quality text-to-video and image-to-video AI model.",
    tags: ["cinematic", "text-to-video", "3D"],
  },
  {
    name: "Sora",
    category: "Video generation",
    pricing: "paid",
    url: "https://openai.com/sora",
    description: "Next-gen text-to-video model for realistic, coherent scenes.",
    tags: ["text-to-video", "realistic", "generative"],
  },
  {
    name: "HeyGen",
    category: "Video generation",
    pricing: "freemium",
    url: "https://www.heygen.com/",
    description:
      "Avatar-based AI video generator for explainers and talking heads.",
    tags: ["avatar", "talking head", "presenter"],
  },
  {
    name: "Synthesia",
    category: "Video generation",
    pricing: "paid",
    url: "https://www.synthesia.io/",
    description:
      "Corporate-focused AI avatar video platform for training and explainers.",
    tags: ["training", "corporate", "avatar"],
  },
  {
    name: "Colossyan",
    category: "Video generation",
    pricing: "paid",
    url: "https://www.colossyan.com/",
    description:
      "AI presenter videos with templates for learning and internal comms.",
    tags: ["learning", "avatar", "scripts"],
  },
  {
    name: "Invideo AI",
    category: "Video generation",
    pricing: "freemium",
    url: "https://invideo.io/",
    description:
      "Script-to-video platform with templates, stock and AI editing.",
    tags: ["script-to-video", "templates", "social"],
  },
  {
    name: "Veed.io AI",
    category: "Video generation",
    pricing: "freemium",
    url: "https://www.veed.io/",
    description: "Online video editor with AI subtitles, cleanup and effects.",
    tags: ["subtitles", "editor", "cleanup"],
  },
  {
    name: "OpusClip",
    category: "Video generation",
    pricing: "freemium",
    url: "https://www.opus.pro/",
    description:
      "Automatically repurposes long videos into short social clips.",
    tags: ["shorts", "repurpose", "social"],
  },
  {
    name: "Reface AI",
    category: "Video generation",
    pricing: "freemium",
    url: "https://reface.ai/",
    description: "Face-swap and meme-style video manipulation using AI.",
    tags: ["face swap", "fun", "memes"],
  },

  // =========================
  // PROGRAMMING / CODE
  // =========================
  {
    name: "GitHub Copilot",
    category: "Programming / Code",
    pricing: "paid",
    url: "https://github.com/features/copilot",
    description:
      "AI pair programmer that suggests code and functions directly in your IDE.",
    tags: ["IDE", "autocomplete", "coding"],
  },
  {
    name: "Cursor",
    category: "Programming / Code",
    pricing: "freemium",
    url: "https://www.cursor.com/",
    description: "AI-focused code editor with chat and inline refactors.",
    tags: ["editor", "chat", "refactor"],
  },
  {
    name: "Windsurf AI",
    category: "Programming / Code",
    pricing: "freemium",
    url: "https://codeium.com/windsurf",
    description:
      "AI coding environment for building full-stack apps with agents.",
    tags: ["full-stack", "agent", "dev"],
  },
  {
    name: "Replit AI",
    category: "Programming / Code",
    pricing: "freemium",
    url: "https://replit.com/site/ai",
    description: "AI coding assistant built into the Replit cloud IDE.",
    tags: ["replit", "cloud", "autocomplete"],
  },
  {
    name: "Codeium",
    category: "Programming / Code",
    pricing: "freemium",
    url: "https://codeium.com/",
    description: "AI code completion and chat for many editors and languages.",
    tags: ["autocomplete", "multi-language", "IDE"],
  },
  {
    name: "Tabnine",
    category: "Programming / Code",
    pricing: "paid",
    url: "https://www.tabnine.com/",
    description: "AI code completion trained for private and enterprise repos.",
    tags: ["enterprise", "completion", "privacy"],
  },
  {
    name: "Aider",
    category: "Programming / Code",
    pricing: "free",
    url: "https://aider.chat/",
    description: "CLI-based AI pair programmer that edits your repo using git.",
    tags: ["CLI", "pair programmer", "git"],
  },
  {
    name: "Devin",
    category: "Programming / Code",
    pricing: "paid",
    url: "https://www.cognition-labs.com/",
    description:
      "Autonomous AI software engineer that can plan and complete tasks.",
    tags: ["agent", "autonomous", "dev"],
  },
  {
    name: "AWS CodeWhisperer",
    category: "Programming / Code",
    pricing: "freemium",
    url: "https://aws.amazon.com/codewhisperer/",
    description: "Amazon’s AI coding assistant integrated with AWS tooling.",
    tags: ["aws", "cloud", "autocomplete"],
  },
  {
    name: "Sourcegraph Cody",
    category: "Programming / Code",
    pricing: "freemium",
    url: "https://sourcegraph.com/cody",
    description:
      "AI code assistant that understands large codebases via Sourcegraph.",
    tags: ["code search", "large repos", "assistant"],
  },

  // =========================
  // VOICE / TTS
  // =========================
  {
    name: "ElevenLabs",
    category: "Voice / TTS",
    pricing: "freemium",
    url: "https://elevenlabs.io/",
    description:
      "High-quality AI voice synthesis and cloning for many languages.",
    tags: ["tts", "voice cloning", "multilingual"],
  },
  {
    name: "Voice.ai",
    category: "Voice / TTS",
    pricing: "freemium",
    url: "https://voice.ai/",
    description:
      "Real-time AI voice changer and cloning for calls and streams.",
    tags: ["voice changer", "real-time", "fun"],
  },
  {
    name: "Speechify",
    category: "Voice / TTS",
    pricing: "freemium",
    url: "https://speechify.com/",
    description:
      "Text-to-speech app that reads documents, PDFs and web pages aloud.",
    tags: ["reading", "productivity", "tts"],
  },
  {
    name: "Voicemod",
    category: "Voice / TTS",
    pricing: "freemium",
    url: "https://www.voicemod.net/",
    description: "Live voice changer and soundboard for games and streaming.",
    tags: ["gaming", "voice effects", "realtime"],
  },
  {
    name: "Narakeet",
    category: "Voice / TTS",
    pricing: "paid",
    url: "https://www.narakeet.com/",
    description:
      "Generates narrated videos and voiceovers from scripts and slides.",
    tags: ["voiceover", "slides", "video"],
  },
  {
    name: "Resemble AI",
    category: "Voice / TTS",
    pricing: "paid",
    url: "https://www.resemble.ai/",
    description: "Custom AI voice cloning and speech generation for brands.",
    tags: ["custom voices", "branding", "studio"],
  },
  {
    name: "Uberduck",
    category: "Voice / TTS",
    pricing: "freemium",
    url: "https://uberduck.ai/",
    description: "AI voice platform for TTS, rap vocals and fun voice models.",
    tags: ["rap", "creative", "tts"],
  },
  {
    name: "Play.ht",
    category: "Voice / TTS",
    pricing: "freemium",
    url: "https://play.ht/",
    description: "Realistic AI voices for podcasts, audiobooks and narration.",
    tags: ["podcasts", "audiobooks", "tts"],
  },
  {
    name: "Replica Studios",
    category: "Voice / TTS",
    pricing: "paid",
    url: "https://replicastudios.com/",
    description: "AI voice actors for games, film and animation dialogue.",
    tags: ["game dev", "film", "actors"],
  },

  // =========================
  // MUSIC
  // =========================
  {
    name: "Suno",
    category: "Music",
    pricing: "freemium",
    url: "https://suno.com/",
    description: "AI that generates full songs with vocals from text prompts.",
    tags: ["songs", "vocals", "music generation"],
  },
  {
    name: "Udio",
    category: "Music",
    pricing: "freemium",
    url: "https://www.udio.com/",
    description: "Create high-quality tracks and remixes with AI.",
    tags: ["tracks", "remix", "music"],
  },
  {
    name: "AIVA",
    category: "Music",
    pricing: "paid",
    url: "https://www.aiva.ai/",
    description: "AI composer for film, games and emotional background music.",
    tags: ["composer", "background music", "orchestral"],
  },
  {
    name: "Amper",
    category: "Music",
    pricing: "paid",
    url: "https://www.ampermusic.com/",
    description: "Generate royalty-free music for videos and podcasts.",
    tags: ["royalty-free", "background", "media"],
  },
  {
    name: "Beatoven",
    category: "Music",
    pricing: "freemium",
    url: "https://www.beatoven.ai/",
    description: "AI music tailored to mood and scenes for creators.",
    tags: ["mood", "creator", "background"],
  },
  {
    name: "Loudly",
    category: "Music",
    pricing: "freemium",
    url: "https://www.loudly.com/",
    description: "AI music generator and loop library for content creators.",
    tags: ["loops", "library", "creator tools"],
  },
  {
    name: "Soundraw",
    category: "Music",
    pricing: "paid",
    url: "https://soundraw.io/",
    description: "Customizable AI music generator for videos and ads.",
    tags: ["custom", "ads", "video music"],
  },

  // =========================
  // BUSINESS / PRODUCTIVITY
  // =========================
  {
    name: "Notion AI (Productivity)",
    category: "Business / Productivity",
    pricing: "paid",
    url: "https://www.notion.so/product/ai",
    description:
      "AI inside Notion to summarize, rewrite and brainstorm in docs and wikis.",
    tags: ["workspace", "notes", "docs"],
  },
  {
    name: "Coda AI",
    category: "Business / Productivity",
    pricing: "paid",
    url: "https://coda.io/ai",
    description:
      "AI inside Coda docs for summarizing, drafting and automation.",
    tags: ["docs", "tables", "automation"],
  },
  {
    name: "Airtable AI",
    category: "Business / Productivity",
    pricing: "paid",
    url: "https://www.airtable.com/product/ai",
    description: "AI features embedded into Airtable bases and workflows.",
    tags: ["databases", "workflows", "no-code"],
  },
  {
    name: "PowerBI Copilot",
    category: "Business / Productivity",
    pricing: "paid",
    url: "https://powerbi.microsoft.com/",
    description:
      "AI assistant inside Power BI for insights, visuals and reports.",
    tags: ["analytics", "BI", "microsoft"],
  },
  {
    name: "Salesforce Einstein",
    category: "Business / Productivity",
    pricing: "paid",
    url: "https://www.salesforce.com/products/einstein-ai/overview/",
    description:
      "Embedded AI for CRM, forecasting and personalization in Salesforce.",
    tags: ["CRM", "sales", "forecasting"],
  },
  {
    name: "Zapier AI",
    category: "Business / Productivity",
    pricing: "freemium",
    url: "https://zapier.com/ai",
    description: "AI + automations to generate and run workflows across apps.",
    tags: ["automation", "no-code", "workflows"],
  },
  {
    name: "Make.com AI",
    category: "Business / Productivity",
    pricing: "freemium",
    url: "https://www.make.com/en/ai",
    description: "Visual scenarios with AI steps for complex automations.",
    tags: ["automation", "integrations", "scenarios"],
  },
  {
    name: "ClickUp AI",
    category: "Business / Productivity",
    pricing: "paid",
    url: "https://clickup.com/ai",
    description:
      "AI assistant built into ClickUp for tasks, docs and project updates.",
    tags: ["project management", "tasks", "docs"],
  },

  // =========================
  // LEARNING / TUTORING
  // =========================
  {
    name: "Khanmigo",
    category: "Learning / Tutoring",
    pricing: "paid",
    url: "https://www.khanacademy.org/khan-labs",
    description: "Khan Academy’s AI tutor for math, science, coding and more.",
    tags: ["tutor", "school", "khan academy"],
  },
  {
    name: "Quizlet Q-Chat",
    category: "Learning / Tutoring",
    pricing: "freemium",
    url: "https://quizlet.com/features/q-chat",
    description: "AI tutor chat that uses your Quizlet sets and flashcards.",
    tags: ["flashcards", "quizlet", "practice"],
  },
  {
    name: "Readwise AI",
    category: "Learning / Tutoring",
    pricing: "paid",
    url: "https://readwise.io/",
    description:
      "AI that summarizes and connects your reading highlights and notes.",
    tags: ["reading", "summaries", "knowledge"],
  },
  {
    name: "Scribe AI",
    category: "Learning / Tutoring",
    pricing: "freemium",
    url: "https://scribehow.com/",
    description:
      "Automatically creates step-by-step guides from your screen actions.",
    tags: ["documentation", "how-to", "process"],
  },
  {
    name: "TutorAI",
    category: "Learning / Tutoring",
    pricing: "freemium",
    url: "https://tutorai.me/",
    description:
      "Personal AI tutor that builds mini-courses on topics you choose.",
    tags: ["courses", "personal tutor", "learning"],
  },
  {
    name: "Socratic",
    category: "Learning / Tutoring",
    pricing: "free",
    url: "https://socratic.org/",
    description:
      "Google’s AI homework helper for school subjects and explanations.",
    tags: ["homework", "school", "mobile"],
  },

  // =========================
  // MULTI-TOOLS / PLATFORMS
  // =========================
  {
    name: "Poe.com",
    category: "Multi-tools / Platforms",
    pricing: "freemium",
    url: "https://poe.com/",
    description:
      "Platform that hosts many chatbots and models in one interface.",
    tags: ["multi-model", "chat", "platform"],
  },
  {
    name: "Jan.ai",
    category: "Multi-tools / Platforms",
    pricing: "free",
    url: "https://jan.ai/",
    description: "Local-first multi-model AI app for chat, images and tools.",
    tags: ["local", "multi-tool", "desktop"],
  },
  {
    name: "FlowGPT",
    category: "Multi-tools / Platforms",
    pricing: "freemium",
    url: "https://flowgpt.com/",
    description: "Prompt and AI app marketplace with many use cases and bots.",
    tags: ["prompts", "community", "marketplace"],
  },
  {
    name: "Superhuman AI",
    category: "Multi-tools / Platforms",
    pricing: "paid",
    url: "https://superhuman.com/",
    description:
      "Email client with AI features for replies, triage and summaries.",
    tags: ["email", "productivity", "inbox"],
  },
  {
    name: "Perplexity (Multi-tool)",
    category: "Multi-tools / Platforms",
    pricing: "freemium",
    url: "https://www.perplexity.ai/",
    description:
      "AI search engine and assistant that works like a multi-tool for knowledge.",
    tags: ["search", "research", "assistant"],
  },
];
