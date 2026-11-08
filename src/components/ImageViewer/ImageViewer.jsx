import { createContext, useContext, useEffect, useRef, useState } from "react";
import "./ImageViewer.css";

const ImageViewerContext = createContext(null);

export function ImageViewerProvider({ children }) {
  const [selection, setSelection] = useState(null);
  const dialog = useRef(null);
  const isOpen = selection !== null;
  const photo = selection?.images[selection.index];

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const element = dialog.current;
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Keep keyboard focus in the viewer when a boundary arrow disappears.
  useEffect(() => {
    const element = dialog.current;
    if (selection && element.open && !element.contains(document.activeElement)) {
      element.querySelector("button")?.focus();
    }
  }, [selection]);

  const move = (step) => setSelection((current) => current && ({
    ...current,
    index: Math.max(0, Math.min(current.images.length - 1, current.index + step)),
  }));

  return (
    <ImageViewerContext.Provider value={(images, index) => setSelection({ images, index })}>
      {children}
      <dialog
        ref={dialog}
        className="image-viewer"
        aria-label="Image viewer"
        onClose={() => setSelection(null)}
        onClick={(event) => { if (event.target === event.currentTarget) setSelection(null); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        {photo && <div className="image-viewer__content">
          <div className="image-viewer__toolbar">
            <span className="image-viewer__count">Image {selection.index + 1} <span>/ {selection.images.length}</span></span>
            <button type="button" onClick={() => setSelection(null)} className="image-viewer__close" aria-label="Close image viewer">✕</button>
          </div>
          <img className="image-viewer__image" src={photo.src} alt={photo.alt} />
          {photo.caption && <p className="image-viewer__caption">{photo.caption}</p>}
          <div className="image-viewer__controls">
            {selection.index > 0 && <button className="image-viewer__previous" type="button" onClick={() => move(-1)} aria-label="Previous image"><span aria-hidden="true">←</span> Previous</button>}
            <a className="image-viewer__original" href={photo.src} target="_blank" rel="noopener noreferrer">View original <span aria-hidden="true">↗</span></a>
            {selection.index < selection.images.length - 1 && <button className="image-viewer__next" type="button" onClick={() => move(1)} aria-label="Next image">Next <span aria-hidden="true">→</span></button>}
          </div>
        </div>}
      </dialog>
    </ImageViewerContext.Provider>
  );
}

export default function ImageButton({ images, index = 0, className = "", loading = "lazy" }) {
  const open = useContext(ImageViewerContext);
  const photo = images[index];
  return (
    <button type="button" className={`image-button ${className}`} onClick={() => open(images, index)} aria-label={`Enlarge image: ${photo.alt}`}>
      <img src={photo.src} alt={photo.alt} loading={loading} />
    </button>
  );
}
