import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Layout from './layouts/Layout'
import IndexPage from './views/IndexPage'

if (import.meta.env.DEV) {
    const { worker } = await import("./mocks/browser");
    await worker.start();
}

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Layout>
            <IndexPage />
        </Layout>
    </StrictMode>,
)
