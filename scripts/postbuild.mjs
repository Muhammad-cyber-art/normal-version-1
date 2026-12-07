import fs from 'fs';
import path from 'path';

const rootDir = process.cwd();
const nodeModulesDir = path.join(rootDir, 'node_modules');

// 1. Unused packages, unused Firebase sub-SDKs (only firebase/app and firebase/auth are used),
//    unused musl native bindings on glibc Linux, and unused UMD/CJS icon duplicates.
const pathsToRemove = [
  '.aistudio/artifacts/brain/c85465a7-e7c5-49c7-a721-acc57388ddae',
  'public/assets/aistudio',
  'dist/assets/aistudio',
  'node_modules/@google/genai',
  'node_modules/motion',
  'node_modules/framer-motion',
  'node_modules/motion-dom',
  'node_modules/web-streams-polyfill',
  'node_modules/@firebase/firestore',
  'node_modules/@firebase/firestore-compat',
  'node_modules/@firebase/firestore-types',
  'node_modules/@firebase/database',
  'node_modules/@firebase/database-compat',
  'node_modules/@firebase/database-types',
  'node_modules/@firebase/crashlytics',
  'node_modules/@firebase/ai',
  'node_modules/@firebase/storage',
  'node_modules/@firebase/storage-compat',
  'node_modules/@firebase/storage-types',
  'node_modules/@firebase/data-connect',
  'node_modules/@firebase/messaging',
  'node_modules/@firebase/messaging-interop',
  'node_modules/@firebase/remote-config',
  'node_modules/@firebase/functions',
  'node_modules/@firebase/functions-compat',
  'node_modules/@firebase/analytics',
  'node_modules/@firebase/analytics-compat',
  'node_modules/@firebase/performance',
  'node_modules/@firebase/app-check',
  'node_modules/@firebase/auth-compat',
  'node_modules/@firebase/auth/dist/cordova',
  'node_modules/@firebase/auth/dist/rn',
  'node_modules/@firebase/auth/dist/web-extension-esm',
  'node_modules/@firebase/auth/dist/web-extension-cjs',
  'node_modules/@firebase/auth/dist/browser-cjs',
  'node_modules/@firebase/auth/dist/node',
  'node_modules/@firebase/auth/dist/node-esm',
  'node_modules/firebase/compat',
  'node_modules/@google-cloud/firestore',
  'node_modules/@google-cloud/firestore-api',
  'node_modules/@google-cloud/storage',
  'node_modules/google-gax',
  'node_modules/@grpc',
  'node_modules/@rolldown/binding-linux-x64-musl',
  'node_modules/lightningcss-linux-x64-musl',
  'node_modules/@tailwindcss/oxide-linux-x64-musl',
  'node_modules/@tailwindcss/node/node_modules/lightningcss-linux-x64-musl',
  'node_modules/@esbuild-kit',
  'node_modules/lucide-react/dist/umd',
  'node_modules/lucide-react/dist/cjs',
  'node_modules/lucide-react/dist/lucide-react.prefixed.d.ts',
  'node_modules/lucide-react/dist/lucide-react.suffixed.d.ts',
  'node_modules/lucide-react/dynamic.d.ts',
  'node_modules/lucide-react/dynamicIconImports.d.ts',
  'node_modules/@opentelemetry',
  'node_modules/drizzle-orm/mysql-core',
  'node_modules/drizzle-orm/sqlite-core',
  'node_modules/drizzle-orm/singlestore-core',
  'node_modules/drizzle-orm/gel-core',
];

let removedCount = 0;

for (const relPath of pathsToRemove) {
  const fullPath = path.join(rootDir, relPath);
  if (fs.existsSync(fullPath)) {
    fs.rmSync(fullPath, { recursive: true, force: true });
    removedCount++;
  }
}

// Remove top-level CDN bundle files in node_modules/firebase/firebase-*.js
const firebasePkgDir = path.join(nodeModulesDir, 'firebase');
if (fs.existsSync(firebasePkgDir)) {
  for (const entry of fs.readdirSync(firebasePkgDir)) {
    if (entry.startsWith('firebase-') && (entry.endsWith('.js') || entry.endsWith('.js.map'))) {
      fs.rmSync(path.join(firebasePkgDir, entry), { force: true });
      removedCount++;
    }
  }
}

// 2. Recursively remove all *.map source map files inside node_modules (~101 MB)
function removeSourceMaps(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      removeSourceMaps(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.map')) {
      try {
        fs.rmSync(fullPath, { force: true });
        removedCount++;
      } catch {
        // ignore
      }
    }
  }
}

removeSourceMaps(nodeModulesDir);
console.log(`[postbuild] Cleaned ${removedCount} unused artifacts and sourcemaps.`);
