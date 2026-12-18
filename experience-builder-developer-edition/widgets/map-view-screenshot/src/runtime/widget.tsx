import { React } from 'jimu-core';
import { AllWidgetProps } from 'jimu-core';
import { JimuMapViewComponent, JimuMapView } from 'jimu-arcgis';

const Widget = (props: AllWidgetProps<any>) => {
  const [jimuMapView, setJimuMapView] = React.useState<JimuMapView>(null);
  const [screenshotUrl, setScreenshotUrl] = React.useState<string>(null);
  const [loading, setLoading] = React.useState<boolean>(false);

  // Called when the map view is ready
  const handleActiveViewChange = (jmv: JimuMapView) => {
    setJimuMapView(jmv);
  };

  // Take screenshot and create downloadable PNG
  const takeScreenshot = async () => {
    if (!jimuMapView) {
      setError('Map widget is not available.');
      return;
    }
    setLoading(true);
    try {
      // Use the ArcGIS JS API's takeScreenshot method
      const screenshot = await jimuMapView.view.takeScreenshot();
      // Convert dataUrl to Blob for download
      const res = await fetch(screenshot.dataUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setScreenshotUrl(url);
    } catch (err) {
      alert('Screenshot failed: ' + err.message);
    }
    setLoading(false);
  };

  // Download the screenshot
  const downloadScreenshot = () => {
    console.log("====================", screenshotUrl)
    if (!screenshotUrl) return;
    const link = document.createElement('a');
    link.href = screenshotUrl;
    link.download = 'map-screenshot.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ padding: 16 }}>
      {props.useMapWidgetIds && props.useMapWidgetIds.length > 0 ? (
        <JimuMapViewComponent
          useMapWidgetId={props.useMapWidgetIds[0]}
          onActiveViewChange={handleActiveViewChange}
        />
      ) : (
        <div style={{ color: 'red' }}>Please select a map widget in the widget settings.</div>
      )}
      <button
        onClick={takeScreenshot}
        disabled={!jimuMapView || loading}
        style={{ margin: '16px 8px 16px 0' }}
      >
        {loading ? 'Taking Screenshot...' : 'Take Screenshot'}
      </button>
      {screenshotUrl && (
        <button
          onClick={downloadScreenshot}
          style={{ margin: '16px 0' }}
        >
          Download Screenshot
        </button>
      )}
      {screenshotUrl && (
        <div>
          <div style={{ marginBottom: 8 }}>Screenshot:</div>
          <img src={screenshotUrl} alt="Map Screenshot" style={{ maxWidth: '100%', border: '1px solid #ccc' }} />
        </div>
      )}
    </div>
  );
};

export default Widget;