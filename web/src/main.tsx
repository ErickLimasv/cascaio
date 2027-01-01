import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './cascaio.css'
import App from './App.tsx'
import { TooltipProvider } from './components/ui/tooltip.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <App />
      </TooltipProvider>
    </QueryClientProvider>
  </StrictMode>,
)
