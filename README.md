# Daily Plate

Personal, phone-first meal tracker with photo-based nutrition estimates.

## Run locally

Requires Node.js 20 or newer. Set a server-side OpenAI API key, then run:

```sh
export OPENAI_API_KEY="your_api_key_here"
node server.mjs
```

Open `http://localhost:3000`. The key is used only by the server and is never sent to the page. Photo analysis needs internet access and API billing. Nutrition values are rough estimates: a photo cannot reveal exact portions, ingredients, or cooking oil. Review the fields before saving.

For easier Mac setup and opening it on an iPhone over the same Wi-Fi, follow [PHONE-SETUP.md](PHONE-SETUP.md) and use `Start Daily Plate.command`.

## Hosting

The project includes a Vercel serverless endpoint (`api/analyze-meal.mjs`) and `vercel.json`. Import the project into Vercel, add `OPENAI_API_KEY` in the project environment variables, and deploy. Do not put the key in `index.html` or other public client files. Then open the deployment's HTTPS URL in iPhone Safari and choose **Share → Add to Home Screen**.

The standalone `server.mjs` remains available for local testing.
