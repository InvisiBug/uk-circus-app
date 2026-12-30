# UK Circus App
An app for the uk circus festival scene

[![wakatime](https://wakatime.com/badge/user/b2268da7-8619-4f6d-a8d8-67a9028d7bc6/project/50f30c39-f1d3-431b-bf5a-3b1c3d1867d5.svg)](https://wakatime.com/badge/user/b2268da7-8619-4f6d-a8d8-67a9028d7bc6/project/50f30c39-f1d3-431b-bf5a-3b1c3d1867d5)


## Tech used
![React](https://img.shields.io/badge/React-20232a?&logo=react&logoColor=61DAFB)
![React Router](https://img.shields.io/badge/Reactrouter-CA4245?&logo=react&logoColor=white)
![MDX](https://img.shields.io/badge/Mdx-20232a?&logo=mdx)
![Typescript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff)
![Tailwind](https://img.shields.io/badge/Tailwindcss-38B2AC?&logo=tailwind-css&logoColor=white)
![P5](https://img.shields.io/badge/p5.js-ED225D?&logo=p5.js&logoColor=white)
![Argo](https://img.shields.io/badge/Argo-EF7B4D?logo=argo&logoColor=white)
![Helm](https://img.shields.io/badge/Helm-0F1689?logo=helm)
![Github Actions](https://img.shields.io/badge/GithubActions-20232a?&logo=githubactions&logoColor=2088FF)

## Loading static data into MongoDB

The MongoDB import scripts read the event and workshop datasets in `src/data`. Events go into the `events` collection in `MONGO_DB`; workshops go into the separate `MONGO_WORKSHOPS_DB` database, in one collection per event named after the event. Set `MONGO` and optionally `MONGO_DB` / `MONGO_WORKSHOPS_DB` in the environment (or in `.env`), then run:

```sh
yarn db:load
```

This loads events first, followed by workshops. MongoDB generates each public `_id`; a static id (or event name when the source has no id) is stored as a private upsert key so rerunning the scripts updates the same records. Run either step separately with `yarn db:load:events` or `yarn db:load:workshops`. The loader does not delete database records that are no longer present in the source files.
