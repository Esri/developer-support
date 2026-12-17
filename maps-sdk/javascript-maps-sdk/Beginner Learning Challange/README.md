# Urban Tree Explorer — complete reference solution

ArcGIS Maps SDK for JavaScript 5.2, CDN edition. Vanilla HTML, CSS and JavaScript; no npm packages, build step or third-party libraries.


## Source files
- `index.html`: map components, controls and statistics panel.
- `app.js`: all application logic, with Part 1 and Part 2 comments.
- `styles.css`: layout and basic responsive styling.

## Walkthrough and acceptance checks
| Challenge | Implementation | Manual check |
|---|---|---|
| 1 | arcgis-map, zoom | Pan and zoom |
| 2 | initialize, FeatureLayer | Map navigates to tree extent |
| 3 | createRenderers, marker | Three sizes/colors appear in legend |
| 4 | popupTemplate, handleMapClick | Click tree; ID, crown height, carbon storage appear |
| 5 | HTML components, initialize | Change basemap; home restores initial viewpoint; legend uses card style |
| 6 | setVisibility, setOpacity, setRenderer | Toggle visibility, slider and renderer; map updates without recreation |
| 7 | applyFilter | Select each height group; only matching trees appear |
| 8 | updateStatistics | Counts and heights update; rapidly switch filters to check stale-result protection |
| 9 | handleMapClick, clearSelection | Click different trees, then empty space; only current tree is highlighted |
| 10 | setMarkerMode, placeMarker | Mark twice; only one temporary marker remains; clear removes it |
| 11 | registerWatchers | Toggle trees through Layer List; checkbox follows; zoom and stationary status update |
| 12 | resetApplication | Restore controls, filter, graphics, selection, statistics and viewpoint |

## Implementation notes
- Height thresholds (15 and 30 feet) are illustrative training choices, not an official forestry classification. Null heights are included in All trees, but excluded from the height groups; SQL averages ignore nulls.
- The popup is opened explicitly by the same click handler that selects trees, so inspection mode does not trigger automatic feature popups.
- Statistics cover the full filtered service, not just the current extent. The service performs aggregation rather than downloading all features.
- The map component creates the Map and MapView; symbols, popup template, field infos, class breaks and statistic definitions are autocast. The clicked mapPoint is already a Point. The initial viewpoint is cloned from the component.
- A symbol factory, centralized configuration, reusable functions, event listeners, reactive watchers and lightweight state demonstrate the programming patterns. Query/click sequence counters prevent stale asynchronous results from replacing current state.
- The project includes an explicit popup component in addition to the eight originally requested map tools. Reset does not change the chosen basemap, since that was not part of the original reset specification.
- JavaScript syntax was checked with Node. A live browser/service integration test was not performed; use the acceptance checks above to verify behavior in your environment.

## Official references
- https://developers.arcgis.com/javascript/latest/sample-code/intro-map-components/
- https://developers.arcgis.com/javascript/latest/sample-code/intro-featurelayer/
- https://developers.arcgis.com/javascript/latest/references/core/renderers/ClassBreaksRenderer/
- https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-legend/
- https://developers.arcgis.com/javascript/latest/references/map-components/components/arcgis-home/
- https://developers.arcgis.com/javascript/latest/sample-code/featurelayer-query/
- https://developers.arcgis.com/javascript/latest/sample-code/view-hittest/
- https://developers.arcgis.com/javascript/latest/sample-code/intro-graphics/
- https://developers.arcgis.com/javascript/latest/watch-for-changes/
- https://developers.arcgis.com/javascript/latest/programming-patterns/
- https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Landscape_Trees/FeatureServer/0



Challange problem and steps 

# ArcGIS Maps SDK for JavaScript – Developer Challenge
### Build an Interactive Urban Tree Explorer

**Difficulty:** Beginner to intermediate  
**Prerequisites:** Basic JavaScript, HTML, CSS, object-oriented programming, and introductory knowledge of the ArcGIS Maps SDK for JavaScript.

## 1. Challenge overview

You have been tasked with developing an interactive web mapping application for an urban forestry department. The application should allow users to visualize trees, explore their attributes, control their visualization, filter data, and interact with individual features.

You will begin with a basic 2D map and progressively enhance it using ArcGIS map components and the Core API. Each task should build upon the previous task, ultimately producing a single functional application.

The objective is not just to make the application work, but to demonstrate an understanding of **how map components, Core API classes, events, asynchronous operations, and reactive programming work together.**

### Development rules

- Use the ArcGIS Maps SDK for JavaScript.
- Use web components instead of their legacy widget equivalents.
- Use vanilla JavaScript, HTML, and CSS.
- Calcite Design System components are permitted but not required.
- Use official Esri documentation, API references, and samples.
- Build upon the same application throughout the challenge.
- Use reusable functions rather than duplicating logic.

### Provided dataset

Use the Landscape Trees feature service referenced in Esri's official introductory FeatureLayer sample.

**Feature service:**  
[Landscape Trees – Feature Service](https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/Landscape_Trees/FeatureServer/0?utm_source=chatgpt.com)

This dataset contains tree locations and attributes, including crown height and carbon storage. [Esri Developer](https://developers.arcgis.com/javascript/latest/sample-code/layers-featurelayer/index.html?utm_source=chatgpt.com)

Participants should inspect the service REST endpoint to identify the available fields and their data types.

---

# Part 1 — Build and visualize a map


**Objective:** Demonstrate an understanding of map components, layers, visualization, properties, methods, and component initialization.

## Challenge 1: Create a basic map


Create an HTML page containing an interactive 2D map.

### Requirements

- Add an `arcgis-map` component.
- Set an initial basemap.
- Set an initial center and zoom level.
- Make the map occupy the full browser window.
- Add an `arcgis-zoom` component.

**Hint:** Explore how component properties can be configured directly through HTML attributes.

**Official sample:** [Intro to map components – Create a 2D map](https://developers.arcgis.com/javascript/latest/sample-code/intro-map-components/?utm_source=chatgpt.com)

## Challenge 2: Add a FeatureLayer


Display the provided tree dataset on the map using the Core API.

### Requirements

- Import the `FeatureLayer` class.
- Create a new `FeatureLayer` using the provided service URL.
- Assign a meaningful title to the layer.
- Wait for the map component to be ready before accessing its map.
- Add the layer programmatically.
- Automatically navigate to the layer's full extent after it loads.

### Programming concepts

Object instantiation, module imports, asynchronous programming, and interacting with components programmatically.

**Hint:** Investigate the following:

- `viewOnReady()`
- `load()`
- `fullExtent`
- `goTo()`
- `map.add()`

**Official sample:** [Intro to FeatureLayer](https://developers.arcgis.com/javascript/latest/sample-code/get-started-layers/index.html?utm_source=chatgpt.com)

## Challenge 3: Customize the visualization

The forestry department wants trees to be visually distinguishable based on their crown height.

### Requirements

- Create a `ClassBreaksRenderer`.
- Divide trees into three categories based on crown height.

| Category | Suggested color |
|---|---|
| Small trees | Light green |
| Medium trees | Dark green |
| Large trees | Orange |

- Use a different marker size for each category.
- Provide meaningful labels for the classification ranges.
- Assign the renderer to the FeatureLayer.

Participants should inspect the dataset to determine appropriate classification ranges.

**Hint:** Review `ClassBreaksRenderer`, `ClassBreakInfo`, and `SimpleMarkerSymbol`. Consider using autocasting for the symbols.

**Official sample to locate:** Visualize data with class breaks.

## Challenge 4: Configure popups


Allow users to inspect individual trees by clicking on the map.

### Requirements

- Configure a `PopupTemplate` for the FeatureLayer.
- Display the tree's identifier in the popup title.
- Display crown height and carbon storage.
- Provide human-readable labels instead of raw field names.
- Format numeric values to an appropriate number of decimal places.

### Expected behavior

Clicking on a tree should display information specific to that tree, rather than simply displaying all available attributes.

**Hint:** Explore `FieldInfo`, field formatting, and the field substitution syntax supported by `PopupTemplate`.

**Official samples to locate:** Intro to PopupTemplate and Intro to popup component.

## Challenge 5: Add map components

Enhance the application with built-in mapping tools.

### Requirements

Add the following components and position them appropriately:

| Component | Purpose |
|---|---|
| `arcgis-home` | Return to the starting viewpoint |
| `arcgis-legend` | Explain the tree classification |
| `arcgis-layer-list` | Control layer visibility |
| `arcgis-basemap-gallery` | Switch between basemaps |
| `arcgis-expand` | Contain the basemap gallery |
| `arcgis-scale-bar` | Display map scale |

Configure the Home component so that it returns to the tree dataset's initial extent.

### Additional requirement

Select the legend component using JavaScript and modify one of its documented properties programmatically, such as its style.

The objective is to demonstrate that components can be configured through both HTML and JavaScript.

**Hint:** Explore component slots, `document.querySelector()`, and the component API reference.

## Challenge 6: Dynamic layer properties


Create a small control panel that allows users to modify how the tree layer is displayed.

### Requirements

| Control | Expected behavior |
|---|---|
| Visibility checkbox | Show or hide the tree layer |
| Opacity slider | Change layer opacity from 0% to 100% |
| Visualization dropdown | Switch between uniform and classified visualization |
| Reset button | Restore the default layer configuration |

The visualization dropdown should switch between a `SimpleRenderer` and the `ClassBreaksRenderer` created earlier.

### Programming requirements

- Use event listeners.
- Create reusable functions for updating layer properties.
- Store the renderer configurations so that they can be reused.
- Do not recreate the FeatureLayer or map when a property changes.

**Hint:** The FeatureLayer exposes `visible`, `opacity`, and `renderer` properties that can be changed at runtime.


# Part 2 — Query, interact, and react


**Objective:** Demonstrate an understanding of querying, filtering, graphics, spatial interactions, reactive programming, and managing application state.

Continue using the application created in Part 1.

## Challenge 7: Filter trees by attributes


The forestry department wants to focus on trees that meet specific height requirements.

### Requirements

Create a dropdown that allows users to filter trees.

| Option | Expected behavior |
|---|---|
| All trees | Display all trees |
| Small trees | Display only small trees |
| Medium trees | Display only medium trees |
| Large trees | Display only large trees |

Use the same classification thresholds established in Part 1.

Apply the filter using the FeatureLayer's `definitionExpression` property.

### Programming requirements

- Create one function responsible for applying filters.
- Reuse the classification thresholds established earlier.
- Do not create separate FeatureLayers for each category.

**Hint:** Explore SQL WHERE clauses and `definitionExpression`.

**Official reference:** [Introduction to query and filter](https://developers.arcgis.com/javascript/latest/query-filter/?utm_source=chatgpt.com)

## Challenge 8: Query the FeatureLayer

Create a summary panel that displays information about the currently filtered dataset.

### Requirements

Display:

- Total number of trees matching the current filter.
- Average crown height.
- Maximum crown height.

Update the summary when the user changes the attribute filter.

### Programming requirements

- Use `async/await`.
- Create a reusable asynchronous function for updating statistics.
- Handle errors using `try/catch`.
- Display a loading indicator or message while the query is running.

**Hint:** Investigate the following:

| API | Purpose |
|---|---|
| `createQuery()` | Create a query using the layer's configuration |
| `queryFeatureCount()` | Retrieve the feature count |
| `queryFeatures()` | Execute a query |
| `outStatistics` | Calculate aggregated statistics |
| `StatisticDefinition` | Configure statistical operations |

Consider whether it is necessary to retrieve every feature when only statistics are required.

**Official sample:** [Query FeatureLayer](https://developers.arcgis.com/javascript/latest/sample-code/featurelayer-query/?utm_source=chatgpt.com)

## Challenge 9: Add interactive feature selection


Allow users to select an individual tree and visually distinguish it from surrounding trees.

### Requirements

- Listen for a map click event.
- Use `hitTest()` to identify the clicked tree.
- Obtain the `FeatureLayerView`.
- Highlight the selected feature.
- Display its identifier in the control panel.
- Remove the previous highlight when another tree is selected.
- Clear the selection when the user clicks an empty area of the map.

### Programming requirements

Maintain a reference to the current highlight handle. Ensure previous highlights are removed before creating new ones.

**Hint:** Explore the following:

- `arcgisViewClick`
- `hitTest()`
- `whenLayerView()`
- `FeatureLayerView.highlight()`
- Highlight handle's `remove()` method

**Official sample:** [Access features with hitTest](https://developers.arcgis.com/javascript/latest/sample-code/view-hittest/?utm_source=chatgpt.com)

## Challenge 10: Add a location marker


Allow forestry staff to temporarily mark a location on the map for inspection.

### Requirements

- Create a `GraphicsLayer` titled **Inspection Location**.
- Add a button labeled **Mark Location**.
- When activated, the next map click should create a marker at the clicked geographic location.
- Only one inspection marker should exist at a time.
- Add a **Clear Marker** button.
- The GraphicsLayer should appear in the LayerList component.

The inspection marker must not modify the underlying FeatureLayer or feature service.

### Programming requirements

- Maintain a simple application state indicating whether marker mode is active.
- Use one map click handler that determines the appropriate action based on the current mode.
- Exit marker mode after placing the marker.

**Hint:** Explore `Graphic`, `GraphicsLayer`, `Point`, `SimpleMarkerSymbol`, and the map click event payload.

**Official sample to locate:** Intro to graphics.

## Challenge 11: Implement reactive programming


Ensure the application's interface stays synchronized when SDK properties change from different parts of the application.

### Requirement A: Synchronize layer visibility

The tree layer's visibility can currently be changed through two different interfaces:

- The custom visibility checkbox.
- The LayerList component.

Use `reactiveUtils.watch()` to ensure the checkbox always reflects the actual visibility of the FeatureLayer.

Changing visibility from the LayerList should automatically update the checkbox without requiring the user to refresh the page.

### Requirement B: Monitor map navigation

Display the current zoom level and whether the map is moving or stationary.

For example:

```text
Zoom level: 15
Map status: Stationary
```

Update this information reactively as the user navigates the map.

### Programming requirements

- Use `reactiveUtils.watch()`.
- Do not use `setInterval()` to monitor properties.
- Avoid unnecessary changes to application state.
- Register watchers only once.

**Hint:** Determine which object owns the properties you need to observe. A layer property, map component property, and view property are not necessarily owned by the same object.

**Official samples and references:** [Watch for changes in components using reactiveUtils](https://developers.arcgis.com/javascript/latest/sample-code/watch-for-changes-reactiveutils-components/?utm_source=chatgpt.com) and [reactiveUtils API reference](https://developers.arcgis.com/javascript/latest/references/core/core/reactiveUtils/?utm_source=chatgpt.com).

## Challenge 12: Implement a complete application reset


Extend the reset functionality from Part 1 to reset the entire application.

### Requirements

When the user clicks Reset:

- Restore layer visibility and opacity.
- Restore the original renderer.
- Remove the attribute filter.
- Remove the selected feature highlight.
- Clear the inspection marker.
- Exit marker placement mode.
- Refresh the statistics.
- Return to the initial map viewpoint.
- Synchronize the custom UI controls.

Reuse existing functions wherever possible rather than duplicating their implementation.

---

# Programming patterns and practices

The challenge should evaluate JavaScript programming skills alongside SDK knowledge. Participants should demonstrate the following patterns through their implementation.

| Pattern or practice | Application in this challenge |
|---|---|
| Object-oriented programming | Instantiating FeatureLayer, Graphic, and GraphicsLayer |
| Declarative programming | Configuring map components through HTML |
| Imperative programming | Modifying layers and components through JavaScript |
| Asynchronous programming | Loading layers, executing queries, obtaining LayerViews |
| Event-driven programming | Handling map clicks and UI interactions |
| Observer pattern | Watching SDK property changes with reactiveUtils |
| Separation of concerns | Separating initialization, visualization, querying, and interaction |
| Single responsibility principle | Creating functions with clearly defined responsibilities |
| State management | Tracking selected features, filters, and interaction modes |
| Resource management | Removing previous highlight handles |
| Error handling | Handling failed asynchronous operations |
| DRY principle | Reusing renderer configurations, thresholds, and functions |
| Autocasting | Configuring compatible SDK properties with plain objects |

## Suggested application structure

Participants do not need to implement a complicated architecture or split the application into numerous files. However, their JavaScript should be organized logically.

```text
urban-tree-explorer/
│
├── index.html
├── app.js
└── styles.css
```

Suggested functional structure for `app.js`:

```javascript
// 1. SDK imports

// 2. Constants and configuration

// 3. Application state

// 4. Layer and renderer initialization

// 5. Application initialization

// 6. Event registration

// 7. Reactive watchers

// 8. Layer control functions

// 9. Query and statistics functions

// 10. Feature selection functions

// 11. Graphics functions

// 12. Reset functionality
```

Participants should be able to explain why they organized their application this way.

---

# Final SDK knowledge checklist

By completing both parts, participants should have been exposed to the following SDK capabilities.

### Map components

| Component | Part |
|---|---|
| `arcgis-map` | 1 |
| `arcgis-zoom` | 1 |
| `arcgis-home` | 1 |
| `arcgis-legend` | 1 |
| `arcgis-layer-list` | 1 |
| `arcgis-basemap-gallery` | 1 |
| `arcgis-expand` | 1 |
| `arcgis-scale-bar` | 1 |

### Core API classes and object types

These may be instantiated directly, accessed through components, or configured through autocasting.

| Class | Part |
|---|---|
| `Map` | 1 |
| `MapView` | 1 |
| `FeatureLayer` | 1 |
| `ClassBreaksRenderer` | 1 |
| `ClassBreakInfo` | 1 |
| `SimpleRenderer` | 1 |
| `SimpleMarkerSymbol` | 1 |
| `PopupTemplate` | 1 |
| `FieldInfo` | 1 |
| `Extent` | 1 |
| `Viewpoint` | 1 |
| `Query` | 2 |
| `StatisticDefinition` | 2 |
| `FeatureSet` | 2 |
| `FeatureLayerView` | 2 |
| `Graphic` | 2 |
| `GraphicsLayer` | 2 |
| `Point` | 2 |

### Methods and utilities

| Method or utility | Purpose |
|---|---|
| `viewOnReady()` | Component initialization |
| `load()` | Resource loading |
| `add()` | Adding layers or graphics |
| `goTo()` | Map navigation |
| `createQuery()` | Query construction |
| `queryFeatureCount()` | Feature counting |
| `queryFeatures()` | Attribute and statistical queries |
| `whenLayerView()` | Accessing a LayerView |
| `hitTest()` | Identifying map features |
| `highlight()` | Feature highlighting |
| `remove()` | Removing highlight handles |
| `removeAll()` | Clearing graphics |
| `reactiveUtils.watch()` | Observing property changes |

All of these capabilities are covered by the official SDK documentation and sample collection. [Esri Developer](https://developers.arcgis.com/javascript/latest/sample-code/?utm_source=chatgpt.com)

---

# Optional bonus challenges


| Challenge | New concepts introduced |
|---|---|
| Add a FeatureTable component | Synchronizing tabular and spatial data |
| Replace `definitionExpression` with a LayerView filter | `FeatureFilter`, client-side vs. server-side filtering |
| Draw a polygon and query trees within it | Sketch component, spatial queries |
| Buffer the inspection marker by 100 meters | Geometry operators, spatial relationships |
| Add tree labels | `LabelClass`, Arcade expressions |
| Add a Search component that searches by tree identifier | Custom search sources |
| Add a custom popup action that zooms to a tree | Popup actions and event handling |
| Display trees using clustering | `FeatureReductionCluster` |
| Highlight matching trees while dimming others | `FeatureEffect` |

These extensions are also represented in Esri's official sample collection. [Esri Developer](https://developers.arcgis.com/javascript/latest/sample-code/?utm_source=chatgpt.com)


## Post-challenge knowledge assessment

After completion, ask the participant to explain the following without relying on their code.

1. What is the difference between an `arcgis-map` component, a `Map`, and a `MapView`?
2. Why do we need to wait for a map component or layer to load?
3. What is the difference between a FeatureLayer and a GraphicsLayer?
4. What is autocasting, and when would you use it?
5. What is the difference between a FeatureLayer and a FeatureLayerView?
6. How is a `definitionExpression` different from a `Query`?
7. What is the difference between `queryFeatures()` and `hitTest()`?
8. Why should an existing highlight handle be removed before creating another?
9. Why use `reactiveUtils.watch()` instead of a regular event listener for certain operations?
10. Why is it preferable to update an existing layer rather than recreate it whenever a property changes?
11. What is the difference between filtering, rendering, and highlighting?
12. How would you extend this application to support multiple FeatureLayers?

---

# Official documentation resources

Participants should have access to these resources throughout the challenge:

| Resource | Link |
|---|---|
| SDK documentation | [Developer documentation](https://developers.arcgis.com/javascript/latest/?utm_source=chatgpt.com) |
| Sample code | [Official sample collection](https://developers.arcgis.com/javascript/latest/sample-code/?utm_source=chatgpt.com) |
| API reference | [API reference](https://developers.arcgis.com/javascript/latest/references/?utm_source=chatgpt.com) |
| Map components | [Map component reference](https://developers.arcgis.com/javascript/latest/references/map-components/?utm_source=chatgpt.com) |
| Querying and filtering | [Query and filter guide](https://developers.arcgis.com/javascript/latest/query-filter/?utm_source=chatgpt.com) |
| Reactive programming | [Watch for changes guide](https://developers.arcgis.com/javascript/latest/watch-for-changes/?utm_source=chatgpt.com) |

