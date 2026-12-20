const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Escrow", function () {
  let escrow, depositor, beneficiary, arbiter;
  const deposit = ethers.utils.parseEther("1");
  beforeEach(async function () {
    [depositor, beneficiary, arbiter] = await ethers.getSigners();
    const Escrow = await ethers.getContractFactory("Escrow");
    escrow = await Escrow.deploy(arbiter.address, beneficiary.address, { value: deposit });
    await escrow.deployed();
  });
  it("stores parties and is funded initially", async function () {
    expect(await escrow.depositor()).to.equal(depositor.address);
    expect(await escrow.beneficiary()).to.equal(beneficiary.address);
    expect(await escrow.arbiter()).to.equal(arbiter.address);
    expect(await ethers.provider.getBalance(escrow.address)).to.equal(deposit);
  });
  it("reverts when a non-arbiter approves", async function () {
    await expect(escrow.connect(beneficiary).approve()).to.be.revertedWith("only arbiter");
  });
  it("releases funds to beneficiary on arbiter approval", async function () {
    const before = await ethers.provider.getBalance(beneficiary.address);
    await expect(escrow.connect(arbiter).approve()).to.emit(escrow, "Approved").withArgs(deposit);
    const after = await ethers.provider.getBalance(beneficiary.address);
    expect(after.sub(before)).to.equal(deposit);
    expect(await escrow.isApproved()).to.equal(true);
  });
  it("cannot be approved twice", async function () {
    await escrow.connect(arbiter).approve();
    await expect(escrow.connect(arbiter).approve()).to.be.revertedWith("already approved");
  });
});
