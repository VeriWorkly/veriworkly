/**
 * pm2 apps for the five Next.js apps on the VPS. The API has its own file with two copies and a
 * rolling restart: apps/server/ecosystem.config.cjs.
 *
 * Every app binds to 127.0.0.1, so nginx is the only way in. Ports sit in 7040-7049, which this
 * VPS reserves for Veriworkly (7040 internal API listener, 7042/7043 API, the rest below).
 * Everything else, secrets included, comes from each app's own `.env` (read by `next start`).
 *
 * First start: `pm2 start ecosystem.config.cjs && pm2 save`. Later: `pm2 reload ecosystem.config.cjs`.
 */
const next = (name, dir, port) => ({
  name,
  script: "node_modules/next/dist/bin/next",
  args: `start -H 127.0.0.1 -p ${port}`,
  cwd: `${__dirname}/apps/${dir}`,
  exec_mode: "fork",
  instances: 1,
  max_memory_restart: "700M",
  env: { NODE_ENV: "production" },
});

module.exports = {
  apps: [
    next("veriworkly-site", "site", 7041),
    next("veriworkly-portfolio", "portfolio", 7044),
    next("veriworkly-docs", "docs-platform", 7045),
    next("veriworkly-app", "studio", 7046),
    next("veriworkly-blog", "blog-platform", 7047),
  ],
};
