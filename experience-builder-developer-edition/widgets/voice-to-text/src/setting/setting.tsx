import { AllWidgetSettingProps } from 'jimu-core';

const Setting = (props: AllWidgetSettingProps<any>) => {
  return (
    <div style={{ padding: 16 }}>
      <div
        style={{
          background: '#23272b',
          borderRadius: 8,
          padding: 16,
          marginBottom: 24,
          border: '1px solid #444',
          color: '#f3f3f3'
        }}
      >
        <h3 style={{ marginTop: 0, color: '#fff' }}>Widget Overview</h3>
        <p>
          <b>Example:</b> This widget enables users to convert their speech into text using their device's microphone.
        </p>
        <ul>
          <li>Click the microphone button to start voice recognition.</li>
          <li>Speak clearly into your microphone.</li>
          <li>The widget will display your spoken words as text in real time.</li>
        </ul>
        <p>
          <i>Tip: Make sure your browser has permission to access the microphone for the best experience.</i>
        </p>
      </div>
      {/* Additional settings controls can be added below */}
    </div>
  );
};

export default Setting;