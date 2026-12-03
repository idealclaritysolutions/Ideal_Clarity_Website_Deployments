"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const FAQS = [
  {
    question: "Is the Next Chapter Conversation a sales call?",
    answer:
      "No. It's a focused 45-minute conversation: we name what's keeping you stuck, separate facts from fear, and you leave with one clear next step. If it becomes clear that deeper support would help, I'll tell you what working together could look like. No pressure, no obligation.",
  },
  {
    question: "Do I need to quit my job to do this program?",
    answer:
      "No. Dream Accelerator™ is designed to fit around your real life — your job, your family, your schedule. You don't need to quit anything to start moving. Most of my clients build their thing alongside their career, and the plan you and I design in Week 5 is built for exactly that.",
  },
  {
    question: "What if I don't know exactly what my idea is yet?",
    answer:
      "That's fine. Some people arrive with one clear idea; others just know something is calling. Clarifying that is part of what the conversation — and Week 1 of the program — is for.",
  },
  {
    question: "What happens after the call?",
    answer:
      "You leave with one clear next step. If we're both convinced Dream Accelerator™: From Stuck to Launched is your right next move, I'll tell you about it. If not, you keep the clarity.",
  },
  {
    question: "What counts as \"launched\"?",
    answer:
      "Your thing exists in the world: a first offer made, a first client signed, a first episode published, a first draft finished. We agree on your specific finish line in week one, and that's the line the guarantee is measured against.",
  },
]

export function ProgramFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-4xl">
        <div className="text-center mb-12">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-orange-dark mb-5">
            Before You Book
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-navy tracking-tight leading-[1.1] text-balance">
            Quick Answers Before You Book
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className="border border-hairline rounded-2xl overflow-hidden bg-white shadow-[0_1px_3px_rgba(16,40,68,0.05)]"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-navy pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-orange-dark flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ${openIndex === index ? "max-h-[500px]" : "max-h-0"}`}
              >
                <div className="px-6 pb-5 pt-1 text-body-muted leading-relaxed">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
