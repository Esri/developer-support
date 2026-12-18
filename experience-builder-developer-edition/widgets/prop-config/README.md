## Prop Config

This sample widget allows users to input text from the Settings panel which will appear on the user interface side. This widget was tested with version 1.22.

## Contents

- `manifest.json` - Defines widget metadata and EXB version.
- `src/runtime/widget.tsx` - Render the text from the input data in the Settings panel.
- `src/setting/setting.tsx` - Settings panel stores the text data when there is a property change in the widget's config.

## Prerequisites

- ArcGIS Experience Builder Developer Edition versions 1.22.
- Node.js version 26

## Installation

1. [Download Experience Builder Developer Edition version 1.22.](https://developers.arcgis.com/experience-builder/guide/downloads/)
2. Add the prop-config folder to the \client\your-extensions\widgets folder.
3. [Follow the EXB installation guide for the server service and the client service.](https://developers.arcgis.com/experience-builder/guide/install-guide/)
3. Restart (or rebuild) the EXB dev environment if required.
4. Add this widget to an experience to allow adding text from the Settings panel.

## How it works

The prop-config widget handles propeprty changes in the widget's config to store the text data and then renders it in the user interface.

## Code snippet

```typescript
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
```