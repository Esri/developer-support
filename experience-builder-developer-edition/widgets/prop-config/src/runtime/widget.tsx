import { AllWidgetProps } from 'jimu-core';

const Widget = (props: AllWidgetProps<any>) => {
  // Access the data from props.config
  const myData = props.config.myData;

  return (
    <div style={{ padding: 16 }}>
      <b>Data from settings:</b> {myData ? myData : <span style={{color: 'red'}}>No data</span>}
    </div>
  );
};

export default Widget;