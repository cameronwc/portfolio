const photos = [
  { src: "photography/DSC03713.jpg", alt: "Landscape photography", width: 2048, height: 1366 },
  { src: "photography/DJI_0406.jpg", alt: "Aerial drone photography", width: 1500, height: 1500 },
  { src: "photography/DSC05353.jpg", alt: "Travel photography", width: 2048, height: 1366 },
  { src: "photography/DSC03037.jpg", alt: "Coastal photography", width: 1500, height: 1000 },
  { src: "photography/DSC05371.jpg", alt: "Adventure photography", width: 2048, height: 1366 },
  { src: "photography/DSC08871.jpg", alt: "Couples portrait", width: 1500, height: 1500 },
];

export function Photography() {
  return (
    <section id="photography" className="section">
      <div className="section-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Photography</p>
            <h2 className="section-title">Away from the keyboard.</h2>
            <p className="prose-measure mt-3 leading-relaxed text-muted">
              I carry a camera on every trip. It asks for the same patience as
              security work, with better views.
            </p>
          </div>
          <a
            href="https://cameroncooperphotography.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex min-h-[44px] flex-none items-center text-sm"
          >
            See the full portfolio
          </a>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {photos.map((photo) => (
            <img
              key={photo.src}
              src={`${import.meta.env.BASE_URL}${photo.src}`}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-lg object-cover"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
