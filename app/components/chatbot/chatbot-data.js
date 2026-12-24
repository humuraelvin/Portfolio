import { projectsData } from "@/utils/data/projects-data";

/** Builds the chatbot's project knowledge from the real portfolio data. */
function projectsSummary() {
  const lines = projectsData.map((p, i) => {
    const links = [
      p.live && `live: ${p.live}`,
      p.playstore && `Google Play: ${p.playstore}`,
      p.appstore && `App Store: ${p.appstore}`,
      p.extension && `VS Code Marketplace: ${p.extension}`,
      p.code && `code: ${p.code}`,
    ]
      .filter(Boolean)
      .join(", ");
    return `${i + 1}. ${p.name} (${p.year}) - ${p.tagline}. ${p.description} Built with ${p.tools.join(", ")}. ${links}`;
  });
  return `Elvin has built ${projectsData.length} projects, all listed in the Projects section with live demos and source code:\n\n${lines.join(
    "\n\n"
  )}\n\nHighlights: Halo (an AI child digital safety platform, launched December 15, 2026) and Talentix (a creator platform published on Google Play and the App Store).`;
}

export const personalInfo = {
  about: `Elvin Humura is a passionate full-stack developer with expertise in web development, cybersecurity, and AI technologies. 

He combines technical excellence with creative problem-solving to build innovative solutions that address real-world challenges. With a strong foundation in computer science and continuous learning, Elvin stays at the forefront of technology trends.

Elvin is known for his attention to detail, clean code practices, and ability to translate complex requirements into elegant solutions. He's particularly passionate about creating responsive, accessible, and user-friendly applications.`,
  skills: `Elvin is skilled in multiple technologies including:

- Frontend: React, Next.js, TypeScript, JavaScript, HTML, CSS, TailwindCSS
- Backend: Node.js, Python, Django, Spring Boot, PHP
- Databases: MongoDB, MySQL, PostgreSQL
- DevOps: Docker, Git, Linux
- AI/ML: TensorFlow, OpenCV
- Design: Figma, Photoshop, Canva

He's particularly strong in full-stack web development and cybersecurity.`,

  projects: projectsSummary(),

  hobbies: `Outside of coding, Elvin has several passions that keep him balanced and inspired:

- Football (Soccer) - Both watching and playing. He plays as a midfielder in local weekend matches and follows international tournaments closely. His technical understanding of the game enhances his appreciation for strategic plays and team dynamics. He particularly enjoys analyzing different tactical approaches in matches between top European clubs.

- Hiking - Elvin is an avid hiker who loves exploring nature trails and mountains. He finds that disconnecting from technology and immersing himself in nature helps clear his mind and spark creativity. He's completed several challenging trails and hopes to tackle famous routes like the Appalachian Trail sections in the future. His hiking adventures have taken him to various national parks and scenic locations.

- Reading - He's an enthusiastic reader with diverse interests. On the technical side, he enjoys books on software architecture, AI advancements, and cybersecurity. For leisure reading, he gravitates toward science fiction (particularly works by Isaac Asimov and Ted Chiang), philosophical novels, and biographies of innovative thinkers. He believes that reading widely contributes to his problem-solving abilities as a developer.

- Gaming - Strategy and RPG games are his favorites, as they challenge his tactical thinking and storytelling appreciation. He enjoys titles like The Witcher series, Civilization, and indie games with innovative mechanics. He occasionally participates in gaming communities and discussions about game design principles.

- Learning New Technologies - Beyond professional requirements, Elvin has a genuine passion for exploring emerging technologies. He dedicates time each week to learning about new programming languages, frameworks, or concepts through online courses, documentation, and building small experimental projects. This continuous learning approach keeps his skills fresh and his perspective innovative.

- Photography - A more recent interest, Elvin has been exploring digital photography, particularly landscape and urban photography. He enjoys capturing the interplay of light, architecture, and natural elements, often combining his hiking trips with photography opportunities.

These diverse interests contribute to Elvin's well-rounded perspective and often inspire creative approaches to his technical work.`,

  favoriteClubs: `Elvin is a passionate football fan with a deep love for the beautiful game! His favorite clubs are:

- FC Barcelona - He's been a devoted supporter since childhood, admiring their tiki-taka style of play and the legacy of players like Messi, Xavi, and Iniesta. The club's philosophy of "més que un club" (more than a club) resonates with his values.

- Arsenal FC - His favorite team in the Premier League, appreciating their attacking football philosophy under Arsène Wenger and their current evolution. He particularly admires their youth development approach and technical playing style.

Elvin rarely misses a match from either team and enjoys analyzing tactics, player performances, and transfer strategies. He's particularly knowledgeable about the history of both clubs and can discuss legendary matches and players in detail. During major tournaments like El Clásico or North London derbies, you'll definitely find him watching with full concentration!

Beyond just watching, he occasionally plays football himself on weekends, trying to incorporate some of the techniques and movements he observes from his favorite players.`,

  education: `Elvin's education:

- Rwanda Coding Academy (2023 - 2026): Software Programming & Embedded Systems. An advanced-level programme focused on software engineering, embedded systems, cybersecurity and real-world project execution.
- Ecole des Sciences Byimana (2020 - 2023): Ordinary Level studies with a science and mathematics focus.
- Wisdom Primary School (2014 - 2019): Primary education.

Certifications and participations include the AIMS Rwanda IMO 2024 selection, the 2024 RCA Project-Execution Hackathon, the ThinkCyber Cyberium certificate (Python, Linux, penetration testing and network research), the International Youth Math Challenge and the Wavumbuzi Entrepreneurship Challenge.`,

  experience: `Elvin's professional experience:

- Android / iOS Developer at StrongMinds Limited (2025 - 2026): built and maintained the mobile apps that support mental-health programmes, used daily by field teams on Android and iOS.
- Mobile & Full-Stack Developer at Echo Solutions Ltd (Sep 2025 - 2026): shipped client-facing mobile and web products end to end, including the Talentix content platform published on Google Play.
- Backend Developer Intern at MINISANTE, the Rwanda Ministry of Health (Feb 2025 - Jun 2025): developed and maintained backend services in Java, Python and Node.js with clean API design.

He is not currently employed and is open to new Android, iOS and full-stack opportunities. Across these roles he has worked with Flutter, React, Next.js, Spring Boot, Node.js and PostgreSQL.`,

  contact: `You can reach out to Elvin through multiple channels:

- Email: elvinhumura@gmail.com (preferred for professional inquiries and collaboration opportunities)
- Contact Form: The dedicated contact form on this website ensures your message reaches him directly with proper formatting and details
- LinkedIn: Connect professionally through LinkedIn for networking and career discussions (link available in the footer)
- GitHub: Follow his code repositories and contributions on GitHub (link available in the footer)
- Twitter: For more casual conversations and tech discussions (link available in the footer)

Elvin is particularly interested in:
- Project collaborations in web development, cybersecurity, and AI
- Consulting opportunities related to his areas of expertise
- Speaking engagements for tech conferences and workshops
- Mentoring relationships with aspiring developers
- Networking with other professionals in the tech industry

He typically responds to messages within 24-48 hours during weekdays.`,

  personal: `Some personal facts about Elvin:

- Originally from Rwanda, he has a multicultural perspective that influences his approach to problem-solving and communication
- He speaks multiple languages including English, French, and Kinyarwanda
- His interest in technology began at an early age when he first disassembled and reassembled a computer at 12 years old
- He's an advocate for diversity and inclusion in tech and occasionally volunteers with organizations that promote coding education for underrepresented groups
- His workspace features a custom-built PC that he assembled himself, a mechanical keyboard, and a dual-monitor setup
- He follows a morning routine that includes meditation and planning before diving into code
- His favorite programming-related quote is "Simplicity is prerequisite for reliability" by Edsger W. Dijkstra
- When not coding or enjoying his hobbies, he loves trying different cuisines and considers himself something of a coffee enthusiast
- He has a minimalist approach to both design and life in general, believing that less is often more
- His long-term goal is to eventually launch a tech startup focused on educational technology`
};
