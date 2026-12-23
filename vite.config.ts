import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Serves /api/send-booking-email during local `vite` dev using .env.local */
function localApiPlugin(): Plugin {
  return {
    name: 'local-booking-email-api',
    configureServer(server) {
      server.middlewares.use('/api/send-booking-email', async (req, res) => {
        const env = loadEnv('development', process.cwd(), '');
        process.env.RESEND_API_KEY ||= env.RESEND_API_KEY;
        process.env.BOOKING_NOTIFY_EMAIL ||= env.BOOKING_NOTIFY_EMAIL;

        const chunks: Buffer[] = [];
        req.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
        req.on('end', async () => {
          try {
            const raw = Buffer.concat(chunks).toString('utf8');
            const body = raw ? JSON.parse(raw) : {};
            const mod = await server.ssrLoadModule('/api/send-booking-email.ts');
            const resAdapter = {
              status(code: number) {
                res.statusCode = code;
                return this;
              },
              json(data: unknown) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(data));
              },
            };
            await mod.default({ method: req.method, body }, resAdapter);
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Local API error' }));
          }
        });
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    localApiPlugin()
  ],
  server: {
    host: true,
    port: 3000
  }
});
