# Reopen Octamata V3.8

This repository holds the video only. Probable Video Editor (PVE) and the song reader of Lyric-Sync are dependencies: `bun install` gets both from GitHub at a fixed commit. The song includes its audio analysis and timing, so you need no model downloads.

## First run

Install Bun 1.4 or newer, Git, a WebGL2-capable Chrome and FFmpeg with ffprobe, libx264 and AAC on PATH.

On Windows with an NVIDIA card, the reviewed render used Direct3D 11. In PowerShell set this for the session before launching PVE.

```powershell
$env:PVE_ANGLE = 'd3d11'
```

```sh
bun install
bun pve doctor --encoder x264
bun pve check -p octamata
bun pve outline -p octamata
```

If Chrome discovery fails, set the PVE_CHROME environment variable to the browser executable and repeat the doctor command.

## Edit and preview

Run `bun run studio` and open [the local studio](http://localhost:5173/?project=octamata) in Chrome. Press Space to play. If Vite selects another port, use that port in the link. Press Ctrl+C in the terminal to stop the preview.

Open projects/octamata/video/video.json for the cut list. Edit TypeScript in video/scenes and replace media under video/assets. After you replace a file there, run `bun pve assets refresh -p octamata`. The song timing is stored in generated and user_input relative to the project folder.

The source of PVE is in `node_modules/pve/`. Its drawing API is described in `node_modules/pve/docs/ENGINE.md`, and its own videos are there as examples. `bun pve api "ease out"` finds a function.

## What belongs to this repository

- `projects/octamata/`: the video. `video/clips.ts` loads the WebM takes.
- `site/`: the web player with its recovery and audio for phones. It replaces the player of PVE.
- `public/`: files that go to the root of the site.
- `patches/`: the changes to PVE that the player needs, in three files of the engine. Bun applies them at each install.

To take a newer PVE, set another commit in package.json, run `bun install`, and make the patch again with `bun patch pve`, your edits in `node_modules/pve/`, and `bun patch --commit node_modules/pve`.

## Render

Check the frames around the first "gon" and preview the rest of the arrangement. Allow several GB for intermediate segments.

```sh
bun pve still -p octamata 1.55 1.5667 6.5 11.25 12.25 16.1 17.25 18.5 20.15 20.5 22.2 --sheet proof-v31.png
bun pve render -p octamata --name v31 --workers 2 --segment-codec x264 --encoder x264 --quality 16 --preset fast
bun pve verify-export -p octamata --input projects/octamata/out/render/v31/octamata-v31.mp4
```

The movie is in `projects/octamata/out/render/v31/`. Pick another `--name` for a new revision and change the verification path to match.

## Licenses

- [Probable Video Editor](https://github.com/FuouM/probable-video-editor) has the MIT license, a copy is in LICENSE.
- [Lyric-Sync](https://github.com/FuouM/Lyric-Sync) has the Apache 2.0 license. Third-party licenses apply to their respective components.
