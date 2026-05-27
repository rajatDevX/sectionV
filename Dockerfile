From node:18

WORKDIR/app


copy app.js .

Expose 3000


CMD ["node","app.js"]


