1.) Analytics dashboard w/ API
2.) Session analytics cookie instead of random UUID
3?) (Possibly place navbar in layout instead of each page?)

For each page, track:
    - Longest, shortest, avg. times between mouse movement events
    - Longest, shortest, avg. times between key press events

Use custom API to write analytics data to serverside
    - Automatically purge old events to maintain reasonable database size
    - Security considerations (publicly accessible, etc.)?
    - "Server Actions" might be better for this. See FAQs here: https://nextjs.org/blog/building-apis-with-nextjs#3-creating-an-api-with-route-handlers

Relevant links: https://react.dev/learn/responding-to-events|https://developer.mozilla.org/en-US/docs/Web/API/Performance/now|https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener|https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events|https://www.w3schools.com/js/js_htmldom_eventlistener.asp|https://developer.mozilla.org/en-US/docs/Web/API/Navigator/sendBeacon|https://nextjs.org/blog/building-apis-with-nextjs#frequently-asked-questions|https://nextjs.org/docs/app/getting-started/mutating-data|https://nextjs.org/docs/app/guides/server-actions|https://sqldocs.org/next-js-sqlite/

- Tool used to access DB: "DB Browser for SQLite"