// Structural groups and the viewport can survive even when the parser skipped
// every drawable element. Opacity groups put their shape layers in assets.
type Shape = { ty: string; it?: Shape[] };
export type Composition = { layers?: { ty: number; shapes?: Shape[] }[]; assets?: Composition[] };

function hasPath(shape: Shape): boolean {
  return shape.ty === "sh" || !!shape.it?.some(hasPath);
}

export function hasGeometry(animation: Composition): boolean {
  return [animation, ...animation.assets ?? []].some(comp =>
    comp.layers?.some(layer => layer.ty === 4 && layer.shapes?.some(hasPath)),
  );
}
