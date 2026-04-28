// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PredictionMarket {
    struct Bet {
        uint256 matchId;
        uint8 teamAScore;
        uint8 teamBScore;
        uint256 leverage;
        uint256 amount;
        uint256 timestamp;
        bool claimed;
        uint256 winnings;
    }
    
    struct Match {
        uint256 matchId;
        uint8 actualTeamAScore;
        uint8 actualTeamBScore;
        bool resolved;
        uint256 deadline;
    }
    
    mapping(address => Bet[]) public userBets;
    mapping(uint256 => Match) public matches;
    mapping(uint256 => address[]) public matchBettors;
    mapping(address => uint256) public userBalance;
    mapping(address => uint256) public pendingWithdrawals;
    
    address public owner;
    uint256 public platformFeePercent = 2;
    
    event Deposit(address indexed user, uint256 amount, uint256 timestamp);
    event Withdrawal(address indexed user, uint256 amount, uint256 timestamp);
    event BetPlaced(address indexed user, uint256 indexed matchId, uint8 teamAScore, uint8 teamBScore, uint256 leverage, uint256 amount, uint256 timestamp);
    event MatchResolved(uint256 indexed matchId, uint8 actualTeamAScore, uint8 actualTeamBScore);
    event WinningsClaimed(address indexed user, uint256 indexed matchId, uint256 amount);
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }
    
    modifier matchExists(uint256 _matchId) {
        require(matches[_matchId].deadline != 0, "Match not found");
        _;
    }
    
    modifier matchNotResolved(uint256 _matchId) {
        require(!matches[_matchId].resolved, "Already resolved");
        _;
    }
    
    constructor() {
        owner = msg.sender;
    }
    
    // 💰 DEPOSITAR RISE
    function deposit() external payable {
        require(msg.value > 0, "Amount must be > 0");
        userBalance[msg.sender] += msg.value;
        emit Deposit(msg.sender, msg.value, block.timestamp);
    }
    
    // 💰 SACAR RISE
    function withdraw(uint256 _amount) external {
        require(userBalance[msg.sender] >= _amount, "Insufficient balance");
        require(address(this).balance >= _amount, "Contract balance insufficient");
        
        userBalance[msg.sender] -= _amount;
        (bool success, ) = payable(msg.sender).call{value: _amount}("");
        require(success, "Withdrawal failed");
        
        emit Withdrawal(msg.sender, _amount, block.timestamp);
    }
    
    // 🎯 APOSTAR (usa saldo interno)
    function placeBet(
        uint256 _matchId,
        uint8 _teamAScore,
        uint8 _teamBScore,
        uint256 _leverage
    ) external matchExists(_matchId) matchNotResolved(_matchId) {
        uint256 betAmount = userBalance[msg.sender];
        require(betAmount > 0, "No balance to bet");
        require(_leverage >= 1 && _leverage <= 100, "Invalid leverage");
        require(matches[_matchId].deadline > block.timestamp, "Deadline passed");
        
        userBalance[msg.sender] = 0;
        
        Bet memory bet = Bet({
            matchId: _matchId,
            teamAScore: _teamAScore,
            teamBScore: _teamBScore,
            leverage: _leverage,
            amount: betAmount,
            timestamp: block.timestamp,
            claimed: false,
            winnings: 0
        });
        
        userBets[msg.sender].push(bet);
        matchBettors[_matchId].push(msg.sender);
        
        emit BetPlaced(msg.sender, _matchId, _teamAScore, _teamBScore, _leverage, betAmount, block.timestamp);
    }
    
    // 🏆 RESOLVER PARTIDA
    function resolveMatch(
        uint256 _matchId,
        uint8 _actualA,
        uint8 _actualB
    ) external onlyOwner matchExists(_matchId) matchNotResolved(_matchId) {
        Match storage m = matches[_matchId];
        m.actualTeamAScore = _actualA;
        m.actualTeamBScore = _actualB;
        m.resolved = true;
        
        address[] storage bettors = matchBettors[_matchId];
        for (uint i = 0; i < bettors.length; i++) {
            address bettor = bettors[i];
            Bet[] storage bets = userBets[bettor];
            
            for (uint j = 0; j < bets.length; j++) {
                if (bets[j].matchId == _matchId && !bets[j].claimed) {
                    uint256 winnings = _calcWin(
                        bets[j].teamAScore,
                        bets[j].teamBScore,
                        _actualA,
                        _actualB,
                        bets[j].leverage,
                        bets[j].amount
                    );
                    
                    bets[j].winnings = winnings;
                    pendingWithdrawals[bettor] += winnings;
                }
            }
        }
        
        emit MatchResolved(_matchId, _actualA, _actualB);
    }
    
    // 💵 CALCULAR GANHOS
    function _calcWin(
        uint8 pA, uint8 pB,
        uint8 aA, uint8 aB,
        uint256 lev,
        uint256 amt
    ) internal pure returns (uint256) {
        if (pA == aA && pB == aB) {
            return (amt * lev * 98) / 100;
        }
        
        bool pDraw = pA == pB;
        bool aDraw = aA == aB;
        bool pAWin = pA > pB;
        bool aAWin = aA > aB;
        bool pBWin = pB > pA;
        bool aBWin = aB > aA;
        
        if ((pDraw && aDraw) || (pAWin && aAWin) || (pBWin && aBWin)) {
            uint256 rLev = lev / 4;
            if (rLev < 1) rLev = 1;
            return (amt * rLev * 98) / 100;
        }
        
        return 0;
    }
    
    // 💰 SACAR GANHOS
    function claimWinnings() external {
        uint256 amount = pendingWithdrawals[msg.sender];
        require(amount > 0, "Nothing to claim");
        
        pendingWithdrawals[msg.sender] = 0;
        
        Bet[] storage bets = userBets[msg.sender];
        for (uint i = 0; i < bets.length; i++) {
            if (!bets[i].claimed && bets[i].winnings > 0) {
                bets[i].claimed = true;
            }
        }
        
        (bool success, ) = payable(msg.sender).call{value: amount}("");
        require(success, "Withdrawal failed");
        
        emit WinningsClaimed(msg.sender, 0, amount);
    }
    
    // 🔧 FUNÇÕES ADMIN
    function createMatch(uint256 _matchId, uint256 _deadline) external onlyOwner {
        require(matches[_matchId].deadline == 0, "Exists");
        matches[_matchId] = Match(_matchId, 0, 0, false, _deadline);
    }
    
    function withdrawFees() external onlyOwner {
        uint256 bal = address(this).balance;
        require(bal > 0, "No balance");
        (bool ok, ) = payable(owner).call{value: bal}("");
        require(ok, "Withdraw failed");
    }
    
    // 👀 VIEW FUNCTIONS
    function getUserBalance() external view returns (uint256) {
        return userBalance[msg.sender];
    }
    
    function getUserBets(address _user) external view returns (Bet[] memory) {
        return userBets[_user];
    }
    
    function getMatch(uint256 _matchId) external view returns (Match memory) {
        return matches[_matchId];
    }
    
    // ✅ RECEIVE corrigido: inline da lógica de depósito
    receive() external payable {
        require(msg.value > 0, "Amount must be > 0");
        userBalance[msg.sender] += msg.value;
        emit Deposit(msg.sender, msg.value, block.timestamp);
    }
}
