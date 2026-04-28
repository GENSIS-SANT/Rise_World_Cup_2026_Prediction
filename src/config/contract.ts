export const CONTRACT_ADDRESS = "0x232a13F82aBFe709Bb820092F6956FF3cD6c3d64";

// ✅ ABI Simplificada (Formato String - Mais Seguro)
export const CONTRACT_ABI = [
  "function getUserBalance(address _user) external view returns (uint256)",
  "function deposit() external payable",
  "function placeBet(uint256 _matchId, uint8 _teamAScore, uint8 _teamBScore, uint256 _leverage) external",
  "function claimWinnings() external",
  "event Deposit(address indexed user, uint256 amount, uint256 timestamp)"
] as const;

export const NETWORK_CONFIG = {
  chainId: 11155931,
  name: "RISE Testnet",
  rpcUrl: "https://testnet.riselabs.xyz",
  explorerUrl: "https://testnet.riselabs.xyz",
  nativeCurrency: {
    name: "RISE",
    symbol: "RISE",
    decimals: 18,
  },
};
