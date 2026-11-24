import React, { useState } from "react";
import { Images } from "../assets/Images/Images";
import MotionText from "./MotionText";

function SectionLabel({ children, light = false }) {
    return (
        <>
            <p
                className={`text-xs font-extrabold uppercase tracking-[0.28em] ${light ? "text-blue-100" : "text-[#6657c8]"
                    }`}
            >
                {children}
            </p>
            <div
                className={`mt-4 h-0.5 w-16 ${light ? "bg-blue-400" : "bg-[#6657c8]"
                    }`}
            />
        </>
    );
}

function AccordionItem({ title, children }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{
            border: '1px solid #ccc', borderRadius: '8px', marginBottom: '10px', fontSize: 'small'
        }}>
            <button
                style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: isOpen ? '#007bff' : '#f8f9fa',
                    color: isOpen ? 'white' : '#333',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '18px'  
                }}
                onClick={() => setIsOpen(!isOpen)}
            >
                {title}
            </button>
            <div
                style={{
                    maxHeight: isOpen ? '200px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.3s ease',
                    padding: '0 10px',
                    fontSize: '18px'  
                }}
            >
                {children}
            </div>
        </div>
    );
}


export default function CandidacyPage() {

    const items = [
        { title: "What does it mean to be an IB Candidate School?", content: "Candidate status is the official pre-authorization phase granted by the IB Organization. During this stage, our school teaches using the IB framework, trains faculty in official IB workshops, and works with an IB consultant ahead of our verification visit." },
        { title: "What is the difference between IB and Cambridge?", content: "Both are internationally recognized educational pathways, but they have different educational philosophies and approaches. The IB places strong emphasis on inquiry, conceptual understanding, international-mindedness and the development of the whole child. Cambridge programmes are structured around subject specific curricula and clearly defined learning objectives and qualifications." },
        { title: "What happens after my child completes the IB PYP?", content: "AGS intends to provide continuity through its existing GES Curriculum in Junior High School. Pupils will continue developing the knowledge and skills needed for their next academic stage, thus, the BECE preparation." },
        { title: "Does our child receive the benefits of an IB education now?", content: "Yes. Our classrooms already operate using the IB’s inquiry-based curriculum, assessment philosophies, and holistic teaching methods." },
        { title: "When will the school become a fully authorized IB World School?", content: "The candidacy phase typically takes two to three years. We are currently preparing for our verification visit in <strong>[Target 2027]</strong>" },
        { title: "How does the IB framework align with national standards?", content: "The IB is a flexible curriculum framework rather than a rigid textbook syllabus, allowing us to meet all required national standards while teaching through global contexts." },
        { title: "How are teachers trained for the IB?", content: "Our staff complete certified IB professional development workshops and collaborate weekly under the guidance of our IB Coordinator." },
        { title: "Will all children be enrolled in the IB Programme?", content: "The Primary Years Program will be for children from Pre-Kindergarten to Grade 6, JHS students will be prepared for the BECE Examinations." },
        { title: "I want to know more about the IBO?", content: "The International Baccalaureate (IB) is a nonprofit organization that provides internationally standardized academic programs for students aged 3–19. It emphasizes inquiry-based learning, global awareness, and strong academic preparation." },
    ];
    return (
        <main className="bg-[#fffefa] text-[#171727]">
            <section className="relative overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={Images.ibCandidateLogo}
                        alt="IB Candidacy Logo"
                        className="h-full w-full object-cover"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#061a34]/90 via-[#061a34]/70 to-[#061a34]/50" />
                </div>
                <div className="relative px-5 pb-16 pt-24 sm:px-8 lg:px-20 lg:pt-32">
                    <div className="mx-auto max-w-[1180px]">
                        <MotionText
                            as="h1"
                            delay={0.08}
                            className="mt-4 text-[2.35rem] font-bold leading-[1.04] text-white sm:text-[3.15rem] lg:text-[3.6rem]"
                            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                        >
                            Official IB Candidate School*
                        </MotionText>
                        <MotionText
                            as="p"
                            delay={0.14}
                            className="mt-5 max-w-[640px] text-lg leading-8 text-blue-100">
                            Accra Grammar School is proud to be pursuing authorization as an
                            International Baccalaureate (IB) World School. Discover an inquiry-based
                            education designed to unlock every child’s potential.
                        </MotionText>
                    </div>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-8 lg:px-20">
                <div className="mx-auto max-w-[1180px]">
                    <MotionText className="text-center">
                        <h5
                            className="mx-auto mt-5 max-w-[680px] text-[2rem] font-bold leading-[1.06] text-[#171727] sm:text-[2.5rem]"
                            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                        >
                            Education That Goes Beyond Memorization
                        </h5>
                        <p>
                            Our IB candidacy reflects our commitment to a globally recognized
                            framework that nurtures the whole child.
                        </p>
                    </MotionText>
                </div>
            </section>

            <section className="px-5 pb-16 sm:px-8 lg:px-20">
                <div className="mx-auto max-w-[1180px]">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="rounded-[30px] border border-[#e8e5f0] bg-white p-6 shadow-[0_18px_50px_rgba(86,72,150,0.07)]">
                            <h3 className="text-lg font-extrabold text-[#171727]">
                                Inquirers
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#555568]">
                                Develop a natural curiosity, ask meaningful questions, and seek to explore new ideas in all things.
                            </p>
                        </div>
                        <div className="rounded-[30px] border border-[#e8e5f0] bg-white p-6 shadow-[0_18px_50px_rgba(86,72,150,0.07)]">
                            <h3 className="text-lg font-extrabold text-[#171727]">
                                Knowledgeable
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#555568]">
                                Build a broad and balanced understanding across disciplines, making connections between different fields and discovering inter-disciplinary learning..
                            </p>
                        </div>
                        <div className="rounded-[30px] border border-[#e8e5f0] bg-white p-6 shadow-[0_18px_50px_rgba(86,72,150,0.07)]">
                            <h3 className="text-lg font-extrabold text-[#171727]">
                                Thinkers
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#555568]">
                                Apply critical thinking techniques, logical reasoning, use acquired learning tools, and problem-solving skills to complex challenges.                            </p>
                        </div>
                        <div className="rounded-[30px] border border-[#e8e5f0] bg-white p-6 shadow-[0_18px_50px_rgba(86,72,150,0.07)]">
                            <h3 className="text-lg font-extrabold text-[#171727]">
                                Communicators
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#555568]">
                             Express ideas clearly and effectively in multiple languages and formats, adapting to diverse audiences, being context aware and culturaly sensitive .                            </p>
                        </div>
                        <div className="rounded-[30px] border border-[#e8e5f0] bg-white p-6 shadow-[0_18px_50px_rgba(86,72,150,0.07)]">
                            <h3 className="text-lg font-extrabold text-[#171727]">
                                Principled
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#555568]">
                                Act with integrity, fairness, and responsibility, making ethical choices and respectfully uncompromising on truth and integrity.
                            </p>
                        </div>
                        <div className="rounded-[30px] border border-[#e8e5f0] bg-white p-6 shadow-[0_18px_50px_rgba(86,72,150,0.07)]">
                            <h3 className="text-lg font-extrabold text-[#171727]">
                                Open-Minded
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#555568]">
                                Appreciate and respect different cultures, opinions, perspectives, and ways of knowing, learning from others.
                            </p>
                        </div>
                        <div className="rounded-[30px] border border-[#e8e5f0] bg-white p-6 shadow-[0_18px_50px_rgba(86,72,150,0.07)]">
                            <h3 className="text-lg font-extrabold text-[#171727]">
                                Caring
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#555568]">
                               Show empathy, understand social responsibility, and a commitment to making a positive difference in communities and the world at large.                            </p>
                        </div>

                        <div className="rounded-[30px] border border-[#e8e5f0] bg-white p-6 shadow-[0_18px_50px_rgba(86,72,150,0.07)]">
                            <h3 className="text-lg font-extrabold text-[#171727]">
                                Risk-Takers
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#555568]">
                                Confience to Step outside ones comfort zones, embrace new experiences, persist through challenges, view the process and actions as learning opportunities.
                            </p>
                        </div>

                        <div className="rounded-[30px] border border-[#e8e5f0] bg-white p-6 shadow-[0_18px_50px_rgba(86,72,150,0.07)]">
                            <h3 className="text-lg font-extrabold text-[#171727]">
                                Balanced 
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#555568]">
                                Maintain harmony between academic work, personal life, and well-being.
                            </p>
                        </div>

                        <div className="rounded-[30px] border border-[#e8e5f0] bg-white p-6 shadow-[0_18px_50px_rgba(86,72,150,0.07)]">
                            <h3 className="text-lg font-extrabold text-[#171727]">
                                Reflective
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[#555568]">
                                Engage in self-assessment, consider personal growth, and identify areas for improvement.
                            </p>
                        </div>

                    </div>

                    <div className="mt-8 rounded-[30px] border border-[#dcd6f3] bg-[#f4f1fb] p-6">
                        <p className="text-sm leading-7 text-[#555568]">
                            Our interpretation of the core values of the International Baccalaureate Organization's IB Learner Profile.
                        </p>
                    </div>

                    <p className="mt-10 text-center text-lg font-extrabold text-[#171727]">
                        Seeing our daughter come home excited to share the questions she asked in class—not just the answers she memorized—shows us she is truly learning how to think. --- Parent Grade 3 Student</p>
                   
                </div>
            </section>

            <section className="bg-[#061a34] px-5 py-16 sm:px-8 lg:px-20">
                <div className="mx-auto max-w-[1180px] text-center">
                    <MotionText>
                        <SectionLabel light>Ready to See Inquiry-Based Learning in Action?</SectionLabel>
                        <h2
                            className="mx-auto mt-5 max-w-[680px] text-[2rem] font-bold leading-[1.06] text-white sm:text-[2.5rem]"
                            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                        >
                            Or Need More IB Information?
                        </h2>
                        <p className="mx-auto mt-5 max-w-[640px] text-base leading-8 text-blue-100">
                            Please contact the IB Cordinator.
                        </p>
                        <a
                            href="/contacts/"
                            onClick={(event) => {
                                event.preventDefault();
                                const targetUrl = new URL("/contacts/", window.location.origin);
                                window.history.pushState({}, "", `${targetUrl.pathname}${targetUrl.hash}`);
                                window.dispatchEvent(new Event("ags:navigate"));
                                window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 bg-[#6657c8] px-7 text-sm font-extrabold text-white shadow-[0_20px_48px_rgba(102,87,200,0.28)] transition hover:-translate-y-1 hover:bg-[#5546b8]"
                        >
                            Contact Us
                        </a>
                    </MotionText>
                </div>
            </section>
            <section className="px-5 py-16 sm:px-8 lg:px-20">
                <div className="mx-auto max-w-[1180px]">
                    <MotionText className="text-center">
                        <SectionLabel>Frequently Asked Questions</SectionLabel>
                        <h5
                            className="mx-auto mt-5 max-w-[680px] text-[2rem] font-bold leading-[1.06] text-[#171727] sm:text-[2.5rem]"
                            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                        >
                            Key answers for families exploring our IB Candidate phase.
                        </h5>
                    </MotionText>

                        <div className="faq-wrap">
                            <div className="faq-item">
                                {items.map((item, index) => (
                                    <AccordionItem key={index} title={item.title} children={item.content} />
                                ))}
                            </div>
                        </div>
                      </div>
            </section>
            <section className="px-5 py-16 sm:px-8 lg:px-20">
                <div className="mx-auto max-w-[1180px]">
                    <MotionText className="text-center">
                        <SectionLabel>Disclaimer</SectionLabel>
                        <div
                            style={{
                                backgroundColor: "#f5f5f5",
                                color: "#333",
                                padding: "10px 15px",
                                fontSize: "14px",
                                textAlign: "center",
                                borderTop: "1px solid #ccc",
                                fontFamily: "Arial, sans-serif"
                            }}
                        >
                            <p>
                                *Accra Grammar School is a Candidate School for the [Primary Years /
                                Middle Years / Diploma] Programme. This school is pursuing authorization
                                as an IB World School. These are schools that share a common
                                philosophy—a commitment to high quality, challenging, international
                                education that Accra Grammar School believes is important for our
                                students. Only schools authorized by the IB Organization can offer any
                                of its four academic programmes: the Primary Years Programme (PYP), the
                                Middle Years Programme (MYP), the Diploma Programme (DP), or the
                                Career-related Programme (CP). Candidate status gives no guarantee that
                                authorization will be granted. For further information about the IB and
                                its programmes, visit www.ibo.org.

                            </p>
                        </div>
                    </MotionText>
                </div>
            </section>
            
        </main>
    );
}
