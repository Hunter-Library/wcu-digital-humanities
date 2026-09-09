This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

### After cloning the repo, run:
```bash
npm ci
```
- This will force exact dependency versions as specified in `package-lock.json`.

### Or, if adding or updating dependencies:
```bash
npm install
```

### Start the development server using any of the following commands:

```bash
npm run dev
```

```bash
yarn dev
```

```bash
pnpm dev
```

```bash
bun dev
```
- App will be available at [http://localhost:3000](http://localhost:3000).


## Docker

### Build image:
```powershell
docker build -t wcu-dh:latest .
```

### Run container (production):
```powershell
docker run --rm -p 3000:3000 --name wcu-dh wcu-dh:latest
```

### Or use docker-compose:
```powershell
docker-compose up --build -d
docker-compose ps
docker-compose logs -f
```

### Local development (optional):
- Uncomment the `volumes` and the `command: npm run dev` lines in `docker-compose.yml` to mount your source and run the dev server.
- App will be available at [http://localhost:3000](http://localhost:3000).
