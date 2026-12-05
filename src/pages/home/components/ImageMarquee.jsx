import ImagePlaceholder from '../../../shared/components/ImagePlaceholder.jsx'

function ImageMarquee() {
  return (
    <section className="grid h-[260px] grid-cols-3 border-y border-white/20 bg-black max-[800px]:h-[200px] max-[560px]:h-[145px]" aria-label="Selected work preview">
      <ImagePlaceholder label="Featured still" variant="strip-one" className="border-r border-white/20" />
      <ImagePlaceholder label="Featured still" variant="strip-center" className="border-r border-white/20" />
      <ImagePlaceholder label="Featured still" variant="strip-three" />
    </section>
  )
}

export default ImageMarquee
