(() => {
  const destinations = {"configure": "configure", "wavelength-explorer": "wavelength-explorer", "wavelengths": "wavelength-explorer", "technology": "wavelength-explorer", "configuration-studio": "configure", "configuration-summary": "configure", "compare-models": "product-platforms"};
  const follow = () => {
    const key = location.hash.slice(1);
    if (!Object.prototype.hasOwnProperty.call(destinations, key)) return;
    location.replace("/oem-project-studio.html" + location.search + "#" + destinations[key]);
  };
  window.addEventListener("hashchange",follow);
  follow();
})();
(() => {
  const region = document.getElementById("h10");
  const cards = [{"x": 971, "title": "Red Light Therapy for Hotels: Equipment Planning", "href": "https://aptredlight-wellness.wk20230211.chatgpt.site/insights/hotels.html"}, {"x": 1259, "title": "Red Light Mats vs Panels for Wellness Businesses", "href": "https://aptredlight-wellness.wk20230211.chatgpt.site/insights/mat-vs-panel.html"}];
  for (const card of cards) {
    const a = document.createElement("a");
    a.className = "aptref-hit";
    a.setAttribute("aria-label",card.title);
    a.href = card.href;
    Object.assign(a.style,{left:(card.x/1920*100)+"%",top:(157/700*100)+"%",width:(265/1920*100)+"%",height:(359/700*100)+"%"});
    region.append(a);
  }
})();