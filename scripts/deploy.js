const hre = require("hardhat");
async function main() {
  const [depositor, beneficiary, arbiter] = await hre.ethers.getSigners();
  const Escrow = await hre.ethers.getContractFactory("Escrow");
  const escrow = await Escrow.deploy(arbiter.address, beneficiary.address, { value: hre.ethers.utils.parseEther("1") });
  await escrow.deployed();
  console.log("Escrow deployed to:", escrow.address);
  console.log("Depositor:", depositor.address);
  console.log("Beneficiary:", beneficiary.address);
  console.log("Arbiter:", arbiter.address);
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
