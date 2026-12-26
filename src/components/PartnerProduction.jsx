import OptimizedProductImage from './OptimizedProductImage';

const photos = {
  1: { file: 'factory-01-acetate-sheets.webp', alt: 'Stacks of tortoiseshell, marble and pastel cellulose acetate sheets', label: 'Acetate sheet selection' },
  2: { file: 'factory-02-heat-press-acetate.webp', alt: 'Three heat presses alongside stacked pink acetate sheets', label: 'Heat forming at a partner workshop' },
  3: { file: 'factory-03-uv-coating-line.webp', alt: 'Claw clip bodies moving along a partner coating and curing conveyor line', label: 'Coating and curing line' },
  4: { file: 'factory-04-hand-finishing-qc.webp', alt: 'Hands wiping and inspecting patterned cellulose acetate claw clips at a finishing bench', label: 'Hand finishing and surface checks' },
  5: { file: 'factory-05-dual-head-cnc-acetate.webp', alt: 'Row of dual-head CNC routers carving pink patterned cellulose acetate sheets', label: 'Dual-head CNC acetate carving' },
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
  const isSix = ids.length === 6;
  const columns = isSix ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-4';
  const sizes = isSix ? '(min-width: 768px) 33vw, 50vw' : '(min-width: 1024px) 25vw, 50vw';
  return (
    <section className="my-16 border-y border-bronze/20 py-12">
      <h2 className="mb-8 text-center text-display-sm text-navy">{title}</h2>
      <div className={`grid grid-cols-2 gap-5 md:gap-8 ${columns}`}>
        {ids.map(id => <ProductionPhoto key={id} id={id} sizes={sizes} />)}
      </div>
      {children}
    </section>
  );
}
