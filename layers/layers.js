var wms_layers = [];


        var lyr_EsriGraylight_0 = new ol.layer.Tile({
            'title': 'Esri Gray (light)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_India_Sri_Lanka_1 = new ol.format.GeoJSON();
var features_India_Sri_Lanka_1 = format_India_Sri_Lanka_1.readFeatures(json_India_Sri_Lanka_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_India_Sri_Lanka_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_India_Sri_Lanka_1.addFeatures(features_India_Sri_Lanka_1);
var lyr_India_Sri_Lanka_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_India_Sri_Lanka_1, 
                style: style_India_Sri_Lanka_1,
                popuplayertitle: 'India_Sri_Lanka',
                interactive: true,
                title: '<img src="styles/legend/India_Sri_Lanka_1.png" /> India_Sri_Lanka'
            });
var format_river_basins_2 = new ol.format.GeoJSON();
var features_river_basins_2 = format_river_basins_2.readFeatures(json_river_basins_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_river_basins_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_river_basins_2.addFeatures(features_river_basins_2);
var lyr_river_basins_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_river_basins_2, 
                style: style_river_basins_2,
                popuplayertitle: 'river_basins',
                interactive: true,
    title: 'river_basins<br />\
    <img src="styles/legend/river_basins_2_0.png" /> Aral Drainage<br />\
    <img src="styles/legend/river_basins_2_1.png" /> Brahmaputra<br />\
    <img src="styles/legend/river_basins_2_2.png" /> Ganges<br />\
    <img src="styles/legend/river_basins_2_3.png" /> Godavari<br />\
    <img src="styles/legend/river_basins_2_4.png" /> Indus<br />\
    <img src="styles/legend/river_basins_2_5.png" /> Irrawaddy<br />\
    <img src="styles/legend/river_basins_2_6.png" /> Krishna<br />\
    <img src="styles/legend/river_basins_2_7.png" /> Mahanadi River<br />\
    <img src="styles/legend/river_basins_2_8.png" /> Narmada<br />\
    <img src="styles/legend/river_basins_2_9.png" /> Salween<br />\
    <img src="styles/legend/river_basins_2_10.png" /> Tarim<br />\
    <img src="styles/legend/river_basins_2_11.png" /> <br />' });
var format_Major_Rivers_India_3 = new ol.format.GeoJSON();
var features_Major_Rivers_India_3 = format_Major_Rivers_India_3.readFeatures(json_Major_Rivers_India_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Major_Rivers_India_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Major_Rivers_India_3.addFeatures(features_Major_Rivers_India_3);
var lyr_Major_Rivers_India_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Major_Rivers_India_3, 
                style: style_Major_Rivers_India_3,
                popuplayertitle: 'Major_Rivers_India',
                interactive: true,
                title: '<img src="styles/legend/Major_Rivers_India_3.png" /> Major_Rivers_India'
            });

lyr_EsriGraylight_0.setVisible(true);lyr_India_Sri_Lanka_1.setVisible(true);lyr_river_basins_2.setVisible(true);lyr_Major_Rivers_India_3.setVisible(true);
var layersList = [lyr_EsriGraylight_0,lyr_India_Sri_Lanka_1,lyr_river_basins_2,lyr_Major_Rivers_India_3];
lyr_India_Sri_Lanka_1.set('fieldAliases', {'fid': 'fid', 'HYBAS_ID': 'HYBAS_ID', 'NEXT_DOWN': 'NEXT_DOWN', 'NEXT_SINK': 'NEXT_SINK', 'MAIN_BAS': 'MAIN_BAS', 'DIST_SINK': 'DIST_SINK', 'DIST_MAIN': 'DIST_MAIN', 'SUB_AREA': 'SUB_AREA', 'UP_AREA': 'UP_AREA', 'PFAF_ID': 'PFAF_ID', 'ENDO': 'ENDO', 'COAST': 'COAST', 'ORDER': 'ORDER', 'SORT': 'SORT', });
lyr_river_basins_2.set('fieldAliases', {'DRAINAGE': 'DRAINAGE', 'class': 'class', 'DRAINAGE2': 'DRAINAGE2', });
lyr_Major_Rivers_India_3.set('fieldAliases', {'NAME': 'NAME', 'SYSTEM': 'SYSTEM', 'MILES': 'MILES', 'KILOMETERS': 'KILOMETERS', });
lyr_India_Sri_Lanka_1.set('fieldImages', {'fid': 'TextEdit', 'HYBAS_ID': 'TextEdit', 'NEXT_DOWN': 'TextEdit', 'NEXT_SINK': 'TextEdit', 'MAIN_BAS': 'TextEdit', 'DIST_SINK': 'TextEdit', 'DIST_MAIN': 'TextEdit', 'SUB_AREA': 'TextEdit', 'UP_AREA': 'TextEdit', 'PFAF_ID': 'Range', 'ENDO': 'Range', 'COAST': 'Range', 'ORDER': 'Range', 'SORT': 'TextEdit', });
lyr_river_basins_2.set('fieldImages', {'DRAINAGE': 'TextEdit', 'class': 'TextEdit', 'DRAINAGE2': 'TextEdit', });
lyr_Major_Rivers_India_3.set('fieldImages', {'NAME': 'TextEdit', 'SYSTEM': 'TextEdit', 'MILES': 'TextEdit', 'KILOMETERS': 'TextEdit', });
lyr_India_Sri_Lanka_1.set('fieldLabels', {'fid': 'no label', 'HYBAS_ID': 'no label', 'NEXT_DOWN': 'no label', 'NEXT_SINK': 'no label', 'MAIN_BAS': 'no label', 'DIST_SINK': 'no label', 'DIST_MAIN': 'no label', 'SUB_AREA': 'no label', 'UP_AREA': 'no label', 'PFAF_ID': 'no label', 'ENDO': 'no label', 'COAST': 'no label', 'ORDER': 'no label', 'SORT': 'no label', });
lyr_river_basins_2.set('fieldLabels', {'DRAINAGE': 'no label', 'class': 'no label', 'DRAINAGE2': 'no label', });
lyr_Major_Rivers_India_3.set('fieldLabels', {'NAME': 'no label', 'SYSTEM': 'no label', 'MILES': 'no label', 'KILOMETERS': 'no label', });
lyr_Major_Rivers_India_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});