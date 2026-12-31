# API checklist (Postman)

Base URL: http://localhost:4000 (user 1). Use http://127.0.0.1:4000 for user 2:
cookies are stored per host, so the two hosts act as two separate logins.

## Auth
- [ ] POST /api/auth/register, valid body: 201, user without passwordHash
- [ ] POST /api/auth/register, same email: 409
- [ ] POST /api/auth/register, empty fields: 400 with details for name, email, password
- [ ] POST /api/auth/login, right password: 200, sid cookie set (HttpOnly)
- [ ] POST /api/auth/login, wrong password: 401, no cookie
- [ ] POST /api/auth/login, unknown email: 401, same message as wrong password
- [ ] GET /api/auth/me, logged in: 200 with user
- [ ] GET /api/auth/me, logged out: 401
- [ ] POST /api/auth/logout: 204, then GET /api/auth/me returns 401

## Collections
- [ ] GET /api/collections, logged out: 401
- [ ] POST /api/collections {name}: 201, no owner in the response
- [ ] POST /api/collections, same name at the same level: 409
- [ ] POST /api/collections with parent = your collection id: 201
- [ ] POST /api/collections, name empty: 400 with details
- [ ] POST /api/collections, parent "abc": 400
- [ ] POST /api/collections, parent = unused valid id: 404
- [ ] Ownership: user 2 uses user 1's collection id as parent: 404 (not 403)
- [ ] GET /api/collections: only your top-level collections, sorted by name
- [ ] GET /api/collections/:id, own collection: 200 with collection, breadcrumb (root to current), and children
- [ ] GET /api/collections/:id, child collection: breadcrumb has both names, in order
- [ ] GET /api/collections/abc: 404
- [ ] GET /api/collections/<unused valid id>: 404
- [ ] GET /api/collections/<user 1's id> as user 2: 404 (not 403)
- [ ] PATCH /api/collections/:id {name}: 200, renamed
- [ ] PATCH, new name equals a sibling's name: 409
- [ ] PATCH, empty body: 400
- [ ] PATCH {parent: <another own collection>}: 200, then GET shows the new breadcrumb
- [ ] PATCH {parent: null}: 200, collection is top-level again
- [ ] PATCH {parent: <its own id>}: 400
- [ ] PATCH {parent: <one of its own sub-collections>}: 400
- [ ] PATCH {parent: <user 1's collection>} as user 2: 404
- [ ] PATCH <user 1's collection id> as user 2: 404
- [ ] PATCH /api/collections/abc: 404
- [ ] DELETE /api/collections/:id, empty collection: 204, then GET returns 404
- [ ] DELETE a collection that has a sub-collection: 409, nothing deleted
- [ ] DELETE the child first, then the parent: both 204
- [ ] DELETE a collection with files inside (after uploads exist): 409
- [ ] DELETE <user 1's id> as user 2: 404, and user 1's collection still exists
- [ ] DELETE /api/collections/abc: 404
- [ ] DELETE the same id twice: second call is 404

## Files
- [ ] POST /api/files/upload-url, logged out: 401
- [ ] POST /api/files/upload-url {name, size, mimeType}: 201 with file (status pending, no storageKey) and uploadUrl
- [ ] Use the uploadUrl: PUT the file with the SAME Content-Type: 200
- [ ] PUT with a different Content-Type: 403
- [ ] size 0, or above the limit: 400
- [ ] mimeType "banana": 400
- [ ] parent = unused valid id: 404
- [ ] parent = another user's collection: 404
- [ ] POST /api/files/:id/complete after a real upload: 200, status ready
- [ ] Call complete again: 200, same file (idempotent)
- [ ] POST /api/files/:id/complete before uploading anything: 409
- [ ] Declare size 100, upload a different size: complete returns 400, and the file is gone
- [ ] POST /api/files/<user 1's id>/complete as user 2: 404
- [ ] POST /api/files/abc/complete: 404
- [ ] GET /api/files (no parent): only your ready files at the top level, sorted by name
- [ ] GET /api/files?parent=<collection id>: only ready files in that folder
- [ ] A pending file does not appear in the list
- [ ] GET /api/files?parent=abc: 404
- [ ] GET /api/files as user 2: user 1's files do not appear
- [ ] GET /api/files/:id/download-url, ready file: 200 with url, and opening the url downloads the file under its real name
- [ ] The url stops working after about 60 seconds
- [ ] GET /api/files/:id/download-url, pending file: 409
- [ ] GET /api/files/<user 1's id>/download-url as user 2: 404
- [ ] GET /api/files/abc/download-url: 404
- [ ] PATCH /api/files/:id {name}: 200, renamed
- [ ] PATCH {parent: <own collection id>}: 200, and GET /api/files?parent=<id> now lists it
- [ ] PATCH {parent: null}: 200, back at the top level
- [ ] PATCH {parent: <another user's collection>}: 404
- [ ] PATCH with an empty body: 400
- [ ] PATCH a pending file: 409
- [ ] PATCH <user 1's file id> as user 2: 404
- [ ] DELETE /api/files/:id (ready): 204, the object is gone from the R2 dashboard, and GET returns 404
- [ ] DELETE a pending file: 204
- [ ] DELETE <user 1's file id> as user 2: 404, and the file still exists
- [ ] DELETE the same id twice: second call is 404
- [ ] After deleting the files inside a collection, DELETE that collection: 204

## Cleanup
- [ ] Collection with only a pending file inside: DELETE it returns 204
- [ ] Request an upload URL and never upload; in Atlas change createdAt to 2 hours ago; after the next sweep (or a restart) the record is gone
- [ ] A ready file older than 2 hours is not touched by the sweep
- [ ] A pending file created 1 minute ago is not touched