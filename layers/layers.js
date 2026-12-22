var wms_layers = [];


        var lyr_ESRITopo_0 = new ol.layer.Tile({
            'title': 'ESRI Topo',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_TingkatBahayaErosi_1 = new ol.format.GeoJSON();
var features_TingkatBahayaErosi_1 = format_TingkatBahayaErosi_1.readFeatures(json_TingkatBahayaErosi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TingkatBahayaErosi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TingkatBahayaErosi_1.addFeatures(features_TingkatBahayaErosi_1);
var lyr_TingkatBahayaErosi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TingkatBahayaErosi_1, 
                style: style_TingkatBahayaErosi_1,
                popuplayertitle: 'Tingkat Bahaya Erosi',
                interactive: true,
    title: 'Tingkat Bahaya Erosi<br />\
    <img src="styles/legend/TingkatBahayaErosi_1_0.png" /> Sangat Ringan<br />\
    <img src="styles/legend/TingkatBahayaErosi_1_1.png" /> Ringan<br />\
    <img src="styles/legend/TingkatBahayaErosi_1_2.png" /> Sedang<br />\
    <img src="styles/legend/TingkatBahayaErosi_1_3.png" /> Berat<br />\
    <img src="styles/legend/TingkatBahayaErosi_1_4.png" /> Sangat Berat<br />' });

lyr_ESRITopo_0.setVisible(true);lyr_TingkatBahayaErosi_1.setVisible(true);
var layersList = [lyr_ESRITopo_0,lyr_TingkatBahayaErosi_1];
lyr_TingkatBahayaErosi_1.set('fieldAliases', {'DN': 'DN', });
lyr_TingkatBahayaErosi_1.set('fieldImages', {'DN': 'Range', });
lyr_TingkatBahayaErosi_1.set('fieldLabels', {'DN': 'inline label - always visible', });
lyr_TingkatBahayaErosi_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});