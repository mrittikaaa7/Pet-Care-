# PetCare — HTML-only edition

1. Extract the entire ZIP to a permanent folder.
2. Open PetCare-Website-v2 and double-click index.html (Microsoft Edge or Google Chrome recommended). No Python or local server required.
3. Admin login: Mritiika Dey, mrittikadey07@gmail.com, using your previously supplied website password.
4. Register creates a pet owner account with a unique email and a demo password of at least 12 characters. Owner login opens its own profile and records. Admin > Pet owners lists local registered owners.
5. Log out to switch accounts. Refreshing or closing the page signs you out; saved records remain.

## Important limitations
This is an offline demonstration, not a secure multi-user website. Passwords are salted PBKDF2 hashes but the admin verifier and all records are accessible to someone with access to the browser or site files; access checks can be bypassed. Do not use real sensitive data or real email passwords. Email is just a username; no Gmail connection, verification or recovery. All accounts and records are stored in localStorage in the same browser profile at the same file location. Browser settings, private browsing, changing file location or clearing browser data may cause data to disappear or become inaccessible. Separate devices do not share accounts. Do not use simultaneous edits in multiple tabs. Existing server database records are not imported; original bundled administrator sample records are included. Keep your previous server version for secure server-backed functionality; public deployment requires a properly secured backend. Internet is optional for the external Google Fonts; system fonts are used otherwise.
