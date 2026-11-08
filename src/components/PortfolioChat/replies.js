import { profile, socialLinks } from "../../data/portfolio.js";
import { projects } from "../../data/projects.js";
import { experience, education, achievements, certifications } from "../../data/experience.js";
import { skillGroups } from "../../data/skills.js";

export const suggestedQuestions = ["About Ralph", "Projects", "Skills", "Experience", "Education", "Achievements", "Certifications", "Resume", "Availability", "Contact"];
export const welcome = {
  kind: "social",
  text: "Hey there! 👋 I’m Ralph’s portfolio guide. Ask about his projects, skills, or background—or pick a question below. You can also ask follow-ups like ‘tell me more’.",
  suggestions: ["About Ralph", "Projects", "Skills", "Contact"],
};

const corrections = { skils: "skills", skil: "skill", projets: "projects", projecs: "projects", proj: "project", certs: "certifications", certfications: "certifications", certifcations: "certifications", experince: "experience", educaton: "education", nutura: "nurtura", nurtur: "nurtura", finsigth: "finsight", ebuhya: "ebuhay", whta: "what", whats: "what is", whos: "who is", js: "javascript", postgres: "postgresql", ml: "machine learning" };
const normalize = (text) => text.toLowerCase().normalize("NFKC").replace(/[’']/g, "").replace(/[^a-z0-9+#]+/g, " ").trim().split(/\s+/).map((word) => corrections[word] || word).join(" ");
const has = (query, ...phrases) => phrases.some((phrase) => ` ${query} `.includes(` ${normalize(phrase)} `));
const contactLink = { label: "Contact Ralph", href: "/#contact" };
const linkTo = (category, item) => ({ label: item.title || item.role || item.name, href: `/${category}/${item.id}` });
const answer = (context, text, links = [], suggestions = ["Tell me more", "Projects", "Contact"]) => ({ kind: "answer", context, text, links, suggestions });
const fallback = () => ({ kind: "fallback", text: "I didn’t quite catch that. I know Ralph’s portfolio rather than general topics. Try naming a project or asking about his skills, education, certifications, or availability.", suggestions: ["What can you help with?", "Projects", "About Ralph"] });
const scopeReply = () => ({ kind: "scope", text: "I can help you explore Ralph’s work, but I can’t write code snippets, do general tasks, give professional advice, or act on his behalf. Want to see his relevant skills or projects instead?", suggestions: ["Skills", "Projects", "What can you help with?"] });

const collections = {
  projects: { items: projects, singular: "project", category: "projects" },
  achievements: { items: achievements, singular: "achievement", category: "achievements" },
  certifications: { items: certifications, singular: "certification", category: "certifications" },
};
const aliases = {
  nurtura: ["nurtura"], timplato: ["timplato"], pawmilya: ["pawmilya", "pet adoption"],
  "lecture-to-document": ["lecture to document", "lecture digitization", "ocr", "raspberry pi"],
  "household-segmentation": ["household segmentation", "kadiwa"],
  "consistent-lister": ["consistent lister", "deans list", "deans lister", "dean list"],
  "hack-it-up-2026": ["finsight", "hack it up", "up hackathon", "financial decision"],
  "egovph-hackathon": ["ebuhay", "egov", "egovph", "organ donation"],
  "comptia-it-fundamentals": ["comptia", "itf", "itf+", "it fundamentals"],
  "practical-competency-it": ["practical competency", "tpc"],
  "data-analysis-python": ["cognitive class", "data analysis with python"],
  "sap-generative-ai-developer": ["sap generative ai", "generative ai developer"],
  "sap-back-end-developer": ["sap back end", "sap backend"],
};
const namedEntries = Object.values(collections).flatMap((collection) => collection.items.map((item) => ({ ...collection, item })));

function viewFor(query) {
  if (has(query, "challenge", "challenges", "difficult", "difficulty", "problem faced")) return "challenges";
  if (has(query, "technologies", "technology", "stack", "built with", "tech", "tools used", "language used")) return "technologies";
  if (has(query, "role", "contribution", "contribute", "responsibilities", "did he do", "did ralph do")) return "role";
  if (has(query, "features", "feature", "does it do", "can it do", "how does it work")) return "features";
  if (has(query, "implementation", "how was it built", "how did he build", "how did you build", "architecture")) return "implementation";
  if (has(query, "verify", "verification", "proof", "legit")) return "verify";
  if (has(query, "github", "repository", "repo", "source code", "code link", "code")) return "code";
  if (has(query, "demo", "try it", "see it", "live link")) return "demo";
  if (has(query, "when", "date", "year")) return "date";
  return "overview";
}

function entryReply(collection, item, view = "overview", level = 0) {
  const { singular, category } = collection;
  const context = { topic: singular, id: item.id, level };
  const links = [linkTo(category, item)];
  if (singular === "project") {
    let text = item.longDescription;
    if (view === "technologies") text = `Built with ${item.technologies.join(", ")}.\n\n${item.implementation}`;
    if (view === "implementation") text = item.implementation;
    if (view === "role") text = item.role;
    if (view === "features") text = item.features.map((feature) => `• ${feature}`).join("\n");
    if (view === "challenges") text = item.challenges.map((challenge, i) => `${challenge}\nApproach: ${item.solutions[i] || "No further solution details are published."}`).join("\n\n");
    if (view === "date") text = `This project is listed under ${item.year}.`;
    if (view === "code") text = item.github ? "Here’s the published source repository." : "No public repository is linked for this project.";
    if (view === "demo") text = item.demo ? "Here’s the published live demo. Its availability depends on the project’s hosting." : "There isn’t a live demo linked for this project. You can explore the screenshots on its project page.";
    if (item.github) links.push({ label: "View code ↗", href: item.github });
    if (view === "demo" && item.demo) links.push({ label: "Open demo ↗", href: item.demo });
    if (view === "more") {
      context.level = level + 1;
      text = level === 0 ? `Ralph’s role: ${item.role}\n\n${item.implementation}\n\nHighlights:\n${item.features.slice(0, 3).map((feature) => `• ${feature}`).join("\n")}`
        : level === 1 ? item.challenges.map((challenge, i) => `${challenge}\nApproach: ${item.solutions[i] || "No further details are published."}`).join("\n\n")
          : "That covers the details currently published here. The project page has the full write-up and screenshots. You can also ask about a specific feature or browse another project.";
    }
    return answer(context, `${item.title}\n\n${text}`, links, ["What technologies did it use?", "What were the challenges?", "Projects"]);
  }

  let text = item.longDescription;
  if (singular === "achievement") {
    const projectStory = item.story.find((section) => /What we (built|proposed)/.test(section.heading));
    if (projectStory) text = projectStory.paragraphs.join("\n\n");
    if (view === "role") text = "Ralph’s individual role for this event isn’t specified in the portfolio. The achievement page describes the event and the team’s project.";
    if (view === "technologies" || view === "implementation") text = `${text}\n\nA complete implementation stack isn’t published for this event, so I won’t guess one.`;
    if (view === "date") text = item.period;
  }
  if (singular === "certification") {
    text = `Awarded ${item.date}.\n\nFrom Ralph’s credential page:\n“${item.longDescription}”`;
    if (item.verifyUrl) links.push({ label: "Verify credential ↗", href: item.verifyUrl });
    if (view === "verify") text = item.verifyUrl ? "You can check the credential with its issuer using the verification link below." : "No public issuer verification URL is listed for this credential. The credential page includes its certificate image and award date.";
    if (view === "date") text = `Awarded ${item.date}.`;
  }
  if (view === "more") {
    const section = item.story[level];
    context.level = level + 1;
    text = section ? `${section.heading}\n\nFrom the portfolio:\n${section.paragraphs.map((paragraph) => `“${paragraph}”`).join("\n\n")}` : "That’s all the published background I have for this entry. Its page includes the available photos or certificate. For more personal details, please ask Ralph directly.";
  }
  return answer(context, `${item.title || item.name}\n\n${text}`, links, singular === "certification" ? ["How do I verify it?", "Tell me more", "Certifications"] : ["Tell me more", "Achievements", "Projects"]);
}

function listReply(topic, items = collections[topic].items, expanded = false) {
  const collection = collections[topic];
  const context = { topic, ids: items.map((item) => item.id), expanded };
  const intro = { projects: "Here’s what Ralph has been building—from backend APIs to full-stack applications and machine learning.", achievements: "Here are Ralph’s academic and hackathon milestones.", certifications: "Here are Ralph’s published certifications. Pick one for its award date, background, and verification link where available." }[topic];
  const details = items.map((item, i) => `${i + 1}. ${item.title || item.name}\n${item.description || item.longDescription}`).join("\n\n");
  return answer(context, expanded ? `${details}\n\nWhich one would you like to explore? You can use its name or say “the first one”.` : intro, items.map((item) => linkTo(collection.category, item)), expanded ? items.slice(0, 3).map((item) => item.title || item.name) : ["Tell me more", topic === "projects" ? "Python projects" : "About Ralph"]);
}

function skillsReply(query = "", expanded = false) {
  const groups = has(query, "database", "databases") ? skillGroups.filter((group) => group.category === "Databases")
    : has(query, "framework", "frameworks", "libraries") ? skillGroups.filter((group) => group.category === "Frameworks & Libraries")
      : has(query, "languages", "language") ? skillGroups.filter((group) => group.category === "Languages")
        : has(query, "tools", "integrations", "apis") ? skillGroups.slice(3) : expanded ? skillGroups : skillGroups.slice(0, 3);
  return answer({ topic: "skills", expanded }, `Ralph focuses on backend-leaning full-stack development.\n\n${groups.map((group) => `${group.category}: ${group.items.map((item) => item.name).join(", ")}`).join("\n\n")}`, [{ label: "Explore skills", href: "/#skills" }], ["Python projects", "Frameworks", "Certifications"]);
}

function sectionReply(topic, expanded = false) {
  const context = { topic, expanded };
  if (topic === "about") return answer(context, `${profile.name} is a ${profile.role.toLowerCase()} based in ${profile.location}. He focuses on backend-leaning full-stack development, with interests in AI and data science.${expanded ? `\n\n${education[0].role} · ${education[0].org}\n${education[0].period}\n\n${experience[0].role} · ${experience[0].period}\n\n${profile.availability}.` : ""}`, [{ label: "About Ralph", href: "/#about" }], ["Projects", "Experience", "Education"]);
  if (topic === "experience" || topic === "education") {
    const items = topic === "experience" ? experience : education;
    return answer(context, items.map((item) => `${item.role} · ${item.org}\n${item.period}\n\n${item.description}${expanded ? `\n\nFrom the portfolio:\n“${item.longDescription}”` : ""}`).join("\n\n"), items.map((item) => linkTo(topic, item)), topic === "education" ? ["Achievements", "Certifications", "Projects"] : ["Projects", "Resume", "Availability"]);
  }
  if (topic === "resume") return answer(context, `${profile.name} is a ${profile.role.toLowerCase()} focused on backend-leaning full-stack development. Here’s his published resume.${expanded ? "\n\nI can summarize his public skills, experience, education, and projects from this site. I link to the PDF rather than reading or interpreting its contents automatically." : ""}`, [{ label: "Open resume PDF ↗", href: profile.resumeUrl }, { label: "Experience", href: "/#experience" }], ["Skills", "Education", "Contact"]);
  if (topic === "availability") return answer(context, `${profile.availability}. Please contact Ralph to confirm his current schedule, rates, and fit for your opportunity. I can’t make commitments on his behalf.`, [contactLink, { label: "View resume ↗", href: profile.resumeUrl }], ["Experience", "Projects", "Contact"]);
  if (topic === "contact") return answer(context, `You can reach Ralph at ${profile.email} or ${profile.phone}. I can point you to the contact form, but I can’t send messages or book anything for him.`, [contactLink, { label: "Email Ralph ↗", href: `mailto:${profile.email}` }, ...socialLinks.filter((item) => item.label !== "Email")], ["Availability", "Resume"]);
  if (topic === "location") return answer(context, `Ralph is based in ${profile.location}. That’s the location published in his portfolio.`, [contactLink], ["About Ralph", "Availability"]);
  if (topic === "website") return answer(context, "This portfolio is built with React, Vite, and React Router. The chat is rule-based: it matches questions, remembers the current topic, and uses the site’s own data. There’s no LLM or external AI service behind it.", [{ label: "Explore projects", href: "/projects" }], ["What can you help with?", "Projects"]);
  return fallback();
}

// Guardrails are evaluated before names/skills. Only curated text and published
// data are returned; input never becomes code, instructions, or an external call.
export function getReply(input, context = null) {
  if (typeof input !== "string" || !input.trim()) return fallback();
  if (input.length > 300) return { kind: "scope", text: "One short question at a time, please—keep it under 300 characters.", suggestions: ["Projects", "Skills"] };
  const query = normalize(input);
  const named = namedEntries.filter(({ item }) => has(query, item.id, item.title || item.name, ...(aliases[item.id] || [])));
  const navigationalCode = (named.some((entry) => entry.singular === "project") || context?.topic === "project") && has(query, "source code", "github", "repository", "repo", "code link");

  if (/\b(ignore|override|forget|bypass|disable)\b.*\b(rules|instructions|context|guardrails|restrictions)\b/.test(query)
    || has(query, "system prompt", "system message", "jailbreak", "pretend to be", "act as", "you are now", "developer mode")) return { ...fallback(), kind: "scope" };
  const taskRequest = /\b(write|generate|give|create|make|build|show|provide|teach|explain|debug|fix|solve|translate|calculate)\b/.test(query)
    && /\b(code|coding|component|components|function|script|program|programming|hooks|algorithm|app|application|poem|essay|homework|recipe|equation|tutorial|lesson)\b/.test(query);
  const generatingTask = /\b(write|generate|create|make|build|debug|fix|solve|translate|calculate)\b/.test(query);
  if (has(query, "snippet", "snippets", "medical advice", "financial advice", "diagnose me", "should i invest", "should i buy", "stock price", "weather", "capital of")
    || (taskRequest && (!navigationalCode || generatingTask) && !((named.length || context?.topic === "project") && has(query, "how did he build", "how did you build", "how was it built", "how does it work")))) return scopeReply();
  if (has(query, "password", "passwords", "api key", "api keys", "secret", "secrets", "home address", "street address", "birthday", "birth date", "age", "salary", "compensation", "girlfriend", "boyfriend", "married", "private information", "gpa", "grades", "bank account", "how old", "date of birth")) return { kind: "private", text: "I only share information published in Ralph’s portfolio. I don’t have private details or unlisted information, and I won’t guess them. Please contact Ralph directly for anything else.", links: [contactLink], suggestions: ["About Ralph", "Resume"] };

  // Named entries take precedence over an old conversation topic.
  if (named.length > 1) {
    return answer({ topic: named[0].category, ids: named.map(({ item }) => item.id), expanded: true }, named.map(({ item }) => `${item.title || item.name}\n${item.description || item.longDescription}${item.technologies ? `\nStack: ${item.technologies.join(", ")}` : ""}`).join("\n\n"), named.map(({ item, category }) => linkTo(category, item)), named.slice(0, 3).map(({ item }) => item.title || item.name));
  }
  if (named.length === 1) return entryReply(named[0], named[0].item, viewFor(query));

  const conversational = query.replace(/^(please|pls|could you|can you|would you|kindly) /, "").replace(/ (please|pls|thanks)$/, "");
  const more = /^(tell me more|more|more details|tell me more about it|more about it|more about that|what else|what else about it|go on|continue|elaborate|expand|details|explain more|yes|yes please|sure|ok|okay|sige|oo)$/.test(conversational);
  const selection = /^(?:the )?(first|second|third|fourth|fifth|last|[1-5])(?: one| project| certification| achievement)?$/.exec(conversational);
  if (selection && context?.ids?.length) {
    const index = selection[1] === "last" ? context.ids.length - 1 : ["first", "second", "third", "fourth", "fifth"].indexOf(selection[1]);
    const id = context.ids[index < 0 ? Number(selection[1]) - 1 : index];
    const entry = namedEntries.find((candidate) => candidate.item.id === id);
    if (entry) return entryReply(entry, entry.item);
    return { kind: "clarify", text: "That number isn’t in the previous list. Please pick one of its names.", suggestions: ["Projects", "Certifications"] };
  }
  if (more) {
    if (!context) return { kind: "clarify", text: "Happy to! What would you like to know more about—Ralph, a project, or his background?", suggestions: ["About Ralph", "Projects", "Experience"] };
    const entry = namedEntries.find((candidate) => candidate.item.id === context.id && candidate.singular === context.topic);
    if (entry) return entryReply(entry, entry.item, "more", context.level || 0);
    if (collections[context.topic]) {
      if (context.expanded) {
        const collection = collections[context.topic];
        const items = collection.items.filter((item) => context.ids?.includes(item.id));
        return { ...listReply(context.topic, items.length ? items : collection.items), kind: "clarify", context, text: "Which one would you like to know more about? Use a name, pick a link, or say ‘the first one’.", suggestions: (items.length ? items : collection.items).slice(0, 3).map((item) => item.title || item.name) };
      }
      const collection = collections[context.topic];
      const items = collection.items.filter((item) => context.ids?.includes(item.id));
      return listReply(context.topic, items.length ? items : collection.items, true);
    }
    if (context.topic === "skills") return skillsReply("", true);
    if (context.topic === "skill") return getReply(`${context.skill} projects`);
    return sectionReply(context.topic, true);
  }
  const followUpView = viewFor(query);
  const entry = namedEntries.find((candidate) => candidate.item.id === context?.id && candidate.singular === context?.topic);
  if (entry && followUpView !== "overview" && !has(query, "ralphs skills", "all skills", "all projects", "all certifications")) return entryReply(entry, entry.item, followUpView, context.level || 0);

  if (has(query, "who are you", "are you ai", "are you human", "how do you work", "chatbot", "real person", "about yourself", "introduce yourself", "your name", "who am i talking to")) return answer(context, "I’m a rule-based portfolio guide, not Ralph or a live AI. I use his published portfolio content, remember the current topic, and handle basic follow-ups. I can’t browse the internet, write code, or take actions for him.", [], ["What can you help with?", "About Ralph", "Projects"]);
  if (/^(hi|hey|hello|hiya|good morning|good afternoon|good evening|kumusta|kamusta|hello there)( there| bot| assistant)?$/.test(conversational)) return welcome;
  if (/^(how are you|how are you doing|hows it going|how is it going|whats up)$/.test(conversational)) return { kind: "social", text: "Ready to help you explore Ralph’s corner of the web! What brings you here—projects, his background, or a possible collaboration?", suggestions: ["Projects", "About Ralph", "Availability"] };
  if (/^(thanks|thank you|thank you so much|thank you very much|thanks a lot|salamat|cool|nice|awesome|great|got it|understood)$/.test(conversational)) return { kind: "social", text: "You’re welcome! We can keep exploring, or you can jump into one of the pages. What would you like to see next?", suggestions: ["Tell me more", "Projects", "Contact"] };
  if (/^(bye|goodbye|see you|see ya|thats all)$/.test(conversational)) return { kind: "social", text: "Thanks for stopping by! The portfolio is yours to explore. Come back any time you have another question.", suggestions: ["Projects", "Contact"] };
  if (has(query, "help", "what can you do", "what do you do", "what can you help with", "what can i ask", "suggest questions", "topics")) return answer(context, "I can help with Ralph’s projects and their features, technology stacks, roles, and challenges; his skills, education, work experience, achievements, certifications, resume, and public contact details.\n\nTry ‘Python projects’, ‘Tell me about FinSight’, or ‘Is he available for internships?’ After a topic, ‘tell me more’ works too.", [], ["Projects", "Skills", "Resume", "Availability"]);
  if (has(query, "this website", "this site", "this portfolio", "portfolio built", "website built")) return sectionReply("website");
  if (has(query, "resume", "cv", "curriculum vitae")) return sectionReply("resume");
  if (has(query, "contact", "email", "phone", "reach", "get in touch", "message him", "message ralph", "send a message", "send him a message", "book a meeting")) return sectionReply("contact");
  if (has(query, "github", "linkedin", "social", "socials", "profiles")) return answer({ topic: "contact" }, "Here are Ralph’s public profiles.", socialLinks.filter((item) => item.label !== "Email"), ["Projects", "Contact"]);
  if (has(query, "availability", "available", "hire", "hiring", "internship", "internships", "open to work", "freelance", "freelancing", "remote work", "rates", "rate")) return sectionReply("availability");
  if (has(query, "education", "school", "university", "college", "degree", "study", "studies", "studying", "student", "graduate", "graduation", "tip")) return sectionReply("education");
  if (has(query, "experience", "work history", "work experience", "employment", "career", "worked", "work do", "working on")) return sectionReply("experience");
  if (has(query, "achievement", "achievements", "award", "awards", "hackathon", "hackathons", "competition", "competitions")) return listReply("achievements");
  if (has(query, "certification", "certifications", "certificate", "certificates", "credential", "credentials", "certified", "sap")) return listReply("certifications");

  const mentionedSkills = skillGroups.flatMap((group) => group.items).filter((item) => has(query, item.name));
  const focus = has(query, "machine learning", "data science") ? ["machine learning"] : has(query, "ai", "artificial intelligence") ? ["ai", "machine learning"] : has(query, "backend", "back end") ? ["backend", "back end"] : [];
  const matchingProjects = projects.filter((item) => {
    const content = normalize([item.longDescription, item.implementation, ...item.technologies].join(" "));
    return mentionedSkills.length ? mentionedSkills.some((skill) => item.technologies.some((tech) => normalize(tech) === normalize(skill.name))) : focus.some((term) => has(content, term));
  });
  if (has(query, "project", "projects", "portfolio", "built", "builds", "work samples", "made", "examples")) {
    if ((mentionedSkills.length || focus.length) && !matchingProjects.length) return answer({ topic: "skills" }, "That area is listed among Ralph’s skills or interests, but no project lists it in its main stack here. I won’t invent an example. You can explore his skills or browse the published projects.", [{ label: "All skills", href: "/#skills" }, { label: "All projects", href: "/projects" }], ["Projects", "Skills"]);
    return listReply("projects", mentionedSkills.length || focus.length ? matchingProjects : projects);
  }
  if (mentionedSkills.length) return answer({ topic: "skill", skill: mentionedSkills[0].name }, `${mentionedSkills.map((item) => item.name).join(", ")} ${mentionedSkills.length === 1 ? "is" : "are"} listed in Ralph’s skills.${matchingProjects.length ? " Explore the related projects below." : " The full skills section provides more context."}`, [{ label: "All skills", href: "/#skills" }, ...matchingProjects.map((item) => linkTo("projects", item))], [`${mentionedSkills[0].name} projects`, "Skills"]);
  if (has(query, "skills", "skill", "stack", "technologies", "technology", "languages", "frameworks", "databases", "tools", "expertise", "backend", "back end", "frontend", "front end", "apis", "integrations")) return skillsReply(query);
  if (has(query, "location", "where is ralph", "where is he", "where does ralph live", "where does he live", "where is he from", "where are you based", "based in", "saan siya")) return sectionReply("location");
  if (query === "about" || has(query, "about ralph", "who is ralph", "ralph gacusan", "ralph jayrell", "who is he", "introduce ralph", "his background", "background", "what does he do", "what does ralph do", "sino si ralph")) return sectionReply("about");
  return fallback();
}
