# Manifest: Product Vocabulary

## Terms

**Library**
A user's personal store of everything they have uploaded. Each user has one Library.

**Collection**
A named group of files inside a Library. A file can belong to more than one collection.

**File**
One uploaded item. We store its name, size, type, owner, and where the bytes live in Cloudflare R2. The database holds only this metadata, never the file itself.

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
- One Library holds many files and many collections.
- One collection holds many files, and one file can sit in many collections.
- One Dispatch contains many files or collections.
- One Dispatch goes to one or many recipients.
- One Dispatch can produce many Receipts.

## Assumptions to revisit

1. Recipients do not need accounts.
2. A single Dispatch can have several recipients.
3. A Receipt is created when a recipient opens or downloads a Dispatch. Whether opening and downloading are separate events is still open.