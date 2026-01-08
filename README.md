# ChainScope

ChainScope is an open-source visual smart contract debugger and observability tool for EVM-based blockchains.

It helps developers understand what actually happened on-chain by turning raw execution data into human-readable call trees, execution traces, storage diffs, and gas breakdowns — similar to how Chrome DevTools or Datadog works for Web2 systems.

Debugging smart contracts should not feel like reading assembly. ChainScope exists to fix that.

⸻

### Why ChainScope?

Smart contract debugging today is painful:
- Transactions fail with unclear reasons
- Storage changes are invisible
-  Gas usage is hard to attribute
-  Existing tools are CLI-heavy and low-level

ChainScope provides a clean, visual, developer-first debugging experience for on-chain execution.

⸻

### Features

#### Transaction Debugger
- Visual call tree (CALL / DELEGATECALL / STATICCALL)
- ABI-decoded function calls
- Revert reason decoding
- Clear execution hierarchy

#### Human-Readable Execution Traces
- Understand intent, not just opcodes
- Clear parent → child call relationships
- Decoded inputs where ABI is available

#### Storage Diff Viewer (WIP)
- Before/after storage slot changes
- Token balance diffs
- ETH balance diffs
- Highlighted modified state

#### Gas Usage Breakdown
- Gas used per call frame
- Identify gas-heavy paths quickly

#### State Change Summary
- Contracts touched
- Storage modified
- Tokens transferred
- Total gas used

⸻

#### Supported Chains
- Ethereum (mainnet & testnets)
- Any EVM-compatible chain via RPC

#### ⚠️ Requires a debug-enabled RPC (public RPCs will not work).

⸻

## Architecture:

ChainScope is built as a TypeScript monorepo:
```
chainscope/
├── apps/
│   └── api/            # Backend API (Node + TypeScript)
├── packages/
│   └── evm-trace/      # Core trace normalization & parsing logic

	•	Backend: Node.js + TypeScript + viem
	•	Tracing: debug_traceTransaction
	•	Design: API-first, read-only, safe

⸻

```

## Getting Started

#### Prerequisites
- Node.js ≥ 18
- pnpm
- Debug-enabled Ethereum RPC (Alchemy, Infura with debug, or local geth)
- Install pnpm (if not installed)
- npm install -g pnpm

⸻

#### Clone & Install

```
$ git clone https://github.com/your-username/chainscope.git
$ cd chainscope
$ pnpm install
```

⸻

#### Configure RPC

Set an environment variable pointing to a debug-enabled node:

export RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY


⸻

### Test with a Transaction

curl http://localhost:3000/tx/<TX_HASH>/trace

This returns a structured execution trace and call tree.

⸻