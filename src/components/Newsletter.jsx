import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <section className="bg-olly-yellow py-14">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-charcoal mb-2">
          Stay in the loop
        </h2>
        <p className="font-body text-charcoal/80 mb-6">
          Sign up to get promos, giveaways, and product news.
        </p>

        {submitted ? (
          <p className="font-display font-bold text-charcoal">
            You're on the list! 🎉
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 rounded-full px-5 py-3 font-body text-sm outline-none focus:ring-2 focus:ring-charcoal"
            />
            <button
              type="submit"
              className="bg-charcoal text-cream font-display font-bold text-sm px-6 py-3 rounded-full hover:bg-white hover:text-charcoal transition-colors"
            >
              Sign Up
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
