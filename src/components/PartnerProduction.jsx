import OptimizedProductImage from './OptimizedProductImage';

const photos = {
  1: { file: 'factory-01-acetate-sheets.webp', alt: 'Stacks of tortoiseshell, marble and pastel cellulose acetate sheets', label: 'Acetate sheet selection' },
  2: { file: 'factory-02-heat-press-acetate.webp', alt: 'Three heat presses alongside stacked pink acetate sheets', label: 'Heat forming at a partner workshop' },
  3: { file: 'factory-03-uv-coating-line.webp', alt: 'Hair clip bodies on a coating line conveyor', label: 'Coating and curing' },
  4: { file: 'factory-04-cnc-machining-centers.webp', alt: 'Glazed safety door of an enclosed CNC machining center', label: 'CNC enclosure detail' },
  5: { file: 'factory-05-dual-head-cnc-acetate.webp', alt: 'Two CNC cutting heads above a pink patterned acetate sheet', label: 'Dual-head acetate carving' },
  6: { file: 'factory-06-acetate-sheet-cutting.webp', alt: 'Patterned acetate sheet on a CNC cutting table', label: 'Cutting sheet stock' },
  7: { file: 'factory-07-laser-logo-marking.webp', alt: 'Operator positioning marbled blue claw clips under a laser marking head', label: 'Laser logo marking' },
  8: { file: 'factory-08-gloved-assembly.webp', alt: 'Gloved hands assembling cream flower claw clips', label: 'Hand assembly' },
  9: { file: 'factory-09-claw-clip-qc-inspection.webp', alt: 'Hands checking the teeth and spring of a tortoiseshell claw clip', label: 'Tooth alignment and spring checks' },
  10: { file: 'factory-10-fabric-sewing-line.webp', alt: 'Sewing stations and thread racks on a partner fabric accessory line', label: 'Fabric accessory sewing' },
};

export function ProductionPhoto({ id, eager = false, sizes = '(min-width: 768px) 50vw, 100vw' }) {
  const { file, alt, label } = photos[id];
  return (
    <figure>
      <OptimizedProductImage image={'/assets/images/' + file} alt={alt} eager={eager} sizes={sizes}
        pictureClassName="block bg-sand" className="aspect-video w-full object-cover" />
      <figcaption className="mt-3 text-sm text-navy">{label}</figcaption>
    </figure>
  );
}

export function ProductionGallery({ ids, title = 'Inside Our Partner Production Lines', children }) {
  const columns = ids.length === 6 ? 'md:grid-cols-3 md:max-w-[49rem]' : 'md:grid-cols-4 md:max-w-[66rem]';
  return (
    <section className="mx-auto my-16 border-y border-bronze/20 py-12">
      <h2 className="mb-8 text-center text-display-sm text-navy">{title}</h2>
      <div className={`mx-auto grid max-w-[31rem] grid-cols-2 gap-5 md:gap-8 ${columns}`}>
        {ids.map(id => <ProductionPhoto key={id} id={id} sizes="(min-width: 512px) 240px, 50vw" />)}
      </div>
      {children}
    </section>
  );
}
