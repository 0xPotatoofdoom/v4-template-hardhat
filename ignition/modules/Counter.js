import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

/**
 * Deployment module for the Counter hook contract
 *
 * To deploy:
 * npx hardhat ignition deploy ignition/modules/Counter.js --network localhost
 *
 * Note: You'll need to provide the PoolManager address for your target network
 */
export default buildModule("CounterModule", (m) => {
  // Replace with actual PoolManager address for your network
  // For testing on local network, deploy PoolManager first
  const poolManagerAddress = m.getParameter(
    "poolManagerAddress",
    "0x0000000000000000000000000000000000000000"
  );

  const counter = m.contract("Counter", [poolManagerAddress]);

  return { counter };
});
