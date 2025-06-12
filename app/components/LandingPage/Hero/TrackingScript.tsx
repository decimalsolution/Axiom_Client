"use client";

import { useEffect } from "react";

// Extend the Window interface to include Apollo tracking functions
declare global {
  interface Window {
    trackingFunctions?: {
      onLoad: (options: { appId: string }) => void;
    };
  }
}

export default function TrackingScript() {
  useEffect(() => {
    let apolloCheckInterval: NodeJS.Timeout;

    // Function to initialize Apollo tracking
    const initializeApollo = () => {
      if (window.trackingFunctions && typeof window.trackingFunctions.onLoad === "function") {
        try {
          window.trackingFunctions.onLoad({ appId: "67d327c92209390015bdd7af" });
          console.log("Apollo tracking initialized successfully");
        } catch (error) {
          console.error("Error initializing Apollo tracking:", error);
        }
        // Clear interval once Apollo is initialized
        if (apolloCheckInterval) {
          clearInterval(apolloCheckInterval);
        }
      }
    };

    // Load Apollo script dynamically with cache busting (matching document version)
    const loadApolloScript = () => {
      // Check if script is already loaded
      if (document.querySelector("#apollo-tracker-script")) {
        initializeApollo();
        return;
      }

      // Use cache-busting approach as specified in document
      const randomString = Math.random().toString(36).substring(7);
      const script = document.createElement("script");
      script.id = "apollo-tracker-script";
      script.src = `https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=${randomString}`;
      script.async = true;
      script.defer = true;

      script.onload = () => {
        console.log("Apollo script loaded");
        // Sometimes the tracking functions aren't immediately available
        // So we'll check periodically for a short time
        apolloCheckInterval = setInterval(() => {
          initializeApollo();
        }, 100);

        // Fallback: stop checking after 5 seconds
        setTimeout(() => {
          if (apolloCheckInterval) {
            clearInterval(apolloCheckInterval);
          }
        }, 5000);
      };

      script.onerror = () => {
        console.error("Failed to load Apollo script");
      };

      document.head.appendChild(script);
    };

    // Load Apollo script after component mounts
    loadApolloScript();

    // Cleanup function
    return () => {
      if (apolloCheckInterval) {
        clearInterval(apolloCheckInterval);
      }
    };
  }, []);

  return null; // No UI to render
}
