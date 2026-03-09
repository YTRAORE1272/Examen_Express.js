import { createApp } from "./app.js";

const PORT = process.env.PORT || 3000;

const app = createApp();

app.listen(PORT, () => {
  console.log(`API Formations lancée sur http://localhost:${PORT}`);
  console.log(`Health check : http://localhost:${PORT}/api/v1/health`);
});
