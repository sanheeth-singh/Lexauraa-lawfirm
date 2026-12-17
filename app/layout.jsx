import '@fontsource/gelasio/latin-400.css';
import { publicAsset } from '../lib/paths';
import '@fontsource/gelasio/latin-600.css';
import '@fontsource/gelasio/latin-400-italic.css';
import '@fontsource/lato/latin-400.css';
import '@fontsource/lato/latin-700.css';
import '@fontsource/source-code-pro/latin-600.css';
import './globals.css';
import './page-effects.css';
import { firm } from '../lib/site';

export const metadata = {
  title: { default: `${firm.name} | Jalna, Maharashtra`, template: `%s | ${firm.name}` },
  description: 'Legal guidance and courtroom representation in Jalna, Maharashtra.',
  applicationName: firm.name,
  icons: { icon: publicAsset('/favicon.svg') },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
