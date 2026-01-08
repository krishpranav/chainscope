import { createPublicClient, http } from "viem";
import { mainnet } from "viem/chains";

const client = createPublicClient({
    chain: mainnet,
    transport: http(process.env.RPC_URL)
});

export async function getTransactionTrace(txHash: string) {
    // NOTE: requires an archive / debug-enabled node
    const trace = await client.request({
        method: "debug_traceTransaction",
        params: [
            txHash,
            {
                tracer: "callTracer",
                timeout: "20s"
            }
        ]
    });

    return trace;
}