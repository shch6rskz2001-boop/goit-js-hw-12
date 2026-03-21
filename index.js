import{a as v,S as $,i as n}from"./assets/vendor-DQvd0HNi.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const o of t)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function a(t){const o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(t){if(t.ep)return;t.ep=!0;const o=a(t);fetch(t.href,o)}})();const M="42598065-1779ad5a953180c3fe77c2809",P="https://pixabay.com/api/";async function f(r,e=1){const{data:a}=await v.get(P,{params:{key:M,q:r,image_type:"photo",orientation:"horizontal",safesearch:!0,page:e,per_page:15}});return a}const m=document.querySelector(".gallery"),g=document.querySelector(".loader"),y=document.querySelector(".load-more-btn"),B=new $(".gallery a",{captionsData:"alt",captionDelay:250});function h(r){const e=r.map(({webformatURL:a,largeImageURL:s,tags:t,likes:o,views:i,comments:S,downloads:q})=>`
        <li class="gallery-item hvr-grow">
          <a class="gallery-link" href="${s}">
            <figure class="gallery-figure">
              <img class="gallery-image" src="${a}" alt="${t}" loading="lazy" />
              <figcaption class="gallery-figcaption">
                <ul class="img-content-wrapper">
                  <li>Likes<span>${o}</span></li>
                  <li>Views<span>${i}</span></li>
                  <li>Comments<span>${S}</span></li>
                  <li>Downloads<span>${q}</span></li>
                </ul>
              </figcaption>
            </figure>
          </a>
        </li>
      `).join("");m.insertAdjacentHTML("beforeend",e),B.refresh()}function E(){m.innerHTML=""}function p(){g.classList.remove("hidden")}function L(){g.classList.add("hidden")}function b(){y.classList.remove("hidden")}function u(){y.classList.add("hidden")}let l=1,c="",d=0;const w=15,O=document.querySelector(".form"),D=document.querySelector(".load-more-btn");O.addEventListener("submit",x);D.addEventListener("click",A);async function x(r){if(r.preventDefault(),c=r.target.elements.search.value.trim(),!c){n.info({message:"Please enter a search query."});return}l=1,E(),u(),p();try{const e=await f(c,l);if(d=e.totalHits,e.hits.length===0){n.warning({message:"Sorry, there are no images matching your search query."});return}h(e.hits),d>w?b():n.info({message:"We're sorry, but you've reached the end of search results."})}catch(e){console.error(e),n.error({message:`Error: ${e.message}`})}finally{L(),r.target.reset()}}async function A(){l+=1,p(),u();try{const r=await f(c,l);h(r.hits);const e=document.querySelector(".gallery-item");if(e){const{height:s}=e.getBoundingClientRect();window.scrollBy({top:s*2,behavior:"smooth"})}const a=Math.ceil(d/w);l>=a?(u(),n.info({message:"We're sorry, but you've reached the end of search results."})):b()}catch(r){console.error(r),n.error({message:`Error: ${r.message}`})}finally{L()}}
//# sourceMappingURL=index.js.map
