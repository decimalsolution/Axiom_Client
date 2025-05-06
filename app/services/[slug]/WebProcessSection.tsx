"use client";
import { backendUrl } from "@/app/constants/constants";
import axios from "axios";
import { useEffect, useState } from "react";

interface Step {
  stepNo: number;
  title: string;
  description: string;
  _id: string;
}

interface ProcessData {
  _id: string;
  steps: Step[];
  __v: number;
}

interface ApiResponse {
  data: ProcessData;
  success: boolean;
  message: string;
}

export default function WebProcessSection() {
  const [data, setData] = useState<ProcessData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get<ApiResponse>(
          `${backendUrl}/api/v1/web/process`
        );
        setData(response.data.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching process steps:", err);
        setError("Failed to load process steps. Please try again.");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-red-500 mb-4">{error}</p>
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
            {[1, 2, 3, 4].map((_, index) => (
              <div
                key={index}
                className="relative z-50 text-center lg:text-start flex flex-col justify-center items-center
                lg:justify-start lg:items-start"
              >
                <div className="mb-10 ">
                  <div className="w-[46px] h-[46px] flex items-center justify-center  rounded-full bg-blue-500 text-white font-semibold">
                    {index + 1}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-5"> loading ...</h3>

                <p className="text-gray-400"> loading ...</p>
              </div>
            ))}
            <div className="hidden lg:block absolute border border-[#1D3F6D] w-full top-5 "></div>
          </div>
        ) : error ? (
          <div>Error loading ...</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {data?.steps.map((step, index) => (
              <div
                key={step._id}
                className="relative z-50 text-center lg:text-start flex flex-col justify-center items-center
                lg:justify-start lg:items-start"
              >
                <div className="mb-10 ">
                  <div className="w-[46px] h-[46px] flex items-center justify-center  rounded-full bg-blue-500 text-white font-semibold">
                    {step.stepNo}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-5">{step.title}</h3>

                <p className="text-gray-400">{step.description}</p>
              </div>
            ))}
            <div className="hidden lg:block absolute border border-[#1D3F6D] w-full top-5 "></div>
          </div>
        )}
      </div>
    </section>
  );
}