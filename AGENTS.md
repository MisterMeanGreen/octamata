# Rules for agents

This repository holds videos made with pve (Probable Video Editor). pve is a dependency: its whole source is in `node_modules/pve/`.
Search tools leave `node_modules` out by default: name the folder, such as `rg <text> node_modules/pve/packages/engine/src`.

- Read first: `node_modules/pve/skills/pve/SKILL.md` (the workflow) and `node_modules/pve/docs/ENGINE.md` (the engine).
- Find an engine function: `bun pve api "<job>"`. It prints the import, the file and line, and a real use.
- The videos in `node_modules/pve/projects/` are examples. Read them, do not import them.
- Write only in `projects/<id>/`. Where the pve docs say `bun run pve`, use `bun pve`.
- Never edit `node_modules/pve` in place: the next install removes the edit. `bun patch pve`, edit, then `bun patch --commit node_modules/pve`
  keeps it as a small file in `patches/`.
- Update pve: set another commit in `package.json`, then `bun install`.
