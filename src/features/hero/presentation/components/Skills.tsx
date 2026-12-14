import { Card } from "@heroui/card";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { SKILLS_DATA } from "../../../../constants/hero/skills";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@heroui/button";

export default function Skills() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setCanScrollLeft(scrollLeft > 0);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { clientWidth } = scrollRef.current;
            const scrollAmount = clientWidth / 2;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto md:px-6 mb-16 sm:mb-20">
            <div className="flex items-center justify-between mb-6 sm:mb-8">
                <div className="text-left">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        My <span className="text-primary-color">Skills</span>
                    </h2>
                </div>
                
                <div className="flex gap-2">
                    <Button
                        isIconOnly
                        className="liquid-tactile--subtle rounded-full disabled:opacity-40"
                        onPress={() => scroll('left')}
                        isDisabled={!canScrollLeft}
                    >
                        <ChevronLeft size={24} />
                    </Button>
                    <Button
                        isIconOnly
                        className="liquid-tactile--subtle rounded-full disabled:opacity-40"
                        onPress={() => scroll('right')}
                        isDisabled={!canScrollRight}
                    >
                        <ChevronRight size={24} />
                    </Button>
                </div>
            </div>
            
            <div 
                className="relative overflow-x-auto hide-scrollbar"
                ref={scrollRef}
                onScroll={checkScroll}
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                <div className="flex gap-4 pb-4 px-4 min-w-max">
                    {SKILLS_DATA.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            viewport={{ once: true }}
                        >
                            <Card 
                                className="w-24 h-24 md:w-28 md:h-28 flex items-center justify-center glass-card is-interactive !rounded-2xl hover:!border-[var(--accent-border)] group cursor-pointer"
                            >
                                <skill.icon className="w-10 h-10 md:w-12 md:h-12 text-[var(--ink-3)] group-hover:text-[var(--accent)] transition-colors duration-300" />
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
