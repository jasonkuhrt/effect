---
"effect": minor
---

Speed up type checking of `RpcGroup.toLayer` for large groups with literal procedure tags. In code generic over the handler record, `RpcGroup.HandlersServices` no longer relates to a copy of its previous definition; use `RpcGroup.HandlersServices` itself there.
