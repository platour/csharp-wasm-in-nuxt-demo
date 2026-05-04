## Overview

This is the accompanying repository for the article at [www.patrick-latour.com/blog/csharp-wasm-in-nuxt-frontend](https://www.patrick-latour.com/blog/csharp-wasm-in-nuxt-frontend),
which demonstrates how to create a WebAssembly module in C# (.NET 10, without Blazor) and call it from a Nuxt 4 frontend application.
The C# code implements a simple Monte Carlo method to estimate the value of π as a concrete example.

This project includes two main parts:

- **`mcwasm/`** — A C# (.NET 10) WebAssembly project that exports the Monte Carlo π estimation function.
- **`frontend/`** — A Nuxt 4 app that loads the compiled `.wasm` module and calls it from JavaScript.

## Getting started

### 1. Build the WebAssembly module

```bash
dotnet publish mcwasm/mcwasm.csproj -c Release
```

Then copy the output into the frontend assets:

```bash
rm -rf frontend/app/assets/_framework
cp -r mcwasm/bin/Release/net10.0/publish/wwwroot/_framework frontend/app/assets/_framework
```

Or use the VS Code task **publish mcwasm** which does both steps.

### 2. Run the frontend dev server

First make sure you have the dependencies installed:

```bash
cd frontend
npm install
```

Then start the dev server:

```bash
npm run dev
```

Or use the VS Code task **frontend dev server**.
