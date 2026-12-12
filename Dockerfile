# Local preview server. From this folder:
#   docker build -t rs-website .
#   docker run --rm -p 1313:1313 -v "${PWD}:/src" rs-website
# Then open http://localhost:1313/ers/
FROM eclipsefdn/hugo-node:h0.144.2-n22.14.0
WORKDIR /src
EXPOSE 1313
# Listen on all interfaces so the host can connect; poll because file
# change events don't reach the container from Windows folders.
CMD ["hugo", "server", "--bind", "0.0.0.0", "--disableFastRender", "--poll", "700ms"]
