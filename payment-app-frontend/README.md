# Payment Collection App - React Native Frontend

A mobile application for managing personal loan EMI payments built with React Native and Expo.

## Features

- View all customer loan details
- Make EMI payments with confirmation
- Payment success acknowledgment
- Pull-to-refresh for latest data

## Tech Stack

- **Framework**: React Native with Expo
- **HTTP Client**: Axios
- **Styling**: React Native StyleSheet

## Screens

| Screen | Description |
|--------|-------------|
| Home | Displays list of loans with customer details |
| Payment | Modal form for EMI payment |
| Confirmation | Payment success receipt |

## Setup

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator / Android Emulator / Expo Go app

### Installation

```bash
# Install dependencies
npm install
```

### Running

```bash
# Start development server
npm start

# Then press:
# w - open in web browser
# i - open iOS simulator
# a - open Android emulator
# Or scan QR code with Expo Go app
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| EXPO_PUBLIC_API_URL | Backend API URL | http://10.93.74.151:3000 |

To change the API URL for your network:
1. Find your computer's IP: `ipconfig getifaddr en0`
2. Update `src/services/api.js` with your IP

## Project Structure

```
payment-app-frontend/
├── src/
│   ├── components/
│   │   ├── LoanCard.js      # Loan display card
│   │   └── PaymentForm.js   # Payment input form
│   ├── screens/
│   │   ├── HomeScreen.js    # Main loan list
│   │   └── ConfirmationScreen.js
│   └── services/
│       └── api.js           # API integration
├── App.js                   # Main component
├── .github/
│   └── workflows/
│       └── frontend.yml     # CI/CD pipeline
├── package.json
└── README.md
```

## License

ISC
