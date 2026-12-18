import { BaseWidget, AllWidgetProps } from 'jimu-core';

interface State {
  listening: boolean;
  transcript: string;
  interim: string;
  error: string;
}

export default class VoiceToTextWidget extends BaseWidget<AllWidgetProps<{}>, State> {
  recognition: any;

  constructor(props) {
    super(props);
    this.state = {
      listening: false,
      transcript: '',
      interim: '',
      error: ''
    };
  }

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

  startListening = () => {
    if (this.recognition) {
      this.setState({ listening: true, error: '' });
      this.recognition.start();
    }
  };

  stopListening = () => {
    if (this.recognition) {
      this.recognition.stop();
      this.setState({ listening: false, interim: '' });
    }
  };

  clearTranscript = () => {
    this.setState({ transcript: '', interim: '' });
  };

  render() {
    return (
      <div style={{ fontFamily: 'monospace', background: '#222', color: '#0f0', padding: 16, borderRadius: 8, minHeight: '100vh' }}>
        <div style={{ marginBottom: 8 }}>
          <button onClick={this.startListening} disabled={this.state.listening} style={{ marginRight: 8 }}> Start Listening
          </button>
          <button onClick={this.stopListening} disabled={!this.state.listening} style={{ marginRight: 8 }}> Stop Listening
          </button>
          <button onClick={this.clearTranscript}>
            Clear
          </button>
        </div>
        <div style={{ minHeight: 120, whiteSpace: 'pre-wrap', overflowY: 'auto', border: '1px solid #444', padding: 8, borderRadius: 4 }}>
          {this.state.transcript}
          <span style={{ color: '#6f6' }}>{this.state.interim}</span>
          {!this.state.transcript && !this.state.interim && (
            <span style={{ color: '#888' }}>Voice-to-text output will appear here...</span>
          )}
        </div>
        {this.state.error && <div style={{ color: 'red', marginTop: 8 }}>Error: {this.state.error}</div>}
      </div>
    );
  }
}