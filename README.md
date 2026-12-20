# Decentralized Escrow dApp

A decentralized escrow smart contract built by **Ardan Putra Ramadhan** for the Alchemy Ethereum Developer Bootcamp certification project.

## What it does
- A depositor deploys the contract and locks Ether in escrow for a beneficiary.
- An arbiter is the only account allowed to approve the release.
- On approval, the full escrow balance is transferred to the beneficiary and an `Approved` event is emitted.
- Double approval is prevented.

## Tech stack
- Solidity 0.8.17
- Hardhat
- Ethers.js
- Chai / Hardhat Toolbox tests

## Run locally
```bash
npm install
npm run compile
npm test
npm run deploy:local
```

## Test coverage
- Parties are stored correctly and the escrow is funded on deployment.
- Non-arbiter approval reverts.
- Arbiter approval releases exactly the deposited amount and emits `Approved`.
- The escrow cannot be approved twice.

## Concepts demonstrated
Smart contract deployment, payable constructors, access control with `msg.sender`, events, Ether transfers with `call`, state updates, and Hardhat unit testing.

## Front-end
Open `frontend/index.html`, connect MetaMask on Sepolia, enter arbiter and beneficiary addresses, deploy an escrow with a deposit, then approve release as the arbiter.

## Live deployment
- Network: Ethereum Sepolia
- Escrow contract: `0x8433371B5EC77Ee41D774776F2236b5fc1589388`
- Front-end: https://indonlol123.github.io/ardan-decentralized-escrow/frontend/index.html
- The deployed escrow was approved by the arbiter and released its balance to the beneficiary.
