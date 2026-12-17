# Pak Utility Hub

Pak Utility Hub is a free, browser-based collection of tools for common
document and image tasks. It includes Image to PDF, PDF Tools, Photo Resize,
CV Maker and QR Scanner, with English and Urdu interface options. File
processing runs in the browser; saved files and CV drafts use local browser
storage.

Production site: <https://pak-utility-hub-v2vp.vercel.app/>

## Development

The project uses Vite, TanStack Start, React and Bun. With Bun installed:

```sh
bun install --frozen-lockfile
bun run dev
```

Build and lint with:

```sh
bun run build
bun run lint
```

The build output can be served locally with `bun run preview`.
