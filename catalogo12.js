/* Catálogo de práctica basado en nombres de conocimiento público, sin extracción de datos privados.
   Los envases son ilustraciones originales, no fotografías oficiales. Las cifras son sintéticas. */
window.CAT12 = (() => {
const s=[
['L’Oréal Paris · Elvive','https://www.lorealparis.com.co/cuidado-del-cabello/elvive/hidra-hialuronico'],
['Cruz Verde · Pantene','https://beta1.cruzverde.com.co/marcas/pantene/'],
['Cruz Verde · Sedal Rizos Definidos','https://beta1.cruzverde.com.co/crema-para-peinar-sedal-rizos-definidos-300ml/COCV_100336.html'],
['Dove Colombia · cuidado capilar','https://www.dove.com/co/cuidado-para-el-cabello/Dove-Champu.html'],
['L’Oréal Paris · Revitalift','https://www.lorealparis.com.co/revitalift/acido-hialuronico/gel-de-limpieza-acido-hialuronico'],
['Cruz Verde · protección solar dermo','https://beta1.cruzverde.com.co/dermocosmeticos/proteccion-solar/'],
['Colgate Colombia · higiene bucal','https://www.colgate.com/es-co/oral-health/brushing-and-flossing/how-important-is-flossing'],
['Cruz Verde · salud oral','https://beta1.cruzverde.com.co/especiales/salud-oral/'],
['Cruz Verde · maquillaje','https://beta1.cruzverde.com.co/especiales/blackdays/belleza/maquillaje/'],
['Nivea Colombia · cuidado corporal','https://www.nivea.com.co/consejos/preguntas-frecuentes/cuidado-corporal-faq'],
['Cruz Verde · desodorantes','https://beta1.cruzverde.com.co/cuidado-personal/higiene-personal/desodorantes/'],
['Cruz Verde · cuidado personal','https://beta1.cruzverde.com.co/cuida-tu-bolsillo/cuidado-personal/'],
['Cruz Verde · bebidas','https://beta1.cruzverde.com.co/alimentos-y-bebidas/bebidas/'],
['Cruz Verde · botiquín','https://beta1.cruzverde.com.co/medicamentos/botiquin-y-primeros-auxilios/'],
['Cruz Verde · vitaminas','https://beta1.cruzverde.com.co/especiales/ventarrondescuen/bienynutri/vitamiymine/vitaminas/'],
['Pantene · tratamientos y peinado (catálogo internacional)','https://pantene.com/es-us/collections/treatments-styling']
];
// brand | familia pública | tipo | forma | color | fuente de familia, no garantía de presentación actual
const raw=[
[
'ISDIN|Fusion Water|Protector facial|tube|#f29f32|5','La Roche-Posay|Anthelios|Protector facial|tube|#e8a343|5','Eucerin|Sun Oil Control|Protector facial|tube|#e5a331|5','CeraVe|Limpiador hidratante|Gel limpiador|pump|#4d9b72|5','Bioderma|Sensibio H2O|Agua micelar|bottle|#de7e9a|5','Eucerin|Hyaluron Filler|Crema facial|jar|#849bc0|5','La Roche-Posay|Effaclar|Gel limpiador|tube|#4d98cc|5','CeraVe|Crema hidratante|Crema facial|jar|#3988b0|5','Avène|Agua termal|Agua termal|spray|#e5b39e|5','ISDIN|Fotoprotector corporal|Protector corporal|bottle|#df8b34|5','Bioderma|Photoderm|Protector facial|tube|#e0a441|5','Cetaphil|Limpiador facial|Gel limpiador|pump|#5caa73|5','La Roche-Posay|Hyalu B5|Sérum|drop|#3475a1|5','Eucerin|Anti-Pigment|Sérum|pump|#877b93|5'
],[
'Maybelline|Lash Sensational|Pestañina|stick|#d88ca5|8','Vogue|Pestañas de Muñeca|Pestañina|stick|#d14367|8','Maybelline|Super Stay Vinyl Ink|Labial|stick|#a63d5b|8','Vogue|Colorissimo|Labial|stick|#bb304a|8','Maybelline|Fit Me|Base|bottle|#cfaa90|8','Vogue|Resist|Base|bottle|#daa87e|8','Vogue|Esmalte|Esmalte|drop|#ad3155|8','Maybelline|Fit Me|Polvo compacto|jar|#c2a68b|8','Vogue|Rubor|Rubor|jar|#e68f91|8','Maybelline|Tattoo Liner|Delineador|stick|#272e32|8','Maybelline|Instant Age Rewind|Corrector|stick|#ba977e|8','Vogue|Delineador|Delineador|stick|#5d454c|8'
],[
'L’Oréal Paris|Revitalift Hialurónico|Gel limpiador|tube|#8f6ea6|4','L’Oréal Paris|Revitalift Hialurónico|Sérum|drop|#9378b3|4','L’Oréal Paris|Revitalift Hialurónico|Crema facial|jar|#936eb4|4','Garnier|SkinActive|Agua micelar|bottle|#e68ba6|4','Nivea|Creme|Crema corporal|jar|#173e91|9','Nivea|Soft|Crema hidratante|jar|#a4c9db|9','Nivea|Milk Nutritiva|Loción corporal|bottle|#30599e|9','Dove|Nutrición esencial|Loción corporal|bottle|#b9a388|9','Nivea Sun|Protección facial|Protector facial|tube|#eaa53b|9','Nivea Sun|Protección corporal|Protector corporal|bottle|#dfa134|9','Garnier|SkinActive|Gel limpiador|tube|#52aa87|4','Nivea|Labello|Bálsamo labial|stick|#3156a0|9'
],[
'L’Oréal Paris|Elvive Hidra Hialurónico|Shampoo|bottle|#9069bb|0','L’Oréal Paris|Elvive Hidra Hialurónico|Acondicionador|tube|#9069bb|0','L’Oréal Paris|Elvive Hidra Hialurónico|Mascarilla|jar|#8b69b7|0','Pantene|Pro-V Restauración|Shampoo|bottle|#c7ab63|1','Pantene|Pro-V Restauración|Acondicionador|tube|#c7ab63|1','Pantene|Pro-V Restauración|Mascarilla|jar|#c7ab63|1','Sedal|Rizos Definidos|Shampoo|bottle|#b44f9b|2','Sedal|Rizos Definidos|Acondicionador|tube|#b44f9b|2','Sedal|Rizos Definidos|Crema para peinar|pump|#b44f9b|2','Dove|Reconstrucción Completa|Shampoo|bottle|#577eaa|3','Dove|Reconstrucción Completa|Acondicionador|tube|#577eaa|3','Dove|Nutrición + Fusión de Óleos|Acondicionador|tube|#c29b55|3','Pantene|Control Caída|Shampoo|bottle|#a6ac65|1','Pantene|Miracle Rescue|Mascarilla|jar|#d3a448|15','L’Oréal Paris|Elvive Hidra Hialurónico|Sérum|pump|#8854b5|0','Sedal|Rizos Definidos|Pack capilar|box|#b0529a|2'
],[
'Colgate|Triple Acción|Pasta dental|tube|#c7253a|7','Colgate|Luminous White|Pasta dental|tube|#e33145|7','Sensodyne|Sensibilidad|Pasta dental|tube|#3d79af|7','Oral-B|Cerdas suaves|Cepillo dental|blister|#4c83c6|7','Colgate|Periogard|Cepillo dental|blister|#c83349|7','Colgate|Periogard sin alcohol|Enjuague bucal|bottle|#559b91|7','Oral-B|Essential Floss|Seda dental|box|#286fb1|6','Colgate|Plax|Enjuague bucal|bottle|#58a9a0|7','Oral-B|Cepillo eléctrico|Cepillo dental|box|#3164aa|7','Colgate|Kids|Pasta dental infantil|tube|#e76d9e|7','Oral-B|Kids|Cepillo infantil|blister|#7ab1d9|7','Colgate|Total|Pasta dental|tube|#d5373c|7'
],[
'Dove|Original|Jabón barra|box|#587fa3|10','Dove|Deeply Nourishing|Gel de ducha|bottle|#79a1b2|10','Dove|Original|Desodorante roll-on|bottle|#5079a4|10','Rexona|Clean Fresh|Desodorante crema|jar|#5b9dbf|10','Nivea|Pearl & Beauty|Desodorante roll-on|bottle|#bd9aba|10','Rexona|Clinical|Desodorante|stick|#4a84a9|10','Dove|Men+Care Dry Invisible|Desodorante|spray|#344b62|10','Nivea Men|Protect & Care|Desodorante|spray|#274a8a|10','Dove|Clinical Tono Uniforme|Desodorante crema|jar|#c6b6af|10','Rexona|Invisible|Desodorante|spray|#6b91a8|10','Nivea|Creme Care|Jabón barra|box|#365aa5|9','Dove|Sensitive|Jabón barra|box|#9abdc6|10'
],[
'Nosotras|Natural Invisible|Toallas femeninas|pack|#e68bb7|11','Nosotras|Protectores diarios|Protector diario|pack|#bf90d1|11','TENA|Mujer Super|Protector adulto|pack|#5ca7bc|11','TENA|Pants|Ropa interior desechable|pack|#60a4bc|11','Nosotras|Nocturna|Toallas femeninas|pack|#9774b7|11','TENA|Slip|Pañal adulto|pack|#60a4bd|11','Nosotras|Tampones|Tampón|box|#e395b6|11','TENA|Men|Protector adulto|pack|#4d8aaf|11','Nosotras|Clásica|Toallas femeninas|pack|#ef8eab|11','TENA|Protectores|Protector adulto|pack|#6bb1c1|11'
],[
'Brisa|Sin gas|Agua|bottle|#609bb8|12','Powerade|Mountain Blast|Bebida|bottle|#3a9ecb|12','Centrum|Advance|Multivitamínico|bottle|#d4a33d|14','Funat|Té Verde Matcha|Té|pack|#6e9f68|12','Brisa|Con gas|Agua|bottle|#7ab0ae|12','Powerade|Frutas|Bebida|bottle|#cd5a63|12','Centrum|Silver|Multivitamínico|bottle|#8393a7|14','Marca de práctica|Mix de frutos secos|Snack|pack|#b89f5d|12','Marca de práctica|Galletas integrales|Snack|pack|#b2966b|12','Marca de práctica|Barra de cereal|Snack|pack|#9cae64|12'
],[
'Curitas|Clásicas|Apósito adhesivo|box|#d78055|13','Fixomull|Transparente|Apósito|box|#5b9cb0|13','Micropore|Cinta quirúrgica|Cinta|box|#c3ab7b|13','Marca de práctica|Gasa estéril|Gasa|pack|#7ab5b8|13','Marca de práctica|Venda elástica|Venda|box|#c0a373|13','Marca de práctica|Algodón|Algodón|pack|#8eaea9|13','Marca de práctica|Guantes|Guantes|box|#799ac5|13','Marca de práctica|Termómetro digital|Termómetro|blister|#78a4b2|13','Curitas|Resistentes al agua|Apósito adhesivo|box|#59abc3|13','Fixomull|Stretch|Apósito|box|#59a7ba|13'
]
];
const group=(k,t)=>{
 if(k===0)return /^Protector/.test(t)?['Prevención solar dermo',t==='Protector facial'?'Protector facial dermo':'Protector corporal dermo','Protección '+(t==='Protector facial'?'facial':'corporal')]:['Cuidado facial dermo',/limpiador|micelar/i.test(t)?'Limpieza facial dermo':/sérum/i.test(t)?'Hidratación / tratamiento facial dermo':'Hidratación facial dermo',t];
 if(k===1)return ['Maquillaje',/pestañina|delineador/i.test(t)?'Cosmético ojos':t==='Labial'?'Cosmético labios':t==='Esmalte'?'Cosmético uñas':'Cosmético rostro',t];
 if(k===2)return [/protector/i.test(t)?'Prevención solar cosmético':/corporal/i.test(t)?'Cremas corporales':'Cuidado facial',/protector/i.test(t)?t:/limpiador|micelar/i.test(t)?'Limpieza':/corporal/i.test(t)?'Hidratación corporal':'Hidratación / tratamiento facial',t];
 if(k===3)return [t==='Crema para peinar'?'Styling':'Cuidado capilar',t==='Mascarilla'||t==='Sérum'?'Tratamiento cuidado capilar':t,t];
 if(k===4)return ['Higiene bucal',/pasta/i.test(t)?'Pastas dentales':/cepillo/i.test(t)?'Cepillos dentales':/enjuague/i.test(t)?'Enjuague bucal':'Hilos y sedas dentales',t];
 if(k===5)return [t.startsWith('Desodorante')?'Desodorantes corporales':'Jabón',t,t];
 if(k===6)return [/adulto|pañal|ropa interior/i.test(t)?'Higiene adulto':'Protección sanitaria femenina',t,t];
 if(k===7)return [t==='Multivitamínico'?'Vitaminas y minerales':/agua|bebida|té/i.test(t)?'Bebidas y aguas':'Alimentos y snacks',t,t];
 return ['Primeros auxilios',t,t];
};
const entries=raw.map((rs,k)=>rs.map((v,j)=>{const [brand,line,type,shape,color,source]=v.split('|'),[macro,sub,level2]=group(k,type);return {brand,line,type,shape,color,source:+source,macro,sub,level2,name:brand+' · '+line+' · '+type,verifiedFamily:brand!=='Marca de práctica'}}));
// Sequences express shopping missions/adjacencies, not medical recommendations.
const routines=[
[
['Dermocosmética facial','CeraVe / La Roche-Posay / ISDIN','Limpiador → hidratante → protector solar','Limpieza e hidratación en su bloque; solares dermo en bloque contiguo. No confundir con protector cosmético.',5,['Gel limpiador','Crema facial','Protector facial']],
['Protección solar dermo','ISDIN / Eucerin / La Roche-Posay','Protector facial frente a corporal','Compara necesidades por zona de aplicación, no por margen únicamente.',5,['Protector facial','Protector corporal']]
],[
['Maquillaje de rostro','Maybelline Fit Me / Vogue','Base → polvo → rubor','Ordena por zonas del rostro y necesidades; la marca puede ser un bloque dentro del segmento.',8,['Base','Polvo compacto','Rubor']],
['Mirada y labios','Maybelline / Vogue','Delineador → pestañina; labial como complemento','Mantén ojos y labios separados, aunque un comprador pueda llevarlos juntos.',8,['Delineador','Pestañina','Labial']]
],[
['Rutina facial cosmética','L’Oréal Revitalift Hialurónico','Limpieza → sérum → hidratación','La limpieza inicia la rutina; agrupa sérums e hidratantes con etiquetas claras. Protección solar cosmética en su propio bloque.',4,['Gel limpiador','Sérum','Crema facial']],
['Rutina corporal','Nivea / Dove','Jabón o gel de ducha → loción corporal','El jabón pertenece a higiene y la loción a piel. Cercanía de categorías, no mezcla.',9,['Loción corporal','Crema corporal']],
['Protección solar cosmética','Nivea Sun','Protector facial → protector corporal según necesidad','Separa cosmético de dermo en la jerarquía; permite señalización común de solares.',9,['Protector facial','Protector corporal']]
],[
['Hidratación capilar','L’Oréal Elvive Hidra Hialurónico','Shampoo → acondicionador → mascarilla según necesidad','Exhibe familias por beneficio dentro de shampoo, acondicionador y tratamientos; señaliza la rutina.',0,['Shampoo','Acondicionador','Mascarilla']],
['Restauración capilar','Pantene Pro-V Restauración','Shampoo → acondicionador → mascarilla','Busca continuidad de la línea; el tratamiento puede tener un frente destacado sin sacar el shampoo de su bloque.',1,['Shampoo','Acondicionador','Mascarilla']],
['Definición de rizos','Sedal Rizos Definidos','Shampoo → acondicionador → crema para peinar','La crema para peinar es styling: relación complementaria, no es acondicionador.',2,['Shampoo','Acondicionador','Crema para peinar']],
['Reconstrucción capilar','Dove Reconstrucción Completa','Shampoo → acondicionador','Evita añadir una mascarilla de otra línea como si fuera la rutina oficial; un tratamiento adicional se evalúa como complementariedad.',3,['Shampoo','Acondicionador']]
],[
['Higiene bucal cotidiana','Colgate / Oral-B','Pasta dental y cepillo → seda dental; enjuague según necesidad','Pasta, cepillo, interdental y enjuague son segmentos distintos. Mide venta cruzada sin obligar a comprar todo.',6,['Pasta dental','Cepillo dental','Seda dental']]
],[
['Aseo corporal','Dove / Nivea / Rexona','Jabón o gel → desodorante','Diferencia higiene, desodorantes y cuidado corporal. Comprador puede elegir una marca distinta en cada etapa.',10,['Jabón barra','Gel de ducha','Desodorante']],
],[
['Protección femenina','Nosotras','Toallas → protectores o tampones según necesidad','Son alternativas/complementos según la ocasión. El bloque se organiza por tipo y formato, no por una secuencia obligatoria.',11,['Toallas femeninas','Protector diario','Tampón']],
['Higiene adulto','TENA','Protector / pañal / ropa interior según necesidad','No tratar todos los productos como complementarios; facilita comparar tipo y tamaño.',11,['Protector adulto','Pañal adulto','Ropa interior desechable']]
],[
['Compra rápida','Brisa / Powerade / snacks','Bebida + snack opcional','Agrupa bebidas y alimentos en bloques; una cabecera puede apoyar conveniencia sin cambiar la clasificación.',12,['Agua','Bebida','Snack']],
['Bienestar','Centrum','Búsqueda de multivitamínico','No es rutina obligatoria ni recomendación de consumo. Evita empujar suplementos por margen; analiza acceso y surtido.',14,['Multivitamínico']]
],[
['Reposición de botiquín','Curitas / Fixomull / Micropore','Apósito, gasa, cinta o venda según necesidad','Organiza por tipo de producto, con acceso rápido; no simula tratamiento ni reemplaza asesoría profesional.',13,['Apósito adhesivo','Gasa','Cinta','Venda']]
]
];
return {sources:s,entries,routines}
})();
