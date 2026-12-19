import { useCallback, useEffect, useRef, useState } from 'react';

interface ImageModalProps {
  isOpen: boolean;
  imageSrc: string;
  onClose: () => void;
}

const ImageModal = ({ isOpen, imageSrc, onClose }: ImageModalProps) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleClose = useCallback(() => {
    if (closeTimeoutRef.current !== null) return;

    setIsAnimating(false);
    closeTimeoutRef.current = window.setTimeout(() => {
      closeTimeoutRef.current = null;
      onClose();
    }, 200);
  }, [onClose]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    setIsAnimating(true);
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Preview gambar"
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-200 ease-in-out ${isAnimating
        ? 'bg-black/80 backdrop-blur-sm opacity-100'
        : 'bg-black/0 backdrop-blur-none opacity-0'
        }`}
      onClick={handleClose}
    >
      <div className={`relative w-full h-full flex items-center justify-center transition-all duration-200 ease-out ${isAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleClose();
          }}
          aria-label="Tutup preview gambar"
          className={`absolute top-4 cursor-pointer right-4 text-white hover:text-gray-300 transition-all duration-200 z-10 bg-black/50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-blue ${isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
        >
          ✕
        </button>
        <div className="w-full h-full overflow-auto flex items-center justify-center">
          <img
            src={imageSrc}
            alt="Preview"
            className={`max-w-full max-h-full object-contain rounded-lg transition-all duration-300 ease-out ${isAnimating ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
              }`}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
