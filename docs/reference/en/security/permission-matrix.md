---
id: REF-SEC-PERMISSIONS
locale: en
---
# Permission Matrix
Roles: customer reads own records and creates/cancels allowed drafts; tenant operator manages tenant products and views tenant orders; support receives time-bound, audited read access; security auditor reads audit evidence; platform admin manages infrastructure but cannot silently impersonate. All actions require tenant scope and object checks; export, role change, refund/confirmation, and break-glass require step-up/two-person approval. Negative tests cover every role/action pair quarterly.
