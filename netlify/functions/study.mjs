import { getStore } from '@netlify/blobs';
import { study } from '../study.mjs';
export const config = { path: '/study-api' };
export default (req) => study(req, getStore({ name: 'study-counts', consistency: 'strong' }));
