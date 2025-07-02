"use client";
import React from "react";

const NewsletterSignup = () => {
  return (
    <section className="my-16 bg-[#EDF3FF] rounded-2xl p-10 text-center">
      <h3 className="text-2xl font-bold text-[#1E1E1E] mb-3">Join Our Newsletter</h3>
      <p className="text-gray-600 mb-6">Get the latest articles straight to your inbox.</p>
      <form className="flex flex-col sm:flex-row justify-center items-center gap-3">
        <input
          type="email"
          required
          placeholder="Enter your email"
          className="px-4 py-2 rounded-md border border-gray-300 w-full sm:w-80"
        />
        <button
          type="submit"
          className="bg-[var(--Blue-Color)] text-white px-5 py-2 rounded-md hover:bg-blue-600"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default NewsletterSignup;
