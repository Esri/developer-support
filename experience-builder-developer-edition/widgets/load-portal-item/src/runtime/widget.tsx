import { AllWidgetProps, React, SessionManager } from 'jimu-core';
import { JimuMapViewComponent, JimuMapView } from 'jimu-arcgis';
import WebMap from "@arcgis/core/WebMap.js";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js";
import MapImageLayer from "@arcgis/core/layers/MapImageLayer.js";

const STATIC_ICON = (
  <svg width="48" height="48" viewBox="0 0 48 48" style={{ display: 'block', margin: '0 auto' }}>
    <rect x="8" y="12" width="32" height="24" rx="4" fill="#2196f3" />
    <rect x="14" y="18" width="20" height="12" rx="2" fill="#fff" />
    <circle cx="24" cy="24" r="3" fill="#2196f3" />
  </svg>
);

const PORTAL_URL_DEFAULT = 'https://www.arcgis.com';

const Widget = (props: AllWidgetProps<any>) => {
  const [jimuMapView, setJimuMapView] = React.useState<JimuMapView>(null);
  const [items, setItems] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  // Connect to the Map widget
  const handleActiveViewChange = (jmv: JimuMapView) => {
    setJimuMapView(jmv);
  };

  // Get portal URL and token from Experience Builder state
  const getPortalInfo = () => {
    const state = Object.values(SessionManager.getInstance()?.sessions)[0]
    const token = state?.token;
    let portalUrl = state?.portalUrl || state?.portal || PORTAL_URL_DEFAULT;
    if (!portalUrl.includes("/sharing/rest")) {
      portalUrl += "/sharing/rest";
    }
    return { portalUrl, token };
  };

  // Load the selected item into the Map widget
  const handleTileClick = async (item: any) => {
    if (!jimuMapView) return;
    try {
      if (item.type === 'Web Map') {
        const webmap = new WebMap({
          portalItem: { id: item.id }
        });
        await webmap.load();
        jimuMapView.view.map = webmap;
      } else if (
        item.type === 'Feature Service'
      ) {
        const layer = new FeatureLayer({
          portalItem: { id: item.id }
        });
        await layer.load();
        jimuMapView.view.map.add(layer);
      } else if (item.type === 'Map Service') {
        const layer = new MapImageLayer({
          portalItem: { id: item.id }
        });
        await layer.load();
        jimuMapView.view.map.add(layer);
      }
    } catch (err) {
      setError('Failed to load item: ' + (err.message || err));
    }
  };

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

  return (
    <div
      style={{
        padding: 16,
        height: '100%',
        background: '#23272b',
        color: '#f3f3f3',
        display: 'flex',
        flexDirection: 'column'
      }}>
      {props.useMapWidgetIds && props.useMapWidgetIds.length > 0 ? (
        <>
          <JimuMapViewComponent
            useMapWidgetId={props.useMapWidgetIds[0]}
            onActiveViewChange={handleActiveViewChange}
          />
          <h3 style={{ marginTop: 0, color: '#fff' }}>Your Web Maps & Feature Services</h3>
          {loading && <div>Loading items...</div>}
          {error && <div style={{ color: 'red' }}>{error}</div>}
          {!loading && !error && items.length === 0 && (
            <div>No web maps or feature services found in your account.</div>
          )}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              border: '1px solid #444',
              padding: 8,
              borderRadius: 8,
              background: '#181a1b',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              minHeight: 0
            }}
          >
            {items.map(item => (
              <div
                key={item.id}
                onClick={() => handleTileClick(item)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid #333',
                  borderRadius: 8,
                  padding: 12,
                  cursor: 'pointer',
                  background: '#23272b',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.12)'
                }}
                title={`Load ${item.type}`}
              >
                <div style={{ marginRight: 16 }}>{STATIC_ICON}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold', marginBottom: 4, color: '#fff' }}>{item.title}</div>
                  <div style={{ fontSize: 12, color: '#bbb' }}>{item.type}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (<div style={{ color: 'red' }}>Please select a Map widget in the widget settings.</div>)}
    </div>
  );
};

export default Widget;