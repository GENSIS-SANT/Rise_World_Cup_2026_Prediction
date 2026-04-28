// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PredictionMarket {
    struct Bet { uint256 matchId; uint8 teamAScore; uint8 teamBScore; uint256 leverage; uint256 amount; uint256 timestamp; bool claimed; uint256 winnings; }
    struct MatchData { uint256 matchId; uint8 actualTeamAScore; uint8 actualTeamBScore; bool resolved; uint256 deadline; }
    
    mapping(address => Bet[]) public userBets;
    mapping(uint256 => MatchData) public matches;
    mapping(uint256 => address[]) public matchBettors;
    mapping(address => uint256) public pendingWithdrawals;
    address public owner;
    
    event BetPlaced(address indexed user, uint256 indexed matchId, uint8 teamAScore, uint8 teamBScore, uint256 leverage, uint256 amount, uint256 timestamp);
    event MatchResolved(uint256 indexed matchId, uint8 actualTeamAScore, uint8 actualTeamBScore);
    
    modifier onlyOwner() { require(msg.sender == owner, "Only owner"); _; }
    modifier matchExists(uint256 _matchId) { require(matches[_matchId].deadline != 0, "Not found"); _; }
    modifier matchNotResolved(uint256 _matchId) { require(!matches[_matchId].resolved, "Resolved"); _; }
    
    constructor() { owner = msg.sender; }
    
    function createMatch(uint256 _matchId, uint256 _deadline) external onlyOwner {
        require(matches[_matchId].deadline == 0, "Exists");
        matches[_matchId] = MatchData(_matchId, 0, 0, false, _deadline);
    }
    
    function placeBet(uint256 _matchId, uint8 _teamAScore, uint8 _teamBScore, uint256 _leverage) external payable matchExists(_matchId) matchNotResolved(_matchId) {
        require(msg.value > 0 && _leverage >= 1 && _leverage <= 100 && matches[_matchId].deadline > block.timestamp, "Invalid");
        userBets[msg.sender].push(Bet(_matchId, _teamAScore, _teamBScore, _leverage, msg.value, block.timestamp, false, 0));
        matchBettors[_matchId].push(msg.sender);
        emit BetPlaced(msg.sender, _matchId, _teamAScore, _teamBScore, _leverage, msg.value, block.timestamp);
    }
    
    function resolveMatch(uint256 _matchId, uint8 _actualA, uint8 _actualB) external onlyOwner matchExists(_matchId) matchNotResolved(_matchId) {
        MatchData storage md = matches[_matchId];
        md.actualTeamAScore = _actualA; md.actualTeamBScore = _actualB; md.resolved = true;
        // (Lógica de cálculo de winnings simplificada para deploy)
        emit MatchResolved(_matchId, _actualA, _actualB);
    }
    
    function claimWinnings() external {
        uint256 amt = pendingWithdrawals[msg.sender];
        require(amt > 0, "Nothing");
        pendingWithdrawals[msg.sender] = 0;
        (bool ok,) = payable(msg.sender).call{value: amt}("");
        require(ok, "Failed");
    }
    
    receive() external payable {}
}
