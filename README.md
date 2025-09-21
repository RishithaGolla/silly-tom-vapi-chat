# Silly Tom - AI Voice & Text Chat Companion

A modern, interactive chat application featuring both voice and text communication with an AI assistant named Tom. Built with VAPI integration for seamless voice interactions and a beautiful, responsive UI.

## Features

- 🎤 **Voice Chat**: Real-time voice conversations using VAPI integration
- 💬 **Text Chat**: Traditional text-based messaging interface
- 🎨 **Modern UI**: Beautiful glassmorphism design with smooth animations
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- 🔊 **Audio Controls**: Easy-to-use voice activation and control buttons
- ⚡ **Real-time Communication**: Instant responses and interactions

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js with Express.js
- **Voice Integration**: VAPI (Voice AI Platform)
- **Styling**: Custom CSS with modern design principles
- **Server**: Express.js for serving static files and handling requests

## Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher) installed
- A VAPI account and API credentials
- Modern web browser with microphone access

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd dumbest-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure VAPI Credentials

1. Sign up for a VAPI account at [vapi.ai](https://vapi.ai)
2. Get your Public API Key from the VAPI dashboard
3. Create an assistant with the following configuration:
   - **Name**: Tom
   - **Personality**: Silly, fun, and engaging
   - **First Message**: "Hey there! I'm Tom, your silly AI companion. What's on your mind today?"
4. Copy your Assistant ID

### 4. Update Credentials in index.html

Open `index.html` and replace the placeholder values around lines 158-159:

```javascript
// Replace these with your actual VAPI credentials
const assistant = 'your_actual_assistant_id_here';
const apiKey = 'your_actual_vapi_public_key_here';
```

### 5. Run the Application

```bash
node server.js
```

The application will be available at `http://localhost:3000`

## Usage

1. **Text Chat**: Type your message in the input field and press Enter or click Send
2. **Voice Chat**: Click the microphone button to start voice conversation
3. **Voice Controls**: Use the voice control buttons to manage audio interactions

## Project Structure

```
dumbest-app/
├── index.html          # Main application file with UI and logic
├── server.js           # Express.js server for serving the application
├── package.json        # Node.js dependencies and scripts
└── README.md          # Project documentation
```

## VAPI Integration Details

This project uses VAPI for voice interactions:

- **Voice Recognition**: Converts speech to text
- **AI Processing**: Processes user input through Tom's personality
- **Voice Synthesis**: Converts AI responses back to speech
- **Real-time Communication**: Maintains conversation context

## Troubleshooting

### Common Issues

1. **"Please configure VAPI credentials" error**:
   - Ensure you've replaced the placeholder credentials with real ones
   - Verify your VAPI API key is valid and active

2. **Microphone not working**:
   - Grant microphone permissions in your browser
   - Ensure you're using HTTPS or localhost

3. **Voice chat not responding**:
   - Check your VAPI assistant configuration
   - Verify your API key has the necessary permissions

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

## License

This project is open source and available under the [MIT License](LICENSE).

## VAPI Track Submission

This project is submitted for the VAPI Track, showcasing:
- Integration with VAPI voice AI platform
- Real-time voice conversations
- Modern web application architecture
- User-friendly interface for voice interactions

---

**Note**: Make sure to keep your VAPI credentials secure and never commit them to public repositories.