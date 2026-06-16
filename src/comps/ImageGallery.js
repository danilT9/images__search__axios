import "./styles/ImageGallery.css";

export const ImageGallery = ({images, Modal}) => {
    return (
        <ul className="ImageGallery">
          {images.map(i => (
            <ImageGalleryItem key={i.id} src={i.previewURL} alt={i.name} largeImage={i.largeImageURL} Modal={Modal} />
          ))}
        </ul>
    );
}

const ImageGalleryItem = ({src, alt, Modal, largeImage}) => (
    <li className="ImageGalleryItem" onClick={() => Modal(largeImage)}>
        <img src={src} alt={alt} className="ImageGalleryItem-image" />
    </li>
)