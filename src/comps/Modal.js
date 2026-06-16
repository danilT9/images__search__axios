import "./styles/Modal.css";

export const Modal = ({src, alt, onClose}) => {
    return (
        <div className="Overlay" onClick={onClose}>
            <div className="Modal" onClick={(e) => e.stopPropagation()}>
                <img src={src} alt={alt} />
            </div>
        </div>
    );
}