// Filecoin specification (Storage Power Consensus): https://spec.filecoin.io/
export const FILECOIN_EPOCH_SECONDS = 30;

// Mainnet and Calibration genesis block timestamps (Unix seconds):
// https://github.com/FilOzone/synapse-sdk/blob/master/packages/synapse-core/src/chains.ts
export const FILECOIN_GENESIS_TIMESTAMPS = {
  mainnet: 1598306400,
  calibration: 1667326380,
};

export const trackedEvents = [
  "DataSetCreated",
  "StorageProviderChanged",
  "DataSetDeleted",
  "DataSetDeleted",
  "PossessionProven",
  "FaultRecord",
  "NextProvingPeriod",
  "piecesAdded",
  "PiecesRemoved",
  "ProofFeePaid",
];

export const trackedMethods = [
  "createDataSet",
  "proposeDataSetStorageProvider",
  "claimDataSetStorageProvider",
  "deleteDataSet",
  "addPieces",
  "schedulePieceDeletions",
  "provePossession",
  "nextProvingPeriod",
];

export const explorerUrls = {
  mainnet: "https://filfox.info/en",
  calibration: "https://calibration.filfox.info/en",
};

// PDP contract addresses by network
export const networkContractAddresses = {
  mainnet: {
    PDPVerifier: import.meta.env.VITE_MAINNET_PDP_VERIFIER || "0xBADd0B92C1c71d02E7d520f64c0876538fa2557F",
    SimplePDPService: import.meta.env.VITE_MAINNET_PDP_SERVICE || "0x805370387fA5Bd8053FD8f7B2da4055B9a4f8019",
  },
  calibration: {
    PDPVerifier: import.meta.env.VITE_CALIBRATION_PDP_VERIFIER || "0x85e366Cf9DD2c0aE37E963d9556F5f4718d6417C",
    SimplePDPService: import.meta.env.VITE_CALIBRATION_PDP_SERVICE || "0x16b6E7ec316aF33504c8783c73Fb29dC61f6A347",
  },
};

export const MISSED_PROVING_PERIODS_TOOLTIP =
  "Number of proving periods where a provider failed to submit a proof within the allowed window.";
