 
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const  CohortMember = {
  name: "Augustine Osuru Elia",
  location: "Kakuma, Turkana County, Kenya",
  goals: [
    "Become a professional full-stack software engineer",
    "Master JavaScript and TypeScript",
    "Build real web applications",
    "Get an international remote developer job"
  ],
  githubUrl: "https://github.com/Osuru1234",
};

function introduce(member: CohortMember): string {
  const goalList = member.goals.join(" and ");
  return `I'm ${member.name} from ${member.location}, and I want to ${goalList}.`;
}

console.log(introduce(CohortMember));
