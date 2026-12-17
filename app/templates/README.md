<% const manager = yarn ? "yarn" : "npm"; -%>
# <%= name %>

<%= description %>

This is an Express 5 project using <%= ts ? "TypeScript" : "JavaScript" %>.

## Start the service

Use Node 24.15+ on 24.x, 22.22.2+ on 22.x or 26+. If you skipped installation
or just cloned this project, first run `<%= manager %> install`.

```sh
<%= manager %> test
<%= manager %> run dev
```

Open [Swagger UI](http://localhost:3000/api-explorer/) or try the example
routes from a second terminal.

```sh
curl -i http://localhost:3000<%= apiRoot %>/examples
curl -i -H 'Content-Type: application/json' -d '{"name":"demo"}' http://localhost:3000<%= apiRoot %>/examples
```

## Change the API

Register routes in `server/routes.<%= ts ? "ts" : "js" %>` and describe them in
`server/common/api.yml`. The default spec URL is
[<%= apiRoot %>/spec](http://localhost:3000<%= apiRoot %>/spec).
Request validation is enabled. To validate responses, set
`OPENAPI_ENABLE_RESPONSE_VALIDATION=true` in `.env` and restart the server.

<% if (ts) { %>## Build for production

Development uses `tsx`. Build the server with the TypeScript compiler before starting it with Node.

```sh
<%= manager %> run typecheck
<%= manager %> run build
<%= manager %> start
```

The build copies the OpenAPI document to `dist/common/api.yml`. Deploy `dist/` and `public/` together.

<% } %>## Scripts

| Command | Purpose |
| --- | --- |
| `<%= manager %> start` | Run the server with Node.js |
| `<%= manager %> test` | Run the Mocha integration tests |
| `<%= manager %> run dev:debug` | Start development mode with the Node inspector |
| `<%= manager %> run test:debug` | Pause tests until a debugger attaches |
| `<%= manager %> run lint` | Check code with ESLint and the <%= linter %> preset |
| `<%= manager %> run lint:fix` | Apply automatic lint fixes |

## Operate the service

- Check `/health` for liveness and `/ready` for readiness. During shutdown the service stops accepting connections and gives active HTTP requests up to ten seconds to finish.
- Match the response's `X-Request-ID` to the `requestId` in the JSON completion log. Logs include method, status and duration in milliseconds.
- Configure `PORT` (1–65535), `LOG_LEVEL`, `REQUEST_LIMIT` (for example `100kb`) and `OPENAPI_SPEC` before starting. Invalid values stop startup.
- Keep secrets outside source control. Configure `SESSION_SECRET` if you use signed cookies.
