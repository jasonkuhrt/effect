// Shared RPC suite baseline that touches each public module used by the fixtures.
import { Effect, Schema } from "effect"
import { Rpc, RpcGroup } from "effect/rpc"

Schema.String
Effect.void
RpcGroup.make(Rpc.make("warmup"))
