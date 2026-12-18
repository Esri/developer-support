import { React } from 'jimu-core';
import { AllWidgetSettingProps } from 'jimu-core';

const Setting = (props: AllWidgetSettingProps<any>) => {
  // Read the value from config or use a default
  const [myData, setMyData] = React.useState(props.config.myData || '');

  // Update config when the input changes
  const handleChange = (e) => {
    const value = e.target.value;
    setMyData(value);
    props.onSettingChange({
      id: props.id,
      config: props.config.set('myData', value)
    });
  };

  return (
    <div style={{ padding: 16 }}>
      <label>
        Enter text:
        <input
          type="text"
          value={myData}
          onChange={handleChange}
          style={{ marginLeft: 8 }}
        />
      </label>
    </div>
  );
};

export default Setting;