// Firefox converts the VP9 frames of a VideoDecoder to RGB. This packs such a frame into the limited-range I420 planes
// that the stream holds, so the frame bank of clips.ts keeps one format. No imports: clipframe.worker.ts runs it.

/** The weights of red and blue in the luma of the matrix that the browser used. The clips have no colour tag: a browser takes BT.709 or BT.601. */
const WEIGHTS = (matrix: string | null | undefined) => (matrix === 'smpte170m' || matrix === 'bt470bg' ? [0.299, 0.114] : [0.2126, 0.0722]) as [number, number];

/** `px`: 4 bytes a pixel, `w` x `h` (even), red first or blue first (`bgr`), rows of `stride` bytes. */
export function rgbToI420(px: Uint8Array, w: number, h: number, stride: number, bgr: boolean, matrix?: string | null): Uint8Array<ArrayBuffer> {
  const [kr, kb] = WEIGHTS(matrix), kg = 1 - kr - kb, R = bgr ? 2 : 0, B = 2 - R;
  const yr = kr * 219 / 255, yg = kg * 219 / 255, yb = kb * 219 / 255, cu = 224 / 255 / (2 * (1 - kb)) / 4, cv = 224 / 255 / (2 * (1 - kr)) / 4;
  const size = w * h, out = new Uint8Array(size * 3 / 2);
  for (let y = 0, uv = size; y < h; y += 2) {
    for (let x = 0; x < w; x += 2, uv++) {
      let r = 0, g = 0, b = 0;
      for (let k = 0; k < 4; k++) {
        const yy = y + (k >> 1), xx = x + (k & 1), p = yy * stride + xx * 4;
        const a = px[p + R]!, m = px[p + 1]!, c = px[p + B]!;
        out[yy * w + xx] = 16.5 + yr * a + yg * m + yb * c;
        r += a; g += m; b += c;
      }
      const luma = kr * r + kg * g + kb * b;
      out[uv] = 128.5 + (b - luma) * cu;
      out[uv + size / 4] = 128.5 + (r - luma) * cv;
    }
  }
  return out;
}
