import Koa from 'koa';
import Router from 'koa-router';
import bodyParser from 'koa-bodyparser';
import cors from 'koa-cors';
import helmet from 'koa-helmet';
import logger from 'koa-logger';
import imtSdkRouter from './routes/imt-sdk.js';
import agenticSdkRouter from './routes/agentic.sdk.js';

const app = new Koa();
const router = new Router();

app.use(helmet());
app.use(cors());
app.use(logger());
app.use(bodyParser());

router.get('/', async(ctx) => {
    ctx.body = {
        message: 'Private Pay Vault Backend API',
        version: '1.0.0',
        timestamp: new Date().toISOString()
    };
});

router.get('/health', async(ctx) => {
    ctx.body = {
        status: 'OK',
        timestamp: new Date().toISOString()
    };
});

router.get('/api/vaults', async(ctx) => {
    ctx.body = {
        vaults: [],
        message: 'Vaults endpoint - to be implemented'
    };
});

router.post('/api/vaults', async(ctx) => {
    const { name, amount } = ctx.request.body;

    ctx.body = {
        message: 'Vault created successfully',
        vault: {
            id: Date.now(),
            name: name || 'New Vault',
            amount: amount || 0,
            createdAt: new Date().toISOString()
        }
    };
});

app.use(router.routes());
app.use(router.allowedMethods());
app.use(imtSdkRouter.routes());
app.use(imtSdkRouter.allowedMethods());
app.use(agenticSdkRouter.routes());
app.use(agenticSdkRouter.allowedMethods());

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Private Pay Vault Backend running on port ${PORT}`);
    console.log(`Health check available at http://localhost:${PORT}/health`);
    console.log(`Agentic SDK available at http://localhost:${PORT}/api/agentic-sdk`);
});

export default app;