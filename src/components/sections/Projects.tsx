import { projects } from "../../data/portfolioData";
import type { Project } from "../../data/portfolioData";

const STACK_LABELS: Record<string, string> = {
    "react.svg": "React",
    "vite.svg": "Vite",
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
};

interface ProjectsProps {
    handlePreviewClick: (porto: Project) => void;
}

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
                {projects.map((porto: Project, index: number) => {
                    const hasGithub = Boolean(porto.link.github && porto.link.github !== "null");
                    const hasPreview = Boolean(
                        porto.preview.figma ||
                        porto.preview.website ||
                        porto.preview.app ||
                        porto.preview.frontend ||
                        porto.preview.backend
                    );

                    return (
                        <div key={index} className="flex z-10 flex-col gap-3">
                            <div className="relative">
                                <img
                                    src={`/porto/${porto.image}`}
                                    className="w-full h-60 object-cover rounded-lg"
                                    style={porto.imagePosition ? { objectPosition: porto.imagePosition } : undefined}
                                    alt={porto.title}
                                />
                                <div
                                    className="absolute inset-0 rounded-lg"
                                    style={{
                                        background:
                                            "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)",
                                    }}
                                ></div>
                                <h3 className="absolute bottom-5 left-1/2 transform -translate-x-1/2 text-white text-lg">
                                    {porto.title}
                                </h3>
                            </div>
                            <div className="flex flex-wrap gap-x-2 gap-y-1.5 items-center">
                                <p className="text-xs text-light-gray shrink-0">Tech Stack:</p>
                                <div className="flex flex-row flex-wrap gap-2 items-center">
                                    {porto.stack.map((stack: string) => {
                                        const label = STACK_LABELS[stack] ?? stack.replace(".svg", "");
                                        return (
                                            <img
                                                key={stack}
                                                src={`/icons/${stack}`}
                                                className={`${stack == "android.svg" ? "w-5" : "w-3"} shrink-0`}
                                                alt={label}
                                                title={label}
                                            />
                                        );
                                    })}
                                </div>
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
                                <button
                                    type="button"
                                    onClick={() => handlePreviewClick(porto)}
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
                })}
            </div>
        </section>
    );
};

export default Projects;
