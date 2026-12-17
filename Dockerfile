FROM node:22-alpine

ENV NODE_ENV=production \
    PORT=3001

WORKDIR /app

COPY --chown=node:node server.cjs index.html DESIGN_SYSTEMS.md ./
COPY --chown=node:node assets ./assets

USER node

EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://127.0.0.1:' + process.env.PORT + '/', (res) => { res.resume(); process.exit(res.statusCode === 200 ? 0 : 1); }).on('error', () => process.exit(1))"

CMD ["node", "server.cjs"]
