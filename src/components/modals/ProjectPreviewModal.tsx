import { useEffect, useRef } from "react";
import type { Project } from "../../data/portfolioData";

interface ProjectPreviewModalProps {
    isOpen: boolean;
    portfolio: Project | null;
    onClose: () => void;
}

const previewLinkClass =
    "w-full rounded-full border border-light-gray text-white cursor-pointer bg-light-gray/8 transition-all hover:bg-light-gray/5 py-2 px-4 flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue";

const ProjectPreviewModal = ({
    isOpen,
    portfolio,
    onClose,
}: ProjectPreviewModalProps) => {
    const isVisible = isOpen && Boolean(portfolio);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (!isVisible) return;

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        const previousOverflow = document.body.style.overflow;
        const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        const video = videoRef.current;
        if (video && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            video.muted = true;
            void video.play().catch(() => {});
        }

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = previousOverflow;
            previouslyFocused?.focus();
        };
    }, [isVisible, onClose]);

    if (!isOpen || !portfolio) return null;

    const previewVideo = portfolio.preview.video;
    const prefersReducedMotion =
        typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const previewLinks = [
        { label: "Figma", href: portfolio.preview.figma },
        { label: "Website", href: portfolio.preview.website },
        {
            label: portfolio.preview.app.endsWith(".apk") ? "Download APK" : "App",
            href: portfolio.preview.app,
        },
        { label: "API Documentation", href: portfolio.preview.docs },
        { label: "Source Code Frontend", href: portfolio.preview.frontend },
        { label: "Source Code Backend", href: portfolio.preview.backend },
    ].filter((link): link is { label: string; href: string } => Boolean(link.href));

    return (
        <div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-preview-title"
                className={`bg-dark-gray rounded-lg p-6 w-full max-h-[90vh] overflow-y-auto ${
                    previewVideo ? "max-w-3xl" : "max-w-sm"
                }`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-4 gap-4">
                    <h3 id="project-preview-title" className="text-xl font-semibold text-white">
                        {portfolio.title}
                    </h3>
                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup preview project"
                        className="text-gray-500 hover:text-white cursor-pointer text-2xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue"
                    >
                        ×
                    </button>
                </div>

                {previewVideo && (
                    <div className="mb-4 overflow-hidden rounded-lg bg-black aspect-video ring-1 ring-white/10">
                        <video
                            key={previewVideo.src}
                            ref={videoRef}
                            src={previewVideo.src}
                            poster={previewVideo.poster}
                            className="h-full w-full"
                            controls
                            muted
                            loop
                            playsInline
                            autoPlay={!prefersReducedMotion}
                            preload="metadata"
                            aria-label={`Video demo ${portfolio.title}`}
                        />
                    </div>
                )}

                <div className="space-y-3">
                    {previewLinks.length > 0 ? (
                        previewLinks.map((link) => {
                            const isDownload = link.href.endsWith(".apk");
                            return (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    download={isDownload ? "" : undefined}
                                    target={isDownload ? undefined : "_blank"}
                                    rel={isDownload ? undefined : "noopener noreferrer"}
                                    className={previewLinkClass}
                                >
                                    {isDownload && (
                                        <img
                                            src="/icons/download.svg"
                                            className="w-4"
                                            alt=""
                                            aria-hidden="true"
                                        />
                                    )}
                                    {link.label}
                                </a>
                            );
                        })
                    ) : (
                        <p className="text-light-gray text-center py-4">
                            No preview links available for this project.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectPreviewModal;
