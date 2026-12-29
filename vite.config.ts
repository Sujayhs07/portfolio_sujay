import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type { IncomingMessage, ServerResponse } from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig, type Plugin } from 'vite';

interface ContactHandlerModule {
  handleContactRequest: (req: IncomingMessage, res: ServerResponse) => Promise<void>;
}

const CONTACT_HANDLER_URL = pathToFileURL(
  path.resolve(process.cwd(), 'server', 'contactHandler.mjs'),
).href;

function localContactApiPlugin(): Plugin {
  const attachMiddleware = (middlewares: {
    use: (
      path: string,
      handler: (req: IncomingMessage, res: ServerResponse, next: () => void) => void,
    ) => void;
  }) => {
    middlewares.use('/api/contact', (req, res, next) => {
      (import(/* @vite-ignore */ CONTACT_HANDLER_URL) as Promise<ContactHandlerModule>)
        .then(({ handleContactRequest }) => handleContactRequest(req, res))
        .catch((err) => {
          console.error('Contact API middleware error:', err);
          next();
        });
    });
  };

  return {
    name: 'local-contact-api',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localContactApiPlugin()],
});
