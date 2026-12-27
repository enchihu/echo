#!/bin/sh
# Every rule check, in parallel. Prints only what failed, and how many passed.  sh test/all.sh   (V=1 prints everything)
cd "$(dirname "$0")/.." && T=$(mktemp -d)
for i in 0 1 2 3; do node test/node.js "return checkAll({part:$i,of:4})" > $T/a$i 2>&1 & done
for i in 0 1 2; do node test/node.js "return checkPlaces({part:$i,of:3})" > $T/p$i 2>&1 & done
node test/node.js "return 'ok   routes '+JSON.stringify(checkRoutes())" > $T/r 2>&1 &
wait
[ -n "$V" ] && cat $T/*; echo "passed $(cat $T/* | grep -c '^ok')"; cat $T/* | grep -v '^ok' | cut -c1-400; rm -r $T
