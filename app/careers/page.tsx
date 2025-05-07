import Image from "next/image";
import Link from "next/link";
import JobCareer from "./JobCareers";
import Competitive from "@/public/careers/Competitive Base Salary.svg";
import Flexible from "@/public/careers/Flexible Working Hours.svg";
import Remote from "@/public/careers/Remote Work.svg";
import Training from "@/public/careers/Trainings & Certifications.svg";
import Health from "@/public/careers/Health.svg";
import Loyalty from "@/public/careers/Loyalty Rewards.svg";
import careers from "@/public/careers/careers.png";
import Cover from "@/app/components/ui/Cover";
export default function Page() {
  const benefits = [
    {
      title: "Promising Base Salary",
      description:
        "We acknowledge that exceptional performance warrants exceptional compensation. That's why we provide a salary compensation that is exceedingly competitive and is indicative of your abilities.",
      icon: Competitive,
    },
    {
      title: "Flexible Working Hours",
      description:
        "With flexible working hours, you can manage your professional and personal responsibilities with ease.",
      icon: Flexible,
    },
    {
      title: "Remote Work",
      description:
        "Stay put; you're an integral cog in the wheel. With our remote work alternatives, you can choose the location that incites you the most.",
      icon: Remote,
    },
    {
      title: "Trainings & Certifications",
      description:
        "We are just as dynamic as technology and innovation, which are constantly evolving. We are dedicated to supporting your career growth at all times.",
      icon: Training,
    },
    {
      title: "Health Insurance",
      description:
        "We prioritize your well-being above all else. You and your loved ones can get the coverage you need with our all-inclusive health insurance policies.",
      icon: Health,
    },
    {
      title: "Loyalty Rewards",
      description:
        "As a token of our gratitude for your dedication to Axiom and the significant role you play in our continued success, we are pleased to provide loyalty amenities.",
      icon: Loyalty,
    },
  ];
  return (
    <>
      {/* Hero Section */}
      <Cover
        coverImage="/about/cover.png"
        title="Careers"
        subTitle="Take Your Career to the Next Level by Collaborating with Industry Elite"
        shortDescription="Our mission is to assist you in reaching your objectives, refining your abilities, and attaining
your maximum potential."
      />

      {/* Starting Content */}
      <div className=" text-center mt-[60px] xl:mt-[100px]">
        <h3 className="text-2xl font-semibold md:font-normal md:text-4xl lg:text-6xl text-[#1E1E1E] px-2">
          Be Part of a Team That Thrives On Their Work
        </h3>
        <p className="Text-[#454545] text-lg mt-[20px] mb-[50px] max-w-4xl mx-auto px-4">
          Passion drives everything we do here at Axiom. Our passion for our
          work shines through as a team of creatives, inventors, and dreamers.
          Creativity flourishes, varied viewpoints are appreciated, and
          motivation propels us ahead in this collaborative environment.
        </p>
        <Link
          href="#opportunities"
          className="bg-[var(--Blue-Color)] text-lg text-white font-medium py-5 px-6 rounded-md hover:bg-[#011633] transition-colors duration-300"
        >
          Explore Opportunities
        </Link>
      </div>

      {/* Pictures */}
      <div className="mt-[60px] lg:mt-[120px] ">
        {/* <Image src="https://res.cloudinary.com/ddmanxpsb/image/upload/v1730967494/Frame_34714_1_vopxqv.png" alt="" width={2400} height={1200} className="mx-auto" ></Image> */}
        <Image
          src={careers}
          alt=""
          width={2400}
          height={1200}
          className="mx-auto"
          style={{ width: "auto", height: "auto" }}
          unoptimized={true}
        ></Image>
      </div>
      {/* Offering */}
      <section className="py-16 px-4">
        <div className="custom-container mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-[44px] font-semibold text-center mb-12">
            Axiom: A Great Place to Grow
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-[20px] border border-[#E7EAF2] hover:shadow-2xl duration-200 transition-shadow"
              >
                <div className="flex gap-4 flex-col lg:flex-row text-center lg:text-start">
                  <div className="flex-shrink-0 lg:w-[70px] h-[70px] flex justify-center items-center">
                    <Image
                      src={benefit.icon}
                      alt={benefit.title}
                      className=""
                      style={{ width: "auto", height: "auto" }}/>
                  </div>
                  <div>
                    <h3 className="text-2xl text-[#1C2539] font-semibold mb-5">
                      {benefit.title}
                    </h3>
                    <p className="text-[#304874] text-lg">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Careeers */}
      <div id="opportunities">
        <JobCareer />
      </div>
    </>
  );
}
