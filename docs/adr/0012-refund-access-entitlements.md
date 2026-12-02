---
status: deprecated
---

# Refund decisions revoke only their purchase's access

This decision is deprecated. It proposed preserving access from other purchases and evaluating access by its source, but the current model has one Enrollment per Student and course without recording its source (see [ADR 0004](0004-an-enrollment-is-not-tied-to-a-purchase.md)). On approval of an Individual Purchase refund, the Enrollment ends unless the Student also has a Claimed Seat; their lesson history remains (see [ADR 0001](0001-approving-a-refund-request-keeps-learning-history.md)).
