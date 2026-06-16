import './App.css';
import { useState, useCallback } from 'react';
import { Searchbar } from './comps/Searchbar';
import { ImageGallery } from './comps/ImageGallery';
import { Button } from './comps/Button';
import { Modal } from "./comps/Modal.js";
import { getImages } from "./api/getImages.js";
import { Loader } from './comps/Loader';

// Api-Key: 53972263-c9e9823441f8f52f69cf141bb
// Link: https://pixabay.com/api/?q=cat&page=1&key=53972263-c9e9823441f8f52f69cf141bb&image_type=photo&orientation=horizontal&per_page=12

function App() {
  const [images, setImages] = useState([]);
  const [activeImage, setActiveImage] = useState(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearchSubmit = async (searchQuery) => {
    setQuery(searchQuery);
    setPage(1);
    setIsLoading(true);
    try {
      const res = await getImages(searchQuery, 1);
      if (res.hits) {
        setImages(res.hits);
      } else {
        setImages([]);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const openModal = useCallback((url) => {
    setActiveImage(url);
  }, []);

  const closeModal = useCallback(() => {
    setActiveImage(null);
  }, []);

  const paginationClick = async () => {
    const nextPage = page + 1;
    setIsLoading(true);
    
    try {
      const res = await getImages(query, nextPage);
      
      if (res.hits) {
        setImages((prevImages) => [...prevImages, ...res.hits]);
        setPage(nextPage);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Searchbar onData={handleSearchSubmit} />
      {isLoading && ( <Loader /> )}
      {images.length > 0 && <ImageGallery images={images} Modal={openModal} />}
      {images.length > 0 && <Button paginationClick={paginationClick} />}
      {activeImage && (
        <Modal src={activeImage} alt="preview" onClose={closeModal} />
      )}
    </div>
  );
}

export default App;
