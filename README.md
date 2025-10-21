# Uniswap v4 Hooks Template - Hardhat 3

A template for writing Uniswap v4 Hooks using Hardhat 3.

## Quick Start

### Prerequisites

- Node.js >= 18
- npm or yarn

### Installation

```bash
npm install
```

### Compile Contracts

```bash
npx hardhat compile
```

## Project Structure

```
contracts/
  Counter.sol          # Example hook implementation
ignition/
  modules/
    Counter.js         # Deployment module for Counter hook
hardhat.config.js      # Hardhat 3 configuration (ESM format)
remappings.txt         # Solidity import remappings
```

## About the Counter Hook

The example `Counter.sol` demonstrates a simple hook that:
- Tracks the number of times `beforeSwap` is called
- Tracks the number of times `afterSwap` is called
- Tracks the number of times `beforeAddLiquidity` is called
- Tracks the number of times `beforeRemoveLiquidity` is called

All counters are tracked per pool using the `PoolId` as a key.

## Deploying Your Hook

### Local Development

1. Start a local Hardhat node:
```bash
npx hardhat node
```

2. Deploy using Hardhat Ignition:
```bash
npx hardhat ignition deploy ignition/modules/Counter.js --network localhost
```

Note: You'll need to provide a valid PoolManager address. For testing, you'll need to deploy the Uniswap v4 core contracts first.

### Important: Hook Address Mining

Uniswap v4 hooks require specific address patterns based on their permissions. The hook address must have specific bits set corresponding to the permissions in `getHookPermissions()`.

For production deployments, you'll need to:
1. Calculate the required address prefix based on your hook permissions
2. Use CREATE2 with a salt to mine an address matching those requirements
3. Deploy your hook to that specific address

See the [Uniswap v4 documentation](https://docs.uniswap.org/contracts/v4/overview) for more details on hook address requirements.

## Key Features of This Template

- **Hardhat 3**: Uses the latest Hardhat version with ESM configuration
- **Simple Setup**: Just `npm install` and start building
- **Uniswap v4**: Latest @uniswap/v4-periphery package with all dependencies
- **Ignition Deployment**: Modern deployment system with Hardhat Ignition

## Writing Your Own Hook

1. Create a new contract in `contracts/`
2. Extend `BaseHook` from `@uniswap/v4-periphery/src/utils/BaseHook.sol`
3. Implement `getHookPermissions()` to declare which hooks you want to use
4. Override the internal hook methods (e.g., `_beforeSwap`, `_afterSwap`)
5. Create a deployment module in `ignition/modules/`

Example hook structure:

```solidity
import {BaseHook} from "@uniswap/v4-periphery/src/utils/BaseHook.sol";
import {Hooks} from "@uniswap/v4-core/src/libraries/Hooks.sol";
import {IPoolManager} from "@uniswap/v4-core/src/interfaces/IPoolManager.sol";

contract MyHook is BaseHook {
    constructor(IPoolManager _poolManager) BaseHook(_poolManager) {}

    function getHookPermissions() public pure override returns (Hooks.Permissions memory) {
        return Hooks.Permissions({
            beforeInitialize: false,
            afterInitialize: false,
            beforeAddLiquidity: true,  // Enable the hooks you need
            // ... other permissions
        });
    }

    function _beforeAddLiquidity(
        address,
        PoolKey calldata key,
        ModifyLiquidityParams calldata,
        bytes calldata
    ) internal override returns (bytes4) {
        // Your logic here
        return this.beforeAddLiquidity.selector;
    }
}
```

## Available Scripts

- `npm run compile` - Compile contracts
- `npm test` - Run tests (configure tests as needed)

## Resources

- [Uniswap v4 Documentation](https://docs.uniswap.org/contracts/v4/overview)
- [v4-core Repository](https://github.com/Uniswap/v4-core)
- [v4-periphery Repository](https://github.com/Uniswap/v4-periphery)
- [Hardhat 3 Documentation](https://hardhat.org/hardhat-runner/docs/getting-started)
- [Hardhat 3 What's New](https://hardhat.org/docs/learn-more/whats-new)

## License

MIT
