This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Docker

- **Build image:**

	```powershell
	docker build -t wcu-dh:latest .
	```

- **Run container (production):**

	```powershell
	docker run --rm -p 3000:3000 --name wcu-dh wcu-dh:latest
	```

- **Or use docker-compose:**

	```powershell
	docker-compose up --build -d
	docker-compose ps
	docker-compose logs -f
	```

- **Local development (optional):** uncomment the `volumes` and the `command: npm run dev` lines in `docker-compose.yml` to mount your source and run the dev server.

- **Notes:**
	- App will be available at `http://localhost:3000`.

