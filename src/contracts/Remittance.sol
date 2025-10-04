// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Remittance {
    struct Transfer {
        address sender;
        address payable receiver;
        uint256 amount;
        uint256 timestamp;
        bool released;
        bool disputed;
        string currencyFrom;
        string currencyTo;
    }

    mapping(uint256 => Transfer) public transfers;
    uint256 public transferCount;
    uint256 public platformFeePercentage = 50;
    address public owner;

    event TransferCreated(
        uint256 indexed transferId,
        address indexed sender,
        address indexed receiver,
        uint256 amount
    );

    event TransferReleased(
        uint256 indexed transferId,
        address indexed receiver,
        uint256 amount
    );

    event TransferDisputed(uint256 indexed transferId);
    event DisputeResolved(uint256 indexed transferId, bool refunded);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function createTransfer(
        address payable _receiver,
        string memory _currencyFrom,
        string memory _currencyTo
    ) external payable returns (uint256) {
        require(msg.value > 0, "Amount must be greater than 0");
        require(_receiver != address(0), "Invalid receiver address");

        uint256 transferId = transferCount++;

        transfers[transferId] = Transfer({
            sender: msg.sender,
            receiver: _receiver,
            amount: msg.value,
            timestamp: block.timestamp,
            released: false,
            disputed: false,
            currencyFrom: _currencyFrom,
            currencyTo: _currencyTo
        });

        emit TransferCreated(transferId, msg.sender, _receiver, msg.value);

        return transferId;
    }

    function releaseTransfer(uint256 _transferId) external {
        Transfer storage transfer = transfers[_transferId];

        require(!transfer.released, "Transfer already released");
        require(!transfer.disputed, "Transfer is disputed");
        require(
            msg.sender == transfer.sender ||
            msg.sender == transfer.receiver ||
            msg.sender == owner,
            "Not authorized"
        );

        uint256 platformFee = (transfer.amount * platformFeePercentage) / 10000;
        uint256 transferAmount = transfer.amount - platformFee;

        transfer.released = true;

        payable(owner).transfer(platformFee);
        transfer.receiver.transfer(transferAmount);

        emit TransferReleased(_transferId, transfer.receiver, transferAmount);
    }

    function autoReleaseTransfer(uint256 _transferId) external {
        Transfer storage transfer = transfers[_transferId];

        require(!transfer.released, "Transfer already released");
        require(!transfer.disputed, "Transfer is disputed");
        require(
            block.timestamp >= transfer.timestamp + 24 hours,
            "Auto-release time not reached"
        );

        uint256 platformFee = (transfer.amount * platformFeePercentage) / 10000;
        uint256 transferAmount = transfer.amount - platformFee;

        transfer.released = true;

        payable(owner).transfer(platformFee);
        transfer.receiver.transfer(transferAmount);

        emit TransferReleased(_transferId, transfer.receiver, transferAmount);
    }

    function disputeTransfer(uint256 _transferId) external {
        Transfer storage transfer = transfers[_transferId];

        require(!transfer.released, "Transfer already released");
        require(!transfer.disputed, "Transfer already disputed");
        require(
            msg.sender == transfer.sender || msg.sender == transfer.receiver,
            "Not authorized to dispute"
        );

        transfer.disputed = true;

        emit TransferDisputed(_transferId);
    }

    function resolveDispute(uint256 _transferId, bool _refund) external onlyOwner {
        Transfer storage transfer = transfers[_transferId];

        require(transfer.disputed, "Transfer not disputed");
        require(!transfer.released, "Transfer already released");

        transfer.released = true;
        transfer.disputed = false;

        if (_refund) {
            payable(transfer.sender).transfer(transfer.amount);
        } else {
            uint256 platformFee = (transfer.amount * platformFeePercentage) / 10000;
            uint256 transferAmount = transfer.amount - platformFee;

            payable(owner).transfer(platformFee);
            transfer.receiver.transfer(transferAmount);
        }

        emit DisputeResolved(_transferId, _refund);
    }

    function getTransfer(uint256 _transferId) external view returns (
        address sender,
        address receiver,
        uint256 amount,
        uint256 timestamp,
        bool released,
        bool disputed,
        string memory currencyFrom,
        string memory currencyTo
    ) {
        Transfer memory transfer = transfers[_transferId];
        return (
            transfer.sender,
            transfer.receiver,
            transfer.amount,
            transfer.timestamp,
            transfer.released,
            transfer.disputed,
            transfer.currencyFrom,
            transfer.currencyTo
        );
    }

    function updatePlatformFee(uint256 _newFee) external onlyOwner {
        require(_newFee <= 1000, "Fee cannot exceed 10%");
        platformFeePercentage = _newFee;
    }
}
