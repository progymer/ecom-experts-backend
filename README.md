# bundle-builder-api

![screenshot placeholder](https://res.cloudinary.com/dyy5gbo7x/image/upload/v1784861574/Untitled_design_7_vudisu.png)

## What this is

This is a small Express API I built as the "bonus" mentioned in the take-home
instructions (*"Serving that JSON from a small backend/API is a bonus, not a
requirement"*). It's not connected to my actual submission — the frontend I
deployed uses a local JSON file, exactly as the instructions say is fine.

I decided to keep the two separate rather than wire this into the deployed
app, since the frontend was already finished and working, and swapping its
data source at the last minute (plus deploying and hosting this API
somewhere, dealing with CORS between two live domains, etc.) felt like
unnecessary risk for something that was explicitly optional. So this repo
exists just to show the API-backed version of the same idea, on its own,
without touching anything in the main submission.

## Run it yourself

```bash
cd backend
npm install
npm start
```

Then test it:

```bash
curl http://localhost:4000/api/products
```

You should get back the same product data used in the frontend, just served
from an endpoint instead of a bundled file.
