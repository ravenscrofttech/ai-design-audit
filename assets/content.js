/*
  AI Design Audit — content
  Edit this file to change wording, dimensions, or examples. No build step needed.

  Sources
  - Explorer / Evolver / Trailblazer: Ian Symmonds, "three paths forward for schools and AI adoption"
    https://iansymmonds.org/blog/what-worries-me-the-most-about-the-future-of-education-and-ai/
  - Four options for educators: Ravenscroft "State of AI 2025-26" ("AI is a design challenge, not a tech challenge")
  - Five Pillars, grade-band examples: Ravenscroft PreK–12 AI Literacy Scope and Sequence 26–27 (adapted)
  - Backward design stages, "think big, start small, go for an early win": Jay McTighe, Schooling by Design
  - Research notes: drawn from Louis Tullo's EDUC 858 and EDUC 893 papers (UNC Chapel Hill, 2026). Verify citations before external use.
*/

window.AUDIT = {
  // Step 1 — the four options (applied to real assignments)
  options: [
    {
      id: "impossible",
      name: "Make AI Use Impossible",
      phrase: "make AI use impossible",
      short: "Impossible",
      desc: "In-class, device-free or supervised work, so AI cannot take part."
    },
    {
      id: "redesign",
      name: "Redesign So AI Won't Help Much",
      phrase: "redesign so AI won't help much",
      short: "Redesigned",
      desc: "Change the task to forms AI does poorly: oral defense, personal experience, local data, visible process."
    },
    {
      id: "boundaries",
      name: "Allow AI Within Boundaries",
      phrase: "allow AI within boundaries",
      short: "Bounded",
      desc: "Students may use AI at defined moments, at a stated level, and say how they used it."
    },
    {
      id: "open",
      name: "Allow Open AI Use",
      phrase: "allow open AI use",
      short: "Open",
      desc: "No limit is set, whether by policy or by silence."
    }
  ],

  // Step 2 — whole-school posture. Levels: 0 not started, 1 Explorer, 2 Evolver, 3 Trailblazer
  levels: [
    { id: 0, name: "Not started" },
    { id: 1, name: "Explorer", gloss: "Just beginning to ask the right questions: what is AI, and where does it fit?" },
    { id: 2, name: "Evolver", gloss: "Actively experimenting and integrating AI into curriculum and operations." },
    { id: 3, name: "Trailblazer", gloss: "Reimagining the purpose and process of school in light of what AI makes possible." }
  ],

  dimensions: [
    {
      id: "vision",
      name: "Shared Vision",
      question: "Has the school said what it believes about AI and learning, and named the human capacities it wants to build?",
      note: "Teachers' readiness tracks their school's stage of AI planning, not just their own skill (Kim, 2025).",
      d: [
        "Individual views; AI is discussed mainly as tools and rules.",
        "A belief statement exists, and a framework of durable capacities, like the Five Pillars, is drafted or adopted.",
        "The vision sits in the strategic plan, decisions refer to it, and faculty, students and families can say it in their own words."
      ]
    },
    {
      id: "sequence",
      name: "PreK–12 Progression",
      question: "Do skills build deliberately from the youngest grades to graduation?",
      note: "A shared curriculum map is what lets leadership spread beyond a few champions (Dexter, 2011).",
      d: [
        "AI shows up in scattered lessons, mostly in older grades.",
        "A scope and sequence maps when skills are introduced and developed.",
        "Departments have mapped their courses to the progression, and teachers know which skills are theirs."
      ]
    },
    {
      id: "assessment",
      name: "Assessment Design",
      question: "Have teachers redesigned work for a world where AI can produce answers?",
      note: "AI-text detectors are unreliable (Weber-Wulff et al., 2023), so detection can't carry the load.",
      d: [
        "Assignments are mostly unchanged; detection and prohibition carry the load.",
        "Some teachers have audited and redesigned key assessments.",
        "Each major task names its AI option on purpose, and departments review those choices together."
      ]
    },
    {
      id: "guidance",
      name: "Student Clarity",
      question: "Could most students tell you what AI use is allowed on the assignment in front of them?",
      note: "Only 19% of U.S. students say teachers guide them on using AI for coursework (Doss et al., 2025).",
      d: [
        "Expectations vary by teacher and are often unstated.",
        "A use scale and disclosure practice exist, but students report mixed clarity.",
        "Age-appropriate scales run in every division, and students can explain what's allowed and why."
      ]
    },
    {
      id: "faculty",
      name: "Faculty Learning",
      question: "Is professional learning about AI sustained and tied to teachers' own courses?",
      note: "Effective AI professional learning is sustained, collaborative and experimental, not one-time (Marzano, 2026).",
      d: [
        "Occasional all-school sessions; learning depends on early adopters.",
        "A planned sequence with practice time, and a place to share classroom examples.",
        "Job-embedded cycles: teachers try a change, look at student work with colleagues, and adjust."
      ]
    },
    {
      id: "translation",
      name: "Classroom Translation",
      question: "Has what teachers learned shown up in what students actually do?",
      note: "Knowledge and access aren't enough; beliefs and culture decide whether practice changes (Ertmer & Ottenbreit-Leftwich, 2010).",
      d: [
        "Teachers have attended training, but student-facing work looks the same.",
        "Pockets of teachers have built or redesigned student-facing AI activities.",
        "Most departments have tested changes, and student work shows the capacities you named."
      ]
    },
    {
      id: "leadership",
      name: "Who Leads the Work",
      question: "Is leadership for AI spread to the people closest to classrooms?",
      note: "Middle leaders such as department chairs are well placed to lead instructional change (Harris et al., 2019).",
      d: [
        "One office or a few champions carry it.",
        "A cross-divisional design team sets direction and standards.",
        "Department chairs and grade-level leads own the work in their teams, with coaching."
      ]
    },
    {
      id: "voice",
      name: "Student and Family Voice",
      question: "Are students and families part of the design, not just the audience?",
      note: "Students already use AI widely; asking them where they're unsure shows you where to start.",
      d: [
        "Families hear about AI mainly through policy updates.",
        "Parent education is under way; students give feedback on some decisions.",
        "Students sit on design teams, and families understand and can explain the approach."
      ]
    },
    {
      id: "governance",
      name: "Policy and Tools",
      question: "Are policy, approved tools and data privacy settled and current?",
      note: "AI that takes actions raises new risks, such as prompt injection, that chatbot-era policies didn't anticipate (OWASP).",
      d: [
        "Policy is reactive or absent; tool use is unmanaged.",
        "Employee policy and an approved tools list exist and are reviewed.",
        "Governance anticipates new capability, such as AI that acts on its own, and is reviewed on a set cycle."
      ]
    },
    {
      id: "evidence",
      name: "Evidence of Impact",
      question: "Would you know if this work were succeeding?",
      note: "Teachers' beliefs tend to change after they see evidence of improved student learning (Guskey, 2002).",
      d: [
        "Success is judged by anecdote or by training attendance.",
        "Indicators of success are named, and some practice data is tracked.",
        "Student work and practice data are reviewed in a regular cycle, and the results change what you do."
      ]
    }
  ],

  // Step 3 — pillar × grade-band coverage
  bands: ["PreK–2", "3–5", "6–8", "9–12"],

  coverage: [
    { id: "strong", name: "Strength" },
    { id: "emerging", name: "Emerging" },
    { id: "gap", name: "Gap" }
  ],

  pillars: [
    {
      id: "inquiry",
      name: "Inquiry & Framing",
      def: "Knowing how to ask, not just what to ask, and knowing when AI is the right tool and when it isn't.",
      ex: [
        "Students dictate a question to an AI tool with the teacher as scribe, then discuss: was that a clear question? How could we make it better?",
        "Students compare what three differently worded prompts produce and decide what made one better than another.",
        "Students keep a prompt journal during a research unit: the first prompt, what they tried when it failed, and why the final one worked.",
        "Students design a multi-source inquiry plan that uses AI at deliberate moments alongside primary sources and expert interviews."
      ]
    },
    {
      id: "discernment",
      name: "Critical Discernment",
      def: "Interrogating AI output the way a skilled researcher interrogates any source. Verification is the default, not the exception.",
      ex: [
        "Good detectives: after a read-aloud, students compare an AI version of the same topic and find one thing they want to check.",
        "Students ask AI about something they know well, such as their own school, and list what it got right, missed or got wrong.",
        "Students fact-check an AI news summary against primary sources and discuss what it means that the AI was confident and wrong.",
        "Students analyze AI output on a contested topic for whose perspectives are foregrounded, which are missing, and why."
      ]
    },
    {
      id: "synthesis",
      name: "Creative Synthesis",
      def: "Going beyond the competent first draft, so the final work carries genuine thinking and a personal voice.",
      ex: [
        "AI offers three story ideas; each student picks one and adds something the AI didn't think of. That's the part only you could write.",
        "Students annotate an AI paragraph: keep, cross out what doesn't sound like them, underline what to check, then rewrite it.",
        "A synthesis portfolio shows prompts, outputs, edits and a reflection on what the work owes to AI and what it owes to the student.",
        "A process document records AI drafts, decisions about what was kept or rejected, and why. It counts toward the grade."
      ]
    },
    {
      id: "ethics",
      name: "Ethical Agency",
      def: "Being honest about AI's role in your work, and asking who benefits, who is harmed and who is left out.",
      ex: [
        "The teacher models: I used an AI tool to help make this. Here's what it did, and here's what I added. Students practice the same words.",
        "Students write an AI use label for a project, like an ingredient list, and discuss why a reader would want to know.",
        "Students research a case of AI harm and analyze both the harm and the conditions that allowed it.",
        "Students write a personal AI ethics statement and revise it across their Upper School years."
      ]
    },
    {
      id: "metacognition",
      name: "Metacognition",
      def: "Noticing whether AI is helping you think or doing the thinking for you, and adjusting.",
      ex: [
        "After any AI activity: what did the AI help with? What did you do that the AI couldn't?",
        "A short AI learning log: which tasks used AI, whether it helped me learn, and one thing to try differently.",
        "Before a project, students predict how they will use AI; afterward they judge whether it worked as planned.",
        "Seminar discussion, revisited over the year: has AI made you a better or worse thinker? What's your evidence?"
      ]
    }
  ],

  // Step 4 — predictable concerns (adapted from McTighe's "Yes, but…")
  concerns: [
    { text: "Students will just use it to cheat.", note: "Self-reported cheating stayed relatively stable after ChatGPT (Lee et al., 2024), and detectors are unreliable (Weber-Wulff et al., 2023). Clear expectations do more than policing." },
    { text: "We're expected to cover standards, AP or IB content. There's no room.", note: "Start with work students already do: tag one existing assignment to a pillar rather than adding a unit." },
    { text: "This takes too much time, and we already have too much content.", note: "Think big, start small. One small modification, tested and reviewed with colleagues, is enough to start." },
    { text: "I know my subject, but I don't know how to teach this.", note: "Coaching from a colleague works: across 60 causal studies, it improved instruction and achievement (Kraft et al., 2018)." },
    { text: "Students don't have the skills for this kind of work yet.", note: "That's what a PreK–12 progression is for: introduce early, develop over years, apply by graduation." },
    { text: "What will families and colleges say?", note: "Families are already seeing AI-first school models. A clear, evidence-based approach is easier to explain than silence." },
    { text: "This is the latest new thing. It'll be gone in two years.", note: "AI isn't an initiative a school can wait out. Tie the work to the mission and strategic plan so it outlasts any one tool." }
  ]

};
