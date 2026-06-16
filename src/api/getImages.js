import axios from "axios";

export const getImages = async (q, page=1, per_page=12) => {
    const res = await axios.get(`https://pixabay.com/api/?q=${q}&page=${page}&key=53972263-c9e9823441f8f52f69cf141bb&image_type=photo&orientation=horizontal&per_page=${per_page}`);
    console.log(res.data.hits)
    return res.data;
};
