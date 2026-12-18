import { React } from 'jimu-core';
import { AllWidgetProps, SessionManager } from 'jimu-core';

const Widget = (props: AllWidgetProps<any>) => {
  const [fileInfo, setFileInfo] = React.useState<{ name: string; size: number } | null>(null);
  const [error, setError] = React.useState<string>('');
  const [uploading, setUploading] = React.useState<boolean>(false);
  const [uploadResult, setUploadResult] = React.useState<string>('');

  // Helper to get portal info and token from Experience Builder's state
  const getPortalInfo = () => {
    const state = Object.values(SessionManager.getInstance()?.sessions)[0]
    const portalUrl = state?.portal;
    const username = state?._username;
    const token = state?._token;
    return { portalUrl, username, token };
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    setUploadResult('');
    const file = e.target.files && e.target.files[0];
    if (file) {
      if (file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip')) {
        setFileInfo({ name: file.name, size: file.size });
      } else {
        setFileInfo(null);
        setError('Please upload a valid ZIP file.');
      }
    }
  };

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

  return (
    <div style={{ padding: 16 }}>
      <label>
        <b>Upload a ZIP file to your ArcGIS account:</b>
        <input
          type="file"
          accept=".zip,application/zip"
          onChange={handleFileChange}
          style={{ display: 'block', marginTop: 8 }}
        />
      </label>
      {fileInfo && (
        <div style={{ marginTop: 16 }}>
          <div><b>File Name:</b> {fileInfo.name}</div>
          <div><b>File Size:</b> {fileInfo.size} bytes</div>
          <button
            onClick={uploadToPortal}
            disabled={uploading}
            style={{ marginTop: 12 }}
          >
            {uploading ? 'Uploading...' : 'Upload to ArcGIS'}
          </button>
        </div>
      )}
      {uploadResult && (
        <div style={{ color: 'green', marginTop: 16 }}>{uploadResult}</div>
      )}
      {error && (
        <div style={{ color: 'red', marginTop: 16 }}>{error}</div>
      )}
    </div>
  );
};

export default Widget;