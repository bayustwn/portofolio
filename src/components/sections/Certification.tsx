import ActionBar from "../ui/actionBar";
import { certifications } from "../../data/portfolioData";

interface CertificationProps {
    handleImageClick: (imageSrc: string) => void;
}

const Certification = ({ handleImageClick }: CertificationProps) => {
    return (
        <div id="certification" className="border border-light-gray/40 h-fit p-5 rounded-lg">
            <ActionBar />
            <h1 className="text-light-gray mt-5">
                ~$ Bayu Setiawan/ <span className="text-light-blue">Certification</span>
            </h1>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
                {certifications.map((cert, index) => {
                    return (
                        <button
                            type="button"
                            className="block w-full cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue"
                            key={cert}
                            onClick={() => handleImageClick(`/cert/${cert}`)}
                            aria-label={`Buka sertifikat ${index + 1}`}
                        >
                            <img
                                className="w-full object-cover rounded-lg hover:scale-95 transform transition-all"
                                src={`/cert/${cert}`}
                                alt={`Sertifikat ${index + 1}`}
                            />
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default Certification;
