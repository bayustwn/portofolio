import { socials } from "../../data/portfolioData";

const Contact = () => {
    return (
        <section id="contact" className="flex items-center w-full md:w-fit mt-10 flex-col gap-3">
            <h1 className="font-semibold text-3xl">Contact</h1>
            <div className="relative flex flex-row border border-light-gray/40 p-3 bg-light-gray/8 gap-5">
                <div
                    className="absolute z-1 inset-0 z-0"
                    style={{
                        backgroundImage: `
        linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)
      `,
                        backgroundSize: "20px 20px",
                    }}
                ></div>
                <img
                    src="/icons/plus.svg"
                    alt=""
                    aria-hidden="true"
                    className="absolute w-5 -bottom-3 -right-3"
                />
                <a
                    href={socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex z-10 flex-row gap-3 items-center transition-colors hover:text-light-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue"
                >
                    <img src="/icons/github.svg" alt="" aria-hidden="true" className="w-5" />
                    <p>bayustwn</p>
                </a>
                <a
                    href={socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex z-10 flex-row gap-3 items-center transition-colors hover:text-light-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue"
                >
                    <img src="/icons/linkedin.svg" alt="" aria-hidden="true" className="w-5" />
                    <p>bayusetiawan04</p>
                </a>
            </div>
        </section>
    );
};

export default Contact;
