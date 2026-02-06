import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const sections = [
    {
        title: "Real-time Vision AI",
        description: "Detect and analyze instantly with edge intelligence. Our cutting-edge computer vision technology processes visual data in milliseconds, enabling instant decision-making at the edge.",
        image: "/image7.png",
        gradient: "from-indigo-500 to-purple-600"
    },
    {
        title: "Smart Monitoring",
        description: "Track and optimize automatically. Intelligent monitoring systems that learn from patterns and adapt to your environment, ensuring peak performance around the clock.",
        image: "/image8.png",
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        title: "Instant Insights",
        description: "Actionable analytics in seconds. Transform raw data into meaningful insights with our AI-powered analytics engine, helping you make informed decisions faster than ever.",
        image: "/image9.png",
        gradient: "from-pink-500 to-rose-500"
    },
    {
        title: "AI-Powered Interviews",
        description: "Practice makes perfect with real-time feedback. Get AI-driven mock interviews with voice and facial analysis to improve your interview performance.",
        image: "/image1.jpeg",
        gradient: "from-emerald-500 to-teal-600"
    },
    {
        title: "Resume ATS Checker",
        description: "Optimize your resume for success. Ensure your resume passes Applicant Tracking Systems with intelligent keyword optimization and formatting suggestions.",
        image: "/image3.png",
        gradient: "from-orange-500 to-amber-500"
    },
    {
        title: "Skill Gap Roadmap",
        description: "Bridge your knowledge gaps with personalized learning. Our AI identifies skill gaps and creates a customized roadmap to help you reach your career goals.",
        image: "/image4.png",
        gradient: "from-violet-500 to-fuchsia-500"
    }
];

const Story: React.FC = () => {
    const storyRef = useRef<HTMLDivElement>(null);

    const handleScrollToStory = () => {
        if (storyRef.current) {
            window.scrollTo({
                top: storyRef.current.offsetTop,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="bg-slate-950 min-h-screen">
            {/* Hero Section */}
            <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0 bg-linear-to-br from-indigo-900/20 via-transparent to-purple-900/20" />
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative z-10 text-center px-6 max-w-4xl"
                >
                    {/* Logo */}
                    <div className="flex items-center justify-center gap-3 mb-8">
                        <img src="/Logo.png" alt="Optivue" className="w-16 h-16" />
                        <h2 className="text-white text-3xl font-bold">Optivue.ai</h2>
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
                        <span className="bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            AI-Powered
                        </span>
                        <br />
                        <span className="text-white">Future of Work</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                        Discover how Optivue.ai is transforming careers with intelligent vision, smart monitoring, and instant insights.
                    </p>

                    <motion.button
                        onClick={handleScrollToStory}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        className="group relative inline-flex items-center gap-3 px-10 py-5 bg-white text-black font-bold text-lg rounded-full shadow-2xl transition-all duration-300"
                    >
                        <span>Explore Our Story</span>
                        <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </motion.button>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                >
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="w-1.5 h-1.5 bg-white rounded-full"
                        />
                    </div>
                </motion.div>
            </section>

            {/* Story Sections */}
            <div ref={storyRef}>
                {sections.map((section, index) => (
                    <section
                        key={index}
                        className="min-h-screen flex items-center justify-center relative overflow-hidden py-20 px-6"
                    >
                        {/* Background Gradient */}
                        <div className={`absolute inset-0 bg-linear-to-br ${section.gradient} opacity-5`} />
                        <div
                            className={`absolute top-1/2 ${index % 2 === 0 ? 'right-0' : 'left-0'} w-96 h-96 bg-linear-to-br ${section.gradient} opacity-10 rounded-full blur-3xl transform -translate-y-1/2`}
                        />

                        <div className="max-w-7xl w-full mx-auto">
                            <div className="grid lg:grid-cols-2 gap-16 items-center">
                                {/* Text Content */}
                                <motion.div
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}
                                >
                                    {/* Section Number */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.1 }}
                                        viewport={{ once: true }}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 mb-6"
                                    >
                                        <span className="text-white/80 text-sm font-medium">0{index + 1}</span>
                                        <span className="w-8 h-px bg-white/40" />
                                        <span className="text-white/60 text-sm">Feature</span>
                                    </motion.div>

                                    <motion.h2
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: 0.2 }}
                                        viewport={{ once: true }}
                                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
                                    >
                                        {section.title}
                                    </motion.h2>

                                    <motion.p
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: 0.3 }}
                                        viewport={{ once: true }}
                                        className="text-lg md:text-xl text-gray-400 mb-8 leading-relaxed max-w-lg"
                                    >
                                        {section.description}
                                    </motion.p>

                                    <motion.button
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: 0.4 }}
                                        viewport={{ once: true }}
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={`inline-flex items-center gap-3 px-8 py-4 bg-linear-to-r ${section.gradient} text-white font-semibold text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300`}
                                    >
                                        <span>Learn More</span>
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </motion.button>
                                </motion.div>

                                {/* Image */}
                                <motion.div
                                    initial={{ opacity: 0, x: index % 2 === 0 ? 60 : -60 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}
                                >
                                    <motion.div
                                        whileHover={{ scale: 1.03 }}
                                        transition={{ duration: 0.4 }}
                                        className="relative group"
                                    >
                                        {/* Glow Effect */}
                                        <div className={`absolute -inset-4 bg-linear-to-r ${section.gradient} opacity-20 blur-2xl rounded-3xl group-hover:opacity-30 transition-opacity duration-500`} />

                                        {/* Image Container */}
                                        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-linear-to-br from-white/5 to-transparent backdrop-blur-sm">
                                            <img
                                                src={section.image}
                                                alt={section.title}
                                                className="w-full h-auto object-cover"
                                                style={{ aspectRatio: '4/3' }}
                                            />

                                            {/* Overlay Gradient */}
                                            <div className={`absolute inset-0 bg-linear-to-tr ${section.gradient} opacity-10`} />

                                            {/* Corner Accent */}
                                            <div className={`absolute top-0 right-0 w-32 h-32 bg-linear-to-br ${section.gradient} opacity-20 blur-2xl`} />
                                        </div>
                                    </motion.div>
                                </motion.div>
                            </div>
                        </div>

                        {/* Progress Indicator */}
                        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
                            {sections.map((_, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: i === index ? 1.2 : 1 }}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index
                                        ? 'bg-white'
                                        : i < index
                                            ? 'bg-white/50'
                                            : 'bg-white/20'
                                        }`}
                                />
                            ))}
                        </div>
                    </section>
                ))}

                {/* Final CTA Section */}
                <section className="min-h-screen flex items-center justify-center relative overflow-hidden py-20 px-6">
                    {/* Background Effects */}
                    <div className="absolute inset-0 bg-linear-to-br from-indigo-900/30 via-purple-900/20 to-pink-900/30" />
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-linear-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl" />

                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative z-10 text-center max-w-4xl"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8"
                        >
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                            <span className="text-white/80 text-sm font-medium">Ready to Transform Your Career</span>
                        </motion.div>

                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
                            Start Your
                            <br />
                            <span className="bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                AI Journey
                            </span>
                        </h2>

                        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                            Join thousands of professionals already using Optivue.ai to accelerate their careers with AI-powered tools and insights.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.98 }}
                                className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-black font-bold text-lg rounded-full shadow-2xl hover:shadow-white/20 transition-all duration-300"
                            >
                                <span>Get Started Free</span>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.98 }}
                                className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold text-lg rounded-full hover:bg-white/20 transition-all duration-300"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>Watch Demo</span>
                            </motion.button>
                        </div>

                        {/* Features Grid */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            viewport={{ once: true }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
                        >
                            {[
                                { icon: "🚀", title: "Fast Setup", desc: "Get started in minutes" },
                                { icon: "🔒", title: "Secure & Private", desc: "Your data is protected" },
                                { icon: "📈", title: "Proven Results", desc: "Join 10,000+ users" }
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ scale: 1.03 }}
                                    className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
                                >
                                    <div className="text-4xl mb-4">{feature.icon}</div>
                                    <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
                                    <p className="text-gray-400 text-sm">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </section>
            </div>
        </div>
    );
};

export default Story;
