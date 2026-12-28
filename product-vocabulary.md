# Manifest: Product Vocabulary

## Terms

**Library**
A user's personal store of everything they have uploaded. Each user has one Library. It is the top level of a tree: collections and files that sit directly in the Library have no parent.

**Collection**
A named folder inside the Library. A collection can hold files and other collections, and it has at most one parent. No two collections in the same folder can share a name (names can repeat in different folders).

**File**
One uploaded item. We store its name, size, type, owner, the collection it sits in, and where the bytes live in Cloudflare R2. The database holds only this metadata, never the file itself. A file sits in one collection at a time, or directly in the Library.

**Dispatch**
A delivery created by the sender. The sender picks files or collections, chooses recipients, and optionally sets an expiry. Creating one produces a link.

**Recipient**
A person who receives a Dispatch. They open it through the public link and do not need an account.

**Receipt**
A record that a recipient opened or downloaded a Dispatch.

**Overview**
The sender's summary screen: their Dispatches and recent activity.

**Expiry**
A Dispatch stops working automatically at a set time.

**Revocation**
The sender switches a Dispatch off before it expires.

## Relationships

- One user has one Library.
- One collection has at most one parent collection. A collection with no parent sits at the top level of the Library.
- One collection holds many files and many other collections.
- One file sits in at most one collection at a time.
- One Dispatch contains many files or collections.
- One Dispatch goes to one or many recipients.
- One Dispatch can produce many Receipts.

## Rules

- A collection name is unique within its parent folder, per user. Creating a duplicate fails with the message "A collection with this name already exists here".

## Decisions

- Collections are folders (a tree), not tags. A file cannot appear in several collections. This follows the Library screens in the design, where each row is one item in one place.

## Open questions

1. Recipients do not need accounts (assumed).
2. A single Dispatch can have several recipients (assumed).
3. A Receipt is created when a recipient opens or downloads a Dispatch. Whether opening and downloading are separate events is still open.
4. Can two files in the same folder share a name? The design does not say. To be decided when we build uploads.
5. The design shows a reference code such as MF-0482 on a collection page and on the delivery card. It probably identifies a Dispatch, but this is not confirmed.
6. The Library table has a Tracking column