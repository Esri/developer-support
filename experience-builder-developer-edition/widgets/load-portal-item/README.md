## Load Portal Item

This sample widget can load web map and feature service content items from an ArcGIS Portal account to the Map widget. This widget was tested with version 1.22.

## Contents

- `manifest.json` - Defines widget metadata and EXB version and the enables the dependency for jimu-arcgis importing the ArcGIS Maps SDK for JavaScript.
- `src/runtime/widget.tsx` - Contains the logic to fetch ArcGIS account data and then loads the data to the Map widget.
- `src/setting/setting.tsx` - Settings panel configures the Map widget as the data source.

## Prerequisites

- ArcGIS Experience Builder Developer Edition versions 1.22.
- Node.js version 26

## Installation

1. [Download Experience Builder Developer Edition version 1.22.](https://developers.arcgis.com/experience-builder/guide/downloads/)
2. Add the load-portal-item folder to the \client\your-extensions\widgets folder.
3. [Follow the EXB installation guide for the server service and the client service.](https://developers.arcgis.com/experience-builder/guide/install-guide/)
3. Restart (or rebuild) the EXB dev environment if required.
4. Add this widget and the Map widget to an experience to fetch the content items which will render in a list.

## How it works

The load-portal-item widget fetches portal items from an ArcGIS account using the access token from the SessionManager module. Once the items have been fetched, a user can click on a tile which will load the data layer or web map into the Map widget.

## Code snippet

```typescript
  // Fetch user's web maps and feature services
  React.useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      setError('');
      try {
        const { portalUrl, token } = getPortalInfo();
        if (!token) {
          setError('User is not authenticated.');
          setLoading(false);
          return;
        }
        // Get user info (for username)
        const userResp = await fetch(`${portalUrl}/community/self?f=json&token=${token}`);
        const userInfo = await userResp.json();
        const username = userInfo.username;

        // Query for items
        const q = encodeURIComponent(`(type:"Web Map" OR type:"Feature Service") AND owner:${username}`);
        const searchUrl = `${portalUrl}/search?q=${q}&num=100&f=json&token=${token}`;
        const resp = await fetch(searchUrl);
        const data = await resp.json();
        setItems(data.results || []);
      } catch (err) {
        setError('Failed to fetch portal items: ' + (err.message || err));
      }
      setLoading(false);
    };
    fetchItems();
  }, []);
```