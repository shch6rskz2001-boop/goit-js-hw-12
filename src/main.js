import iziToast from "izitoast";
import { getGalleryData } from "./js/pixabay-api";
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from "./js/render-functions";

let page = 1;
let query = "";
let totalHits = 0;

const form = document.querySelector(".search-form");
const loadMoreBtn = document.querySelector(".load-more-btn");

form.addEventListener("submit", onSubmitForm);
loadMoreBtn.addEventListener("click", onLoadMore);

async function onSubmitForm(event) {
  event.preventDefault();

  query = event.target.elements.search.value.trim();
  if (!query) return;

  page = 1;
  clearGallery();
  hideLoadMoreButton();
  showLoader();

  try {
    const data = await getGalleryData(query, page);
    totalHits = data.totalHits;

    if (data.hits.length === 0) {
      iziToast.warning({
        message: "Sorry, there are no images matching your search query.",
      });
      return;
    }

    createGallery(data.hits);

    
    if (totalHits > 15) {
      showLoadMoreButton();
    }
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
}

async function onLoadMore() {
  page += 1;
  showLoader();

  try {
    const data = await getGalleryData(query, page);
    createGallery(data.hits);

    const totalPages = Math.ceil(totalHits / 15);

    if (page >= totalPages) {
      hideLoadMoreButton();
      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
      });
    }

    const card = document
      .querySelector(".gallery-item")
      .getBoundingClientRect();

    window.scrollBy({
      top: card.height * 2,
      behavior: "smooth",
    });
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
}