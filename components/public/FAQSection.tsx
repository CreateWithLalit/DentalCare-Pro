"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqs, FAQ } from "@/lib/dummy-data/faqs";

const FAQItem = ({ faq, isOpen, toggle }: { faq: FAQ; isOpen: boolean; toggle: () => void }) => {
    return (
        <div className="border-b border-slate-100 last:border-0">
            <button
                onClick={toggle}
                className="w-full py-6 flex items-center justify-between text-left group focus:outline-none"
                aria-expanded={isOpen}
            >
                <div className="flex items-center gap-4">
                    <span className="text-[10px] uppercase tracking-widest font-black text-green-600 bg-green-50 px-2 py-1 rounded">
                        {faq.category}
                    </span>
                    <h3 className={`text-lg font-bold transition-colors ${isOpen ? "text-green-600" : "text-slate-800 group-hover:text-green-600"}`}>
                        {faq.question}
                    </h3>
                </div>
                <div className={`shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? "bg-green-600 text-white" : "bg-slate-50 text-slate-400 group-hover:bg-green-100 group-hover:text-green-600"}`}>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </div>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <div className="pb-6 pr-12">
                            <p className="text-slate-500 leading-relaxed">
                                {faq.answer}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function FAQSection() {
    const [openId, setOpenId] = useState<string | null>(faqs[0].id);

    return (
        <section className="bg-white py-24 md:py-32 overflow-hidden">
            <div className="max-w-4xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="section-tag bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest">
                        Common Questions
                    </span>
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-6 mb-6 tracking-tight">
                        Everything You Need to Know
                    </h2>
                    <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        We believe in transparency. If you have more questions, our team is
                        just a phone call away.
                    </p>
                </div>

                {/* FAQ List */}
                <div className="bg-white rounded-[2.5rem] p-4 md:p-8 border border-slate-100 shadow-2xl shadow-slate-100/50">
                    {faqs.map((faq) => (
                        <FAQItem
                            key={faq.id}
                            faq={faq}
                            isOpen={openId === faq.id}
                            toggle={() => setOpenId(openId === faq.id ? null : faq.id)}
                        />
                    ))}
                </div>

                {/* Footer CTA */}
                <div className="mt-16 text-center">
                    <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                        <p className="text-slate-600 font-medium">Still have more specific questions?</p>
                        <div className="flex gap-4">
                            <a
                                href="tel:+919800000000"
                                className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-green-500 transition-all shadow-lg shadow-green-200"
                            >
                                Call Support
                            </a>
                            <button className="text-slate-600 font-bold text-sm hover:text-green-600 transition-colors">
                                Message WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
