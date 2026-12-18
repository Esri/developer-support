## Load Portal Item

This sample widget makes a downloadable PNG screenshot of the current view in the Map widget. This widget was tested with version 1.22.

## Contents

- `manifest.json` - Defines widget metadata and EXB version.
- `src/runtime/widget.tsx` - Contains the logic to retrieve a screenshot of the Map widget's current view.
- `src/setting/setting.tsx` - Settings panel configures the Map widget as the data source.

## Prerequisites

- ArcGIS Experience Builder Developer Edition versions 1.22.
- Node.js version 26

## Installation

1. [Download Experience Builder Developer Edition version 1.22.](https://developers.arcgis.com/experience-builder/guide/downloads/)
2. Add the map-view-screenshot folder to the \client\your-extensions\widgets folder.
3. [Follow the EXB installation guide for the server service and the client service.](https://developers.arcgis.com/experience-builder/guide/install-guide/)
3. Restart (or rebuild) the EXB dev environment if required.
4. Add this widget and the Map widget to an experience to utilize the screenshot functionality.

## How it works

The map-view-screenshot widget configures the Map widget ID as the data source to create a local data URL image of the current map view. Once the local data URL is created using a blob, the PNG file becomes available for download.

## Code snippet

```typescript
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
    console.log("====================",screenshotUrl)
    if (!screenshotUrl) return; 
    const link = document.createElement('a');
    link.href = screenshotUrl;
    link.download = 'map-screenshot.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
```