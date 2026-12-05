FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY /dist/product-app-ui/browser /usr/share/nginx/html
