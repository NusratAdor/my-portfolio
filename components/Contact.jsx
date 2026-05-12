// Contact.jsx
'use client'
import FadeInOnScroll from "./FadeInOnScroll";

import { useState } from 'react'

export default function Contact() {
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()

    setLoading(true)
    setResult("")

    const formData = new FormData(event.target)

    // Replace with your real Web3Forms access key
    formData.append(
      "access_key",
      "44d73320-01cb-44b9-9bbf-a26d71029970"
    )

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      )

      const data = await response.json()

      if (data.success) {
        setResult("Message sent successfully!")
        event.target.reset()
      } else {
        setResult(data.message || "Something went wrong.")
      }
    } catch (error) {
      setResult("Failed to send message.")
    }

    setLoading(false)
  }

  return (
    <FadeInOnScroll>
    <section
      id="contact"
      className="section-container section-spacing scroll-mt-20"
    >
      {/* Top Section */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-4">
          Contact
        </span>

        <h2 className="heading-lg">
          Get In Touch
        </h2>

        <p className="text-muted mt-5 leading-relaxed">
          I&apos;m actively looking for full-stack opportunities.
          If you have a role, collaboration, or project idea,
          I&apos;d love to hear from you.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={onSubmit}
        className="max-w-2xl mx-auto"
      >
        {/* Hidden Subject */}
        <input
          type="hidden"
          name="subject"
          value="Portfolio Contact Form"
        />

        {/* Inputs */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <input
            type="text"
            name="name"
            required
            placeholder="Your name"
            className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/50 dark:text-white outline-none focus:border-indigo-400 transition-colors"
          />

          <input
            type="email"
            name="email"
            required
            placeholder="Your email"
            className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/50 dark:text-white outline-none focus:border-indigo-400 transition-colors"
          />
        </div>

        {/* Message */}
        <textarea
          rows="7"
          name="message"
          required
          placeholder="Tell me about your project..."
          className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/50 dark:text-white outline-none focus:border-indigo-400 transition-colors mb-6 resize-none"
        ></textarea>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="min-w-[170px] py-3 px-8 rounded-full bg-slate-900 text-white hover:bg-indigo-600 transition-all duration-300 mx-auto flex items-center justify-center gap-2 disabled:opacity-70 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-500 dark:hover:text-white"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin dark:border-slate-400 dark:border-t-slate-900"></span>
              Sending...
            </>
          ) : (
            "Submit Now"
          )}
        </button>

        {/* Result Message */}
        {result && (
          <p
            className={`mt-5 text-center text-sm ${
              result.includes("success")
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {result}
          </p>
        )}
      </form>
    </section>
    </FadeInOnScroll>
  )
}