FROM node:20
#FROM mcr.microsoft.com/windows/servercore:ltsc2022

#WORKDIR /src/

COPY package.json ./

ENV PORT=5000

COPY dist ./

EXPOSE 5000

CMD ["node" , "rm-portal-app/server/server.mjs"] 