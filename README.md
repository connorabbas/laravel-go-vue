<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

## About Laravel

Laravel for Go is a full-stack web framework built for ambitious applications. We believe building software should be a productive, rewarding experience from day one. Laravel gives you everything you need out of the box by handling the foundational pieces of modern web development, such as:

- [Simple, fast routing engine](https://laravel.com/go/docs/routing).
- Expressive [request validation](https://laravel.com/go/docs/validation).
- Multiple back-ends for [session](https://laravel.com/go/docs/session) and [cache](https://laravel.com/go/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/go/docs/models).
- Database agnostic [schema migrations](https://laravel.com/go/docs/migrations).
- [Robust background job processing](https://laravel.com/go/docs/queues).
- [Concurrent task management](https://laravel.com/go/docs/tasks).
- [Durable, fault-tolerant workflows](https://laravel.com/go/docs/workflows).
- [Real-time event broadcasting](https://laravel.com/go/docs/broadcasting).
- Modern full-stack frontend integration with [Inertia](https://laravel.com/go/docs/inertia).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Local Inertia SSR

`laravel dev` runs Go, the queue worker, and Vite. With `INERTIA_SSR=true`,
Vite renders the initial Vue page; no separate Node SSR process is needed in development.

The app container must reach the Vite URL written to `public/hot`.
`docker-compose.dev.yml` maps `VITE_DOMAIN` (default `vite.laravel-go.localhost`)
to Docker's host gateway using `extra_hosts`. This sends Go's SSR requests to
Traefik's host-published HTTP port instead of container loopback. Browser requests
continue using the same Vite URL; no Traefik network alias is needed.

After changing this mapping, recreate the app container (or use VS Code's
**Dev Containers: Rebuild Container**) and restart `laravel dev`.
Traefik must publish port 80 on an address reachable from Docker's host gateway.
If you customize `VITE_DOMAIN`, also update `VITE_DEV_SERVER_URL` to match.

From the app container, verify:

```sh
curl -fsS http://vite.laravel-go.localhost/@vite/client
curl -fsS http://127.0.0.1:8000/ | grep 'data-server-rendered="true"'
```

The second command must show rendered page HTML, not just an empty `#app`.
Laravel falls back to client rendering when SSR fails, so a working browser page
alone does not verify SSR.

For production, run `npm run build:ssr` and supervise `npm run ssr` alongside Go.
Do not deploy `public/hot`. Go defaults to the renderer at
`http://127.0.0.1:13714`; set `INERTIA_SSR_URL` if it runs in another container.

## Learning Laravel

Laravel for Go has extensive and thorough [documentation](https://laravel.com/go/docs), making it a breeze to get started with the framework. If you're new to Laravel for Go, start with the [installation guide](https://laravel.com/go/docs/installation).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

Laravel for Go is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
