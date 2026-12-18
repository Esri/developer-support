## Upload File

This sample widget allows users to upload a zip file to their ArcGIS account. This widget was tested with version 1.22.

## Contents

- `manifest.json` - Defines widget metadata and EXB version.
- `src/runtime/widget.tsx` - Contains the logic to upload zip files. It utilizes an access token from the SessionManager module for uploading the file as a POST request to the ArcGIS account.
- `src/setting/setting.tsx` - Settings panel contains a simple explanation on how to use the widget.

## Prerequisites

- ArcGIS Experience Builder Developer Edition versions 1.22.
- Node.js version 26

## Installation

1. [Download Experience Builder Developer Edition version 1.22.](https://developers.arcgis.com/experience-builder/guide/downloads/)
2. Add the upload-file folder to the \client\your-extensions\widgets folder.
3. [Follow the EXB installation guide for the server service and the client service.](https://developers.arcgis.com/experience-builder/guide/install-guide/)
3. Restart (or rebuild) the EXB dev environment if required.
4. Add this widget to an experience. Select a zip file to upload to an ArcGIS account.

## How it works

The upload-file widget utilizes the FormData class to construct an object to add the zip file. Once the zip file is added to the FormData object, the widget uploads the data to the ArcGIS account with a POST request. An access token extracted from the SessionManager module authorizes the upload operation to the ArcGIS account.

## Code snippet

```typescript
  const uploadToPortal = async () => {
    setError('');
    setUploadResult('');
    if (!fileInfo) {
      setError('No file selected.');
      return;
    }

    // Get the file input element and file
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = input?.files?.[0];
    if (!file) {
      setError('No file selected.');
      return;
    }

    setUploading(true);

    try {
      // Get portal URL and token
      const { portalUrl, username, token } = getPortalInfo();
      console.log(portalUrl, username, token)
      if (!token) {
        setError('User is not authenticated. Please sign in.');
        setUploading(false);
        return;
      }

      // Prepare form data for the upload
      const formData = new FormData();
      formData.append('f', 'json');
      formData.append('token', token);
      formData.append('title', file.name);
      formData.append('type', 'Desktop Application Template');
      formData.append('extension', 'zip');
      formData.append('file', file);

      // Upload the file as a new item in the user's root folder
      const uploadUrl = `${portalUrl}/content/users/${username}/addItem`;

      const resp = await fetch(uploadUrl, {
        method: 'POST',
        body: formData
      });

      const result = await resp.json();

      if (result.success) {
        setUploadResult(`Upload successful! Item ID: ${result.id}`);
      } else {
        setError('Upload failed: ' + (result.error?.message || JSON.stringify(result)));
      }
    } catch (err) {
      setError('Upload failed: ' + err.message);
    }
    setUploading(false);
  };
```