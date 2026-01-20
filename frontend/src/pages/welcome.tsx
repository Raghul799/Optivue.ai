import React, { useState, useEffect, useRef } from 'react';

const Welcome: React.FC = () => {
    const primaryColor = '#137fec';
    const bgDark = '#101922';

    // Mouse parallax state (no clicking required)
    const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const animationFrameRef = useRef<number | undefined>(undefined);
    const targetOffsetRef = useRef({ x: 0, y: 0 });

    // Floating card data - Microsoft Edge style layout
    const floatingCards = [
        // Top row - perfectly straight with maximum spacing
        { id: 1, image: '/image1.jpeg', position: 'left-[1%] top-[12%]', rotation: 0, depth: 1.4, size: 'w-60 h-40' },
        { id: 2, image: '/image2.png', position: 'left-[22%] top-[3%]', rotation: 0, depth: 1.6, size: 'w-64 h-[11rem]' },
        { id: 3, image: '/image3.png', position: 'right-[22%] top-[3%]', rotation: 0, depth: 1.5, size: 'w-60 h-40' },
        { id: 4, image: '/image4.png', position: 'right-[1%] top-[12%]', rotation: 0, depth: 1.7, size: 'w-64 h-[11rem]' },

        // Middle sides - perfectly straight with clear separation
        { id: 5, image: '/image5.png', position: 'left-[1%] top-[50%]', rotation: 0, depth: 1.3, size: 'w-56 h-[9.5rem]' },
        { id: 6, image: '/image6.png', position: 'right-[1%] top-[50%]', rotation: 0, depth: 1.8, size: 'w-60 h-40' },

        // Bottom row - perfectly straight with maximum spacing
        { id: 7, image: '/image7.png', position: 'left-[18%] bottom-[8%]', rotation: 0, depth: 1.5, size: 'w-64 h-[11rem]' },
        { id: 8, image: '/image8.png', position: 'right-[18%] bottom-[8%]', rotation: 0, depth: 1.6, size: 'w-60 h-40' }
    ];

    // Smooth animation loop with lerp (linear interpolation)
    useEffect(() => {
        const lerp = (start: number, end: number, factor: number) => {
            return start + (end - start) * factor;
        };

        const animate = () => {
            // Smooth parallax with lerp
            setOffset({
                x: lerp(offset.x, targetOffsetRef.current.x, 0.1),
                y: lerp(offset.y, targetOffsetRef.current.y, 0.1)
            });
            animationFrameRef.current = requestAnimationFrame(animate);
        };

        animationFrameRef.current = requestAnimationFrame(animate);
        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [offset]);

    // Mouse move handler - parallax based on mouse position
    const handleMouseMove = (e: React.MouseEvent) => {
        // Normalize mouse position to -1 to 1 range
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        setMousePos({
            x: e.clientX / window.innerWidth,
            y: e.clientY / window.innerHeight
        });

        // Set parallax offset based on mouse position
        const maxOffset = 50;
        targetOffsetRef.current = {
            x: x * maxOffset,
            y: y * maxOffset
        };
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
                    backgroundColor: `${primaryColor}33`,
                    transform: `translate(${-offset.x * 0.3}px, ${-offset.y * 0.3}px)`
                }}
            ></div>
            <div
                className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full animate-pulse-glow transition-transform duration-300"
                style={{
                    backgroundColor: 'rgba(147, 51, 234, 0.2)',
                    animationDelay: '2s',
                    transform: `translate(${-offset.x * 0.2}px, ${-offset.y * 0.2}px)`
                }}
            ></div>

            {/* Floating Cards with Drag-Based Parallax & Spotlight Zoom */}
            {floatingCards.map((card) => {
                // Calculate distance from cursor for spotlight effect
                const cardCenterX = parseFloat(card.position.split('left-[')[1]?.split('%]')[0] || card.position.split('right-[')[1]?.split('%]')[0] || '50') / 100;
                const cardCenterY = parseFloat(card.position.split('top-[')[1]?.split('%]')[0] || card.position.split('bottom-[')[1]?.split('%]')[0] || '50') / 100;
                const distanceFromCursor = Math.sqrt(
                    Math.pow(mousePos.x - cardCenterX, 2) +
                    Math.pow(mousePos.y - cardCenterY, 2)
                );

                // Spotlight effect: zoom and brighten cards near cursor
                const spotlightRadius = 0.3;
                const spotlightIntensity = Math.max(0, 1 - (distanceFromCursor / spotlightRadius));
                const zoomScale = 1 + (spotlightIntensity * 0.15); // Subtle zoom
                const brightness = 1 + (spotlightIntensity * 0.2); // Subtle brightness

                return (
                    <div
                        key={card.id}
                        className={`absolute ${card.position} ${card.size} hidden lg:block pointer-events-none`}
                        style={{
                            transform: `
                                translate(${-offset.x * card.depth}px, ${-offset.y * card.depth}px) 
                                rotate(${card.rotation + offset.x * 0.05}deg)
                                scale(${zoomScale})
                            `,
                            filter: `brightness(${brightness})`,
                            transition: 'transform 0.3s ease, filter 0.3s ease',
                            willChange: 'transform, filter'
                        }}
                    >
                        <div className="w-full h-full rounded-xl overflow-hidden shadow-2xl">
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
                    <div className="size-8" style={{ color: primaryColor }}>
                        <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z"
                                fill="currentColor"
                            />
                        </svg>
                    </div>
                    <h2 className="text-white text-xl font-bold tracking-tight">Optivue.ai</h2>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 w-full h-full py-10 md:py-0">
                <div
                    className="glass-panel w-full max-w-2xl rounded-2xl p-6 md:p-10 flex flex-col items-center text-center gap-6 md:gap-8 transition-transform duration-500 hover:scale-[1.005] -mt-16"
                    style={{
                        transform: `translate(${-offset.x * 0.1}px, ${-offset.y * 0.1}px)`,
                        transition: 'transform 0.3s ease'
                    }}
                >
                    <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center"
                        style={{
                            background: `linear-gradient(to bottom right, ${primaryColor}33, transparent)`,
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            boxShadow: `0 0 30px ${primaryColor}4D`
                        }}
                    >
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: primaryColor }}>
                            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="currentColor" />
                        </svg>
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
                            className="group relative overflow-hidden flex min-w-[140px] cursor-pointer items-center justify-center rounded-xl h-12 px-8 text-white text-base font-bold transition-all"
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
                            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 skew-x-12"></div>
                        </button>
                    </div>
                </div>
            </main>
        </div >
    );
};

export default Welcome;
