"use client";
import axios from "axios";
import { error } from "console";
import { useEffect, useState } from "react";

interface Step {
  id: number;
  number: string;
  title: string;
  description: string;
}

interface ProcessStepsData {
  steps: Step[];
}
export default function WebProcessSection() {
  const [data, setData] = useState<ProcessStepsData>({ steps: [] });
  const [loading, setLoading] = useState<boolean>(true);
  const [Error, setError] = useState<boolean>(false);

  useEffect(() => {
    setLoading(true);
    const fetchdata = async () => {
      try {
        const response = await axios.get<ProcessStepsData>(
          "/data/steps.json"
        );
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching web features:", error);
        setError(true);
        throw error;
      }
    };
    fetchdata();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
      </div>
    );
  }

  if (Error) {
    return (
      <div className="text-center py-16">
        <p className="text-red-500 mb-4">{Error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <section className="bg-process text-white py-10 lg:pt-[100px] lg:pb-[130px] px-4">
      <div className="custom-container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Process</h2>
          <p className="text-gray-400 max-w-3xl mx-auto">
            We follow a proven, collaborative process to ensure every web
            development project aligns perfectly with your business goals and
            vision.
          </p>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {data.steps.map((step, index) => (
              <div
                key={index}
                className="relative z-50 text-center lg:text-start flex flex-col justify-center items-center
                lg:justify-start lg:items-start"
              >
                <div className="mb-10 ">
                  <div className="w-[46px] h-[46px] flex items-center justify-center  rounded-full bg-blue-500 text-white font-semibold">
                    {step.number}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-5"> loading ...</h3>

                <p className="text-gray-400"> loading ...</p>

                {/* Connector line - only show between items */}
                {/* {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-4 left-[calc(100%_-_1rem)] w-full h-[2px] bg-blue-500/20">
                                        <div className="absolute left-0 top-0 h-full w-1/3 bg-blue-500"></div>
                                    </div>
                                )} */}
              </div>
            ))}
            <div className="hidden lg:block absolute border border-[#1D3F6D] w-full top-5 "></div>
          </div>
        ) : !Error && data ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {data.steps.map((step, index) => (
              <div
                key={index}
                className="relative z-50 text-center lg:text-start flex flex-col justify-center items-center
                lg:justify-start lg:items-start"
              >
                <div className="mb-10 ">
                  <div className="w-[46px] h-[46px] flex items-center justify-center  rounded-full bg-blue-500 text-white font-semibold">
                    {step.number}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-5">{step.title}</h3>

                <p className="text-gray-400">{step.description}</p>

                {/* Connector line - only show between items */}
                {/* {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-4 left-[calc(100%_-_1rem)] w-full h-[2px] bg-blue-500/20">
                                        <div className="absolute left-0 top-0 h-full w-1/3 bg-blue-500"></div>
                                    </div>
                                )} */}
              </div>
            ))}
            <div className="hidden lg:block absolute border border-[#1D3F6D] w-full top-5 "></div>
          </div>
        ) : (
          <div>Error loading ...</div>
        )}

        {/* <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative z-50 text-center lg:text-start flex flex-col justify-center items-center
                lg:justify-start lg:items-start"
            >
              <div className="mb-10 ">
                <div className="w-[46px] h-[46px] flex items-center justify-center  rounded-full bg-blue-500 text-white font-semibold">
                  {step.number}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-5">{step.title}</h3>

              <p className="text-gray-400">{step.description}</p>

            </div>
          ))}
          <div className="hidden lg:block absolute border border-[#1D3F6D] w-full top-5 "></div>
        </div> */}
      </div>
    </section>
  );
}
