const Newsletter = () => {
  return (
    <section className="bg-[#EDF3FF] py-10 px-4 text-center rounded-xl mt-16 max-w-4xl mx-auto">
      <h3 className="text-2xl font-semibold mb-2">Join our Newsletter</h3>
      <p className="text-gray-600 mb-4">Get the latest tips, articles, and updates in your inbox.</p>
      <form className="flex flex-col sm:flex-row gap-4 justify-center">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-2 rounded-lg border border-gray-300 w-full sm:w-1/2"
        />
        <button className="bg-[var(--Blue-Color)] text-white px-6 py-2 rounded-lg">Subscribe</button>
      </form>
    </section>
  );
};

export default Newsletter;
