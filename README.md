# KrongKH FutureLink Prototype

A practical prototype of **KrongKH FutureLink** built with **React Native (Expo)**.

## What this prototype includes

- **Authentication & Identity**
  - Kh-ID blockchain login flow (prototype toggle for DID wallet connection)
  - Biometric unlock (Face/Fingerprint) via `expo-local-authentication`
  - Multi-language onboarding switch: Khmer, English, Chinese

- **Community Spaces (AR/VR)**
  - Virtual Pagoda, Cyber Market, Future Café modules represented in app feature cards

- **AI Cultural Translator**
  - Chat box for real-time translation workflow preview
  - Cultural Context simulation output
  - Voice-to-Voice pipeline placeholder (for future STT/TTS integration)

- **Creative Studio**
  - Lyric Generator, Story Builder, Logo & Motif Designer represented in product roadmap card

- **Community Empowerment Tools**
  - Startup Pods, Crowdfunding, Skill Exchange modules

- **UI/UX Direction**
  - Cyberpunk + glassmorphism visual system
  - Khmer-inspired content framing
  - Adaptive layout for mobile/tablet (and VR companion planning)

## Tech Stack

- React Native + Expo
- `expo-linear-gradient`
- `expo-local-authentication`

## Run locally

```bash
npm install
npm run start
```

Then open with:
- Expo Go (Android/iOS)
- Web preview (`npm run web`)

## Production expansion path

- **Web3**: Connect real wallet SDK (WalletConnect/Coinbase SDK) and DID smart contracts.
- **AI Translator**: Integrate multilingual LLM + glossary layer for Khmer cultural context.
- **AR/VR Spaces**: Use Unity/Unreal for immersive scenes and bridge to mobile via deep link/session APIs.
