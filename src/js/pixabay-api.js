import axios from "axios";

const API_KEY = "42598065-1779ad5a953180c3fe77c2809";
const BASE_URL = "https://pixabay.com/api/";

export async function getGalleryData(queryValue, page = 1) {
  const { data } = await axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: queryValue,
      image_type: "photo",
      orientation: "horizontal",
      safesearch: true,
      page,
      per_page: 15,
    },
  });

  return data;
}