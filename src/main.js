import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getGalleryData } from './js/pixabay-api';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions';

let page = 1;
let query = '';
let totalHits = 0;
const perPage = 15; 

const form = document.querySelector('.form');
const loadMoreBtn = document.querySelector('.load-more-btn');

form.addEventListener('submit', onSubmitForm);
loadMoreBtn.addEventListener('click', onLoadMore);

async function onSubmitForm(event) {
  event.preventDefault();

  query = event.target.elements.search.value.trim();
  if (!query) {
    iziToast.info({ message: "Please enter a search query." });
    return;
  }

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

    
    if (totalHits > perPage) {
      showLoadMoreButton();
    } else {
      
      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
      });
    }
  } catch (error) {
    console.error(error);
    iziToast.error({ message: `Error: ${error.message}` });
  } finally {
    hideLoader();
    event.target.reset();
  }
}

async function onLoadMore() {
  page += 1;
  showLoader();
  hideLoadMoreButton(); 

  try {
    const data = await getGalleryData(query, page);
    createGallery(data.hits);

    
    const card = document.querySelector('.gallery-item');
    if (card) {
      const { height } = card.getBoundingClientRect();
      window.scrollBy({ top: height * 2, behavior: 'smooth' });
    }

    const totalPages = Math.ceil(totalHits / perPage);

    if (page >= totalPages) {
      hideLoadMoreButton();
      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
      });
    } else {
      showLoadMoreButton();
    }
  } catch (error) {
    console.error(error);
    iziToast.error({ message: `Error: ${error.message}` });
  } finally {
    hideLoader();
  }
}

