
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const martin: CohortMember = {
  name: "Martin Mulekya",
  location: "Kenya",
  goals: [
    "Master TypeScript and JavaScript",
    "Build full-stack web applications",
    "Learn frontend and backend development",
    "Develop secure and scalable software",
    "Become a professional full-stack software engineer",
  ],
  githubUrl: "https://github.com/mmulekya",
};

function introduce(member: CohortMember): string {
  return `${member.name} is joining the Full Stack Software Engineering cohort from ${member.location}, aiming to ${member.goals.join(", ")}. GitHub: ${member.githubUrl ?? "Not provided"}.`;
}

console.log(introduce(martin));
