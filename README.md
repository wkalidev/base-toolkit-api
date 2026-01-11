# 🚀 Base Network Toolkit API

**Complete toolkit API for Base Network** - Gas prices, wallet validation, token information, and more!

Created by **zcodebase** 🇮🇹

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/base-toolkit-api)

## 🌟 Features

- ⛽ **Real-time Gas Prices** - Get current gas prices on Base Network
- ✅ **Wallet Validator** - Validate Ethereum/Base addresses
- 💰 **Token Prices** - Fetch token prices via CoinGecko
- 🧮 **Fee Calculator** - Calculate transaction fees
- 📊 **Network Stats** - Real-time Base network statistics
- 🔢 **Block Number** - Get latest block information
- ⚡ **Fast & Cached** - 2-minute caching for optimal performance
- 🆓 **100% Free to deploy** on Vercel

## API Endpoints

### Base URL
```
https://your-api.vercel.app
```

### Endpoints

#### 1. Get Gas Prices
```
GET /api/gas
```
Returns current gas prices on Base Network in Wei, Gwei, and estimated costs for common operations.

#### 2. Validate Wallet Address
```
GET /api/validate/0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
```

#### 3. Get Token Price
```
GET /api/token/0x4200000000000000000000000000000000000006
```

#### 4. Calculate Transaction Fee
```
GET /api/calculate-fee?gasLimit=65000
```

#### 5. Network Statistics
```
GET /api/network
```

#### 6. Latest Block Number
```
GET /api/block
```

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run locally
npm start

# Server runs on http://localhost:3000
```

## 📋 API Examples

### Get Gas Prices
```bash
curl https://your-api.vercel.app/api/gas
```

Response:
```json
{
  "success": true,
  "network": "Base Mainnet",
  "gasPrice": {
    "wei": "1000000000",
    "gwei": "1.0000",
    "description": "Current gas price"
  },
  "estimatedCosts": {
    "simpleTransfer": "0.000021 ETH",
    "tokenTransfer": "0.000065 ETH",
    "contractInteraction": "0.000150 ETH"
  }
}
```

### 2. Validate Wallet Address
```
GET /api/validate/:address
```

**Example:**
```bash
curl https://your-api.vercel.app/api/validate/0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
```

**Response:**
```json
{
  "success": true,
  "address": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
  "valid": true,
  "checksumAddress": "0x742d35Cc6634C0532925a3b844Bc9e7b808d5c1e",
  "isChecksumValid": false,
  "type": "wallet",
  "balance": "0.5234 ETH",
  "hasBalance": true,
  "network": "Base Mainnet"
}
```

### 3. Token Price
```
GET /api/token/:address
```
Get real-time price for any token on Base Network (via CoinGecko).

**Example:**
```
GET /api/token/0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
```

Response:
```json
{
  "success": true,
  "network": "Base Mainnet",
  "contractAddress": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
  "timestamp": "2026-01-11T02:00:00.000Z",
  "price": {
    "usd": 0.999845,
    "eth": 0.00029432
  },
  "change24h": -0.05,
  "marketCap": 35000000000
}
```

### 4. Calculate Fee
```
GET /api/calculate-fee?gasLimit=21000
```

**Response:**
```json
{
  "success": true,
  "network": "Base Mainnet",
  "calculation": {
    "gasLimit": 21000,
    "gasPrice": {
      "gwei": "1.0000",
      "wei": "1000000000"
    },
    "totalCost": {
      "eth": "0.000021",
      "wei": "21000000000000",
      "gwei": "21.0000"
    }
  },
  "commonOperations": {
    "simple_transfer": { "gasLimit": 21000, "cost": "0.000021 ETH" },
    "erc20_transfer": { "gasLimit": 65000, "cost": "0.000065 ETH" },
    "uniswap_swap": { "gasLimit": 150000, "cost": "0.000150 ETH" },
    "nft_mint": { "gasLimit": 200000, "cost": "0.000200 ETH" }
  }
}
```

### 5. Network Stats
```
GET /api/network
```

**Response:**
```json
{
  "success": true,
  "network": {
    "name": "Base Mainnet",
    "chainId": 8453
  },
  "latestBlock": {
    "number": 25847392,
    "timestamp": "2026-01-11T01:45:00.000Z",
    "transactions": 156,
    "gasUsed": "8934567",
    "gasLimit": "30000000",
    "baseFeePerGas": "0.8523 Gwei"
  },
  "currentGasPrice": "1.0234 Gwei"
}
```

## 💰 Monetization Strategy

### Pricing Tiers for RapidAPI

**Free Tier:**
- 100 requests/month
- Basic endpoints only

**Basic - $9.99/month:**
- 5,000 requests/month
- All endpoints
- Email support

**Pro - $29.99/month:**
- 50,000 requests/month
- Priority support
- Rate limit increase

**Enterprise - $99.99/month:**
- 500,000 requests/month
- Dedicated support
- Custom features

## 🛠️ Tech Stack

- **Node.js** + **Express** - Fast, lightweight server
- **ethers.js** - Ethereum/Base interaction
- **axios** - HTTP requests
- **node-cache** - In-memory caching
- **Vercel** - Serverless deployment

## 📊 Revenue Potential

Based on RapidAPI averages for blockchain APIs:
- **Month 1-2:** $50-200 (initial users)
- **Month 3-6:** $200-1000 (with promotion)
- **Month 6+:** $1000-5000+ (established user base)

## 🚀 Deployment Guide

### Deploy to Vercel (FREE)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit - Base Toolkit API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/base-toolkit-api.git
git push -u origin main
```

2. **Deploy on Vercel:**
- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Import your GitHub repository
- Click "Deploy" (no configuration needed!)

3. **Get your API URL:**
```
https://base-toolkit-api.vercel.app
```

### List on RapidAPI

1. **Create Provider Account:**
   - Go to [rapidapi.com/provider](https://rapidapi.com/provider)
   - Sign up as API provider

2. **Add Your API:**
   - Click "Add New API"
   - Name: "Base Network Toolkit"
   - Base URL: Your Vercel URL
   - Add all endpoints

3. **Set Pricing:**
   - Free: 100 req/month
   - Basic: $9.99 (5K req)
   - Pro: $29.99 (50K req)

4. **Promote:**
   - Share on Twitter/X
   - Post in crypto Discord servers
   - Write a blog post

## 📈 Marketing Tips

1. **SEO:** Use keywords like "Base API", "Base Network Gas", "Web3 Tools"
2. **Social Media:** Share on crypto Twitter with #BaseNetwork #Web3
3. **Communities:** Post in Base Discord, r/BaseDevelopers
4. **Documentation:** Keep README updated with examples
5. **Support:** Respond quickly to user questions

## 🤝 Support

- **Creator:** zcodebase
- **Twitter:** @your_handle
- **GitHub:** github.com/your_username
- **Issues:** Open an issue on GitHub

## 📄 License

MIT License - feel free to use and modify!

---

## 🎯 Next Steps to Make Money

1. ✅ Deploy to Vercel (5 minutes)
2. ✅ Create RapidAPI account (10 minutes)
3. ✅ List your API (20 minutes)
4. ✅ Set pricing tiers
5. ✅ Share on social media
6. 💰 **Start earning!**

**Good luck making money! 🚀💰**
