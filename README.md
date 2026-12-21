# Phoneflow TypeScript SDK

TypeScript client for the [Phoneflow](https://github.com/getphoneflow/phoneflow) public API. Create agents, manage phone numbers, and trigger and monitor calls from your code.

## Installation

```bash
npm install phoneflow
```

## Usage

```ts
import Phoneflow from "phoneflow"

const phoneflow = new Phoneflow({ apiKey: "pf_..." })

const agents = await phoneflow.listAgents()

const call = await phoneflow.createCall({
  agentId: "...",
  phoneNumberId: "...",
  toNumber: "+14155550123",
})
```
