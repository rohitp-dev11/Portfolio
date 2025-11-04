import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';

// --- ASSETS & CONSTANTS ---

const PROFILE_IMAGE_URL = 'https://raw.githubusercontent.com/rohitp-dev11/Portfolio-asset/main/Gemini_Generated_Image_3edc7v3edc7v3edc__1_-removebg-preview.png';

const NAV_LINKS = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
];

const SECTION_IDS = NAV_LINKS.map(link => link.href.substring(1));

// --- ICONS (as React Components) ---

const icons = {
  briefcase: (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
  ),
  code: (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
  ),
  sparkles: (props: React.SVGProps<SVGSVGElement>) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L10 17l-4 4 4-4 6.293-6.293a1 1 0 011.414 0L21 11" /></svg>
  ),
  academicCap: (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.905 59.905 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0l15.482 0m-15.482 0L12 10.147M5.75 8.757L12 3.493l6.25 5.264M12 20.904l4.25-2.428" /></svg>
  ),
  bookOpen: (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
  ),
  chip: (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 1.5m1-1.5l1 1.5m0 0l1.5 2.25m-1.5-2.25l-1.5 2.25m5.25 0l1.5 2.25m-1.5-2.25l-1.5 2.25M3.75 16.5l1.5-2.25m0 0l1.5 2.25m-1.5-2.25l-1.5 2.25m16.5 0l-1.5-2.25m0 0l-1.5 2.25m1.5-2.25l1.5 2.25m-16.5-9.75h16.5" /></svg>
  ),
  mail: (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
  ),
  linkedin: (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.25 6.5 1.75 1.75 0 016.5 8.25zM19 19h-3v-4.75c0-1.4-1.2-2.5-2.5-2.5S11 12.85 11 14.25V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c2.2 0 4.4 1.7 4.4 5.4z" /></svg>
  ),
  chevronRight: (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
  ),
};

// --- HOOKS ---

const useScrollSpy = (ids: string[], options?: IntersectionObserverInit) => {
    const [activeId, setActiveId] = useState<string>();
    const observer = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
        if (observer.current) {
            observer.current.disconnect();
        }
        observer.current = new IntersectionObserver((entries) => {
            let bestEntry: IntersectionObserverEntry | null = null;
            entries.forEach((entry) => {
                if(entry.isIntersecting) {
                     if(!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
                         bestEntry = entry;
                     }
                }
            });
            if (bestEntry) {
                setActiveId(bestEntry.target.id);
            }
        }, options);

        elements.forEach((el) => {
            if(el) observer.current?.observe(el)
        });
        return () => observer.current?.disconnect();
    }, [ids, options]);

    return activeId;
};


const useOnScreen = <T extends Element,>(ref: React.RefObject<T>, options?: IntersectionObserverInit): boolean => {
    const [isIntersecting, setIntersecting] = useState(false);
  
    const observerOptions = useMemo(() => options || {
        rootMargin: "0px",
        threshold: 0.2
    }, [options]);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIntersecting(true);
                if (ref.current) {
                  observer.unobserve(ref.current);
                }
            }
        }, observerOptions);

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [ref, observerOptions]);

    return isIntersecting;
};


// --- REUSABLE COMPONENTS ---

// FIX: Extended props with React.HTMLAttributes<HTMLElement> to allow passing native element props like `onSubmit`.
interface AnimatedElementProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
    as?: React.ElementType;
    delay?: string;
}

// FIX: Used rest/spread properties to pass any additional props to the underlying component.
const AnimatedElement: React.FC<AnimatedElementProps> = ({ children, className, as: Component = 'div', delay = '0ms', ...rest }) => {
    const ref = useRef<HTMLDivElement>(null);
    const onScreen = useOnScreen(ref);
    return (
        <Component
            ref={ref}
            className={`transition-all duration-700 ease-out ${onScreen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
            style={{ transitionDelay: delay }}
            {...rest}
        >
            {children}
        </Component>
    );
};

interface SectionProps {
    id: string;
    children: React.ReactNode;
    className?: string;
}

const Section: React.FC<SectionProps> = ({ id, children, className = '' }) => (
    <section id={id} className={`w-full min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 ${className}`}>
        <div className="container mx-auto max-w-5xl">
            {children}
        </div>
    </section>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-4xl md:text-5xl font-serif text-center text-text-main mb-12">
        {children}
    </h2>
);

const Button: React.FC<{
    children: React.ReactNode,
    onClick?: (e: React.MouseEvent<HTMLElement>) => void,
    href?: string,
    variant?: 'primary' | 'secondary' | 'outline',
    className?: string,
    type?: 'button' | 'submit' | 'reset',
}> = ({ children, onClick, href, variant = 'primary', className = '', type = 'button' }) => {
    
    const createRipple = (event: React.MouseEvent<HTMLElement>) => {
        const element = event.currentTarget;
        const circle = document.createElement("span");
        const diameter = Math.max(element.clientWidth, element.clientHeight);
        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - element.getBoundingClientRect().left - radius}px`;
        circle.style.top = `${event.clientY - element.getBoundingClientRect().top - radius}px`;
        circle.classList.add("ripple");

        const ripple = element.getElementsByClassName("ripple")[0];
        if (ripple) {
            ripple.remove();
        }
        element.appendChild(circle);
    };

    const baseClasses = "relative overflow-hidden inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold tracking-wide transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2";
    
    const variantClasses = {
        primary: "bg-accent text-white hover:bg-pink-700 focus:ring-accent",
        secondary: "bg-primary text-accent hover:bg-pink-200 focus:ring-accent",
        outline: "border-2 border-primary text-accent hover:bg-primary focus:ring-accent",
    };

    const finalClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;
    
    if (href) {
        const isExternal = href.startsWith('http');
        const isScrollLink = href.startsWith('#');

        const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
            createRipple(e);
            if (isScrollLink) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
            if(onClick) onClick(e);
        };
        
        return (
            <a href={href} className={finalClasses} onClick={handleLinkClick} target={isExternal ? "_blank" : undefined} rel={isExternal ? "noopener noreferrer" : undefined}>
                {children}
            </a>
        );
    }

    const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        createRipple(e);
        if (onClick) onClick(e);
    }

    return (
        <button className={finalClasses} onClick={handleButtonClick} type={type}>
            {children}
        </button>
    );
};

// --- SECTIONAL COMPONENTS ---

const Header: React.FC<{ activeId?: string }> = ({ activeId }) => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (menuOpen) {
            setMenuOpen(false);
        }
    };

    return (
        <header className="fixed top-0 left-0 w-full z-50 p-2 sm:p-4 transition-all duration-300">
            <div className={`
                max-w-6xl mx-auto rounded-2xl sm:rounded-full 
                transition-all duration-300 overflow-hidden
                ${scrolled ? 'bg-background/95 backdrop-blur-lg shadow-gentle border border-primary' : 'bg-primary/95 backdrop-blur-lg'}
            `}>
                <nav className="px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="text-2xl font-serif font-bold text-accent">Farha Khan</a>
                        <div className="hidden md:flex items-center space-x-8">
                            {NAV_LINKS.map(link => (
                                <a key={link.name} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className={`relative text-text-main hover:text-accent transition-colors duration-300 ${activeId === link.href.substring(1) ? 'text-accent' : ''}`}>
                                    {link.name}
                                    {activeId === link.href.substring(1) && (
                                        <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-accent"></span>
                                    )}
                                </a>
                            ))}
                        </div>
                        <div className="hidden md:block">
                            <Button href="https://linkedin.com/in/farha-khan-b912ba217" variant="outline" className="px-5 py-2 text-sm">Let's Connect</Button>
                        </div>
                        <div className="md:hidden">
                            <button onClick={() => setMenuOpen(!menuOpen)} className="text-text-main focus:outline-none">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                                </svg>
                            </button>
                        </div>
                    </div>
                </nav>
                {menuOpen && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
                            {NAV_LINKS.map(link => (
                                <a key={link.name} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className={`block px-3 py-2 rounded-md text-base font-medium w-full text-center ${activeId === link.href.substring(1) ? 'text-accent bg-pink-100' : 'text-text-main'}`}>
                                    {link.name}
                                </a>
                            ))}
                            <Button href="https://linkedin.com/in/farha-khan-b912ba217" variant="primary" className="mt-4 w-full">Let's Connect</Button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

const Hero = () => (
    <Section id="home" className="!min-h-screen">
        <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="text-center md:text-left">
                <AnimatedElement as="h2" className="text-lg text-text-secondary font-sans">Hi, I’m</AnimatedElement>
                <AnimatedElement as="h1" delay="150ms" className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-text-main my-4">Farha Khan</AnimatedElement>
                <AnimatedElement as="p" delay="300ms" className="text-lg md:text-xl text-text-secondary italic max-w-md mx-auto md:mx-0">
                    “Engineer by degree, Writer by soul, and eternal learner by heart.”
                </AnimatedElement>
                <AnimatedElement as="div" delay="450ms" className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                    <Button href="https://linkedin.com/in/farha-khan-b912ba217" variant="primary">My LinkedIn</Button>
                    <Button href="#projects" variant="secondary">View My Work</Button>
                </AnimatedElement>
            </div>
            <div className="relative flex justify-center items-center">
                <div className="absolute w-full h-full max-w-md bg-gradient-to-br from-primary via-pink-50 to-background rounded-full blur-3xl opacity-60"></div>
                <AnimatedElement as="div" delay="200ms" className="relative animate-subtle-float">
                    <img src={PROFILE_IMAGE_URL} alt="Farha Khan Illustration" className="w-full max-w-md h-auto object-cover drop-shadow-lg" />
                </AnimatedElement>
            </div>
        </div>
    </Section>
);

const About = () => (
    <Section id="about">
        <div className="text-center">
            <SectionTitle>About Me</SectionTitle>
            <AnimatedElement>
                <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
                    I’m Farha Khan, an Electronics and Communication Engineer by degree, a Writer by soul, and an eternal learner by heart. From decoding circuits to decoding emotions, my journey has led me through teaching, beauty blogging, and authorship. My mission is to create meaningful connections where words heal, teach, and transform.
                </p>
            </AnimatedElement>
            <AnimatedElement delay="200ms">
                <p className="text-2xl font-serif italic text-accent my-8">
                    “Where intellect meets empathy, innovation meets imagination.”
                </p>
            </AnimatedElement>
            <AnimatedElement delay="400ms">
                <Button href="https://farhakhan9016.wordpress.com/?_gl=1*dg9xh4*_gcl_au*NjgzNzk4ODU1LjE3NDExODY5MDE" variant="primary">
                    💫 Read My Blog
                </Button>
            </AnimatedElement>
        </div>
    </Section>
);

const Education = () => {
    const educationData = [
        {
            degree: "M.Tech in Digital Communication",
            university: "RGPV, Bhopal",
            years: "2017–2019",
            grade: "Grade: 8.66",
            details: "Thesis: Robust and Blind Multiple Image Watermarking Using CNN and DWT in Video. Highlights: CNN-DWT, MATLAB, PSNR/MSE validation."
        },
        {
            degree: "B.E. in Electronics & Communication Engineering",
            university: "All Saints’ College of Technology, Bhopal",
            years: "2013-2017",
            grade: "Grade: 8.52",
            details: "Internship: Indian Railways – Signal & Transmission Dept. Project: Fuel Level Measurement in Dual-Tank Bike Using Hall Effect Sensor."
        }
    ];

    return (
        <Section id="education" className="bg-secondary">
            <SectionTitle>Education</SectionTitle>
            <div className="relative max-w-2xl mx-auto">
                <div className="absolute left-1/2 w-1 h-full bg-primary -translate-x-1/2"></div>
                {educationData.map((item, index) => (
                    <AnimatedElement key={index} className="mb-12">
                        <div className={`flex items-center w-full ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                            <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                                <div className="bg-surface p-6 rounded-lg shadow-gentle hover:shadow-gentle-hover transition-shadow duration-300">
                                    <p className="text-xs text-accent font-semibold uppercase">{item.years}</p>
                                    <h3 className="text-xl font-serif font-bold text-text-main mt-1">{item.degree}</h3>
                                    <p className="text-md text-text-secondary">{item.university}</p>
                                    <p className="text-sm text-text-secondary font-bold mt-2">{item.grade}</p>
                                    <p className="text-sm text-text-secondary mt-2">{item.details}</p>
                                </div>
                            </div>
                        </div>
                        <div className="absolute left-1/2 w-4 h-4 bg-accent rounded-full -translate-x-1/2 border-4 border-background"></div>
                    </AnimatedElement>
                ))}
            </div>
        </Section>
    );
};

const Experience = () => {
    const experienceData = [
        {
            role: "Assistant Professor",
            company: "Mittal Group of Institutes",
            duration: "Nov 2020 – Present",
            description: "Taught IoT, Microprocessors, and Communication subjects. Known for innovative teaching and student mentorship."
        },
        {
            role: "Content Writer",
            company: "Freelance",
            duration: "Jan 2024 – Present",
            description: "Writes brand content, blogs, and self-growth stories. Author of 'From Unnoticed to Being Remembered'."
        }
    ];

    return (
        <Section id="experience">
            <SectionTitle>Experience</SectionTitle>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {experienceData.map((job, index) => (
                    <AnimatedElement key={index} delay={`${index * 150}ms`} as="div" className="bg-surface p-8 rounded-xl shadow-gentle hover:shadow-gentle-hover hover:-translate-y-2 transition-all duration-300">
                        <p className="text-xs text-accent font-semibold uppercase">{job.duration}</p>
                        <h3 className="text-2xl font-serif font-bold text-text-main mt-2">{job.role}</h3>
                        <p className="text-md font-semibold text-text-secondary">{job.company}</p>
                        <p className="text-text-secondary mt-4">{job.description}</p>
                    </AnimatedElement>
                ))}
            </div>
        </Section>
    );
};

const Skills = () => {
    const skillsData = {
        Technical: ["Electronics", "Communication Systems", "IoT", "MATLAB"],
        Creative: ["Creative Writing & Storytelling", "Copywriting for Brands", "Blog Writing", "Content Writing", "Personal Branding"],
        Professional: ["Communication", "Academic Presentation", "Curriculum Design", "Mentoring", "Teaching", "Public Speaking"]
    };

    return (
        <Section id="skills" className="bg-secondary">
            <SectionTitle>Skills</SectionTitle>
            <div className="grid md:grid-cols-3 gap-8">
                {Object.entries(skillsData).map(([category, skills], i) => (
                    <AnimatedElement key={category} delay={`${i * 150}ms`}>
                        <div className="bg-surface p-6 rounded-lg h-full shadow-gentle">
                            <h3 className="text-xl font-serif font-bold text-accent mb-4">{category}</h3>
                            <ul className="space-y-2">
                                {skills.map(skill => (
                                    <li key={skill} className="flex items-center text-text-secondary">
                                        <icons.chevronRight className="w-4 h-4 mr-2 text-accent flex-shrink-0" />
                                        <span>{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </AnimatedElement>
                ))}
            </div>
        </Section>
    );
};

const Services = () => {
    const servicesData = [
        { title: "Personal Branding", description: "Helping individuals express their authentic digital voice." },
        { title: "Writing Services", description: "Storytelling and SEO-based content that connects emotionally." },
        { title: "Content Creation", description: "Blogs, brand copy, and lifestyle pieces that engage and inspire." }
    ];

    return (
        <Section id="services">
            <SectionTitle>What I Offer</SectionTitle>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {servicesData.map((service, index) => (
                    <AnimatedElement key={index} delay={`${index * 150}ms`}>
                        <div className="group bg-surface p-8 text-center rounded-xl shadow-gentle hover:shadow-gentle-hover hover:-translate-y-2 transition-all duration-300 h-full flex flex-col justify-center">
                            <h3 className="text-2xl font-serif font-bold text-text-main group-hover:text-accent transition-colors duration-300">{service.title}</h3>
                            <p className="text-text-secondary mt-4">{service.description}</p>
                        </div>
                    </AnimatedElement>
                ))}
            </div>
            <AnimatedElement delay="450ms" as="div" className="text-center mt-12">
                <Button href="https://linkedin.com/in/farha-khan-b912ba217" variant="primary">Work With Me</Button>
            </AnimatedElement>
        </Section>
    );
};

const Projects = () => {
    const projectsData = [
        {
            title: "From Unnoticed to Being Remembered",
            category: "Book",
            description: "A self-help book to inspire readers to rise, heal, and find purpose through words. Available on Amazon and Flipkart.",
            link: "https://amzn.in/d/5viJqVB",
            Icon: icons.bookOpen
        },
        {
            title: "Robust Image Watermarking in Video",
            category: "M.Tech Thesis",
            description: "Developed a blind, multiple image watermarking technique using Convolutional Neural Networks (CNN) and Discrete Wavelet Transform (DWT).",
            Icon: icons.chip
        },
        {
            title: "Dual-Tank Fuel Level Measurement",
            category: "B.E. Project",
            description: "Designed and implemented a system using a Hall Effect Sensor to accurately measure fuel levels in a dual-tank motorcycle.",
            Icon: icons.code
        }
    ];

    return (
        <Section id="projects" className="bg-secondary">
            <SectionTitle>Projects</SectionTitle>
            <div className="grid md:grid-cols-3 gap-8">
                {projectsData.map((project, index) => (
                    <AnimatedElement key={index} delay={`${index * 150}ms`}>
                        <div className="bg-surface p-8 rounded-xl shadow-gentle hover:shadow-gentle-hover hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
                            <div className="flex-shrink-0">
                                <project.Icon className="w-10 h-10 text-accent mb-4" />
                                <p className="text-xs text-accent font-semibold uppercase">{project.category}</p>
                                <h3 className="text-xl font-serif font-bold text-text-main mt-1">{project.title}</h3>
                            </div>
                            <p className="text-text-secondary mt-4 flex-grow">{project.description}</p>
                            {project.link && (
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-accent font-semibold mt-6 inline-block hover:underline">
                                    Learn More &rarr;
                                </a>
                            )}
                        </div>
                    </AnimatedElement>
                ))}
            </div>
        </Section>
    );
};


const Contact = () => {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const name = formData.get('name') || 'there';

        alert(`Thank you for your message, ${name}! I will get back to you soon.`);
        form.reset();
    };
    
    return (
        <Section id="contact">
            <div className="text-center">
                <SectionTitle>Get In Touch</SectionTitle>
                <AnimatedElement as="p" className="text-lg text-text-secondary max-w-2xl mx-auto mb-10">
                    “Let’s collaborate, grow together, and turn words into impact.”
                </AnimatedElement>
                
                <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-12">
                    <AnimatedElement delay="150ms">
                        <a href="mailto:Farhakhan1609@gmail.com" className="flex items-center gap-3 text-lg text-text-main hover:text-accent transition-colors">
                            <icons.mail className="w-6 h-6" />
                            Farhakhan1609@gmail.com
                        </a>
                    </AnimatedElement>
                    <AnimatedElement delay="300ms">
                         <a href="https://linkedin.com/in/farha-khan-b912ba217" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg text-text-main hover:text-accent transition-colors">
                            <icons.linkedin className="w-6 h-6" />
                            /farha-khan-b912ba217
                        </a>
                    </AnimatedElement>
                </div>

                <AnimatedElement delay="450ms" as="form" onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4 text-left">
                    <input type="text" name="name" placeholder="Your Name" required className="w-full p-4 rounded-lg border border-secondary bg-background focus:ring-2 focus:ring-primary focus:outline-none transition" />
                    <input type="email" name="email" placeholder="Your Email" required className="w-full p-4 rounded-lg border border-secondary bg-background focus:ring-2 focus:ring-primary focus:outline-none transition" />
                    <textarea name="message" placeholder="Your Message" rows={5} required className="w-full p-4 rounded-lg border border-secondary bg-background focus:ring-2 focus:ring-primary focus:outline-none transition"></textarea>
                    <div className="text-center">
                        <Button type="submit" variant="primary" className="w-full md:w-auto">Send Message</Button>
                    </div>
                </AnimatedElement>
            </div>
        </Section>
    )
};

const Footer = () => (
    <footer className="bg-secondary text-center py-8">
        <div className="container mx-auto">
            <a href="https://farhakhan9016.wordpress.com/?_gl=1*dg9xh4*_gcl_au*NjgzNzk4ODU1LjE3NDExODY5MDE" target="_blank" rel="noopener noreferrer" className="group text-lg text-text-secondary hover:text-accent transition-colors duration-300">
                ✨ Like reading soulful reflections? 
                <span className="font-semibold group-hover:underline"> Read My Blog</span>
            </a>
            <p className="text-sm text-gray-400 mt-4">&copy; {new Date().getFullYear()} Farha Khan. All Rights Reserved.</p>
        </div>
    </footer>
);

export default function App() {
    const activeId = useScrollSpy(SECTION_IDS, { rootMargin: '-150px 0px -40% 0px' });
    return (
        <>
            <Header activeId={activeId} />
            <main>
                <Hero />
                <About />
                <Education />
                <Experience />
                <Skills />
                <Services />
                <Projects />
                <Contact />
            </main>
            <Footer />
        </>
    );
}