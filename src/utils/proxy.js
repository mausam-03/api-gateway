import { createProxyMiddleware } from "http-proxy-middleware";

export const createProxy = (target, pathRewrite = {}) => {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    pathRewrite,

    onProxyReq: (proxyReq, req) => {
      if (req.requestId) {
        proxyReq.setHeader("x-request-id", req.requestId);
      }
    },
  });
  
};