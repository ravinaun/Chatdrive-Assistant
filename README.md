# WhatsApp-Google Drive Assistant (ChatDrive Assistant)

This n8n-powered assistant lets you interact with your Google Drive via WhatsApp commands using Twilio's Sandbox for WhatsApp.

---

## 🚀 Features

- 📁 `LIST /FolderName` — List all files in the specified Google Drive folder.
- 📝 `SUMMARY /FileName` — Summarize the contents of a text or PDF file using OpenAI.
- ❌ `DELETE /FileName` — Deletes the specified file from Google Drive (confirmation included).
- 📂 `MOVE /FileName /DestinationFolder` — Move a file to another folder.
- 💬 `HELP` — Shows available commands and usage.

---

## 🧩 Architecture

- **n8n** workflow with:
  flowchart LR
    A[WhatsApp Incoming Message<br>(Twilio Webhook / n8n Webhook)] --> B[Parse Code<br>Extract sender & command]
    B --> C[Switch<br>Route based on command type]
    C -->|LIST| D[Search Files & Folders<br>(Google Drive)]
    D --> E[Merge<br>Combine command data with search results]
    E --> F[Format File List<br>Create human-readable message]
    F --> G[Code<br>Attach sender & formatted message]
    G --> H[Send WhatsApp Message<br>(Twilio API)]

---

## 🔧 Setup Guide

### 1. Twilio Sandbox for WhatsApp

1. Create a [Twilio account](https://www.twilio.com/try-twilio).
2. Go to **Messaging > Try it Out > WhatsApp Sandbox**.
3. Note your:
   - **Account SID** and **Auth Token**
   - **Sandbox Number** (like `whatsapp:+14155238886`)
4. Join the sandbox via WhatsApp by sending the code (e.g. `join warm-river`) to the number.
5. In n8n:
   - Use a **Webhook** node to receive messages.
   - Use **Twilio credentials** (Account SID, Auth Token) in the **Twilio Send Message** node.

---

### 2. Google Drive Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project → Enable **Google Drive API**.
3. Go to **OAuth consent screen** → Set as "External" → Add test users (your Gmail).
4. Create OAuth 2.0 Credentials (Client ID & Secret).
5. In n8n:
   - Add a new Google Drive node.
   - Click "Connect OAuth2 Account" and authorize.

---

### 3. Environment Configuration

Create a `.env` file using `.env.sample` like:

```env
TWILIO_ACCOUNT_SID=your_sid_here
TWILIO_AUTH_TOKEN=your_token_here
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

OPENAI_API_KEY=your_openai_key_here



I have added all nodes.This is my final setup. I Encountered an error "The 'To' number whatsapp:+918496072139 is not a valid phone number". I tried all means to get rid of this error.All other nodes are working perfectly.