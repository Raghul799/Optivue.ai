import React, { useState, useEffect, useRef } from 'react';

interface WelcomeProps {
  onNext?: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onNext }) => {
    const primaryColor = '#137fec';
    const bgDark = '#101922';

    // Mouse movement state
    const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
    const [cardPositions, setCardPositions] = useState<{ x: number, y: number }[]>([]);
    
    const animationFrameRef = useRef<number | undefined>(undefined);
    const lastMousePosRef = useRef({ x: 0.5, y: 0.5 });
    const velocityRef = useRef({ x: 0, y: 0 });

    // Floating card data - Microsoft Edge style layout with separate floating cards
    const floatingCards = [
        // Top edge loop
        { id: 1, image: '/image1.jpeg', initialX: 5, initialY: 8, rotation: -3, depth: 1.2, size: 'w-72 h-52', floatDelay: 0 },
        { id: 2, image: '/image2.png', initialX: 25, initialY: 2, rotation: 2, depth: 1.5, size: 'w-80 h-56', floatDelay: 0.5 },
        { id: 3, image: '/image3.png', initialX: 73, initialY: 2, rotation: -2, depth: 1.4, size: 'w-72 h-52', floatDelay: 1 },
        { id: 4, image: '/image4.png', initialX: 93, initialY: 8, rotation: 3, depth: 1.6, size: 'w-80 h-56', floatDelay: 1.5 },

        // Middle sides
        { id: 5, image: '/image5.png', initialX: 2, initialY: 45, rotation: -4, depth: 1.3, size: 'w-68 h-48', floatDelay: 2 },
        { id: 6, image: '/image6.png', initialX: 96, initialY: 45, rotation: 4, depth: 1.7, size: 'w-72 h-52', floatDelay: 2.5 },

        // Bottom edge loop
        { id: 7, image: '/image7.png', initialX: 22, initialY: 90, rotation: 2, depth: 1.5, size: 'w-80 h-56', floatDelay: 3 },
        { id: 8, image: '/image8.png', initialX: 76, initialY: 90, rotation: -2, depth: 1.4, size: 'w-72 h-52', floatDelay: 3.5 }
    ];

    // Initialize card positions
    useEffect(() => {
        setCardPositions(floatingCards.map(card => ({ x: card.initialX, y: card.initialY })));
    }, []);

    // Mouse movement animation loop with edge wrapping
    useEffect(() => {
        const wrapPosition = (pos: number, min: number = -10, max: number = 110) => {
            if (pos > max) return min + (pos - max);
            if (pos < min) return max - (min - pos);
            return pos;
        };

        const animate = () => {
            // Calculate velocity from mouse movement
            const deltaX = (mousePos.x - lastMousePosRef.current.x) * 100;
            const deltaY = (mousePos.y - lastMousePosRef.current.y) * 100;
            
            // Update velocity with smooth transition
            velocityRef.current.x = velocityRef.current.x * 0.9 + deltaX * 0.2;
            velocityRef.current.y = velocityRef.current.y * 0.9 + deltaY * 0.2;
            
            lastMousePosRef.current = { x: mousePos.x, y: mousePos.y };

            // Update card positions with velocity and wrapping
            setCardPositions(prev => prev.map((pos, index) => {
                const card = floatingCards[index];
                const newX = pos.x + velocityRef.current.x * card.depth * 0.2;
                const newY = pos.y + velocityRef.current.y * card.depth * 0.2;
                
                return {
                    x: wrapPosition(newX),
                    y: wrapPosition(newY)
                };
            }));

            animationFrameRef.current = requestAnimationFrame(animate);
        };

        animationFrameRef.current = requestAnimationFrame(animate);
        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [mousePos]);

    // Mouse move handler - track mouse position
    const handleMouseMove = (e: React.MouseEvent) => {
        setMousePos({
            x: e.clientX / window.innerWidth,
            y: e.clientY / window.innerHeight
        });
    };

    return (
        <div
            className="relative flex min-h-screen w-full flex-col overflow-hidden"
            style={{ backgroundColor: bgDark }}
            onMouseMove={handleMouseMove}
        >
            {/* Background with grid pattern */}
            <div className="absolute inset-0 z-0 bg-grid-pattern" style={{ backgroundColor: bgDark }}></div>

            {/* Animated gradient blobs */}
            <div
                className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full animate-pulse-glow transition-transform duration-300"
                style={{
                    backgroundColor: `${primaryColor}33`
                }}
            ></div>
            <div
                className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full animate-pulse-glow transition-transform duration-300"
                style={{
                    backgroundColor: 'rgba(147, 51, 234, 0.2)',
                    animationDelay: '2s'
                }}
            ></div>

            {/* Floating Cards with Drag Effect & Edge Wrapping */}
            {floatingCards.map((card, index) => {
                const pos = cardPositions[index] || { x: card.initialX, y: card.initialY };
                
                // Calculate distance from cursor for spotlight effect
                const cardCenterX = pos.x / 100;
                const cardCenterY = pos.y / 100;
                const distanceFromCursor = Math.sqrt(
                    Math.pow(mousePos.x - cardCenterX, 2) +
                    Math.pow(mousePos.y - cardCenterY, 2)
                );

                // Spotlight effect: zoom and brighten cards near cursor
                const spotlightRadius = 0.25;
                const spotlightIntensity = Math.max(0, 1 - (distanceFromCursor / spotlightRadius));
                const zoomScale = 1 + (spotlightIntensity * 0.12);
                const brightness = 0.8 + (spotlightIntensity * 0.3);

                return (
                    <div
                        key={card.id}
                        className={`absolute ${card.size} hidden lg:block pointer-events-none`}
                        style={{
                            left: `${pos.x}%`,
                            top: `${pos.y}%`,
                            transform: `
                                translate(-50%, -50%)
                                scale(${zoomScale})
                            `,
                            filter: `brightness(${brightness})`,
                            transition: 'filter 0.4s ease',
                            willChange: 'transform, filter'
                        }}
                    >
                        <div 
                            className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 backdrop-blur-sm"
                            style={{
                                boxShadow: `0 8px 32px rgba(0, 0, 0, 0.3), 0 0 20px ${primaryColor}15`
                            }}
                        >
                            <img
                                src={card.image}
                                alt={`Floating card ${card.id}`}
                                className="w-full h-full object-cover"
                                draggable="false"
                            />
                        </div>
                    </div>
                );
            })}

            {/* Header */}
            <header className="relative z-50 flex items-center justify-between px-6 py-5 md:px-10 lg:px-16 w-full">
                <div className="flex items-center gap-3 text-white">
                    <div className="w-12 h-12">
                        <img src="/Logo.png" alt="Optivue Logo" className="w-full h-full object-contain" />
                    </div>
                    <h2 className="text-white text-xl font-bold tracking-tight">Optivue.ai</h2>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 w-full h-full py-10 md:py-0 pointer-events-none">
                <div
                    className="glass-panel w-full max-w-2xl rounded-2xl p-6 md:p-10 flex flex-col items-center text-center gap-6 md:gap-8 transition-transform duration-500 hover:scale-[1.005] -mt-16 pointer-events-auto"
                >
                    <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center"
                        style={{
                            background: `linear-gradient(to bottom right, ${primaryColor}33, transparent)`,
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            boxShadow: `0 0 30px ${primaryColor}4D`
                        }}
                    >
                        <img src="/Logo.png" alt="Logo" className="w-15 h-10" />
                    </div>

                    <div className="space-y-4 max-w-2xl">
                        <h1
                            className="text-4xl md:text-6xl font-black leading-tight tracking-tight"
                            style={{
                                background: `linear-gradient(to right, ${primaryColor}, #60a5fa)`,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}
                        >
                            Optivue.ai
                        </h1>
                        <p className="text-base md:text-xl font-medium leading-relaxed max-w-xl mx-auto" style={{ color: '#cbd5e1' }}>
                            Optivue transforms complex data into crystal clear insights. Your vision, amplified by the power of neural precision.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                        <button
                            onClick={onNext}
                            className="group relative overflow-hidden flex min-w-35 cursor-pointer items-center justify-center rounded-xl h-12 px-8 text-white text-base font-bold transition-all hover:scale-[1.02] active:scale-[0.98]"
                            style={{
                                backgroundColor: primaryColor,
                                boxShadow: `0 0 20px ${primaryColor}66`
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#0d6edb';
                                e.currentTarget.style.boxShadow = `0 0 30px ${primaryColor}99`;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = primaryColor;
                                e.currentTarget.style.boxShadow = `0 0 20px ${primaryColor}66`;
                            }}
                        >
                            <span className="relative z-10 mr-2">Next</span>
                            <svg className="relative z-10 group-hover:translate-x-1 transition-transform" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" fill="currentColor" />
                            </svg>
                            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 skew-x-12"></div>
                        </button>
                    </div>
                </div>
            </main>
        </div >
    );
};

export default Welcome;
