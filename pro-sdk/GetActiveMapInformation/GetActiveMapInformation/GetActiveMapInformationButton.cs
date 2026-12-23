using ArcGIS.Core.CIM;
using ArcGIS.Core.Data;
using ArcGIS.Core.Data.UtilityNetwork.Trace;
using ArcGIS.Core.Geometry;
using ArcGIS.Desktop.Catalog;
using ArcGIS.Desktop.Core;
using ArcGIS.Desktop.Editing;
using ArcGIS.Desktop.Extensions;
using ArcGIS.Desktop.Framework;
using ArcGIS.Desktop.Framework.Contracts;
using ArcGIS.Desktop.Framework.Controls;
using ArcGIS.Desktop.Framework.Dialogs;
using ArcGIS.Desktop.Framework.Threading.Tasks;
using ArcGIS.Desktop.Internal.Layouts;
using ArcGIS.Desktop.Internal.Mapping;
using ArcGIS.Desktop.KnowledgeGraph;
using ArcGIS.Desktop.Layouts;
using ArcGIS.Desktop.Mapping;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows;
using MessageBox = ArcGIS.Desktop.Framework.Dialogs.MessageBox;

namespace GetActiveMapInformation
{
	internal class GetActiveMapInformationButton : Button
	{
		protected override async void OnClick()
		{
			await QueuedTask.Run(() =>
			{
				//Get the active MapView first
				var mapView = MapView.Active;
				if (mapView == null)
				{
					MessageBox.Show("No map or scene is currently selected. Must select a map or scene first.");
					return;
				}

				//Get the active Map
				var map = mapView.Map;

				var mapOrScene = "";
				if(!map.IsScene)
				{
					mapOrScene = "map";
				}
				if(map.IsScene)
				{
					mapOrScene = "scene";
				}

				//Get the active Project
				var project = Project.Current;

				var extent = $"xmin: {mapView.Extent.XMin}, ymin: {mapView.Extent.YMin}, xmax: {mapView.Extent.XMax}, ymax: {mapView.Extent.YMax}";

				MessageBox.Show($"Name of active {mapOrScene}: {map.Name}\n" +
								$"Number of maps or scenes in the project: {project.GetItems<MapProjectItem>().Count()}\n" +
								$"Spatial Reference: {map.SpatialReference.Name}\n" +
								$"WKID: {map.SpatialReference.Wkid}\n" +
								$"Number of layer(s): {map.Layers.Count}\n" +
								$"Current extent: {extent}\n");
			});
		}
	}
}
