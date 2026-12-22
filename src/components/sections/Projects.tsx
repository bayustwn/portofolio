import { useRef, useState, type TouchEvent } from "react";
import { projects } from "../../data/portfolioData";
import type { Project } from "../../data/portfolioData";

const STACK_LABELS: Record<string, string> = {
    "react.svg": "React",
    "tailwind.svg": "Tailwind CSS",
    "typescript.svg": "TypeScript",
    "js.svg": "JavaScript",
    "android.svg": "Android",
    "figma.svg": "Figma",
    "kotlin.svg": "Kotlin",
    "bun.svg": "Bun",
    "hono.svg": "Hono",
    "prisma.svg": "Prisma",
    "mysql.svg": "MySQL",
    "postgresql.svg": "PostgreSQL",
    "drizzle.svg": "Drizzle ORM",
};

interface ProjectsProps {
    handlePreviewClick: (porto: Project) => void;
}

interface ProjectCardProps {
    porto: Project;
    onPreviewClick: (porto: Project) => void;
}

const arrowButtonClass =
    "absolute top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-black/55 text-white backdrop-blur-sm transition-colors hover:border-light-blue hover:bg-light-blue/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue";

const ProjectCard = ({ porto, onPreviewClick }: ProjectCardProps) => {
    const screenshots = porto.screenshots;
    const [current, setCurrent] = useState(0);
    const touchStart = useRef<{ x: number; y: number } | null>(null);
    const hasMultiple = screenshots.length > 1;
    const hasGithub = Boolean(porto.link.github && porto.link.github !== "null");
    const appDownload = porto.preview.app.endsWith(".apk") ? porto.preview.app : "";
    const hasPreview = Boolean(
        porto.preview.figma ||
        porto.preview.website ||
        porto.preview.app ||
        porto.preview.docs ||
        porto.preview.frontend ||
        porto.preview.backend
    );

    const goTo = (index: number) => {
        setCurrent((index + screenshots.length) % screenshots.length);
    };

    const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
        const touch = event.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
        if (!touchStart.current) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - touchStart.current.x;
        const dy = touch.clientY - touchStart.current.y;
        touchStart.current = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            goTo(current + (dx < 0 ? 1 : -1));
        }
    };

    return (
        <div className="flex relative z-10 flex-col gap-3 hover:z-30 focus-within:z-30">
            <div
                className="relative h-60 overflow-hidden rounded-lg"
                role="group"
                aria-roledescription="carousel"
                aria-label={`${porto.title} screenshots`}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <div
                    className="flex h-full transition-transform duration-300 ease-out"
                    style={{ transform: `translateX(-${current * 100}%)` }}
                >
                    {screenshots.map((screenshot, index) => (
                        <img
                            key={screenshot.image}
                            src={`/porto/${screenshot.image}`}
                            className="h-full w-full shrink-0 object-cover"
                            style={screenshot.position ? { objectPosition: screenshot.position } : undefined}
                            alt={`${porto.title} screenshot ${index + 1} of ${screenshots.length}`}
                            aria-hidden={index !== current}
                            loading={index === 0 ? "eager" : "lazy"}
                            draggable={false}
                        />
                    ))}
                </div>
                <div
                    className="pointer-events-none absolute inset-0 z-10 rounded-lg"
                    style={{
                        background:
                            "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)",
                    }}
                ></div>
                {hasMultiple && (
                    <>
                        <button
                            type="button"
                            onClick={() => goTo(current - 1)}
                            aria-label={`Previous screenshot of ${porto.title}`}
                            className={`${arrowButtonClass} left-2`}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            onClick={() => goTo(current + 1)}
                            aria-label={`Next screenshot of ${porto.title}`}
                            className={`${arrowButtonClass} right-2`}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>
                        <div className="absolute top-3 right-3 z-30 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-2 py-1.5 backdrop-blur-sm">
                            {screenshots.map((screenshot, index) => (
                                <button
                                    key={screenshot.image}
                                    type="button"
                                    onClick={() => goTo(index)}
                                    aria-label={`Show screenshot ${index + 1} of ${porto.title}`}
                                    aria-current={index === current ? "true" : undefined}
                                    className={`h-1.5 cursor-pointer rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue ${
                                        index === current
                                            ? "w-4 bg-light-blue"
                                            : "w-1.5 bg-white/55 hover:bg-white"
                                    }`}
                                />
                            ))}
                        </div>
                        <span className="sr-only" aria-live="polite">
                            Screenshot {current + 1} of {screenshots.length}
                        </span>
                    </>
                )}
                <h3 className="pointer-events-none absolute bottom-5 left-1/2 z-20 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 text-center text-lg text-white">
                    {porto.title}
                </h3>
            </div>
            <div className="flex flex-wrap gap-x-2 gap-y-1.5 items-center">
                <p className="text-xs text-light-gray shrink-0">Tech Stack:</p>
                <ul className="flex flex-row flex-wrap gap-2 items-center" aria-label="Tech stack">
                    {porto.stack.map((stack: string) => {
                        const label = STACK_LABELS[stack] ?? stack.replace(".svg", "");
                        return (
                            <li key={stack} className="relative stack-item">
                                <span
                                    tabIndex={0}
                                    aria-label={label}
                                    className="flex items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue"
                                >
                                    <img
                                        src={`/icons/${stack}`}
                                        className={`${stack === "android.svg" ? "h-6 w-6" : "h-5 w-5"} shrink-0 object-contain`}
                                        alt=""
                                        aria-hidden="true"
                                    />
                                    <span
                                        role="tooltip"
                                        className="stack-tooltip pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded border border-light-blue/50 bg-dark-gray px-2 py-0.5 text-[11px] font-medium leading-4 text-white shadow-[0_4px_12px_rgba(0,0,0,0.45)] transition-opacity duration-150"
                                    >
                                        {label}
                                    </span>
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
            <p className="text-left">{porto.description}</p>
            <div className="flex flex-row flex-wrap text-black gap-2 items-center">
                {hasGithub ? (
                    <a
                        href={porto.link.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-1 cursor-pointer bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue"
                    >
                        <span className="flex text-sm flex-row gap-2 items-center">
                            <span>Github</span>
                            <img src="/icons/right.svg" className="w-4" alt="" aria-hidden="true" />
                        </span>
                    </a>
                ) : (
                    <button
                        type="button"
                        className="px-2 py-1 bg-light-gray/90 cursor-not-allowed"
                        disabled
                    >
                        <span className="flex text-sm flex-row gap-2 items-center">
                            <span>Github</span>
                            <img src="/icons/right.svg" className="w-4" alt="" aria-hidden="true" />
                        </span>
                    </button>
                )}
                {appDownload && (
                    <a
                        href={appDownload}
                        download
                        className="px-2 py-1 cursor-pointer bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue"
                    >
                        <span className="flex text-sm flex-row gap-2 items-center">
                            <img
                                src="/icons/download.svg"
                                className="w-4"
                                alt=""
                                aria-hidden="true"
                            />
                            <span>Download APK</span>
                        </span>
                    </a>
                )}
                <button
                    type="button"
                    onClick={() => onPreviewClick(porto)}
                    disabled={!hasPreview}
                    className={`px-2 py-1 ${hasPreview
                        ? "cursor-pointer bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue"
                        : "bg-light-gray/90 cursor-not-allowed"
                        }`}
                >
                    <span className="flex text-sm flex-row gap-2 items-center">
                        <span>Preview</span>
                        <img src="/icons/right.svg" className="w-4" alt="" aria-hidden="true" />
                    </span>
                </button>
            </div>
        </div>
    );
};

const Projects = ({ handlePreviewClick }: ProjectsProps) => {
    return (
        <section
            id="project"
            className="relative border w-full h-fit mt-5 border-light-gray/40"
        >
            <img
                src="/icons/plus.svg"
                alt=""
                aria-hidden="true"
                className="absolute w-6 -top-3 -left-3"
            />
            <img
                src="/icons/plus.svg"
                alt=""
                aria-hidden="true"
                className="absolute w-6 -bottom-3 -right-3"
            />
            <img
                src="/icons/plus.svg"
                alt=""
                aria-hidden="true"
                className="absolute w-6 -top-3 -right-3"
            />
            <img
                src="/icons/plus.svg"
                alt=""
                aria-hidden="true"
                className="absolute w-6 -bottom-3 -left-3"
            />
            <div
                className="absolute z-1 inset-0 z-0"
                style={{
                    backgroundImage: `
        linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
      `,
                    backgroundSize: "50px 50px",
                }}
            ></div>
            <div className="bg-white mb-5 text-black font-semibold text-xl flex justify-center items-center w-fit h-fit">
                <p>Portofolio.</p>
            </div>
            <div className="grid p-5 mb-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 sm:gap-5">
                {projects.map((porto: Project) => (
                    <ProjectCard key={porto.title} porto={porto} onPreviewClick={handlePreviewClick} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
