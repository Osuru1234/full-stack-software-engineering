
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const augustine: CohortMember = {
  name: "Augustine Osuru Elia",
  location: "Kakuma, Kenya",
  goals: [
    "Master TypeScript and JavaScript",
    "Build full-stack web applications",
    "Learn frontend and backend development",
    "Develop secure and scalable software",
    "Become a professional full-stack software engineer",
  ],
  githubUrl: "https://github.com/Osuru1234",
};

function introduce(member: CohortMember): string {
  return `${member.name} is joining the Full Stack Software Engineering cohort from ${member.location}, aiming to ${member.goals.join(", ")}. GitHub: ${member.githubUrl ?? "Not provided"}.`;
}

console.log(introduce(augustine));
