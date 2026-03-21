import{a as S,S as q,i as c}from"./assets/vendor-DQvd0HNi.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function a(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(e){if(e.ep)return;e.ep=!0;const r=a(e);fetch(e.href,r)}})();const v="42598065-1779ad5a953180c3fe77c2809",$="https://pixabay.com/api/";async function u(o,t=1){const{data:a}=await S.get($,{params:{key:v,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,page:t,per_page:15}});return a}const f=document.querySelector(".gallery"),m=document.querySelector(".loader"),g=document.querySelector(".load-more-btn"),M=new q(".gallery a",{captionsData:"alt",captionDelay:250});function y(o){const t=o.map(({webformatURL:a,largeImageURL:n,tags:e,likes:r,views:s,comments:w,downloads:b})=>`
        <li class="gallery-item hvr-grow">
          <a class="gallery-link" href="${n}">
            <figure class="gallery-figure">
              <img class="gallery-image" src="${a}" alt="${e}" loading="lazy" />
              <figcaption class="gallery-figcaption">
                <ul class="img-content-wrapper">
                  <li>Likes<span>${r}</span></li>
                  <li>Views<span>${s}</span></li>
                  <li>Comments<span>${w}</span></li>
                  <li>Downloads<span>${b}</span></li>
                </ul>
              </figcaption>
            </figure>
          </a>
        </li>
      `).join("");f.insertAdjacentHTML("beforeend",t),M.refresh()}function B(){f.innerHTML=""}function p(){m.classList.remove("hidden")}function h(){m.classList.add("hidden")}function E(){g.classList.remove("hidden")}function L(){g.classList.add("hidden")}let i=1,l="",d=0;const O=document.querySelector(".search-form"),P=document.querySelector(".load-more-btn");O.addEventListener("submit",D);P.addEventListener("click",x);async function D(o){if(o.preventDefault(),l=o.target.elements.search.value.trim(),!!l){i=1,B(),L(),p();try{const t=await u(l,i);if(d=t.totalHits,t.hits.length===0){c.warning({message:"Sorry, there are no images matching your search query."});return}y(t.hits),d>15&&E()}catch(t){console.error(t),c.error({message:`Error: ${t.message}`})}finally{h()}}}async function x(){i+=1,p();try{const o=await u(l,i);y(o.hits);const t=Math.ceil(d/15);i>=t&&(L(),c.info({message:"We're sorry, but you've reached the end of search results."}));const a=document.querySelector(".gallery-item");if(a){const{height:n}=a.getBoundingClientRect();window.scrollBy({top:n*2,behavior:"smooth"})}}catch(o){console.error(o),c.error({message:`Error: ${o.message}`})}finally{h()}}
//# sourceMappingURL=index.js.map
