var wms_layers = [];


        var lyr_F4Map2D_0 = new ol.layer.Tile({
            'title': 'F4 Map - 2D',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile1.f4map.com/tiles/f4_2d/{z}/{x}/{y}.png'
            })
        });
var format_Parcellaci_1 = new ol.format.GeoJSON();
var features_Parcellaci_1 = format_Parcellaci_1.readFeatures(json_Parcellaci_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parcellaci_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parcellaci_1.addFeatures(features_Parcellaci_1);
var lyr_Parcellaci_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parcellaci_1, 
                style: style_Parcellaci_1,
                popuplayertitle: 'Parcel·lació',
                interactive: false,
                title: '<img src="styles/legend/Parcellaci_1.png" /> Parcel·lació'
            });
var format_EmpresespolgondEntrevies_2 = new ol.format.GeoJSON();
var features_EmpresespolgondEntrevies_2 = format_EmpresespolgondEntrevies_2.readFeatures(json_EmpresespolgondEntrevies_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EmpresespolgondEntrevies_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EmpresespolgondEntrevies_2.addFeatures(features_EmpresespolgondEntrevies_2);
var lyr_EmpresespolgondEntrevies_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EmpresespolgondEntrevies_2, 
                style: style_EmpresespolgondEntrevies_2,
                popuplayertitle: 'Empreses polígon d\'Entrevies',
                interactive: true,
                title: '<img src="styles/legend/EmpresespolgondEntrevies_2.png" /> Empreses polígon d\'Entrevies'
            });

lyr_F4Map2D_0.setVisible(true);lyr_Parcellaci_1.setVisible(true);lyr_EmpresespolgondEntrevies_2.setVisible(true);
var layersList = [lyr_F4Map2D_0,lyr_Parcellaci_1,lyr_EmpresespolgondEntrevies_2];
lyr_Parcellaci_1.set('fieldAliases', {'gml_id': 'gml_id', 'areaValue': 'areaValue', 'areaValue_uom': 'areaValue_uom', 'beginLifespanVersion': 'beginLifespanVersion', 'endLifespanVersion': 'endLifespanVersion', 'localId': 'localId', 'namespace': 'namespace', 'label': 'label', 'nationalCadastralReference': 'nationalCadastralReference', 'pos': 'pos', });
lyr_EmpresespolgondEntrevies_2.set('fieldAliases', {'id': 'id', 'Sector': 'Sector', '._NOM SABI': '._NOM SABI', '._NOM COMERCIAL': '._NOM COMERCIAL', '._NIF': '._NIF', '._IAE': '._IAE', '._ADREÇA': '._ADREÇA', '._TELÈFON': '._TELÈFON', '._TREBALLADORS': '._TREBALLADORS', '._INGRESSOS EXPLOTACIÓ €': '._INGRESSOS EXPLOTACIÓ €', '._GEOLOCALITZACIÓ': '._GEOLOCALITZACIÓ', '._WEB': '._WEB', });
lyr_Parcellaci_1.set('fieldImages', {'gml_id': 'TextEdit', 'areaValue': 'Range', 'areaValue_uom': 'TextEdit', 'beginLifespanVersion': 'TextEdit', 'endLifespanVersion': 'TextEdit', 'localId': 'TextEdit', 'namespace': 'TextEdit', 'label': 'TextEdit', 'nationalCadastralReference': 'TextEdit', 'pos': 'TextEdit', });
lyr_EmpresespolgondEntrevies_2.set('fieldImages', {'id': 'TextEdit', 'Sector': '', '._NOM SABI': 'TextEdit', '._NOM COMERCIAL': 'TextEdit', '._NIF': 'TextEdit', '._IAE': 'TextEdit', '._ADREÇA': 'TextEdit', '._TELÈFON': 'TextEdit', '._TREBALLADORS': 'TextEdit', '._INGRESSOS EXPLOTACIÓ €': 'TextEdit', '._GEOLOCALITZACIÓ': 'TextEdit', '._WEB': 'TextEdit', });
lyr_Parcellaci_1.set('fieldLabels', {'gml_id': 'no label', 'areaValue': 'no label', 'areaValue_uom': 'no label', 'beginLifespanVersion': 'no label', 'endLifespanVersion': 'no label', 'localId': 'no label', 'namespace': 'no label', 'label': 'no label', 'nationalCadastralReference': 'no label', 'pos': 'no label', });
lyr_EmpresespolgondEntrevies_2.set('fieldLabels', {'id': 'no label', 'Sector': 'inline label - visible with data', '._NOM SABI': 'inline label - visible with data', '._NOM COMERCIAL': 'inline label - visible with data', '._NIF': 'inline label - visible with data', '._IAE': 'inline label - visible with data', '._ADREÇA': 'inline label - visible with data', '._TELÈFON': 'inline label - visible with data', '._TREBALLADORS': 'inline label - visible with data', '._INGRESSOS EXPLOTACIÓ €': 'inline label - visible with data', '._GEOLOCALITZACIÓ': 'inline label - visible with data', '._WEB': 'inline label - visible with data', });
lyr_EmpresespolgondEntrevies_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});