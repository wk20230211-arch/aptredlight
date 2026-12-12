(() => {
  const destinations = {"configure": "configure", "wavelength-explorer": "wavelength-explorer", "wavelengths": "wavelength-explorer", "technology": "wavelength-explorer", "configuration-studio": "configure", "configuration-summary": "configure", "compare-models": "product-platforms"};
  const follow = () => {
    const key = location.hash.slice(1);
    if (!Object.prototype.hasOwnProperty.call(destinations, key)) return;
    location.replace("/"+document.documentElement.lang+"/oem-project-studio.html" + location.search + "#" + destinations[key]);
  };
  window.addEventListener("hashchange",follow);
  follow();
})();
