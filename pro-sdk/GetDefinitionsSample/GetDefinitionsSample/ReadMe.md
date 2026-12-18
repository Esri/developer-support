## GetDefinitionsSample

<!-- TODO: Write a brief abstract explaining this sample -->
GetDefinitionsSample is a simple CoreHost application that allows you to quickly see what feature classes are in a feature service, enterprise geodatabase, or file geodatabase
  

<!-- TODO: Fill this section below with metadata about this sample-->
```
Language:              C#
Subject:               Geodatabase
Contributor:           ArcGIS Pro SDK Team, arcgisprosdk@esri.com, with modifications from Chris K
Organization:          Esri, https://www.esri.com
Date:                  12/31/2025
ArcGIS Pro:            3.8
Visual Studio:         2026
.NET Target Framework: net10.0-windows
```

## Resources

[Community Sample Resources](https://github.com/Esri/arcgis-pro-sdk-community-samples#resources)

## How to use the sample
<!-- TODO: Explain how this sample can be used. To use images in this section, create the image file in your sample project's screenshots folder. Use relative url to link to this image using this syntax: ![My sample Image](FacePage/SampleImage.png) -->
1. Set the pathToFeatureService, pathToEnterpriseGeodatabase, or pathToFileGeodatabase variables to point to your chosen data source.
2. Use comments (//) to choose the corresponding using statement from lines 70, 72, or 74 of GetDefinitionsSample.cs.
3. Make sure to update the path on line 77 based on whether you are using pathToFeatureService, pathToEnterpriseGeodatabaseConnectionFile, or pathToFileGeodatabase
4. Build and run the CoreHost application.
5. A console will open and list out all feature classes found by their name and alias.
<!-- End -->

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img src="https://esri.github.io/arcgis-pro-sdk/images/ArcGISPro.png"  alt="ArcGIS Pro SDK for Microsoft .NET Framework" height = "20" width = "20" align="top"  >
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
[Home](https://github.com/Esri/arcgis-pro-sdk/wiki) | <a href="https://pro.arcgis.com/en/pro-app/latest/sdk/api-reference" target="_blank">API Reference</a> | [Requirements](https://github.com/Esri/arcgis-pro-sdk/wiki#requirements) | [Download](https://github.com/Esri/arcgis-pro-sdk/wiki#installing-arcgis-pro-sdk-for-net) | <a href="https://github.com/esri/arcgis-pro-sdk-community-samples" target="_blank">Samples</a>