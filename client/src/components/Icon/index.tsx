import GithubIcon from "./GithubIcon";
import LinkedinIcon from "./LinkedinIcon";
import ResumeIcon from "./ResumeIcon";
import XIcon from "./XIcon";

const Icon = ({
  name,
  color = "black",
  className,
}: Readonly<{ name: string; color?: string; className?: string }>) => {
  const icons = ["github", "x", "linkedin", "resume"];
  const found = icons.includes(name);

  if (found) {
    if (name.toLowerCase() === "github")
      return <GithubIcon color={color} className={className} />;
    if (name.toLowerCase() === "x")
      return <XIcon color={color} className={className} />;
    if (name.toLowerCase() === "linkedin")
      return <LinkedinIcon color={color} className={className} />;
    if (name.toLowerCase() === "resume")
      return <ResumeIcon color={color} className={className} />;
  } else {
    return <div>NOT FOUND!</div>;
  }
};

export default Icon;
