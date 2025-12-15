import 'primeflex/primeflex.css';
import "primeicons/primeicons.css";
import { PrimeReactProvider, type APIOptions } from 'primereact/api';
import "primereact/resources/themes/lara-dark-purple/theme.css";
import { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import "./Main.scss";
import { ProgressSpinner } from 'primereact/progressspinner';

const options: Partial<APIOptions> = {
  ripple: true,
  appendTo: 'self',
};

const progress = (
  <div className="h-screen w-full flex align-items-center justify-content-center">
    <ProgressSpinner />
  </div>
)

createRoot(document.getElementById('root')!).render(
  <Suspense fallback={progress}>
    <PrimeReactProvider value={options}>
      <App />
    </PrimeReactProvider>
  </Suspense>
)
