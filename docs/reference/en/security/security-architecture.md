---
id: REF-SEC-ARCH
locale: en
---
# Security Architecture
Trust boundaries separate browser/CDN, application, workers, data stores, and administration. Central identity issues short sessions; MFA protects privileged access; services enforce deny-by-default tenant/object authorization. TLS, private networks, managed secrets, KMS encryption, WAF/rate limits, validation, output encoding, and immutable audit provide defense in depth. Threat models, SAST/DAST/dependency scans, penetration tests, access reviews, key rotation, and incident exercises verify controls.
