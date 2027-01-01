// The worker of clips.ts: a decoded RGB frame -> its I420 planes, off the main thread.
import { rgbToI420 } from './clipframe';

export type FrameDone = { planes: Uint8Array } | { error: string };
// (the types of the engine are those of a page)
const port = self as unknown as { onmessage: (e: MessageEvent<VideoFrame>) => void; postMessage(m: FrameDone, move?: Transferable[]): void };
port.onmessage = async ({ data: v }) => {
  try {
    const px = new Uint8Array(v.allocationSize()), [plane] = await v.copyTo(px);
    const planes = rgbToI420(px, v.displayWidth, v.displayHeight, plane!.stride, v.format!.startsWith('BGR'), v.colorSpace.matrix);
    port.postMessage({ planes }, [planes.buffer]);
  } catch (e) {
    port.postMessage({ error: String(e) });
  } finally {
    v.close();
  }
};
