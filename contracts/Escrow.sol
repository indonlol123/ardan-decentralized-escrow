// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

/// @title Decentralized Escrow
/// @notice A depositor locks Ether for a beneficiary. Only the arbiter can approve release.
contract Escrow {
    address public arbiter;
    address public beneficiary;
    address public depositor;
    bool public isApproved;

    event Approved(uint256 amount);
    event Deposited(address indexed from, uint256 amount);

    constructor(address _arbiter, address _beneficiary) payable {
        require(_arbiter != address(0), "arbiter required");
        require(_beneficiary != address(0), "beneficiary required");
        arbiter = _arbiter;
        beneficiary = _beneficiary;
        depositor = msg.sender;
        emit Deposited(msg.sender, msg.value);
    }

    function approve() external {
        require(msg.sender == arbiter, "only arbiter");
        require(!isApproved, "already approved");
        uint256 balance = address(this).balance;
        isApproved = true;
        (bool sent, ) = payable(beneficiary).call{value: balance}("");
        require(sent, "failed to send Ether");
        emit Approved(balance);
    }
}
