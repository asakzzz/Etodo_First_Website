FROM node
WORKDIR /src
COPY . .
RUN npm install /src/src
EXPOSE 5500
CMD [ "node" ,"src/index.js" ]

