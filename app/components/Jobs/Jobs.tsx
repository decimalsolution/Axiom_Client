import { MapPin, Clock } from "lucide-react";
import RightArrow from "@/public/RightArrow.svg";
import Link from "next/link";
import Image from "next/image";

import { backendUrl } from "@/app/constants/constants";

interface Job {
  title: string;
  type: string;
  jobApplicationDeadline: string;
  minimumExperience: string;
  experience: string;
  location: string;
  description: string;
  _id: string;
}

const Jobs = async () => {
  let jobs: Job[] | null = null;
  try {
    const response = await fetch(`${backendUrl}/api/v1/jobs`, {
      next: {
        revalidate: 60 * 5,
      },
    });
    if (!response.ok) {
      console.error("Failed to fetch jobs data:", response.statusText);
    }

    const data = await response.json();
    jobs = data.data;
  } catch (error) {
    console.log("Error fetching jobs data:", error);
  }
  return (
    <>
      <section className="py-12 lg:pt-5 bg-[#EDF3FF] rounded-3xl ">
        <div className="relative">
          {/* <img
            src="https://res.cloudinary.com/ddmanxpsb/image/upload/v1730727057/Vector_2_kn8ozn.png"
            alt=""
            className="absolute left-0"
          /> */}

          {/* <Image
            src="https://res.cloudinary.com/ddmanxpsb/image/upload/v1730727057/Vector_2_kn8ozn.png"
            alt=""
            className="absolute left-0"
            height={100}
            width={100}
          /> */}

          {/* <img
            src="https://res.cloudinary.com/ddmanxpsb/image/upload/v1730727056/Vector_3_tepnz4.png"
            alt=""
            className="absolute right-0"
          /> */}

          {/* <Image
            src="https://res.cloudinary.com/ddmanxpsb/image/upload/v1730727056/Vector_3_tepnz4.png"
            alt=""
            width={100} // Adjust to the actual size
            height={100}
            className="absolute right-0"
          /> */}
        </div>

        <div className="flex justify-between relative">
          <Image
            src="/about/job-left-image.png"
            alt=""
            width={200}
            height={200}
            style={{ width: "auto", height: "auto" }}
          />
          <Image
            src="/about/job-right-image.png"
            alt=""
            width={200}
            height={200}
            style={{ width: "auto", height: "auto" }}
          />
        </div>

        <h3 className="text-2xl md:text-3xl lg:text-[40px] font-semibold text-[#000915] text-center">
          This Could be Your Job
        </h3>
        <p className="text-lg text-[#000915] text-center max-w-[946px] mx-auto mt-3 px-4 md:px-0">
          Building strong teams goes beyond hiring talented individuals. We
          believe in fostering a culture where everyone feels heard, supported,
          and empowered to do their best, most innovative work.
        </p>

        {/* web view for jobs section */}
        <div className=" lg:px-[124px] mt-14 divide-y-[1px] hidden lg:inline-block items-center w-full justify-center">
          {/* div className=" lg:px-[124px] mt-14 divide-y-[1px] border-2"> */}
          {jobs ? (
            jobs.map((job, index) => (
              <div
                key={index}
                className=" hover:bg-white transition-colors duration-100 px-6 py-8"
              >
                {/* grid grid-cols-1 lg:grid-cols-3 */}
                {/* flex justify-between gap-6 lg:gap-8 flex-wrap */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 ">
                  {/* Job Title */}
                  <h3 className="text-2xl font-semibold text-[#000915] order-1 ">
                    {job.title}
                  </h3>

                  {/* Location and Job Type */}
                  <div
                    className=" order-3 col-span-2 md:col-span-1  flex flex-row items-center gap-4 xl:gap-8  
                  mx-auto text-[#000915]"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-[#000915]" />
                      <span className="text-lg font-semibold">
                        {job.location}
                      </span>
                    </div>
                    <div className=" flex items-center gap-2">
                      <Clock className="w-5 h-5 text-[#000915]" />
                      <span className="text-lg font-semibold">{job.type}</span>
                    </div>
                  </div>

                  {/* Apply Now Button */}
                  <Link
                    href={`/careers/${job._id}`}
                    className=" order-2 md:order-3 flex items-center gap-1 text-[var(--Blue-Color)] font-semibold text-lg underline underline-offset-4 hover:text-blue-600 transition-colors justify-self-end"
                  >
                    Apply Now
                    <Image
                      src={RightArrow}
                      alt="Right Arrow"
                      className="w-4 h-4"
                      style={{ width: "auto", height: "auto" }}
                    ></Image>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="">No Job Available Right now</p>
          )}
        </div>

        {/* mob view for jobs section */}
        <div className="mt-14 w-full lg:hidden">
          <div className="flex flex-col md:flex-row md:flex-wrap gap-2 p-2">
            {jobs ? (
              jobs.map((job, index) => (
                <div
                  key={index}
                  className="hover:bg-white transition-colors duration-100 px-6 py-8 w-full md:w-[48%] border rounded-md"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-y-6">
                    {/* Left Content */}
                    <div className="">
                      <h3 className="text-xl lg:text-2xl font-semibold text-[#000915]">
                        {job.title}
                      </h3>
                      <div className="flex flex-col mt-4 gap-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-[#000915]" />
                          <span className="">{job.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#000915]" />
                          <span className="">{job.type}</span>
                        </div>
                      </div>
                      <div className="mt-10">
                        <Link
                          href={`/careers/${job._id}`}
                          className="flex items-center gap-1 text-[var(--Blue-Color)] font-semibold text-lg underline 
                underline-offset-4 hover:text-blue-600 transition-colors"
                        >
                          Apply Now
                          <Image
                            src={RightArrow}
                            alt="Right Arrow"
                            className="w-4 h-4"
                            style={{ width: "auto", height: "auto" }}
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="p-4">No Job Available Right now</p>
            )}
          </div>
        </div>

        <div className="mt-[60px] flex justify-center">
          <Link
            href="/contact"
            className="bg-[var(--Blue-Color)] text-lg text-white font-medium py-4 
            px-8 rounded-md hover:bg-[#011633] hover:text-white hover:border-red-500 transition-colors duration-300"
          >
            View All Openings
          </Link>
        </div>
      </section>
    </>
  );
};

export default Jobs;
