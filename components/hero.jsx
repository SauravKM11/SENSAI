import Link from "next/link";
import { Button } from "./ui/button";
const HeroSection = () => {
  return <section className="w-full pt-36 md:pt-48 pb-10">
    <div>
        <div>
            <h1>
                Your AI Career Coah for
                <br />
                Professional Sucess
            </h1>
            <p>
                Advance your career with guidance, interview prep, and AI_powered tools for sucess.
            </p>
        </div>

        <div>
            <Link href="/dashboard">
                <Button size="lg" className="px-8">
                    Get Started
                </Button>
            </Link>
        </div>
    </div>
  </section>
};

export default HeroSection;
