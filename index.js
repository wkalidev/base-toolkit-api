const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { ethers } = require('ethers');
const NodeCache = require('node-cache');

const app = express();
const PORT = process.env.PORT || 3000;

// Cache pour 2 minutes
const cache = new NodeCache({ stdTTL: 120 });

// Middleware
app.use(cors());
app.use(express.json());

// Base Network RPC
const BASE_RPC = 'https://mainnet.base.org';
const provider = new ethers.JsonRpcProvider(BASE_RPC);

// ==================== ROUTES ====================

// Route principale avec documentation
app.get('/', (req, res) => {
  res.json({
    name: 'Base Network Toolkit API',
    version: '1.0.0',
    author: 'zcodebase',
    description: 'Complete toolkit for Base Network - Gas prices, validation, token info and more',
    endpoints: {
      health: 'GET /health - Check API status',
      gas: 'GET /api/gas - Get current gas prices',
      validate: 'GET /api/validate/:address - Validate wallet address',
      tokenPrice: 'GET /api/token/:address - Get token price (via CoinGecko)',
      calculateFee: 'GET /api/calculate-fee?gasLimit=21000 - Calculate transaction fee',
      networkStats: 'GET /api/network - Get Base network statistics',
      blockNumber: 'GET /api/block - Get latest block number'
    },
    documentation: 'https://github.com/yourusername/base-toolkit-api'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// 1. GAS PRICES - Prix du gas en temps réel
app.get('/api/gas', async (req, res) => {
  try {
    const cached = cache.get('gas-price');
    if (cached) {
      return res.json({ ...cached, cached: true });
    }

    const feeData = await provider.getFeeData();
    
    const gasPrice = Number(feeData.gasPrice) / 1e9; // Convert to Gwei
    const maxFee = feeData.maxFeePerGas ? Number(feeData.maxFeePerGas) / 1e9 : null;
    const priorityFee = feeData.maxPriorityFeePerGas ? Number(feeData.maxPriorityFeePerGas) / 1e9 : null;

    const result = {
      success: true,
      network: 'Base Mainnet',
      timestamp: new Date().toISOString(),
      gasPrice: {
        wei: feeData.gasPrice.toString(),
        gwei: gasPrice.toFixed(4),
        description: 'Current gas price'
      },
      maxFeePerGas: maxFee ? {
        wei: feeData.maxFeePerGas.toString(),
        gwei: maxFee.toFixed(4),
        description: 'Maximum fee per gas (EIP-1559)'
      } : null,
      maxPriorityFeePerGas: priorityFee ? {
        wei: feeData.maxPriorityFeePerGas.toString(),
        gwei: priorityFee.toFixed(4),
        description: 'Priority fee (tip to validators)'
      } : null,
      estimatedCosts: {
        simpleTransfer: ((gasPrice * 21000) / 1e9).toFixed(6) + ' ETH',
        tokenTransfer: ((gasPrice * 65000) / 1e9).toFixed(6) + ' ETH',
        contractInteraction: ((gasPrice * 150000) / 1e9).toFixed(6) + ' ETH'
      }
    };

    cache.set('gas-price', result);
    res.json(result);

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch gas prices',
      message: error.message 
    });
  }
});

// 2. VALIDATE ADDRESS - Valider une adresse wallet
app.get('/api/validate/:address', async (req, res) => {
  try {
    const { address } = req.params;
    
    const isValid = ethers.isAddress(address);
    
    if (!isValid) {
      return res.json({
        success: false,
        address: address,
        valid: false,
        message: 'Invalid Ethereum/Base address format'
      });
    }

    // Check if it's a checksum address
    const checksumAddress = ethers.getAddress(address);
    const isChecksum = address === checksumAddress;

    // Check balance
    let balance = null;
    let hasBalance = false;
    try {
      const balanceWei = await provider.getBalance(address);
      balance = ethers.formatEther(balanceWei);
      hasBalance = balanceWei > 0n;
    } catch (e) {
      // Continue même si balance check échoue
    }

    // Check if it's a contract
    let isContract = false;
    try {
      const code = await provider.getCode(address);
      isContract = code !== '0x';
    } catch (e) {
      // Continue
    }

    res.json({
      success: true,
      address: address,
      valid: true,
      checksumAddress: checksumAddress,
      isChecksumValid: isChecksum,
      type: isContract ? 'contract' : 'wallet',
      balance: balance ? `${balance} ETH` : 'Unable to fetch',
      hasBalance: hasBalance,
      network: 'Base Mainnet'
    });

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Validation failed',
      message: error.message 
    });
  }
});

// 3. TOKEN PRICE - Prix d'un token via CoinGecko
app.get('/api/token/:address', async (req, res) => {
  try {
    const { address } = req.params;
    
    const cacheKey = `token-${address.toLowerCase()}`;
    const cached = cache.get(cacheKey);
    if (cached) {
      return res.json({ ...cached, cached: true });
    }

    // CoinGecko free API
    const response = await axios.get(
      `https://api.coingecko.com/api/v3/simple/token_price/base`,
      {
        params: {
          contract_addresses: address,
          vs_currencies: 'usd,eth',
          include_24hr_change: true,
          include_market_cap: true
        }
      }
    );

    const tokenData = response.data[address.toLowerCase()];
    
    if (!tokenData) {
      return res.status(404).json({
        success: false,
        error: 'Token not found',
        message: 'This token address is not found on Base network or not listed on CoinGecko'
      });
    }

    const result = {
      success: true,
      network: 'Base Mainnet',
      contractAddress: address,
      timestamp: new Date().toISOString(),
      price: {
        usd: tokenData.usd,
        eth: tokenData.eth
      },
      change24h: tokenData.usd_24h_change || null,
      marketCap: tokenData.usd_market_cap || null
    };

    cache.set(cacheKey, result);
    res.json(result);

  } catch (error) {
    if (error.response?.status === 429) {
      return res.status(429).json({
        success: false,
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please try again later.'
      });
    }
    
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch token price',
      message: error.message 
    });
  }
});

// 4. CALCULATE FEE - Calculer les frais d'une transaction
app.get('/api/calculate-fee', async (req, res) => {
  try {
    const gasLimit = parseInt(req.query.gasLimit) || 21000;
    
    if (gasLimit < 21000 || gasLimit > 10000000) {
      return res.status(400).json({
        success: false,
        error: 'Invalid gas limit',
        message: 'Gas limit must be between 21,000 and 10,000,000'
      });
    }

    const feeData = await provider.getFeeData();
    const gasPrice = Number(feeData.gasPrice) / 1e9; // Gwei

    const totalCostWei = feeData.gasPrice * BigInt(gasLimit);
    const totalCostEth = ethers.formatEther(totalCostWei);

    res.json({
      success: true,
      network: 'Base Mainnet',
      timestamp: new Date().toISOString(),
      calculation: {
        gasLimit: gasLimit,
        gasPrice: {
          gwei: gasPrice.toFixed(4),
          wei: feeData.gasPrice.toString()
        },
        totalCost: {
          eth: totalCostEth,
          wei: totalCostWei.toString(),
          gwei: (gasPrice * gasLimit).toFixed(4)
        }
      },
      commonOperations: {
        simple_transfer: { gasLimit: 21000, cost: ethers.formatEther(feeData.gasPrice * 21000n) + ' ETH' },
        erc20_transfer: { gasLimit: 65000, cost: ethers.formatEther(feeData.gasPrice * 65000n) + ' ETH' },
        uniswap_swap: { gasLimit: 150000, cost: ethers.formatEther(feeData.gasPrice * 150000n) + ' ETH' },
        nft_mint: { gasLimit: 200000, cost: ethers.formatEther(feeData.gasPrice * 200000n) + ' ETH' }
      }
    });

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Fee calculation failed',
      message: error.message 
    });
  }
});

// 5. NETWORK STATS - Statistiques du réseau
app.get('/api/network', async (req, res) => {
  try {
    const cached = cache.get('network-stats');
    if (cached) {
      return res.json({ ...cached, cached: true });
    }

    const [blockNumber, feeData, network] = await Promise.all([
      provider.getBlockNumber(),
      provider.getFeeData(),
      provider.getNetwork()
    ]);

    const block = await provider.getBlock(blockNumber);
    const gasPrice = Number(feeData.gasPrice) / 1e9;

    const result = {
      success: true,
      timestamp: new Date().toISOString(),
      network: {
        name: 'Base Mainnet',
        chainId: Number(network.chainId),
        ensAddress: network.ensAddress || null
      },
      latestBlock: {
        number: blockNumber,
        timestamp: new Date(block.timestamp * 1000).toISOString(),
        transactions: block.transactions.length,
        gasUsed: block.gasUsed.toString(),
        gasLimit: block.gasLimit.toString(),
        baseFeePerGas: block.baseFeePerGas ? (Number(block.baseFeePerGas) / 1e9).toFixed(4) + ' Gwei' : null
      },
      currentGasPrice: gasPrice.toFixed(4) + ' Gwei'
    };

    cache.set('network-stats', result);
    res.json(result);

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch network stats',
      message: error.message 
    });
  }
});

// 6. BLOCK NUMBER - Numéro du dernier bloc
app.get('/api/block', async (req, res) => {
  try {
    const blockNumber = await provider.getBlockNumber();
    
    res.json({
      success: true,
      network: 'Base Mainnet',
      timestamp: new Date().toISOString(),
      blockNumber: blockNumber
    });

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch block number',
      message: error.message 
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    message: 'Please check the API documentation at /',
    requestedPath: req.path
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: err.message
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Base Toolkit API running on port ${PORT}`);
  console.log(`📚 Documentation: http://localhost:${PORT}/`);
  console.log(`💰 Ready to make money!`);
});

module.exports = app;
