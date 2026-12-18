## Voice To Text

This sample widget will transcribe speech from a microphone. This widget was tested with version 1.22.

## Contents

- `manifest.json` - Defines widget metadata and EXB version.
- `src/runtime/widget.tsx` - Contains the logic to transcribe speech using a native SpeechRecognition tool.
- `src/setting/setting.tsx` - Settings panel contains a simple explanation on how to use the widget.

## Prerequisites

- ArcGIS Experience Builder Developer Edition versions 1.22.
- Node.js version 26

## Installation

1. [Download Experience Builder Developer Edition version 1.22.](https://developers.arcgis.com/experience-builder/guide/downloads/)
2. Add the voice-to-text folder to the \client\your-extensions\widgets folder.
3. [Follow the EXB installation guide for the server service and the client service.](https://developers.arcgis.com/experience-builder/guide/install-guide/)
3. Restart (or rebuild) the EXB dev environment if required.
4. Add this widget to an experience. Select a zip file to upload to an ArcGIS account.

## How it works

The voice-to-text widget utilizes a native SpeechRecognition tool to transcribe voice to text. The widget will prompt user to enable microphone permissions before it can begin transcribing speech. Once the microphone permissions are enabled, the widget can trasncribe speech and render the transcript in the user interface. The widget checks the current state of the transcript and appends additional text when there is a change.

## Code snippet

```typescript
  componentDidMount() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcriptPiece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcriptPiece;
          } else {
            interimTranscript += transcriptPiece;
          }
        }

        // Use functional setState to avoid stale state
        this.setState(prevState => ({
          transcript: prevState.transcript + finalTranscript,
          interim: interimTranscript,
          error: ''
        }));
      };

      this.recognition.onerror = (event) => {
        this.setState({ error: event.error });
      };

      this.recognition.onend = () => {
        this.setState({ listening: false, interim: '' });
      };
    } else {
      this.setState({ error: 'Speech Recognition API not supported in this browser.' });
    }
  }
```