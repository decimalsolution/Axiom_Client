import { useEffect, useState } from "react";
import { backendUrl } from "@/app/constants/constants"; // Adjust according to your project structure

const useSocialMedia = () => {
  const [socialMedia, setSocialMedia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContactInfo = async () => {
      console.log("Fetching contact info..."); // Log when the fetch starts

      try {
        const response = await fetch(`${backendUrl}/api/v1/web/aboutus`);
        console.log("Response Status:", response.status); // Log the response status

        if (!response.ok) {
          throw new Error("Failed to fetch contact information");
        }

        const data = await response.json();
        console.log("Fetched Data:", data); // Log the fetched data

        // Ensure data is not null and contains the correct 'data' object
        if (data.success && data.data[0]) {
          console.log("Social Media Data Set:", data.data[0]); // Log data before setting the state
          setSocialMedia(data.data); // Assuming 'data.data' is now an object
        } else {
          setError("No data available.");
        }
      } catch (error: any) {
        setError(error.message);
        console.error("Error fetching contact info:", error); // Log any errors
      } finally {
        setLoading(false);
        console.log("Fetching complete."); // Log when the fetch is complete
      }
    };

    fetchContactInfo();
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  console.log("Loading:", loading); // Log loading state
  console.log("Social Media Data:", socialMedia); // Log social media data

  return { socialMedia, loading, error };
};

export default useSocialMedia;
