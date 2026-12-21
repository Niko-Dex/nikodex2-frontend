# onedex-frontend

This repository contain the front-end for the Onedex. This is what the user will see and interact when the user visit the website.

> [!NOTE]
> This project has been renamed to Onedex as request by the community. Some part of this documentation may still refer to it by it's old name of Nikodex.

## Overview

The main part of the frontend for the Onedex is structured as follows:

- `/`: the homepage for the website, containing informations about the site (user space) (visible to everyone)
    - `/noik`: the Niko list, for showcasing the Nikosonas the community have created.
    - `/blog`: the Onedex's blogs, for displaying informations or updates published by the site's Admin.
    - `/posts`: the Onedex's community posts page, for displaying posts made by the community. Where it also contains comments made by other users.
    - `/account`: this is the account page for a user.
- `/admin`: the homepage for the Admin of the Onedex, containing the status for the website (admin space) (hidden to normal users, requires authentication)
    - `/admin/login`: the login page for Admin to authenticate themselves (this is also where unauthenticated users will be redirected to)

As listed above, the Onedex is split into two "spaces": the user space, where everyone can access, and the admin space, where only user with an Admin account can access. Informations on how to create or manage Admin accounts can be found in the README for the `nikodex2-backend`.

## Dependecies

To setup the frontend for Onedex v2, you will need:

- NodeJS (>=24)
- A Cloudflare account

## Setup for develoption/production

This project connects to the back-end API on <https://github.com/Niko-Dex/nikodex2-backend/> along with the Discord's bot for handling submit data at <https://github.com/Niko-Dex/nikodex2-bot/>, so you would want to also clone both the repos and configure both the API server and the bot.

After that, you will need to setup Cloudflare Turnstiles and .env file.

### Setting up Cloudflare Turnstiles

#### Local development

For local development, you will need to use testing sitekeys and testing secret keys. Refer to [Cloudflare Docs](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) to get these keys.

#### Production

For production, you will need to use a real sitekey and secret key. Go to Cloudflare and make an account if you haven't already.

You should be able to find the Turnstile section in Application security > Turnstile

![step 1](readme_images/img1.png)

After that, you can click 'Add widget', which would actually make a new site-key and secret key. Copy them and add them to the .env file.

![step 2](readme_images/img2.png)

More info at [Cloudflare Docs for Turnstile](https://developers.cloudflare.com/turnstile/)

### Setting up .env file

Create a `.env` file at the root of the directory with the following content

```.env
# Port to use in production. 5173 can be used for using the same port as development
PORT=

# setup with the backend

API_SERVER_URL="<url_of_api_server>" # the backend API server address. in many cases, you shouldn't have to expose the back-end API server, so you can use "http://localhost:8000" or whichever address fastapi give you or you bind using gunicorn
JWT_SECRET="" # the same JWT secret that you setup in the API server
ORIGIN="" # for local development, you may want to put the address that Vite provide you (for instance: http://localhost:5173). for production, you will need to put in the domain you're using to host the front-end (for instance: https://example.com)

# turnstile setup
PUBLIC_TURNSTILE_SITE_KEY=""
TURNSTILE_SECRET_KEY=""

# setup with the Discord's bot (for client ID and client secret, take a look at README for nikodex2-bot repo)

BOT_SERVER_URL="" # the API server for the Discord bot
DISCORD_BOT_CLIENT_ID="" # client ID for the app that the bot is in
DISCORD_BOT_CLIENT_SECRET="" # client secret for the app that the bot is in
```

## Building and running development build

1. Clone the repository and/or pull the latest changes from GitHub.

```sh
git clone https://github.com/Niko-Dex/nikodex2-frontend
git pull
```

2. Install required dependencies

```sh
npm install
```

3. Start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building and running production build

> Follow the same steps from 1 to 2 in the [Building and running development build](#building-and-running-development-build)

3. Create a production version of the Onedex's frontend:

```sh
npm run build
```

4. Preview the production build with

```sh
npm run preview
```

or run the production build of Onedex with

```sh
node --env-file=.env build
```

## License

The frontend component for the Onedex (previously Nikodex) is licensed under the 3-clause BSD license. This license is applied to all commits made before, during, and after the commit which apply this license.

<small>rainwater is cute kbity</small>
