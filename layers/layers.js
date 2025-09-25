var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            //'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_SATELITGOOGLE_1 = new ol.layer.Tile({
            'title': 'SATELIT GOOGLE',
            //'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}'
            })
        });

        var lyr_CITRAGOOGLE_2 = new ol.layer.Tile({
            'title': 'CITRA GOOGLE',
            //'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_LitologiGeologiESDM1100k_3 = new ol.format.GeoJSON();
var features_LitologiGeologiESDM1100k_3 = format_LitologiGeologiESDM1100k_3.readFeatures(json_LitologiGeologiESDM1100k_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LitologiGeologiESDM1100k_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LitologiGeologiESDM1100k_3.addFeatures(features_LitologiGeologiESDM1100k_3);
var lyr_LitologiGeologiESDM1100k_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LitologiGeologiESDM1100k_3, 
                style: style_LitologiGeologiESDM1100k_3,
                popuplayertitle: "Litologi (Geologi ESDM 1:100k)",
                interactive: true,
    title: 'Litologi (Geologi ESDM 1:100k)<br />\
    <img src="styles/legend/LitologiGeologiESDM1100k_3_0.png" /> Alluvium<br />\
    <img src="styles/legend/LitologiGeologiESDM1100k_3_1.png" /> Alluvium Fans<br />\
    <img src="styles/legend/LitologiGeologiESDM1100k_3_2.png" /> Banten Tuff<br />\
    <img src="styles/legend/LitologiGeologiESDM1100k_3_3.png" /> Beach Ridge Deposit<br />\
    <img src="styles/legend/LitologiGeologiESDM1100k_3_4.png" /> Palu Granite<br />'
        });
var format_KedalamanMukaAirTanahDKI_4 = new ol.format.GeoJSON();
var features_KedalamanMukaAirTanahDKI_4 = format_KedalamanMukaAirTanahDKI_4.readFeatures(json_KedalamanMukaAirTanahDKI_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KedalamanMukaAirTanahDKI_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KedalamanMukaAirTanahDKI_4.addFeatures(features_KedalamanMukaAirTanahDKI_4);
var lyr_KedalamanMukaAirTanahDKI_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KedalamanMukaAirTanahDKI_4, 
                style: style_KedalamanMukaAirTanahDKI_4,
                popuplayertitle: "Kedalaman Muka Air Tanah (DKI)",
                interactive: true,
    title: 'Kedalaman Muka Air Tanah (DKI)<br />\
    <img src="styles/legend/KedalamanMukaAirTanahDKI_4_0.png" /> 0 sampai -1 m<br />\
    <img src="styles/legend/KedalamanMukaAirTanahDKI_4_1.png" /> -1 sampai -3 m<br />\
    <img src="styles/legend/KedalamanMukaAirTanahDKI_4_2.png" /> -3 sampai -5 m<br />\
    <img src="styles/legend/KedalamanMukaAirTanahDKI_4_3.png" /> -5 sampai -7<br />\
    <img src="styles/legend/KedalamanMukaAirTanahDKI_4_4.png" /> -7 sampai -9<br />\
    <img src="styles/legend/KedalamanMukaAirTanahDKI_4_5.png" /> -9 sampai -11<br />'
        });
var format_PetaJenisTanahTanahTinjauKementan1250k_5 = new ol.format.GeoJSON();
var features_PetaJenisTanahTanahTinjauKementan1250k_5 = format_PetaJenisTanahTanahTinjauKementan1250k_5.readFeatures(json_PetaJenisTanahTanahTinjauKementan1250k_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetaJenisTanahTanahTinjauKementan1250k_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetaJenisTanahTanahTinjauKementan1250k_5.addFeatures(features_PetaJenisTanahTanahTinjauKementan1250k_5);
var lyr_PetaJenisTanahTanahTinjauKementan1250k_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetaJenisTanahTanahTinjauKementan1250k_5, 
                style: style_PetaJenisTanahTanahTinjauKementan1250k_5,
                popuplayertitle: "Peta Jenis Tanah (Tanah Tinjau Kementan 1:250k)",
                interactive: true,
    title: 'Peta Jenis Tanah (Tanah Tinjau Kementan 1:250k)<br />\
    <img src="styles/legend/PetaJenisTanahTanahTinjauKementan1250k_5_0.png" /> Volkanik (B)<br />\
    <img src="styles/legend/PetaJenisTanahTanahTinjauKementan1250k_5_1.png" /> Aluvium (C)<br />'
        });
var format_DATASAMPEL10TITIKUSULAN_6 = new ol.format.GeoJSON();
var features_DATASAMPEL10TITIKUSULAN_6 = format_DATASAMPEL10TITIKUSULAN_6.readFeatures(json_DATASAMPEL10TITIKUSULAN_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DATASAMPEL10TITIKUSULAN_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DATASAMPEL10TITIKUSULAN_6.addFeatures(features_DATASAMPEL10TITIKUSULAN_6);
var lyr_DATASAMPEL10TITIKUSULAN_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DATASAMPEL10TITIKUSULAN_6, 
                style: style_DATASAMPEL10TITIKUSULAN_6,
                popuplayertitle: "DATA SAMPEL (10 TITIK USULAN)",
                interactive: true,
    title: 'DATA SAMPEL (10 TITIK USULAN)<br />\
    <img src="styles/legend/DATASAMPEL10TITIKUSULAN_6_0.png" /> Aluvium ( C) - Aluvial (Qa)<br />\
    <img src="styles/legend/DATASAMPEL10TITIKUSULAN_6_1.png" /> Aluvium ( C) - Kipas Aluvium (Qav3)<br />\
    <img src="styles/legend/DATASAMPEL10TITIKUSULAN_6_2.png" /> Sedimen - Endapan Dataran Banjir (Qaf)<br />\
    <img src="styles/legend/DATASAMPEL10TITIKUSULAN_6_3.png" /> Volkanik ( B) - Aluvial (Qa)<br />\
    <img src="styles/legend/DATASAMPEL10TITIKUSULAN_6_4.png" /> Volkanik ( B) - Kipas Aluvium (Qav3)<br />'
        });
var format_DATASAMPELSELURUHTITIK_7 = new ol.format.GeoJSON();
var features_DATASAMPELSELURUHTITIK_7 = format_DATASAMPELSELURUHTITIK_7.readFeatures(json_DATASAMPELSELURUHTITIK_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DATASAMPELSELURUHTITIK_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DATASAMPELSELURUHTITIK_7.addFeatures(features_DATASAMPELSELURUHTITIK_7);
var lyr_DATASAMPELSELURUHTITIK_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DATASAMPELSELURUHTITIK_7, 
                style: style_DATASAMPELSELURUHTITIK_7,
                popuplayertitle: "DATA SAMPEL (SELURUH TITIK)",
                interactive: true,
    title: 'DATA SAMPEL (SELURUH TITIK)<br />\
    <img src="styles/legend/DATASAMPELSELURUHTITIK_7_0.png" /> Aluvium ( C) - Aluvial (Qa)<br />\
    <img src="styles/legend/DATASAMPELSELURUHTITIK_7_1.png" /> Aluvium ( C) - Kipas Aluvium (Qav3)<br />\
    <img src="styles/legend/DATASAMPELSELURUHTITIK_7_2.png" /> Sedimen - Endapan Dataran Banjir (Qaf)<br />\
    <img src="styles/legend/DATASAMPELSELURUHTITIK_7_3.png" /> Volkanik ( B) - Aluvial (Qa)<br />\
    <img src="styles/legend/DATASAMPELSELURUHTITIK_7_4.png" /> Volkanik ( B) - Kipas Aluvium (Qav3)<br />'
        });

lyr_OpenStreetMap_0.setVisible(true);lyr_SATELITGOOGLE_1.setVisible(true);lyr_CITRAGOOGLE_2.setVisible(true);lyr_LitologiGeologiESDM1100k_3.setVisible(false);lyr_KedalamanMukaAirTanahDKI_4.setVisible(false);lyr_PetaJenisTanahTanahTinjauKementan1250k_5.setVisible(true);lyr_DATASAMPEL10TITIKUSULAN_6.setVisible(true);lyr_DATASAMPELSELURUHTITIK_7.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_SATELITGOOGLE_1,lyr_CITRAGOOGLE_2,lyr_LitologiGeologiESDM1100k_3,lyr_KedalamanMukaAirTanahDKI_4,lyr_PetaJenisTanahTanahTinjauKementan1250k_5,lyr_DATASAMPEL10TITIKUSULAN_6,lyr_DATASAMPELSELURUHTITIK_7];
lyr_LitologiGeologiESDM1100k_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SIMOBJ': 'Kode Formasi', 'NAMOBJ': 'Fomrasi (Eng)', 'UMUROBJ': 'Umur', 'REMARK': 'Formasi', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_KedalamanMukaAirTanahDKI_4.set('fieldAliases', {'Object_ID': 'Object_ID', 'Shape_Leng': 'Shape_Leng', 'elevation': 'elevation', });
lyr_PetaJenisTanahTanahTinjauKementan1250k_5.set('fieldAliases', {'SPT': 'SPT', 'BHN_INDUK': 'BHN_INDUK', 'SUB_LFORM': 'SUB_LFORM', 'RELIEF': 'RELIEF', 'SPT_2': 'SPT_2', 'Klas_Tot': 'Klas_Tot', 'HSG': 'HSG', });
lyr_DATASAMPEL10TITIKUSULAN_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ID_RUMAH_P': 'ID_RUMAH_P', 'Wilayah': 'Wilayah', 'Lokasi_Pom': 'Lokasi Pompa', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Alamat': 'Alamat', 'Bidang': 'Bidang', 'y': 'bujur', 'X': 'lintang', 'BHN_INDUK': 'Bahan Induk', 'HSG': 'HSG', 'SIMOBJ': 'kode Formasi Geologi', 'REMARK': 'Formasi Geologi', 'join': 'Tipologi', 'usulan': 'Usulan', 'rute': 'Rute Gmaps', });
lyr_DATASAMPELSELURUHTITIK_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ID_RUMAH_P': 'ID_RUMAH_P', 'Wilayah': 'Wilayah', 'Lokasi_Pom': 'Lokasi Pompa', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Alamat': 'Alamat', 'Bidang': 'Bidang', 'y': 'bujur', 'X': 'lintang', 'BHN_INDUK': 'Bahan Induk', 'HSG': 'HSG', 'SIMOBJ': 'kode Formasi Geologi', 'REMARK': 'Formasi Geologi', 'join': 'Tipologi', 'usulan': 'Usulan', 'rute': 'Rute Gmaps', });
lyr_LitologiGeologiESDM1100k_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'SIMOBJ': 'TextEdit', 'NAMOBJ': 'TextEdit', 'UMUROBJ': 'TextEdit', 'REMARK': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_KedalamanMukaAirTanahDKI_4.set('fieldImages', {'Object_ID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'elevation': 'Range', });
lyr_PetaJenisTanahTanahTinjauKementan1250k_5.set('fieldImages', {'SPT': 'TextEdit', 'BHN_INDUK': 'TextEdit', 'SUB_LFORM': 'TextEdit', 'RELIEF': 'TextEdit', 'SPT_2': 'TextEdit', 'Klas_Tot': 'TextEdit', 'HSG': 'TextEdit', });
lyr_DATASAMPEL10TITIKUSULAN_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'ID_RUMAH_P': 'TextEdit', 'Wilayah': 'TextEdit', 'Lokasi_Pom': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'Alamat': 'TextEdit', 'Bidang': 'TextEdit', 'y': 'TextEdit', 'X': 'TextEdit', 'BHN_INDUK': 'TextEdit', 'HSG': 'TextEdit', 'SIMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'join': 'TextEdit', 'usulan': 'TextEdit', 'rute': 'TextEdit', });
lyr_DATASAMPELSELURUHTITIK_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'ID_RUMAH_P': 'TextEdit', 'Wilayah': 'TextEdit', 'Lokasi_Pom': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'Alamat': 'TextEdit', 'Bidang': 'TextEdit', 'y': 'TextEdit', 'X': 'TextEdit', 'BHN_INDUK': 'TextEdit', 'HSG': 'TextEdit', 'SIMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'join': 'TextEdit', 'usulan': 'TextEdit', 'rute': 'TextEdit', });
lyr_LitologiGeologiESDM1100k_3.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'SIMOBJ': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'UMUROBJ': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_KedalamanMukaAirTanahDKI_4.set('fieldLabels', {'Object_ID': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'elevation': 'inline label - always visible', });
lyr_PetaJenisTanahTanahTinjauKementan1250k_5.set('fieldLabels', {'SPT': 'inline label - always visible', 'BHN_INDUK': 'inline label - always visible', 'SUB_LFORM': 'inline label - always visible', 'RELIEF': 'inline label - always visible', 'SPT_2': 'inline label - always visible', 'Klas_Tot': 'inline label - always visible', 'HSG': 'inline label - always visible', });
lyr_DATASAMPEL10TITIKUSULAN_6.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'ID_RUMAH_P': 'inline label - always visible', 'Wilayah': 'inline label - always visible', 'Lokasi_Pom': 'inline label - always visible', 'Kecamatan': 'inline label - always visible', 'Kelurahan': 'inline label - always visible', 'Alamat': 'inline label - always visible', 'Bidang': 'inline label - always visible', 'y': 'inline label - always visible', 'X': 'inline label - always visible', 'BHN_INDUK': 'inline label - always visible', 'HSG': 'inline label - always visible', 'SIMOBJ': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'join': 'inline label - always visible', 'usulan': 'inline label - always visible', 'rute': 'inline label - always visible', });
lyr_DATASAMPELSELURUHTITIK_7.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'ID_RUMAH_P': 'inline label - always visible', 'Wilayah': 'inline label - always visible', 'Lokasi_Pom': 'inline label - always visible', 'Kecamatan': 'inline label - always visible', 'Kelurahan': 'inline label - always visible', 'Alamat': 'inline label - always visible', 'Bidang': 'inline label - always visible', 'y': 'inline label - always visible', 'X': 'inline label - always visible', 'BHN_INDUK': 'inline label - always visible', 'HSG': 'inline label - always visible', 'SIMOBJ': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'join': 'inline label - always visible', 'usulan': 'inline label - always visible', 'rute': 'inline label - always visible', });
lyr_DATASAMPELSELURUHTITIK_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});