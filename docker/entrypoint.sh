#!/bin/sh
set -e
WAIT_HOST="${WAIT_HOST:-mysql}"
WAIT_PORT="${WAIT_PORT:-3306}"
echo "Waiting for $WAIT_HOST:$WAIT_PORT..."
while ! node -e "
const net = require('net');
const c = net.createConnection(Number(process.env.WAIT_PORT || 3306), process.env.WAIT_HOST || 'mysql');
c.on('connect', () => { c.destroy(); process.exit(0); });
c.on('error', () => process.exit(1));
setTimeout(() => process.exit(1), 5000);
" 2>/dev/null; do sleep 1; done
echo "Database is up. Pushing schema..."
npx prisma db push
if [ -n "$RUN_SEED" ]; then echo "Seeding..."; npx prisma db seed; fi
exec "$@"
