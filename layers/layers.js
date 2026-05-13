var wms_layers = [];


        var lyr_Googlesatelit_0 = new ol.layer.Tile({
            'title': 'Google satelit',
            'opacity': 0.500000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_belapodlagaclip_1 = new ol.format.GeoJSON();
var features_belapodlagaclip_1 = format_belapodlagaclip_1.readFeatures(json_belapodlagaclip_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_belapodlagaclip_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_belapodlagaclip_1.addFeatures(features_belapodlagaclip_1);
var lyr_belapodlagaclip_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_belapodlagaclip_1, 
                style: style_belapodlagaclip_1,
                popuplayertitle: 'bela podlaga clip',
                interactive: false,
                title: '<img src="styles/legend/belapodlagaclip_1.png" /> bela podlaga clip'
            });
var format_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2 = new ol.format.GeoJSON();
var features_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2 = format_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2.readFeatures(json_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2.addFeatures(features_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2);
var lyr_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2, 
                style: style_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2,
                popuplayertitle: 'KGI_071_GJI_CESTE_linije_20260314 — CESTE_LINIJE_OB',
                interactive: false,
                title: '<img src="styles/legend/KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2.png" /> KGI_071_GJI_CESTE_linije_20260314 — CESTE_LINIJE_OB'
            });
var format_vkategorizacijo_3 = new ol.format.GeoJSON();
var features_vkategorizacijo_3 = format_vkategorizacijo_3.readFeatures(json_vkategorizacijo_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vkategorizacijo_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vkategorizacijo_3.addFeatures(features_vkategorizacijo_3);
var lyr_vkategorizacijo_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vkategorizacijo_3, 
                style: style_vkategorizacijo_3,
                popuplayertitle: 'v kategorizacijo',
                interactive: true,
                title: '<img src="styles/legend/vkategorizacijo_3.png" /> v kategorizacijo'
            });
var format_dekategorizacija_4 = new ol.format.GeoJSON();
var features_dekategorizacija_4 = format_dekategorizacija_4.readFeatures(json_dekategorizacija_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dekategorizacija_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dekategorizacija_4.addFeatures(features_dekategorizacija_4);
var lyr_dekategorizacija_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_dekategorizacija_4, 
                style: style_dekategorizacija_4,
                popuplayertitle: 'dekategorizacija',
                interactive: true,
                title: '<img src="styles/legend/dekategorizacija_4.png" /> dekategorizacija'
            });
var format_ostalo_kategorizacija_5 = new ol.format.GeoJSON();
var features_ostalo_kategorizacija_5 = format_ostalo_kategorizacija_5.readFeatures(json_ostalo_kategorizacija_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ostalo_kategorizacija_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ostalo_kategorizacija_5.addFeatures(features_ostalo_kategorizacija_5);
var lyr_ostalo_kategorizacija_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ostalo_kategorizacija_5, 
                style: style_ostalo_kategorizacija_5,
                popuplayertitle: 'ostalo_kategorizacija',
                interactive: true,
                title: '<img src="styles/legend/ostalo_kategorizacija_5.png" /> ostalo_kategorizacija'
            });
var group_orto = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'orto'});

lyr_Googlesatelit_0.setVisible(true);lyr_belapodlagaclip_1.setVisible(true);lyr_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2.setVisible(true);lyr_vkategorizacijo_3.setVisible(true);lyr_dekategorizacija_4.setVisible(true);lyr_ostalo_kategorizacija_5.setVisible(true);
var layersList = [lyr_Googlesatelit_0,lyr_belapodlagaclip_1,lyr_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2,lyr_vkategorizacijo_3,lyr_dekategorizacija_4,lyr_ostalo_kategorizacija_5];
lyr_belapodlagaclip_1.set('fieldAliases', {'id': 'id', });
lyr_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2.set('fieldAliases', {'fid': 'fid', 'FEATUREID': 'FEATUREID', 'EID_LINIJA': 'EID_LINIJA', 'ID_UPRAVLJAVCA': 'ID_UPRAVLJAVCA', 'GJI_TEMATIKA_ID': 'GJI_TEMATIKA_ID', 'GJI_VRSTA_OBJEKTA_ID': 'GJI_VRSTA_OBJEKTA_ID', 'CC_KLASIFIKACIJA': 'CC_KLASIFIKACIJA', 'GJI_VRSTA_TOPOLOGIJE_ID': 'GJI_VRSTA_TOPOLOGIJE_ID', 'NATANCNOST_DOL_POLOZAJA_ID': 'NATANCNOST_DOL_POLOZAJA_ID', 'NATANCNOST_DOLOCITVE_VISINE_ID': 'NATANCNOST_DOLOCITVE_VISINE_ID', 'GJI_VIR_ID': 'GJI_VIR_ID', 'DATUM_VIRA': 'DATUM_VIRA', 'GJI_ID': 'GJI_ID', 'ZUNANJA_TLORISNA_DIMENZIJA': 'ZUNANJA_TLORISNA_DIMENZIJA', 'ZUNANJA_VERTIKALNA_DIMENZIJA': 'ZUNANJA_VERTIKALNA_DIMENZIJA', 'GJI_OPUSCENOST_ID': 'GJI_OPUSCENOST_ID', 'LETO_IZGRADNJE': 'LETO_IZGRADNJE', 'DATUM_H_ID': 'DATUM_H_ID', 'GJI_ATR1_ID': 'GJI_ATR1_ID', 'GJI_ATR2_ID': 'GJI_ATR2_ID', 'GJI_ATR3_ID': 'GJI_ATR3_ID', 'GJI_ATR4_ID': 'GJI_ATR4_ID', 'GJI_ATR5_ID': 'GJI_ATR5_ID', 'OPIS': 'OPIS', 'DATUM_SYS': 'DATUM_SYS', 'RPE_OBCINE_SIFRA': 'RPE_OBCINE_SIFRA', });
lyr_vkategorizacijo_3.set('fieldAliases', {'id': 'id', 'opis': 'opis', });
lyr_dekategorizacija_4.set('fieldAliases', {'id': 'id', 'opis': 'opis', });
lyr_ostalo_kategorizacija_5.set('fieldAliases', {'id': 'id', 'opis': 'opis', });
lyr_belapodlagaclip_1.set('fieldImages', {'id': 'TextEdit', });
lyr_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2.set('fieldImages', {'fid': 'TextEdit', 'FEATUREID': 'TextEdit', 'EID_LINIJA': 'TextEdit', 'ID_UPRAVLJAVCA': 'TextEdit', 'GJI_TEMATIKA_ID': 'TextEdit', 'GJI_VRSTA_OBJEKTA_ID': 'TextEdit', 'CC_KLASIFIKACIJA': 'TextEdit', 'GJI_VRSTA_TOPOLOGIJE_ID': 'TextEdit', 'NATANCNOST_DOL_POLOZAJA_ID': 'TextEdit', 'NATANCNOST_DOLOCITVE_VISINE_ID': 'TextEdit', 'GJI_VIR_ID': 'TextEdit', 'DATUM_VIRA': 'TextEdit', 'GJI_ID': 'TextEdit', 'ZUNANJA_TLORISNA_DIMENZIJA': 'TextEdit', 'ZUNANJA_VERTIKALNA_DIMENZIJA': 'TextEdit', 'GJI_OPUSCENOST_ID': 'TextEdit', 'LETO_IZGRADNJE': 'TextEdit', 'DATUM_H_ID': 'TextEdit', 'GJI_ATR1_ID': 'TextEdit', 'GJI_ATR2_ID': 'TextEdit', 'GJI_ATR3_ID': 'TextEdit', 'GJI_ATR4_ID': 'TextEdit', 'GJI_ATR5_ID': 'TextEdit', 'OPIS': 'TextEdit', 'DATUM_SYS': 'TextEdit', 'RPE_OBCINE_SIFRA': 'TextEdit', });
lyr_vkategorizacijo_3.set('fieldImages', {'id': 'TextEdit', 'opis': 'TextEdit', });
lyr_dekategorizacija_4.set('fieldImages', {'id': 'TextEdit', 'opis': 'TextEdit', });
lyr_ostalo_kategorizacija_5.set('fieldImages', {'id': 'TextEdit', 'opis': 'TextEdit', });
lyr_belapodlagaclip_1.set('fieldLabels', {'id': 'no label', });
lyr_KGI_071_GJI_CESTE_linije_20260314CESTE_LINIJE_OB_2.set('fieldLabels', {'fid': 'hidden field', 'FEATUREID': 'hidden field', 'EID_LINIJA': 'hidden field', 'ID_UPRAVLJAVCA': 'hidden field', 'GJI_TEMATIKA_ID': 'hidden field', 'GJI_VRSTA_OBJEKTA_ID': 'hidden field', 'CC_KLASIFIKACIJA': 'hidden field', 'GJI_VRSTA_TOPOLOGIJE_ID': 'hidden field', 'NATANCNOST_DOL_POLOZAJA_ID': 'hidden field', 'NATANCNOST_DOLOCITVE_VISINE_ID': 'hidden field', 'GJI_VIR_ID': 'hidden field', 'DATUM_VIRA': 'hidden field', 'GJI_ID': 'hidden field', 'ZUNANJA_TLORISNA_DIMENZIJA': 'hidden field', 'ZUNANJA_VERTIKALNA_DIMENZIJA': 'hidden field', 'GJI_OPUSCENOST_ID': 'hidden field', 'LETO_IZGRADNJE': 'hidden field', 'DATUM_H_ID': 'hidden field', 'GJI_ATR1_ID': 'hidden field', 'GJI_ATR2_ID': 'hidden field', 'GJI_ATR3_ID': 'hidden field', 'GJI_ATR4_ID': 'no label', 'GJI_ATR5_ID': 'hidden field', 'OPIS': 'inline label - always visible', 'DATUM_SYS': 'hidden field', 'RPE_OBCINE_SIFRA': 'hidden field', });
lyr_vkategorizacijo_3.set('fieldLabels', {'id': 'inline label - always visible', 'opis': 'inline label - always visible', });
lyr_dekategorizacija_4.set('fieldLabels', {'id': 'inline label - always visible', 'opis': 'inline label - always visible', });
lyr_ostalo_kategorizacija_5.set('fieldLabels', {'id': 'no label', 'opis': 'no label', });
lyr_ostalo_kategorizacija_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});