export function loadGoogleMapsAPI(apiKey) {
  return new Promise((resolve, reject) => {
    if (window.google && window.google.maps) {
      resolve(window.google.maps);
      return;
    }
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMapCallback&libraries=places&loading=async`;
    script.async = true;
    script.defer = true;
    window.initMapCallback = () => {
      delete window.initMapCallback;
      resolve(window.google.maps);
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}