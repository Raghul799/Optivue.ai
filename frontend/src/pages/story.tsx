import React, { useState } from 'react';

interface Slide {
    id: number;
    month?: string;
    title: string;
    subtitle?: string;
    description?: string;
    image?: string;
    features?: {
        icon: string;
        title: string;
        description: string;
    }[];
    buttonText?: string;
    backgroundColor: string;
    gradientFrom: string;
    gradientTo: string;
}

const Story: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const bgDark = '#101922';

    const slides: Slide[] = [
        {
            id: 1,
            month: 'INTRODUCTION',
            title: 'Mock AI Interviews',
            subtitle: 'Practice makes perfect',
            description: 'Get real-time feedback with AI-powered mock interviews. Practice with role-specific questions and receive instant voice & facial analysis to improve your interview performance.',
            image: '/image1.jpeg',
            buttonText: 'Try now',
            backgroundColor: '#101922',
            gradientFrom: '#137fec',
            gradientTo: '#0d6edb'
        },
        {
            id: 2,
            month: 'FEBRUARY',
            title: 'Real-Time AI Scoring',
            subtitle: 'Get instant insights',
            description: 'Our advanced AI analyzes your voice tone, facial expressions, and communication style in real-time, providing comprehensive feedback to help you excel in interviews.',
            image: '/image2.png',
            buttonText: 'Learn more',
            backgroundColor: '#101922',
            gradientFrom: '#9333ea',
            gradientTo: '#7c3aed'
        },
        {
            id: 3,
            month: 'MARCH',
            title: 'Resume ATS Checker',
            subtitle: 'Optimize your resume',
            description: 'Ensure your resume passes Applicant Tracking Systems with our intelligent ATS checker. Get personalized suggestions to improve keyword optimization and formatting.',
            image: '/image3.png',
            buttonText: 'Check now',
            backgroundColor: '#101922',
            gradientFrom: '#10b981',
            gradientTo: '#059669'
        },
        {
            id: 4,
            month: 'APRIL',
            title: 'Skill Gap Roadmap',
            subtitle: 'Bridge your knowledge gaps',
            description: 'Receive a personalized learning plan based on your target role. Our AI identifies skill gaps and creates a customized roadmap to help you reach your career goals.',
            image: '/image4.png',
            buttonText: 'Get started',
            backgroundColor: '#101922',
            gradientFrom: '#f59e0b',
            gradientTo: '#d97706'
        },
        {
            id: 5,
            month: 'MAY',
            title: 'AI-Powered Job Matching',
            subtitle: 'Find your perfect fit',
            description: 'Our intelligent matching algorithm connects you with opportunities that align with your skills, experience, and career aspirations. Stop searching, start matching.',
            image: '/image5.png',
            buttonText: 'Find jobs',
            backgroundColor: '#101922',
            gradientFrom: '#06b6d4',
            gradientTo: '#0891b2'
        },
        {
            id: 6,
            month: 'JUNE',
            title: 'For Recruiters',
            subtitle: 'Streamline your hiring process',
            description: 'Access powerful tools including candidate dashboards, soft skill filters, AI reports, and side-by-side candidate comparisons. Make data-driven hiring decisions with confidence.',
            image: '/image6.png',
            buttonText: 'Explore',
            backgroundColor: '#101922',
            gradientFrom: '#ec4899',
            gradientTo: '#db2777'
        },
        {
            id: 7,
            title: 'Complete AI Platform',
            subtitle: 'Empowering Careers with AI Insights',
            description: '',
            backgroundColor: '#101922',
            gradientFrom: '#137fec',
            gradientTo: '#60a5fa',
            features: [
                {
                    icon: '🎯',
                    title: 'Cloud-Based',
                    description: 'Access anywhere, anytime'
                },
                {
                    icon: '🔒',
                    title: 'Secure & Private',
                    description: 'Your data is protected'
                },
                {
                    icon: '📈',
                    title: 'Scalable & Fast',
                    description: 'Built for performance'
                }
            ],
            buttonText: 'Start Browsing'
        }
    ];

    const totalSlides = slides.length;
    const progress = ((currentSlide + 1) / totalSlides) * 100;

    const handleNext = () => {
        if (currentSlide < totalSlides - 1) {
            setCurrentSlide(currentSlide + 1);
        }
    };

    const handlePrevious = () => {
        if (currentSlide > 0) {
            setCurrentSlide(currentSlide - 1);
        }
    };

    const handleStartBrowsing = () => {
        // Navigate to main app or dashboard
        // For now, you can redirect to your main app
        alert('Ready to start! This would navigate to your main dashboard.');
        // window.location.href = '/dashboard';
    };

    const slide = slides[currentSlide];

    return (
        <div
            className="relative min-h-screen w-full flex flex-col overflow-hidden"
            style={{ backgroundColor: bgDark }}
        >
            {/* Background with grid pattern */}
            <div className="absolute inset-0 z-0 bg-grid-pattern" style={{ backgroundColor: bgDark }}></div>

            {/* Animated gradient blobs */}
            <div
                className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full animate-pulse-glow transition-transform duration-300"
                style={{
                    backgroundColor: `${slide.gradientFrom}33`
                }}
            ></div>
            <div
                className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full animate-pulse-glow transition-transform duration-300"
                style={{
                    backgroundColor: `${slide.gradientTo}33`,
                    animationDelay: '2s'
                }}
            ></div>

            {/* Header */}
            <header className="relative z-50 flex items-center px-6 py-3 md:px-10 lg:px-16 w-full">
                <div className="flex items-center text-white gap-3">
                    <div className="w-10 h-10">
                        <img src="/Logo.png" alt="Optivue Logo" className="w-full h-full object-contain" />
                    </div>
                    <h2 className="text-white text-xl font-bold tracking-tight">Optivue.ai</h2>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-4">
                <div className="w-full max-w-6xl">
                    {/* Month Badge */}
                    {slide.month && (
                        <div className="flex justify-center mb-3">
                            <div
                                className="px-4 py-1 rounded-full text-white font-bold text-xs uppercase tracking-wide"
                                style={{
                                    backgroundColor: `${slide.gradientFrom}88`,
                                    backdropFilter: 'blur(10px)'
                                }}
                            >
                                {slide.month}
                            </div>
                        </div>
                    )}

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight text-center mb-4">
                        {slide.title}
                    </h1>

                    {/* Dual Floating Cards */}
                    {slide.image ? (
                        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-4 max-h-[50vh]">
                            {/* Left Card - Small Preview */}
                            {currentSlide > 0 && currentSlide < slides.length - 1 && (
                                <div className="hidden lg:block w-full lg:w-2/5 transform hover:scale-105 transition-transform duration-300">
                                    <div
                                        className="rounded-xl overflow-hidden shadow-xl border border-white/10 opacity-70"
                                        style={{
                                            boxShadow: `0 10px 40px rgba(0, 0, 0, 0.4)`
                                        }}
                                    >
                                        <img
                                            src={slides[currentSlide - 1]?.image || slide.image}
                                            alt="Previous"
                                            className="w-full h-auto object-cover"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Right Card - Main Featured */}
                            <div className={`w-full transform hover:scale-105 transition-transform duration-300 ${
                                currentSlide === 0 ? 'lg:w-3/5 mx-auto' : 'lg:w-3/5'
                            }`}>
                                <div
                                    className="rounded-xl overflow-hidden shadow-xl border border-white/10 relative"
                                    style={{
                                        boxShadow: `0 15px 50px rgba(0, 0, 0, 0.5), 0 0 30px ${slide.gradientFrom}44`
                                    }}
                                >
                                    <img
                                        src={slide.image}
                                        alt={slide.title}
                                        className="w-full h-auto object-cover max-h-[45vh]"
                                    />
                                    {/* Overlay Text on Image */}
                                    {slide.description && (
                                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-linear-to-t from-black/80 via-black/50 to-transparent">
                                            <p className="text-white text-xs md:text-sm font-medium leading-snug line-clamp-3">
                                                {slide.description}
                                            </p>
                                        </div>
                                    )}
                                </div>
                                {/* Button below card */}
                                {slide.buttonText && currentSlide < totalSlides - 1 && (
                                    <div className="flex justify-center mt-3">
                                        <button
                                            onClick={handleNext}
                                            className="px-6 py-2 rounded-full text-white font-bold text-sm transition-all hover:scale-105"
                                            style={{
                                                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                                boxShadow: `0 4px 20px rgba(0, 0, 0, 0.3)`
                                            }}
                                        >
                                            {slide.buttonText}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="w-full">

                            {/* Features Grid (for final slide) */}
                            {slide.features && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl mx-auto">
                                    {slide.features.map((feature, index) => (
                                        <div
                                            key={index}
                                            className="p-4 rounded-xl text-center transform hover:scale-105 transition-transform"
                                            style={{
                                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255, 255, 255, 0.1)'
                                            }}
                                        >
                                            <div className="text-3xl mb-2">{feature.icon}</div>
                                            <h3 className="text-lg font-bold text-white mb-1">{feature.title}</h3>
                                            <p className="text-white/70 text-xs">{feature.description}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>

            {/* Footer Navigation */}
            <footer className="relative z-50 w-full pb-4 px-6 md:px-10 lg:px-16 mt-4">
                <div className="flex items-center justify-between max-w-6xl mx-auto">
                    {/* Back Button */}
                    <button
                        onClick={handlePrevious}
                        disabled={currentSlide === 0}
                        className="w-12 h-12 rounded-full bg-white flex items-center justify-center transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{
                            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
                        }}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    {/* Next/Finish Button */}
                    {currentSlide < totalSlides - 1 ? (
                        <button
                            onClick={handleNext}
                            className="px-8 py-3 rounded-full bg-white flex items-center gap-2 font-bold text-sm transition-all hover:scale-105"
                            style={{
                                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
                            }}
                        >
                            <span>Next</span>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    ) : (
                        <button
                            onClick={handleStartBrowsing}
                            className="px-8 py-3 rounded-full bg-white flex items-center gap-2 font-bold text-sm transition-all hover:scale-105"
                            style={{
                                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
                            }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
                                <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                            <span>Start Browsing</span>
                        </button>
                    )}
                </div>

                {/* Progress Indicator */}
                <div className="mt-3 max-w-6xl mx-auto">
                    <div className="flex items-center justify-end gap-2">
                        <span className="text-white text-xs font-medium">
                            Progress {Math.round(progress)}%
                        </span>
                    </div>
                    <div className="w-full h-0.5 bg-white/20 rounded-full mt-1 overflow-hidden">
                        <div
                            className="h-full bg-white rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Story;
