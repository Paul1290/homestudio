import { BackSide, Box3, FrontSide, Matrix4, Vector3, type Mesh, type Raycaster } from "three";

// The floor builder emits neighbouring triangles together. Index their local
// bounds once, keeping the index valid as entire floors move. A collection
// only lives as long as the positions buffer of the corresponding plan.
const batch = 48 * 3;
const bounds = new WeakMap<object, { version: number; boxes: Box3[] }>();

/** Boolean equivalent of a mesh raycast for the merged floor and wall buffers.
 * No hit array, sorting, UVs or normals needed for label visibility. */
export function blocksLabel(mesh: Mesh, ray: Raycaster): boolean {
  if (!mesh.visible || !ray.layers.test(mesh.layers)) return false;
  const g = mesh.geometry, pos = g.getAttribute("position"), m = mesh.material;
  if (!pos || g.index || Array.isArray(m) || g.morphAttributes.position ||
      g.drawRange.start || g.drawRange.count < pos.count || "isInterleavedBufferAttribute" in pos) {
    return ray.intersectObject(mesh, false).length > 0;
  }
  const a = new Vector3(), b = new Vector3(), c = new Vector3(), hit = new Vector3();
  let index = bounds.get(pos);
  if (index?.version !== pos.version) {
    index = { version: pos.version, boxes: [] };
    for (let start = 0; start < pos.count; start += batch) {
      const box = new Box3(), end = Math.min(start + batch, pos.count);
      for (let i = start; i < end; i++) box.expandByPoint(a.fromBufferAttribute(pos, i));
      index.boxes.push(box);
    }
    bounds.set(pos, index);
  }
  const line = ray.ray.clone().applyMatrix4(new Matrix4().copy(mesh.matrixWorld).invert());
  const back = m.side === BackSide, cull = back || m.side === FrontSide;
  for (let n = 0; n < index.boxes.length; n++) {
    const box = index.boxes[n];
    if (!line.intersectsBox(box)) continue;
    const end = Math.min((n + 1) * batch, pos.count);
    for (let i = n * batch; i < end; i += 3) {
      a.fromBufferAttribute(pos, back ? i + 2 : i);
      b.fromBufferAttribute(pos, i + 1);
      c.fromBufferAttribute(pos, back ? i : i + 2);
      if (line.intersectTriangle(a, b, c, cull, hit)) {
        const distance = hit.applyMatrix4(mesh.matrixWorld).distanceTo(ray.ray.origin);
        if (distance >= ray.near && distance <= ray.far) return true;
      }
    }
  }
  return false;
}
