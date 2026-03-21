import{a as $,S as v,i}from"./assets/vendor-DQvd0HNi.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function a(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(e){if(e.ep)return;e.ep=!0;const o=a(e);fetch(e.href,o)}})();const M="42598065-1779ad5a953180c3fe77c2809",P="https://pixabay.com/api/";async function f(r,t=1){const{data:a}=await $.get(P,{params:{key:M,q:r,image_type:"photo",orientation:"horizontal",safesearch:!0,page:t,per_page:15}});return a}const m=document.querySelector(".gallery"),g=document.querySelector(".loader"),y=document.querySelector(".load-more-btn"),B=new v(".gallery a",{captionsData:"alt",captionDelay:250});function p(r){const t=r.map(({webformatURL:a,largeImageURL:s,tags:e,likes:o,views:n,comments:S,downloads:q})=>`
        <li class="gallery-item hvr-grow">
          <a class="gallery-link" href="${s}">
            <figure class="gallery-figure">
              <img class="gallery-image" src="${a}" alt="${e}" loading="lazy" />
              <figcaption class="gallery-figcaption">
                <ul class="img-content-wrapper">
                  <li>Likes<span>${o}</span></li>
                  <li>Views<span>${n}</span></li>
                  <li>Comments<span>${S}</span></li>
                  <li>Downloads<span>${q}</span></li>
                </ul>
              </figcaption>
            </figure>
          </a>
        </li>
      `).join("");m.insertAdjacentHTML("beforeend",t),B.refresh()}function E(){m.innerHTML=""}function h(){g.classList.remove("hidden")}function L(){g.classList.add("hidden")}function w(){y.classList.remove("hidden")}function u(){y.classList.add("hidden")}let l=1,c="",d=0;const b=15,O=document.querySelector(".form"),D=document.querySelector(".load-more-btn");O.addEventListener("submit",x);D.addEventListener("click",A);async function x(r){if(r.preventDefault(),c=r.target.elements.search.value.trim(),!c){i.info({message:"Please enter a search query."});return}l=1,E(),u(),h();try{const t=await f(c,l);if(d=t.totalHits,t.hits.length===0){i.warning({message:"Sorry, there are no images matching your search query."});return}p(t.hits),d>b&&w()}catch(t){console.error(t),i.error({message:`Error: ${t.message}`})}finally{L(),r.target.reset()}}async function A(){l+=1,h(),u();try{const r=await f(c,l);p(r.hits);const t=Math.ceil(d/b);l>=t?(u(),i.info({message:"We're sorry, but you've reached the end of search results."})):w();const a=document.querySelector(".gallery-item");if(a){const{height:s}=a.getBoundingClientRect();window.scrollBy({top:s*2,behavior:"smooth"})}}catch(r){console.error(r),i.error({message:`Error: ${r.message}`})}finally{L()}}
//# sourceMappingURL=index.js.map
