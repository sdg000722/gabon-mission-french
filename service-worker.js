const CACHE_NAME =
  "gabon-mission-french-v2";


const APP_FILES = [

  "./",

  "./index.html",

  "./style.css",

  "./app.js",

  "./phrases.js",

  "./manifest.json",

  "./images/convention-poster.jpg"

];


self.addEventListener(
  "install",
  event => {

    event.waitUntil(

      caches
        .open(CACHE_NAME)

        .then(
          cache =>
            cache.addAll(
              APP_FILES
            )
        )

    );


    self.skipWaiting();

  }
);



self.addEventListener(
  "activate",
  event => {

    event.waitUntil(

      caches
        .keys()

        .then(
          keys => {

            return Promise.all(

              keys.map(
                key => {

                  if (
                    key !==
                    CACHE_NAME
                  ) {

                    return caches
                      .delete(key);

                  }

                }
              )

            );

          }
        )

    );


    self.clients.claim();

  }
);



self.addEventListener(
  "fetch",
  event => {

    if (
      event.request.method
      !== "GET"
    ) {

      return;

    }


    event.respondWith(

      caches
        .match(
          event.request
        )

        .then(
          cached => {

            if (cached) {

              return cached;

            }


            return fetch(
              event.request
            )

              .then(
                response => {

                  const copy =
                    response.clone();


                  caches
                    .open(
                      CACHE_NAME
                    )

                    .then(
                      cache => {

                        cache.put(
                          event.request,
                          copy
                        );

                      }
                    );


                  return response;

                }
              );

          }
        )

    );

  }
);