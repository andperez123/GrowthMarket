// Accordion imports removed as we are using simple list

const faqs = [
    {
        question: "Do you handle payments?",
        answer: "Yes. Brands pay creators inside GrowthMarket; the platform tracks everything end-to-end.",
    },
    {
        question: "Who owns the content?",
        answer: "Brands do, unless you specify limited usage rights.",
    },
    {
        question: "Who can join?",
        answer: "Brands: apps, SaaS, AI tools, Chrome extensions, and mobile games. Creators: anyone who can shoot clean short-form content.",
    },
];

export function FAQ() {
    return (
        <section className="py-24 bg-slate-950/50">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                        Frequently Asked Questions
                    </h2>
                </div>
                <div className="space-y-6">
                    {faqs.map((faq, index) => (
                        <div key={index} className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
                            <h3 className="text-lg font-medium text-white mb-2">
                                {faq.question}
                            </h3>
                            <p className="text-slate-400">
                                {faq.answer}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
