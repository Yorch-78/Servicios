const $=id=>document.getElementById(id);
const KEYS={services:'as_pwa_services',tables:'as_pwa_tables',personal:'as_pwa_personal',payrollClose:'as_pwa_payroll_close'};
const SALARY_CATEGORY_EQUIVALENCES={"VIGILANTE DIA":"VIGIL. DIA","PEON VIARIA DIA":"PEON VIARIA D.","PEON ESP. MOTO.":"PEON ESP. MOTOCARRO","PEON ESP. ALCANT.":"PE. ESP. ALCANT.","VIGILANTE NOCHE":"VIGIL. NOCHE","PEON LAVADERO DIA":"PEON LAVADOR DIA","PEON VIARIA NOCHE":"PEON VIARIA N.","COND. VIARIA DIA":"COND. VIARIA D.","PEON LAVADERO NOCHE":"PEON LAVADOR NOCHE"};
const CATEGORIES=["VIGILANTE DIA","PEON VIARIA DIA","PEON ESP. MOTO.","OPER. COND. 2ª V. D.","PEON DOM. DIA","PEON ESP. ALCANT.","ENC. BRI. DOM. DIA","OPER. COND. 2ª D. D.","OPER. COND. 1ª V. D.","OPER. COND. 1ª V. D. (7/2)","VIGILANTE NOCHE","PEON LAVADERO DIA","PEON VIARIA NOCHE","ENC. PEON ALCANT.","PEON ESP. VIARIA NOCHE","COND. VIARIA DIA","PEON LAVADERO NOCHE","COND. M. ALCANT.","PEON DOM. NOCHE ®","OPER. COND. 2ª DOM. N. ®","COND. VIARIA NOCHE","ENC. BRI. DOM. NOCHE®","COND. DOM. DIA","COND. DOM. SELE.","COND. MER. NOCHE","COND. DOM. NOCHE ®","C. LAT. DOM. NOCHE ®","PEON VIARIA (7/2)","PEON ESP. VIARIA (7/2)","OPER. COND. VIARIA (7/2)","COND. VIARIA (7/2)","PEON DOMI.","ENC. BRI. DOM.","OPER. COND. 2ª  DOM.","COND. DOMICILIARIA","COND. DOMICILIARIA","PEON ESP. ALCANT.","ENC. PELOTON ALCANT.","COND. MAQUINISTA ALCANT."];
const DIFFERENCE_SERVICES=[
 ["S01","PEON VIARIA DIA"],["S02","PEON ESP. MOTO."],["S03","OPER. COND. 2ª V. D."],["S04","PEON DOM. DIA"],
 ["S05","PEON ESP. ALCANT."],["S06","ENC. BRI. DOM. DIA"],["S07","OPER. COND. 2ª D. D."],["S08","OPER. COND. 1ª"],
 ["S09","OPER. COND. 2ª"],["S10","VIGILANTE NOCHE"],["S11","PEON LAVADERO DIA"],["S12","PEON VIARIA NOCHE"],
 ["S13","ENC. PEON ALCANT."],["S14","PEON ESP. VIARIA NOCHE"],["S15","COND. VIARIA DIA"],["S16","PEON LAVADERO NOCHE"],
 ["S17","COND. M. ALCANT."],["S18","PEON DOM. NOCHE ®"],["S19","OPER. COND. 2ª DOM. N. ®"],["S20","COND. VIARIA NOCHE"],
 ["S21","ENC. BRI. DOM. NOCHE®"],["S22","COND. DOM. DIA"],["S23","COND. DOM. SELE."],["S24","COND. MER. NOCHE"],
 ["S25","COND. DOM. NOCHE ®"],["S26","C. LAT. DOM. NOCHE ®"],["S27","PEON DOM. (7/2)"],["S28","PEON ESP. DOMI. (7/2)"],
 ["S29","OPER. COND. DOM. (7/2)"],["S30","COND. DOM. (7/2)"],["S31","PEON DOM. (7/2)"],["S32","ENC. BRIG. DOM. (7/2)"],
 ["S33","OP. COND. DOMI. (7/2)"],["S34","COND. DOM. (7/2)"],["S35","COND. LAT. DOM. (7/2)"],["S36","PEON ALC. (7/2)"],
 ["S37","ENC. PEL. ALC. (7/2)"],["S38","COND. ALCAN. (7/2)"]
];
const NO_DESCARGA_VERTIDO=new Set(["PEON DOM. NOCHE ®","OPER. COND. 2ª DOM. N. ®","COND. VIARIA NOCHE","ENC. BRI. DOM. NOCHE®","COND. MER. NOCHE","COND. DOM. NOCHE ®","C. LAT. DOM. NOCHE ®","COND. DOM. DIA","COND. DOM. SELE.","PEON DOMI.","ENC. BRI. DOM.","OPER. COND. 2ª DOM.","COND. DOMICILIARIA","PEON DOM. DIA","ENC. BRI. DOM. DIA"]);
const OVERTIME_TARIFFS=[{"category":"CAPATAZ DOM. D.","rates":[14.29,15.03,17.9]},{"category":"COND. DOM. D.","rates":[13.78,14.37,17.34]},{"category":"ENC. BRIG. DOM. D.","rates":[12.66,13.3,16.14]},{"category":"PEON DOM. D.","rates":[12.1,12.83,15.41]},{"category":"ENCARG. DOM. N. ®","rates":[15.35,16.14,19.0]},{"category":"CAPATAZ DOM. N. ®","rates":[14.29,15.03,17.9]},{"category":"COND. DOM. N. ®","rates":[13.78,14.37,17.34]},{"category":"ENC. BRIG. DOM. N. ®","rates":[12.66,13.3,16.14]},{"category":"PEON DOM. N. ®","rates":[12.1,12.83,15.41]},{"category":"ENCARG. VIARIA D.","rates":[15.35,16.14,19.0]},{"category":"CAPATAZ VIARIA D.","rates":[13.47,14.26,16.98]},{"category":"COORDINADOR","rates":[13.78,14.37,16.15]},{"category":"COND. VIARIA D.","rates":[13.47,14.18,16.15]},{"category":"OPERAR. COND. 1 VIARIA D. (7/2)","rates":[12.43,13.67,15.39]},{"category":"OPERAR. COND. 1 VIARIA D.","rates":[12.43,13.67,14.87]},{"category":"ENC. BRIG. VIARIA D.","rates":[11.96,12.65,14.87]},{"category":"OPERARIO COND. 2","rates":[11.53,12.1,16.98]},{"category":"OPERARIO PAPELERAS","rates":[11.53,12.1,14.87]},{"category":"OPERARIO GRAFITIS","rates":[11.53,12.1,14.87]},{"category":"PEON VIARIA D.","rates":[11.53,12.1,14.87]},{"category":"PEON VIARIA D. (7/2)","rates":[11.53,12.1,14.87]},{"category":"PEON PAPELERAS","rates":[11.53,12.1,14.87]},{"category":"PEON GRAFITIS","rates":[11.53,12.1,14.87]},{"category":"PEON ESP. MOTOCARRO","rates":[11.53,12.1,14.87]},{"category":"PEON ESP. VIAIRA NOCHE","rates":[11.53,12.1,14.87]},{"category":"COND. VIARIA NOCHE","rates":[13.47,14.18,16.98]},{"category":"OPERARIO DEIXALLERIA","rates":[11.53,12.1,14.87]},{"category":"OPERARIO DOM. D.","rates":[12.66,13.3,16.14]},{"category":"OPERARIO COND. DOM. NOCHE","rates":[12.1,12.84,15.51]},{"category":"PEON VIARIA N.","rates":[11.49,12.08,14.74]},{"category":"ENCARG.ALCANT.","rates":[24.8,24.8,30.56]},{"category":"CAPATAZ ALCANT.","rates":[20.48,20.48,26.01]},{"category":"COND. MA. ALCANT.","rates":[18.4,18.4,23.57]},{"category":"ENC. PEL. ALCANT.","rates":[18.45,18.45,23.69]},{"category":"PE. ESP. ALCANT.","rates":[16.09,16.09,20.88]},{"category":"MAESTRO TALLER","rates":[21.51,21.51,32.09]},{"category":"OFICIAL 1 TALLER","rates":[16.65,16.65,27.38]},{"category":"OFICIAL 2 TALLER","rates":[16.17,16.17,26.95]},{"category":"OFICIAL 3 TALLER","rates":[15.79,15.79,26.58]},{"category":"VIGIL. DIA","rates":[11.53,12.1,14.87]},{"category":"VIGIL. NOCHE","rates":[11.49,12.08,14.74]},{"category":"PEON LAVADOR DIA","rates":[13.47,14.18,16.98]},{"category":"PEON LAVADOR NOCHE","rates":[13.47,14.18,16.98]},{"category":"INGENIERO","rates":[0.0,0.0,0.0]},{"category":"AYUDANDTE ONG.","rates":[0.0,0.0,0.0]},{"category":"JEFE 1 A. J. SECC.","rates":[0.0,0.0,0.0]},{"category":"JEFE 2 A.","rates":[0.0,0.0,0.0]},{"category":"OFICIAL 1 ADMON.","rates":[17.32,22.6,28.01]},{"category":"OFICIAL 2 ADMON.","rates":[13.3,17.16,20.58]},{"category":"OFICIAL ORGANIZ.","rates":[17.01,22.19,26.41]},{"category":"AUX. TECNICO ADM.","rates":[11.53,12.1,14.87]},{"category":"AUX. ADM.","rates":[12.81,16.48,19.84]},{"category":"OPERARIO MANTENIMIENTO","rates":[17.57,17.57,28.02]}];

const CALENDAR_2027={"viaria":{"1":{"1":"#B85A60","6":"#B85A60","2":"#80B66A","16":"#80B66A","30":"#80B66A","9":"#65518A","23":"#65518A","3":"#858D91","10":"#858D91","17":"#858D91","24":"#858D91","31":"#858D91"},"2":{"6":"#65518A","20":"#65518A","13":"#80B66A","27":"#80B66A","7":"#858D91","14":"#858D91","21":"#858D91","28":"#858D91"},"3":{"26":"#B85A60","29":"#B85A60","6":"#65518A","20":"#65518A","13":"#80B66A","27":"#80B66A","7":"#858D91","14":"#858D91","21":"#858D91","28":"#858D91"},"4":{"3":"#65518A","17":"#65518A","10":"#80B66A","24":"#80B66A","4":"#858D91","11":"#858D91","18":"#858D91","25":"#858D91"},"5":{"1":"#B85A60","17":"#B85A60","8":"#65518A","22":"#65518A","15":"#80B66A","29":"#80B66A","2":"#858D91","9":"#858D91","16":"#858D91","23":"#858D91","30":"#858D91"},"6":{"24":"#B85A60","5":"#65518A","19":"#65518A","12":"#80B66A","26":"#80B66A","6":"#858D91","13":"#858D91","20":"#858D91","27":"#858D91"},"7":{"3":"#65518A","17":"#65518A","10":"#80B66A","24":"#80B66A","4":"#858D91","11":"#858D91","18":"#858D91","25":"#858D91","1":"#F0C247","2":"#F0C247","5":"#F0C247","6":"#F0C247","7":"#F0C247","8":"#F0C247","9":"#F0C247","12":"#F0C247","13":"#F0C247","14":"#F0C247","15":"#F0C247","16":"#F0C247","19":"#F0C247","20":"#F0C247","21":"#F0C247","22":"#F0C247","23":"#F0C247","26":"#F0C247","27":"#F0C247","28":"#F0C247","29":"#F0C247","30":"#F0C247","31":"#F0C247"},"8":{"15":"#B85A60","14":"#65518A","28":"#65518A","7":"#80B66A","21":"#80B66A","1":"#858D91","8":"#858D91","22":"#858D91","29":"#858D91","2":"#F0C247","3":"#F0C247","4":"#F0C247","5":"#F0C247","6":"#F0C247","9":"#F0C247","10":"#F0C247","11":"#F0C247","12":"#F0C247","13":"#F0C247","16":"#F0C247","17":"#F0C247","18":"#F0C247","19":"#F0C247","20":"#F0C247","23":"#F0C247","24":"#F0C247","25":"#F0C247","26":"#F0C247","27":"#F0C247"},"9":{"11":"#B85A60","24":"#B85A60","18":"#65518A","4":"#80B66A","25":"#80B66A","5":"#858D91","12":"#858D91","19":"#858D91","26":"#858D91"},"10":{"12":"#B85A60","2":"#65518A","16":"#65518A","30":"#65518A","9":"#80B66A","23":"#80B66A","3":"#858D91","10":"#858D91","17":"#858D91","24":"#858D91"},"11":{"1":"#B85A60","3":"#B85A60","13":"#65518A","27":"#65518A","6":"#80B66A","20":"#80B66A","7":"#858D91","14":"#858D91","21":"#858D91","28":"#858D91"},"12":{"6":"#B85A60","8":"#B85A60","25":"#B85A60","26":"#B85A60","11":"#65518A","4":"#80B66A","18":"#80B66A","5":"#858D91","12":"#858D91","19":"#858D91"}},"alcantarillado":{"1":{"1":"#B85A60","6":"#B85A60"},"3":{"22":"#1976B9","23":"#1976B9","24":"#1976B9","25":"#1976B9","26":"#B85A60","29":"#B85A60","30":"#80B66A","31":"#80B66A"},"4":{"1":"#80B66A","2":"#80B66A"},"5":{"1":"#B85A60","17":"#B85A60"},"6":{"24":"#B85A60"},"7":{"1":"#F0C247","2":"#F0C247","5":"#F0C247","6":"#F0C247","7":"#F0C247","8":"#F0C247","9":"#F0C247","12":"#F0C247","13":"#F0C247","14":"#F0C247","15":"#F0C247","16":"#F0C247","19":"#F0C247","20":"#F0C247","21":"#F0C247","22":"#F0C247","23":"#F0C247","26":"#F0C247","27":"#F0C247","28":"#F0C247","29":"#F0C247","30":"#F0C247"},"8":{"2":"#F0C247","3":"#F0C247","4":"#F0C247","5":"#F0C247","6":"#F0C247","9":"#F0C247","10":"#F0C247","11":"#F0C247","12":"#F0C247","13":"#F0C247","16":"#F0C247","17":"#F0C247","18":"#F0C247","19":"#F0C247","20":"#F0C247","23":"#F0C247","24":"#F0C247","25":"#F0C247","26":"#F0C247","27":"#F0C247","30":"#F0C247","31":"#F0C247","15":"#B85A60"},"9":{"11":"#B85A60","24":"#B85A60"},"10":{"12":"#B85A60"},"11":{"1":"#B85A60","3":"#B85A60","2":"#1976B9"},"12":{"6":"#B85A60","8":"#B85A60","25":"#B85A60","26":"#B85A60","20":"#1976B9","21":"#1976B9","22":"#1976B9","23":"#1976B9","24":"#1976B9","7":"#80B66A","27":"#80B66A","28":"#80B66A","29":"#80B66A","30":"#80B66A","31":"#80B66A"}},"viariaNoche":{"1":{"1":"#B85A60","6":"#B85A60","3":"#1976B9","17":"#1976B9","31":"#1976B9","10":"#80B66A","24":"#80B66A","2":"#858D91","9":"#858D91","16":"#858D91","23":"#858D91","30":"#858D91"},"2":{"14":"#1976B9","28":"#1976B9","7":"#80B66A","21":"#80B66A","6":"#858D91","13":"#858D91","20":"#858D91","27":"#858D91"},"3":{"26":"#B85A60","29":"#B85A60","14":"#1976B9","28":"#1976B9","7":"#80B66A","21":"#80B66A","6":"#858D91","13":"#858D91","20":"#858D91","27":"#858D91"},"4":{"11":"#1976B9","25":"#1976B9","4":"#80B66A","18":"#80B66A","3":"#858D91","10":"#858D91","17":"#858D91","24":"#858D91"},"5":{"1":"#B85A60","17":"#B85A60","9":"#1976B9","23":"#1976B9","2":"#80B66A","16":"#80B66A","30":"#80B66A","8":"#858D91","15":"#858D91","22":"#858D91","29":"#858D91"},"6":{"23":"#B85A60","24":"#B85A60","6":"#1976B9","20":"#1976B9","13":"#80B66A","27":"#80B66A","5":"#858D91","12":"#858D91","19":"#858D91","26":"#858D91"},"7":{"1":"#F0C247","2":"#F0C247","5":"#F0C247","6":"#F0C247","7":"#F0C247","8":"#F0C247","9":"#F0C247","12":"#F0C247","13":"#F0C247","14":"#F0C247","15":"#F0C247","16":"#F0C247","19":"#F0C247","20":"#F0C247","21":"#F0C247","22":"#F0C247","23":"#F0C247","26":"#F0C247","27":"#F0C247","28":"#F0C247","29":"#F0C247","30":"#F0C247","4":"#1976B9","18":"#1976B9","11":"#80B66A","25":"#80B66A","3":"#858D91","10":"#858D91","17":"#858D91","24":"#858D91","31":"#858D91"},"8":{"2":"#F0C247","3":"#F0C247","4":"#F0C247","5":"#F0C247","6":"#F0C247","9":"#F0C247","10":"#F0C247","11":"#F0C247","12":"#F0C247","13":"#F0C247","16":"#F0C247","17":"#F0C247","18":"#F0C247","19":"#F0C247","20":"#F0C247","23":"#F0C247","24":"#F0C247","25":"#F0C247","26":"#F0C247","27":"#F0C247","30":"#F0C247","15":"#B85A60","1":"#1976B9","22":"#1976B9","8":"#80B66A","29":"#80B66A","7":"#858D91","14":"#858D91","21":"#858D91","28":"#858D91"},"9":{"11":"#B85A60","24":"#B85A60","5":"#1976B9","19":"#1976B9","12":"#80B66A","26":"#80B66A","4":"#858D91","18":"#858D91","25":"#858D91"},"10":{"12":"#B85A60","3":"#1976B9","17":"#1976B9","31":"#1976B9","10":"#80B66A","24":"#80B66A","2":"#858D91","9":"#858D91","16":"#858D91","23":"#858D91","30":"#858D91"},"11":{"1":"#B85A60","3":"#B85A60","14":"#1976B9","28":"#1976B9","7":"#80B66A","21":"#80B66A","6":"#858D91","13":"#858D91","20":"#858D91","27":"#858D91"},"12":{"6":"#B85A60","8":"#B85A60","25":"#B85A60","26":"#B85A60","24":"#F0C247","31":"#F0C247","12":"#1976B9","5":"#80B66A","19":"#80B66A","4":"#858D91","11":"#858D91","18":"#858D91"}},"viaria72":{"1":{"1":"#B85A60","4":"#B85A60","5":"#B85A60","13":"#B85A60","14":"#B85A60","22":"#B85A60","23":"#B85A60","24":"#B85A60","6":"#F0C247","7":"#F0C247","15":"#F0C247","16":"#F0C247","17":"#F0C247","25":"#F0C247","26":"#F0C247","8":"#1976B9","9":"#1976B9","10":"#1976B9","18":"#1976B9","19":"#1976B9","27":"#1976B9","28":"#1976B9","2":"#80B66A","3":"#80B66A","11":"#80B66A","12":"#80B66A","20":"#80B66A","21":"#80B66A","29":"#80B66A","30":"#80B66A","31":"#80B66A"},"2":{"1":"#B85A60","2":"#B85A60","10":"#B85A60","11":"#B85A60","19":"#B85A60","20":"#B85A60","21":"#B85A60","3":"#F0C247","4":"#F0C247","12":"#F0C247","13":"#F0C247","14":"#F0C247","22":"#F0C247","23":"#F0C247","5":"#1976B9","6":"#1976B9","7":"#1976B9","15":"#1976B9","16":"#1976B9","24":"#1976B9","25":"#1976B9","8":"#80B66A","9":"#80B66A","17":"#80B66A","18":"#80B66A","26":"#80B66A","27":"#80B66A","28":"#80B66A"},"3":{"1":"#B85A60","2":"#B85A60","10":"#B85A60","11":"#B85A60","19":"#B85A60","20":"#B85A60","21":"#B85A60","29":"#B85A60","30":"#B85A60","3":"#F0C247","4":"#F0C247","12":"#F0C247","13":"#F0C247","14":"#F0C247","22":"#F0C247","23":"#F0C247","31":"#F0C247","5":"#1976B9","6":"#1976B9","7":"#1976B9","15":"#1976B9","16":"#1976B9","24":"#1976B9","25":"#1976B9","8":"#80B66A","9":"#80B66A","17":"#80B66A","18":"#80B66A","26":"#80B66A","27":"#80B66A","28":"#80B66A"},"4":{"1":"#F0C247","9":"#F0C247","10":"#F0C247","11":"#F0C247","19":"#F0C247","20":"#F0C247","28":"#F0C247","29":"#F0C247","2":"#1976B9","3":"#1976B9","4":"#1976B9","12":"#1976B9","13":"#1976B9","21":"#1976B9","22":"#1976B9","30":"#1976B9","5":"#80B66A","6":"#80B66A","14":"#80B66A","15":"#80B66A","23":"#80B66A","24":"#80B66A","25":"#80B66A","7":"#B85A60","8":"#B85A60","16":"#B85A60","17":"#B85A60","18":"#B85A60","26":"#B85A60","27":"#B85A60"},"5":{"1":"#1976B9","2":"#1976B9","10":"#1976B9","11":"#1976B9","19":"#1976B9","20":"#1976B9","28":"#1976B9","29":"#1976B9","30":"#1976B9","3":"#80B66A","4":"#80B66A","12":"#80B66A","13":"#80B66A","21":"#80B66A","22":"#80B66A","23":"#80B66A","31":"#80B66A","5":"#B85A60","6":"#B85A60","14":"#B85A60","15":"#B85A60","16":"#B85A60","24":"#B85A60","25":"#B85A60","7":"#F0C247","8":"#F0C247","9":"#F0C247","17":"#F0C247","18":"#F0C247","26":"#F0C247","27":"#F0C247"},"6":{"1":"#80B66A","9":"#80B66A","10":"#80B66A","18":"#80B66A","19":"#80B66A","20":"#80B66A","28":"#80B66A","29":"#80B66A","2":"#B85A60","3":"#B85A60","11":"#B85A60","12":"#B85A60","13":"#B85A60","21":"#B85A60","22":"#B85A60","30":"#B85A60","4":"#F0C247","5":"#F0C247","6":"#F0C247","14":"#F0C247","15":"#F0C247","23":"#F0C247","24":"#F0C247","7":"#1976B9","8":"#1976B9","16":"#1976B9","17":"#1976B9","25":"#1976B9","26":"#1976B9","27":"#1976B9"},"7":{"1":"#B85A60","9":"#B85A60","10":"#B85A60","11":"#B85A60","19":"#B85A60","20":"#B85A60","28":"#B85A60","29":"#B85A60","2":"#F0C247","3":"#F0C247","4":"#F0C247","12":"#F0C247","13":"#F0C247","21":"#F0C247","22":"#F0C247","30":"#F0C247","31":"#F0C247","5":"#1976B9","6":"#1976B9","14":"#1976B9","15":"#1976B9","23":"#1976B9","24":"#1976B9","25":"#1976B9","7":"#80B66A","8":"#80B66A","16":"#80B66A","17":"#80B66A","18":"#80B66A","26":"#80B66A","27":"#80B66A"},"8":{"1":"#F0C247","9":"#F0C247","10":"#F0C247","18":"#F0C247","19":"#F0C247","27":"#F0C247","28":"#F0C247","29":"#F0C247","2":"#1976B9","3":"#1976B9","11":"#1976B9","12":"#1976B9","20":"#1976B9","21":"#1976B9","22":"#1976B9","30":"#1976B9","31":"#1976B9","4":"#80B66A","5":"#80B66A","13":"#80B66A","14":"#80B66A","15":"#80B66A","23":"#80B66A","24":"#80B66A","6":"#B85A60","7":"#B85A60","8":"#B85A60","16":"#B85A60","17":"#B85A60","25":"#B85A60","26":"#B85A60"},"9":{"1":"#80B66A","2":"#80B66A","10":"#80B66A","11":"#80B66A","12":"#80B66A","20":"#80B66A","21":"#80B66A","29":"#80B66A","30":"#80B66A","3":"#B85A60","4":"#B85A60","5":"#B85A60","13":"#B85A60","14":"#B85A60","22":"#B85A60","23":"#B85A60","6":"#F0C247","7":"#F0C247","15":"#F0C247","16":"#F0C247","24":"#F0C247","25":"#F0C247","26":"#F0C247","8":"#1976B9","9":"#1976B9","17":"#1976B9","18":"#1976B9","19":"#1976B9","27":"#1976B9","28":"#1976B9"},"10":{"1":"#B85A60","2":"#B85A60","3":"#B85A60","11":"#B85A60","12":"#B85A60","20":"#B85A60","21":"#B85A60","29":"#B85A60","30":"#B85A60","31":"#B85A60","4":"#F0C247","5":"#F0C247","13":"#F0C247","14":"#F0C247","22":"#F0C247","23":"#F0C247","24":"#F0C247","6":"#1976B9","7":"#1976B9","15":"#1976B9","16":"#1976B9","17":"#1976B9","25":"#1976B9","26":"#1976B9","8":"#80B66A","9":"#80B66A","10":"#80B66A","18":"#80B66A","19":"#80B66A","27":"#80B66A","28":"#80B66A"},"11":{"1":"#F0C247","2":"#F0C247","10":"#F0C247","11":"#F0C247","19":"#F0C247","20":"#F0C247","21":"#F0C247","29":"#F0C247","30":"#F0C247","3":"#1976B9","4":"#1976B9","12":"#1976B9","13":"#1976B9","14":"#1976B9","22":"#1976B9","23":"#1976B9","5":"#80B66A","6":"#80B66A","7":"#80B66A","15":"#80B66A","16":"#80B66A","24":"#80B66A","25":"#80B66A","8":"#B85A60","9":"#B85A60","17":"#B85A60","18":"#B85A60","26":"#B85A60","27":"#B85A60","28":"#B85A60"},"12":{"1":"#1976B9","2":"#1976B9","10":"#1976B9","11":"#1976B9","12":"#1976B9","20":"#1976B9","21":"#1976B9","29":"#1976B9","30":"#1976B9","3":"#80B66A","4":"#80B66A","5":"#80B66A","13":"#80B66A","14":"#80B66A","22":"#80B66A","23":"#80B66A","31":"#80B66A","6":"#B85A60","7":"#B85A60","15":"#B85A60","16":"#B85A60","24":"#B85A60","25":"#B85A60","26":"#B85A60","8":"#F0C247","9":"#F0C247","17":"#F0C247","18":"#F0C247","19":"#F0C247","27":"#F0C247","28":"#F0C247"}},"porteria":{"1":{"1":"#F0C247","2":"#F0C247","3":"#F0C247","25":"#F0C247","26":"#F0C247","27":"#F0C247","28":"#F0C247","29":"#F0C247","30":"#F0C247","31":"#F0C247","4":"#B85A60","5":"#B85A60","6":"#B85A60","7":"#B85A60","8":"#B85A60","9":"#B85A60","10":"#B85A60","11":"#1976B9","12":"#1976B9","13":"#1976B9","14":"#1976B9","15":"#1976B9","16":"#1976B9","17":"#1976B9","18":"#80B66A","19":"#80B66A","20":"#80B66A","21":"#80B66A","22":"#80B66A","23":"#80B66A","24":"#80B66A"},"2":{"1":"#B85A60","2":"#B85A60","3":"#B85A60","4":"#B85A60","5":"#B85A60","6":"#B85A60","7":"#B85A60","8":"#1976B9","9":"#1976B9","10":"#1976B9","11":"#1976B9","12":"#1976B9","13":"#1976B9","14":"#1976B9","15":"#80B66A","16":"#80B66A","17":"#80B66A","18":"#80B66A","19":"#80B66A","20":"#80B66A","21":"#80B66A","22":"#F0C247","23":"#F0C247","24":"#F0C247","25":"#F0C247","26":"#F0C247","27":"#F0C247","28":"#F0C247"},"3":{"1":"#B85A60","2":"#B85A60","3":"#B85A60","4":"#B85A60","5":"#B85A60","6":"#B85A60","7":"#B85A60","29":"#B85A60","30":"#B85A60","31":"#B85A60","8":"#1976B9","9":"#1976B9","10":"#1976B9","11":"#1976B9","12":"#1976B9","13":"#1976B9","14":"#1976B9","15":"#80B66A","16":"#80B66A","17":"#80B66A","18":"#80B66A","19":"#80B66A","20":"#80B66A","21":"#80B66A","22":"#F0C247","23":"#F0C247","24":"#F0C247","25":"#F0C247","26":"#F0C247","27":"#F0C247","28":"#F0C247"},"4":{"1":"#B85A60","2":"#B85A60","3":"#B85A60","4":"#B85A60","26":"#B85A60","27":"#B85A60","28":"#B85A60","29":"#B85A60","30":"#B85A60","5":"#1976B9","6":"#1976B9","7":"#1976B9","8":"#1976B9","9":"#1976B9","10":"#1976B9","11":"#1976B9","12":"#80B66A","13":"#80B66A","14":"#80B66A","15":"#80B66A","16":"#80B66A","17":"#80B66A","18":"#80B66A","19":"#F0C247","20":"#F0C247","21":"#F0C247","22":"#F0C247","23":"#F0C247","24":"#F0C247","25":"#F0C247"},"5":{"1":"#B85A60","2":"#B85A60","24":"#B85A60","25":"#B85A60","26":"#B85A60","27":"#B85A60","28":"#B85A60","29":"#B85A60","30":"#B85A60","3":"#1976B9","4":"#1976B9","5":"#1976B9","6":"#1976B9","7":"#1976B9","8":"#1976B9","9":"#1976B9","31":"#1976B9","10":"#80B66A","11":"#80B66A","12":"#80B66A","13":"#80B66A","14":"#80B66A","15":"#80B66A","16":"#80B66A","17":"#F0C247","18":"#F0C247","19":"#F0C247","20":"#F0C247","21":"#F0C247","22":"#F0C247","23":"#F0C247"},"6":{"1":"#1976B9","2":"#1976B9","3":"#1976B9","4":"#1976B9","5":"#1976B9","6":"#1976B9","28":"#1976B9","29":"#1976B9","30":"#1976B9","7":"#80B66A","8":"#80B66A","9":"#80B66A","10":"#80B66A","11":"#80B66A","12":"#80B66A","13":"#80B66A","14":"#F0C247","15":"#F0C247","16":"#F0C247","17":"#F0C247","18":"#F0C247","19":"#F0C247","20":"#F0C247","21":"#B85A60","22":"#B85A60","23":"#B85A60","24":"#B85A60","25":"#B85A60","26":"#B85A60","27":"#B85A60"},"7":{"1":"#1976B9","2":"#1976B9","3":"#1976B9","4":"#1976B9","26":"#1976B9","27":"#1976B9","28":"#1976B9","29":"#1976B9","30":"#1976B9","31":"#1976B9","5":"#80B66A","6":"#80B66A","7":"#80B66A","8":"#80B66A","9":"#80B66A","10":"#80B66A","11":"#80B66A","12":"#F0C247","13":"#F0C247","14":"#F0C247","15":"#F0C247","16":"#F0C247","17":"#F0C247","18":"#F0C247","19":"#B85A60","20":"#B85A60","21":"#B85A60","22":"#B85A60","23":"#B85A60","24":"#B85A60","25":"#B85A60"},"8":{"1":"#1976B9","23":"#1976B9","24":"#1976B9","25":"#1976B9","26":"#1976B9","27":"#1976B9","28":"#1976B9","29":"#1976B9","2":"#80B66A","3":"#80B66A","4":"#80B66A","5":"#80B66A","6":"#80B66A","7":"#80B66A","8":"#80B66A","30":"#80B66A","31":"#80B66A","9":"#F0C247","10":"#F0C247","11":"#F0C247","12":"#F0C247","13":"#F0C247","14":"#F0C247","15":"#F0C247","16":"#B85A60","17":"#B85A60","18":"#B85A60","19":"#B85A60","20":"#B85A60","21":"#B85A60","22":"#B85A60"},"9":{"1":"#80B66A","2":"#80B66A","3":"#80B66A","4":"#80B66A","5":"#80B66A","27":"#80B66A","28":"#80B66A","29":"#80B66A","30":"#80B66A","6":"#F0C247","7":"#F0C247","8":"#F0C247","9":"#F0C247","10":"#F0C247","11":"#F0C247","12":"#F0C247","13":"#B85A60","14":"#B85A60","15":"#B85A60","16":"#B85A60","17":"#B85A60","18":"#B85A60","19":"#B85A60","20":"#1976B9","21":"#1976B9","22":"#1976B9","23":"#1976B9","24":"#1976B9","25":"#1976B9","26":"#1976B9"},"10":{"1":"#80B66A","2":"#80B66A","3":"#80B66A","25":"#80B66A","26":"#80B66A","27":"#80B66A","28":"#80B66A","29":"#80B66A","30":"#80B66A","31":"#80B66A","4":"#F0C247","5":"#F0C247","6":"#F0C247","7":"#F0C247","8":"#F0C247","9":"#F0C247","10":"#F0C247","11":"#B85A60","12":"#B85A60","13":"#B85A60","14":"#B85A60","15":"#B85A60","16":"#B85A60","17":"#B85A60","18":"#1976B9","19":"#1976B9","20":"#1976B9","21":"#1976B9","22":"#1976B9","23":"#1976B9","24":"#1976B9"},"11":{"1":"#F0C247","2":"#F0C247","3":"#F0C247","4":"#F0C247","5":"#F0C247","6":"#F0C247","7":"#F0C247","29":"#F0C247","30":"#F0C247","8":"#B85A60","9":"#B85A60","10":"#B85A60","11":"#B85A60","12":"#B85A60","13":"#B85A60","14":"#B85A60","15":"#1976B9","16":"#1976B9","17":"#1976B9","18":"#1976B9","19":"#1976B9","20":"#1976B9","21":"#1976B9","22":"#80B66A","23":"#80B66A","24":"#80B66A","25":"#80B66A","26":"#80B66A","27":"#80B66A","28":"#80B66A"},"12":{"1":"#F0C247","2":"#F0C247","3":"#F0C247","4":"#F0C247","5":"#F0C247","27":"#F0C247","28":"#F0C247","29":"#F0C247","30":"#F0C247","31":"#F0C247","6":"#B85A60","7":"#B85A60","8":"#B85A60","9":"#B85A60","10":"#B85A60","11":"#B85A60","12":"#B85A60","13":"#1976B9","14":"#1976B9","15":"#1976B9","16":"#1976B9","17":"#1976B9","18":"#1976B9","19":"#1976B9","20":"#80B66A","21":"#80B66A","22":"#80B66A","23":"#80B66A","24":"#80B66A","25":"#80B66A","26":"#80B66A"}},"domNoche":{}};
const state={month:new Date(new Date().getFullYear(),new Date().getMonth(),1),selected:localISO(new Date()),services:[],tables:{salary:null,differences:null},personal:{category:'',entryYear:'',schoolChildren:'0'},payrollClose:null,pendingProtected:null};
const monthNames=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const docs=[['Convenio 2025-2029','docs/convenio 2025-2029.pdf','Convenio colectivo'],['Tablas salariales 2026','docs/tablas 2026.pdf','Documento PDF'],['Permisos Retribuidos','docs/Permisos Retribuidos.pdf','Documento PDF'],['Lista Promocion','docs/Lista Promocion.pdf','Documento PDF'],['Grado Sanguineo','docs/Grado Sanguineo.pdf','Documento PDF'],['Familia Numerosa','docs/Familia Numerosa.pdf','Documento PDF'],['Fondo social','docs/Fondo Social.pdf','Documento PDF']];
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800)}
function load(){try{state.services=JSON.parse(localStorage.getItem(KEYS.services)||'[]')}catch{state.services=[]}try{state.tables=Object.assign(state.tables,JSON.parse(localStorage.getItem(KEYS.tables)||'{}'))}catch{}try{state.personal=Object.assign(state.personal,JSON.parse(localStorage.getItem(KEYS.personal)||'{}'))}catch{}if(state.personal.schoolChildren===undefined)state.personal.schoolChildren='0';state.payrollClose=localStorage.getItem(KEYS.payrollClose)||null}
function save(){localStorage.setItem(KEYS.services,JSON.stringify(state.services));localStorage.setItem(KEYS.tables,JSON.stringify(state.tables));localStorage.setItem(KEYS.personal,JSON.stringify(state.personal));if(state.payrollClose)localStorage.setItem(KEYS.payrollClose,state.payrollClose);else localStorage.removeItem(KEYS.payrollClose);render()}
function parseCSV(text){const rows=[];let row=[],cell='',q=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(q&&text[i+1]==='"'){cell+='"';i++}else q=!q}else if(c===','&&!q){row.push(cell);cell=''}else if((c==='\n'||c==='\r')&&!q){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(x=>x.trim()!==''))rows.push(row);row=[];cell=''}else cell+=c}row.push(cell);if(row.some(x=>x.trim()!==''))rows.push(row);return rows}
function parseAmount(v){if(!v)return null;const n=Number(String(v).replace(/\./g,'').replace(',','.'));return Number.isFinite(n)?n:null}
function salaryCategories(){const csv=state.tables.salary?.csv;if(!csv)return[];return parseCSV(csv).slice(1).map(r=>r[0]?.trim()).filter(Boolean)}
function normalizeCategory(s){return String(s||'').trim().toLocaleUpperCase('es-ES').replace(/\s+/g,' ')}
function populateCategorySelects(){
 const personal=$('personalCategory'),service=$('serviceCategory');
 if(personal){personal.innerHTML='<option value="">Selecciona tu categoría habitual</option>'+CATEGORIES.map((c,i)=>`<option value="C${String(i+1).padStart(2,'0')}">${esc(c)}</option>`).join('');const legacyIndex=CATEGORIES.findIndex(c=>normalizeCategory(c)===normalizeCategory(state.personal.category));personal.value=state.personal.categoryId||(legacyIndex>=0?`C${String(legacyIndex+1).padStart(2,'0')}`:'')}
 if(service){const old=service.value;service.innerHTML='<option value="">Selecciona un servicio de la tabla de diferencias</option>'+DIFFERENCE_SERVICES.map(([id,name])=>`<option value="${id}">${esc(name)}</option>`).join('');service.value=DIFFERENCE_SERVICES.some(([id])=>id===old)?old:(DIFFERENCE_SERVICES.find(([,name])=>name===old)?.[0]||'')}
}
function seniorityPercent(){const year=Number(state.personal.entryYear),now=new Date().getFullYear();if(!Number.isInteger(year)||year<1900||year>now)return null;const years=now-year;const bienios=Math.min(Math.floor(years/2),3)*5;const quinquenios=years>=11?Math.floor((years-6)/5)*10:0;return {years,percent:bienios+quinquenios,next:years<6?Math.floor(years/2+1)*2-years:11+ (Math.floor((years-11)/5)+1)*5-years}}
function renderPersonal(){populateCategorySelects();if($('entryYear').value!==state.personal.entryYear)$('entryYear').value=state.personal.entryYear||'';const info=seniorityPercent();$('seniorityInfo').textContent=info===null?'Introduce un año válido para calcular tu antigüedad.':`Antigüedad: ${info.years} años · ${info.percent}% acumulado · Próxima subida dentro de ${info.next} año(s).`}
$('personalCategory').addEventListener('change',()=>{const index=Number($('personalCategory').value.replace(/^C/,''))-1;state.personal.categoryId=$('personalCategory').value;state.personal.category=CATEGORIES[index]||'';localStorage.setItem(KEYS.personal,JSON.stringify(state.personal));renderCalendar();renderDifference();toast('Categoría habitual guardada')});
$('entryYear').addEventListener('change',()=>{state.personal.entryYear=$('entryYear').value;localStorage.setItem(KEYS.personal,JSON.stringify(state.personal));renderPersonal();toast('Año de entrada guardado')});
function render(){renderCalendar();renderServices();renderDocs();renderTables();renderPersonal();if($('periodMonth'))renderDifference();if($('payrollMonth'))renderPayroll();if($('payrollCloseStatus'))$('payrollCloseStatus').textContent=state.payrollClose?`Cierre puntual activo: ${formatDMY(state.payrollClose)}. Solo afecta a ese periodo y al siguiente.`:'Periodo habitual activo: del 15 al 14.'}
function calendarGroup(category){const c=normalizeCategory(category);
 const groups={
 viaria:["PEON VIARIA DIA","PEON ESP. MOTO.","OPER. COND. 2ª V. D.","PEON DOM. DIA","ENC. BRI. DOM. DIA","OPER. COND. 2ª D. D.","OPER. COND. 1ª V. D.","PEON LAVADERO DIA","COND. VIARIA DIA","COND. DOM. DIA","COND. DOM. SELE.","PEON DOMI.","ENC. BRI. DOM.","OPER. COND. 2ª  DOM.","COND. DOMICILIARIA","PEON VIARIA D. NORMAL","PEÓN VIARIA D. NORMAL"],
 alcantarillado:["PEON ESP. ALCANT.","ENC. PEON ALCANT.","COND. M. ALCANT.","ENC. PELOTON ALCANT.","COND. MAQUINISTA ALCANT."],
 domNoche:["PEON DOM. NOCHE ®","OPER. COND. 2ª DOM. N. ®","COND. VIARIA NOCHE","ENC. BRI. DOM. NOCHE®","COND. MER. NOCHE","COND. DOM. NOCHE ®","C. LAT. DOM. NOCHE ®"],
 viaria72:["OPER. COND. 1ª V. D. (7/2)","PEON VIARIA (7/2)","PEON ESP. VIARIA (7/2)","OPER. COND. VIARIA (7/2)","COND. VIARIA (7/2)"],
 porteria:["VIGILANTE DIA","VIGILANTE NOCHE"],
 viariaNoche:["PEON VIARIA NOCHE","PEON ESP. VIARIA NOCHE","PEON LAVADERO NOCHE"]};
 return Object.keys(groups).find(k=>groups[k].includes(c))||'';
}
function calendarColor(date){if(date.getFullYear()!==2027)return null;const group=calendarGroup(state.personal.category);const month=String(date.getMonth()+1),day=String(date.getDate());
 if(group==='domNoche')return ['#1976B9','#F0D42B','#B85A60'][Math.floor((Math.floor((date-new Date(2027,0,1))/86400000))/2)%3];
 const color=CALENDAR_2027[group]?.[month]?.[day];
 if(color)return color;
 if(group==='alcantarillado'&&(date.getDay()===0||date.getDay()===6))return '#858D91';
 return null;
}
function readableText(hex){return ['#F0D42B','#F0C247'].includes(hex)?'#202020':'#fff';}
function renderCalendar(){const m=state.month;const y=m.getFullYear(),mo=m.getMonth();$('monthLabel').textContent=`${monthNames[mo]} ${y}`;const first=new Date(y,mo,1),start=(first.getDay()+6)%7;const today=localISO(new Date());let html=['L','M','X','J','V','S','D'].map(d=>`<div class="weekday">${d}</div>`).join('');for(let i=0;i<42;i++){const date=new Date(y,mo,1-start+i),iso=localISO(date),inMonth=date.getMonth()===mo,has=state.services.some(s=>s.date===iso),color=calendarColor(date);const style=color?` style="background-color:${color};color:${readableText(color)}"`:'';html+=`<button class="day ${inMonth?'':'muted-day'} ${state.selected===iso?'selected':''} ${today===iso?'today':''} ${has?'has-service':''}" data-date="${iso}"${style}>${date.getDate()}</button>`} $('calendar').innerHTML=html;$('calendar').querySelectorAll('[data-date]').forEach(b=>b.onclick=()=>{state.selected=b.dataset.date;const d=new Date(`${state.selected}T12:00:00`);state.month=new Date(d.getFullYear(),d.getMonth(),1);render()})}
function localISO(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function categoryGroupKey(value){
 return String(value||'Sin categoría')
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/\s+/g,' ').trim().toLocaleUpperCase('es');
}
function renderServices(){
 const y=state.month.getFullYear(),mo=state.month.getMonth();
 const list=state.services.filter(s=>{
  if(!s.date)return false;
  const parts=String(s.date).split('-').map(Number);
  return parts.length===3&&parts[0]===y&&parts[1]===mo+1;
 }).sort((a,b)=>String(a.date).localeCompare(String(b.date))||String(a.category||'').localeCompare(String(b.category||''),'es'));
 const groups=new Map();
 list.forEach(s=>{
  const display=String(s.category||'Sin categoría').replace(/\s+/g,' ').trim();
  const key=categoryGroupKey(display);
  if(!groups.has(key))groups.set(key,{category:display,items:[]});
  groups.get(key).items.push(s);
 });
 const entries=[...groups.values()].sort((a,b)=>a.category.localeCompare(b.category,'es'));
 const totalDays=new Set(list.map(s=>s.date)).size;
 $('selectedDateLabel').textContent=`Servicios de ${monthNames[mo]} de ${y}`;
 $('dayCount').textContent=`${totalDays} día(s) trabajado(s) · ${entries.length} categoría(s)`;
 $('dayServices').innerHTML=entries.length?entries.map(({category,items},i)=>{
  const days=new Set(items.map(s=>s.date)).size;
  const extras=items.map(s=>[...(s.pluses||[]),s.overtime?`${s.overtime} · ${s.hours||6.5} h`:null].filter(Boolean).map(esc).join(' · ')).filter(Boolean).filter((v,j,a)=>a.indexOf(v)===j);
  const sortedItems=[...items].sort((a,b)=>String(a.date).localeCompare(String(b.date)));
  return `<article class="service-item service-group"><div class="service-group-main"><strong>${esc(category)} · ${days} ${days===1?'día':'días'}</strong>${extras.length?`<p>${extras.join(' / ')}</p>`:''}<button class="secondary" type="button" data-expand="${i}">Ver / gestionar días</button></div><div class="service-group-days" id="service-days-${i}" hidden>${sortedItems.map(s=>{const [yy,mm,dd]=String(s.date).split('-');const fecha=`${dd}/${mm}/${yy}`;return `<div class="service-day-row"><span>${fecha}${s.comment?` · ${esc(s.comment)}`:''}</span><div class="item-actions"><button data-edit="${esc(s.id)}" aria-label="Editar">✎</button><button data-delete="${esc(s.id)}" aria-label="Eliminar">×</button></div></div>`}).join('')}</div></article>`;
 }).join(''):'<div class="card muted">No hay servicios registrados en este mes.</div>';
 $('dayServices').querySelectorAll('[data-expand]').forEach(b=>b.onclick=()=>{const el=$(`service-days-${b.dataset.expand}`);el.hidden=!el.hidden;b.textContent=el.hidden?'Ver / gestionar días':'Ocultar días'});
 $('dayServices').querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>editService(b.dataset.edit));
 $('dayServices').querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('¿Eliminar este servicio?')){state.services=state.services.filter(x=>x.id!==b.dataset.delete);save();renderCalendar();renderServices()}});
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function openService(s){
 $('serviceDialogTitle').textContent=s?'Editar servicio':'Añadir servicio';
 $('serviceId').value=s?.id||'';$('serviceDate').value=s?.date||state.selected;
 populateCategorySelects();$('serviceCategory').value=s?.serviceId||DIFFERENCE_SERVICES.find(([,name])=>name===s?.category)?.[0]||'';
 updatePlusAvailability();$('serviceComment').value=s?.comment||'';
 $('overtimeCategory').innerHTML=OVERTIME_TARIFFS.map(t=>`<option value="${esc(t.category)}">${esc(t.category)}</option>`).join('');
 $('overtimeCategory').value=s?.overtimeCategory||OVERTIME_TARIFFS[0].category;
 $('overtimeType').value=s?.overtime||'';$('overtimeHours').value=s?.hours??6.5;
 document.querySelectorAll('.plusCheck').forEach(c=>c.checked=(s?.pluses||[]).includes(c.value));
 updatePlusAvailability();updateOvertimeFields();updateOvertimePreview();$('serviceDialog').showModal()
}
function editService(id){const s=state.services.find(x=>x.id===id);if(s)openService(s)}
$('serviceCategory').addEventListener('change',updatePlusAvailability);
function updatePlusAvailability(){const selected=DIFFERENCE_SERVICES.find(([id])=>id===$('serviceCategory').value);const blocked=NO_DESCARGA_VERTIDO.has(normalizeCategory(selected?.[1]||''));document.querySelectorAll('.plusCheck').forEach(c=>{const restricted=['descarga','vertido'].includes(c.value);c.disabled=blocked&&restricted;if(c.disabled)c.checked=false;c.parentElement.style.opacity=c.disabled?'.45':'1'});}
function updateOvertimeFields(){const active=!!$('overtimeType').value;$('overtimeDetails').hidden=!active;}
function calculateOvertimeCents(category,type,hours,percent){const tariff=OVERTIME_TARIFFS.find(t=>t.category===category);const rate=tariff?.rates[type-1]||0;return Math.round(rate*hours*(1+(percent||0)/100)*100)}
function updateOvertimePreview(){const type=Number(String($('overtimeType').value).match(/[123]/)?.[0]||0);const hours=Number($('overtimeHours').value);const info=seniorityPercent();const percent=info?.percent||0;const cents=type&&Number.isFinite(hours)&&hours>=0?calculateOvertimeCents($('overtimeCategory').value,type,hours,percent):0;$('overtimePreview').textContent=`Precio por hora: ${formatEuro((OVERTIME_TARIFFS.find(t=>t.category===$('overtimeCategory').value)?.rates[type-1])||0)} · Antigüedad: ${percent}% · Importe: ${formatEuro(cents/100)}`;}
$('overtimeType').addEventListener('change',()=>{updateOvertimeFields();updateOvertimePreview()});
$('overtimeCategory').addEventListener('change',updateOvertimePreview);$('overtimeHours').addEventListener('input',updateOvertimePreview);
$('serviceForm').addEventListener('submit',e=>{
 if(e.submitter?.value==='cancel')return;e.preventDefault();
 const id=$('serviceId').value||crypto.randomUUID();
 const selectedService=DIFFERENCE_SERVICES.find(([sid])=>sid===$('serviceCategory').value);
 const type=Number(String($('overtimeType').value).match(/[123]/)?.[0]||0);
 const hours=Number($('overtimeHours').value);const seniority=seniorityPercent();const percent=seniority?.percent||0;
 if(type&&(!Number.isFinite(hours)||hours<0||!$('overtimeCategory').value)){toast('Revisa la categoría y la cantidad de horas extras');return}
 const item={id,date:$('serviceDate').value,category:selectedService?.[1]||'',serviceId:selectedService?.[0]||'',comment:$('serviceComment').value.trim(),pluses:[...document.querySelectorAll('.plusCheck:checked')].map(c=>c.value).filter(v=>!(NO_DESCARGA_VERTIDO.has(normalizeCategory(selectedService?.[1]||''))&&['descarga','vertido'].includes(v))),overtime:type?`Hora Extra ${type}`:'',hours:type?hours:6.5,overtimeCategory:type?$('overtimeCategory').value:null,overtimePercent:type?percent:null,overtimeAmountCents:type?calculateOvertimeCents($('overtimeCategory').value,type,hours,percent):null};
 if(!item.category||!item.date)return;
 if(NO_DESCARGA_VERTIDO.has(normalizeCategory(item.category)))item.pluses=(item.pluses||[]).filter(v=>!['descarga','vertido'].includes(v));
 const ix=state.services.findIndex(s=>s.id===id);if(ix>=0)state.services[ix]=item;else state.services.push(item);
 state.selected=item.date;const dt=new Date(`${item.date}T12:00:00`);state.month=new Date(dt.getFullYear(),dt.getMonth(),1);
 save();$('serviceDialog').close();toast('Servicio guardado automáticamente en este iPhone')
});

function formatEuro(value){return new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(value||0)}
function formatDateISO(value){const [y,m,d]=String(value).split('-');return `${d}/${m}/${y}`}
function payrollMonthDefault(){
 const now=new Date();const normal=new Date(now.getFullYear(),now.getMonth()+(now.getDate()>=15?1:0),1);
 if(state.payrollClose){const close=new Date(`${state.payrollClose}T12:00:00`);const closeMonth=new Date(close.getFullYear(),close.getMonth(),1);const nextEnd=new Date(close.getFullYear(),close.getMonth()+1,14);const todayISO=localISO(now),nextEndISO=localISO(nextEnd);if(todayISO>state.payrollClose&&todayISO<=nextEndISO)return localISO(new Date(close.getFullYear(),close.getMonth()+1,1)).slice(0,7)}
 return localISO(normal).slice(0,7)
}
function payrollPeriod(monthValue){
 const [year,month]=String(monthValue||payrollMonthDefault()).split('-').map(Number);if(!year||!month)return null;
 const selected=new Date(year,month-1,1);let start=new Date(year,month-2,15),end=new Date(year,month-1,14);
 if(state.payrollClose){const close=new Date(`${state.payrollClose}T12:00:00`);const closeMonth=new Date(close.getFullYear(),close.getMonth(),1);const nextMonth=new Date(close.getFullYear(),close.getMonth()+1,1);
  if(selected.getTime()===closeMonth.getTime()){start=new Date(close.getFullYear(),close.getMonth()-1,15);end=close}
  else if(selected.getTime()===nextMonth.getTime()){start=new Date(close);start.setDate(start.getDate()+1);end=new Date(year,month-1,14)}
 }
 return {start:localISO(start),end:localISO(end),year,month}
}
function parseDMY(value){const m=String(value||'').trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);if(!m)return null;const d=Number(m[1]),mo=Number(m[2]),y=Number(m[3]);const date=new Date(y,mo-1,d);return date.getFullYear()===y&&date.getMonth()===mo-1&&date.getDate()===d?localISO(date):null}
function formatDMY(iso){return iso?formatDateISO(iso):''}
function applyPayrollClose(){const parsed=parseDMY($('payrollCloseDate').value);if(!parsed){$('payrollCloseError').textContent='Introduce una fecha válida con el formato DD/MM/AAAA.';return}const day=Number(parsed.slice(8,10));if(day>13){$('payrollCloseError').textContent='El cierre puntual debe ser anterior al día 14 (por ejemplo, día 12 o día 10).';return}state.payrollClose=parsed;localStorage.setItem(KEYS.payrollClose,parsed);$('payrollCloseError').textContent='';$('periodMonth').value=payrollMonthDefault();renderDifference();$('payrollCloseStatus').textContent=`Cierre puntual activo: ${formatDMY(parsed)}. Solo afecta a ese periodo y al siguiente.`;toast('Cierre puntual guardado')}
function resetPayrollClose(){state.payrollClose=null;localStorage.removeItem(KEYS.payrollClose);$('payrollCloseDate').value='';$('payrollCloseError').textContent='';$('payrollCloseStatus').textContent='Periodo habitual activo: del 15 al 14.';$('periodMonth').value=payrollMonthDefault();renderDifference();toast('Restablecido el periodo habitual del 15 al 14')}


function salaryCategoryRow(){
 const storedIndex=state.personal.categoryId?Number(String(state.personal.categoryId).replace(/^C/,''))-1:-1;
 const categoryName=state.personal.category||(storedIndex>=0?CATEGORIES[storedIndex]:'');
 const category=normalizeCategory(categoryName);
 const salaryName=SALARY_CATEGORY_EQUIVALENCES[category];
 if(!salaryName)return {status:'pending',category:categoryName};
 const rows=state.tables.salary?.csv?parseCSV(state.tables.salary.csv):[];
 if(!rows.length)return {status:'missing',category};
 const row=rows.slice(1).find(r=>normalizeCategory(r[0])===normalizeCategory(salaryName));
 return row?{status:'ok',category,salaryName,headers:rows[0],row}:{status:'pending',category,salaryName};
}
function salaryCents(headers,row,column){
 const index=headers.findIndex(h=>normalizeCategory(h)===normalizeCategory(column));
 if(index<0)return 0;
 const value=parseAmount(row[index]);
 return value===null?0:Math.round(value*100);
}
function payrollServiceTotals(period){
 const entries=state.services.filter(s=>s.date>=period.start&&s.date<=period.end);
 const storedIndex=state.personal.categoryId?Number(String(state.personal.categoryId).replace(/^C/,''))-1:-1;
 const categoryIndex=storedIndex>=0&&storedIndex<CATEGORIES.length?storedIndex:CATEGORIES.findIndex(c=>normalizeCategory(c)===normalizeCategory(state.personal.category));
 const matrix=state.tables.differences?.csv?parseCSV(state.tables.differences.csv):[];
 let totalDif=0,totalPluses=0,noRate=0,otherYears=0;
 const blowerServices=entries.filter(s=>(s.pluses||[]).includes('sopladora'));
 const blowerTotal=blowerServices.length?Math.round(2219*blowerServices.length/30):0;
 const blowerBase=blowerServices.length?Math.floor(blowerTotal/blowerServices.length):0;
 const blowerRemainder=blowerServices.length?blowerTotal%blowerServices.length:0;
 const blowerAmounts=new Map(blowerServices.map((service,i)=>[service.id,blowerBase+(i<blowerRemainder?1:0)]));
 for(const service of entries){
  const serviceYear=new Date(`${service.date}T12:00:00`).getFullYear();
  if(serviceYear===2026&&categoryIndex>=0&&service.serviceId){
   const serviceNumber=Number(String(service.serviceId).replace(/^S/i,''));
   const option=DIFFERENCE_SERVICES.find(([id])=>id===service.serviceId);
   if(!option)noRate++;
   else if(serviceNumber!==categoryIndex+1){
    const cents=parseMatrixAmount(matrix[categoryIndex+1]?.[serviceNumber+1]);
    if(cents!==null&&cents!==0)totalDif+=cents;
    else if(cents===null)noRate++;
   }
  }else if(serviceYear!==2026&&service.serviceId)otherYears++;
  for(const plus of service.pluses||[]){
   const plusCents={decapante:163,descarga:128,vertido:2066,sopladora:blowerAmounts.get(service.id)||0}[plus]||0;
   if(plusCents>0)totalPluses+=plusCents;
  }
 }
 return {entries,totalDif,totalPluses,noRate,otherYears,categoryIndex};
}
function renderPayroll(){
 if(!$('payrollReport'))return;
 const monthValue=$('payrollMonth').value||payrollMonthDefault();
 const period=payrollPeriod(monthValue);
 if(!period)return;
 $('payrollPeriodRange').textContent='Periodo de servicios: '+formatDateISO(period.start)+' – '+formatDateISO(period.end)+'.';
 $('payrollChildren').value=state.personal.schoolChildren??'0';
 const result=salaryCategoryRow();
 if(result.status!=='ok'){
  const message=result.status==='pending'?'Categoría pendiente de equivalencia':'No se ha podido cargar la tabla salarial.';
  $('payrollReport').innerHTML='<div class="card"><h3>'+message+'</h3><p class="muted">'+(result.status==='pending'?'No se calculará ningún importe hasta confirmar una equivalencia exacta entre tu categoría y la tabla salarial.':'Comprueba que la tabla salarial esté disponible en este dispositivo.')+'</p><p><strong>Categoría seleccionada:</strong> '+esc(state.personal.category||'No seleccionada')+'</p></div>';
  return;
 }
 const [year]=monthValue.split('-').map(Number);
 const headers=result.headers,row=result.row;
 let base=salaryCents(headers,row,'S. BASE');
 let penoso=salaryCents(headers,row,'P. PENOSO');
 const actividad=salaryCents(headers,row,'P. ACT.');
 let transporte=salaryCents(headers,row,'P. TRANS.');
 const personal=salaryCents(headers,row,'C. PERS.');
 const nocturno=salaryCents(headers,row,'P. NOCT.');
 const vertido=salaryCents(headers,row,'P. VERT');
 const prestA=salaryCents(headers,row,'P. RES-A');
 const prestB=salaryCents(headers,row,'P. RES-B');
 const tpp=salaryCents(headers,row,'P.T.P.P.');
 let provisional=false;
 if(year===2027&&String(state.tables.salary?.name||'').includes('2026')){
  provisional=true;
  base=Math.round(base*1.045);penoso=Math.round(penoso*1.045);transporte=Math.round(transporte*1.045);
  const traslado=Math.round(transporte*0.20);base+=traslado;transporte-=traslado;
  // Los demás complementos salariales siguen la subida provisional del 4,5%.
 }
 const factor=year===2027&&provisional?1.045:1;
 const adjusted=c=>provisional?Math.round(c*factor):c;
 const seniority=seniorityPercent();
 const seniorityCents=seniority?Math.round(base*seniority.percent/100):0;
 const children=Math.max(0,Math.min(20,Number.parseInt($('payrollChildren').value||'0',10)||0));
 const schoolRate=year>=2027?2350:2000;
 const school=children*schoolRate;
 const serviceTotals=payrollServiceTotals(period);
 const fixed=[['Salario base',base],['Antigüedad',seniorityCents],['Ayuda escolar',school],['Plus penosidad',penoso],['Pluses',serviceTotals.totalPluses],['Plus de actividad',provisional?adjusted(actividad):actividad],['Diferencia de servicio',serviceTotals.totalDif],['Plus de transporte',transporte],['Complemento personal',provisional?adjusted(personal):personal],['Plus de nocturnidad',provisional?adjusted(nocturno):nocturno],['Plus de vertido',provisional?adjusted(vertido):vertido],['Prestación A',provisional?adjusted(prestA):prestA],['Prestación B',provisional?adjusted(prestB):prestB],['Plus T.P.P.',provisional?adjusted(tpp):tpp],['Póliza de vida',76],['Prima accidente convenio',79]];
 const lines=fixed.filter(([,c])=>c!==0);
 const total=lines.reduce((sum,[,c])=>sum+c,0);
 const money=c=>formatEuro(c/100);
 const warnings=[];
 if(provisional)warnings.push('2027: cálculo provisional con tablas 2026, subida del 4,5% y traslado del 20% del transporte al salario base. Debe sustituirse por las tablas oficiales cuando estén publicadas.');
 if(serviceTotals.categoryIndex<0)warnings.push('Selecciona tu categoría habitual en Ajustes para calcular la Diferencia de servicio. Los Pluses registrados sí se incluyen.');
 if(serviceTotals.noRate)warnings.push(serviceTotals.noRate+' servicio(s) de 2026 no tienen importe disponible en la tabla de Diferencias.');
 if(serviceTotals.otherYears)warnings.push(serviceTotals.otherYears+' servicio(s) de otros años no se incluyen en Diferencia de servicio porque la tabla disponible es la de 2026.');
 $('payrollReport').innerHTML='<div class="payroll-summary"><div><span>Categoría</span><strong>'+esc(state.personal.category)+'</strong></div><div><span>Antigüedad</span><strong>'+(seniority?seniority.percent+'%':'No indicada')+'</strong></div><div><span>Servicios del periodo</span><strong>'+state.services.filter(s=>s.date>=period.start&&s.date<=period.end).length+'</strong></div></div><h3 class="report-heading">CONCEPTOS MENSUALES</h3><div class="payroll-lines">'+lines.map(([name,c])=>'<div class="payroll-line"><span>'+name+'</span><strong>'+money(c)+'</strong></div>').join('')+'<div class="payroll-line payroll-total"><span>Total bruto parcial</span><strong>'+money(total)+'</strong></div></div>'+warnings.map(w=>'<p class="report-warning">'+esc(w)+'</p>').join('')+'<p class="muted">Simulación bruta. No incluye Seguridad Social ni IRPF, pagas extraordinarias, atrasos ni ayudas del Fondo Social.</p>';
}

function parseMatrixAmount(value){if(value===undefined||value===null||String(value).trim()==='')return null;const n=Number(String(value).trim().replace(/\./g,'').replace(',','.'));return Number.isFinite(n)?Math.round(n*100):null}
function renderDifference(){
 const monthValue=$('periodMonth').value||payrollMonthDefault();const period=payrollPeriod(monthValue);if(!period)return;
 $('periodRange').textContent=`Periodo de nómina: ${formatDateISO(period.start)} – ${formatDateISO(period.end)}.`;
 $('tableStatus').textContent=`Tabla salarial: ${state.tables.salary?'disponible':'no cargada'} · Tabla de diferencias: ${state.tables.differences?'disponible':'no cargada'}. Las versiones oficiales se sincronizan desde Firebase cuando están publicadas y vigentes.`;
 const storedCategoryIndex=state.personal.categoryId?Number(String(state.personal.categoryId).replace(/^C/,''))-1:-1;const categoryIndex=storedCategoryIndex>=0&&storedCategoryIndex<CATEGORIES.length?storedCategoryIndex:CATEGORIES.findIndex(c=>normalizeCategory(c)===normalizeCategory(state.personal.category));
 const categoryName=categoryIndex>=0?CATEGORIES[categoryIndex]:'No seleccionada';
 const seniority=seniorityPercent();const percent=seniority?.percent??null;
 const entries=state.services.filter(s=>s.date>=period.start&&s.date<=period.end).sort((a,b)=>a.date.localeCompare(b.date));
 const matrix=state.tables.differences?.csv?parseCSV(state.tables.differences.csv):[];
 const rows=[];let totalDif=0,totalPluses=0,totalHours=0;let noRate=0,otherYears=0;
 const blowerServices=entries.filter(s=>(s.pluses||[]).includes('sopladora'));
 const blowerTotal=blowerServices.length?Math.round(2219*blowerServices.length/30):0;
 const blowerBase=blowerServices.length?Math.floor(blowerTotal/blowerServices.length):0;
 const blowerRemainder=blowerServices.length?blowerTotal%blowerServices.length:0;
 const blowerAmounts=new Map(blowerServices.map((service,i)=>[service.id,blowerBase+(i<blowerRemainder?1:0)]));
 for(const service of entries){
   if(new Date(`${service.date}T12:00:00`).getFullYear()===2026&&categoryIndex>=0&&service.serviceId){
     const serviceNumber=Number(String(service.serviceId).replace(/^S/i,''));
     const option=DIFFERENCE_SERVICES.find(([id])=>id===service.serviceId);
     if(!option){noRate++}else if(serviceNumber!==categoryIndex){
       // En la matriz CSV, la diagonal representa el trabajo de la categoría habitual.
       const cents=parseMatrixAmount(matrix[categoryIndex+1]?.[serviceNumber+1]);
       if(cents!==null&&cents!==0){rows.push({date:service.date,description:`Dif. Servicio · ${option[1]}`,cents,notes:service.comment||''});totalDif+=cents}else if(cents===null)noRate++;
     }
   }else if(!String(service.date).startsWith('2026-')&&service.serviceId){otherYears++}
   for(const plus of service.pluses||[]){
     const plusInfo={decapante:['Plus decapante',163],descarga:['Plus descarga',128],vertido:['Plus vertido (Dom. Día)',2066],sopladora:['Plus sopladora',blowerAmounts.get(service.id)||0]}[plus];
     if(plusInfo&&plusInfo[1]>0){rows.push({date:service.date,description:`Plus · ${plusInfo[0]}`,cents:plusInfo[1],notes:service.comment||''});totalPluses+=plusInfo[1]}
   }
   if(service.overtime){
     const type=Number(String(service.overtime).match(/[123]/)?.[0]||0);const hours=Number(service.hours);const category=service.overtimeCategory||OVERTIME_TARIFFS[0].category;
     const savedCents=service.overtimeAmountCents!==undefined&&service.overtimeAmountCents!==null&&Number.isFinite(Number(service.overtimeAmountCents))?Number(service.overtimeAmountCents):null;
     const appliedPercent=Number.isFinite(Number(service.overtimePercent))?Number(service.overtimePercent):(percent||0);
     const cents=savedCents!==null?savedCents:calculateOvertimeCents(category,type,hours,appliedPercent);
     if(type>=1&&type<=3&&Number.isFinite(hours)&&cents>0){const notes=[service.comment,`Categoría: ${category}`,`Antigüedad: ${appliedPercent}%`].filter(Boolean).join(' · ');rows.push({date:service.date,description:`H.Extras · HE${type}`,cents,h1:type===1?hours:null,h2:type===2?hours:null,h3:type===3?hours:null,notes});totalHours+=cents}
   }
 }
 const totalGeneral=totalDif+totalPluses+totalHours;
 const money=c=>formatEuro(c/100);const number=n=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:2}).format(n);
 const details=rows.length?`<div class="report-table-wrap"><table class="report-table"><thead><tr><th>Fecha</th><th>Descripción</th><th>Importe</th><th>H1</th><th>H2</th><th>H3</th><th>Incidencias / observaciones</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${formatDateISO(r.date).slice(0,5)}</td><td>${esc(r.description)}</td><td>${money(r.cents)}</td><td>${r.h1==null?'—':number(r.h1)}</td><td>${r.h2==null?'—':number(r.h2)}</td><td>${r.h3==null?'—':number(r.h3)}</td><td>${esc(r.notes||'—')}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">No hay conceptos que generen ingresos adicionales en este período.</p>';
 const totals=totalGeneral>0?`<div class="totals-card">${totalPluses>0?`<div><strong>TOTAL PLUSES</strong><b>${money(totalPluses)}</b></div>`:''}${totalDif>0?`<div><strong>TOTAL DIF. SER.</strong><b>${money(totalDif)}</b></div>`:''}<div class="grand-total"><strong>TOTAL GENERAL</strong><b>${money(totalGeneral)}</b></div></div>`:'';
 const warnings=[];if(categoryIndex<0)warnings.push('Selecciona tu categoría habitual en Ajustes para calcular las diferencias de servicio. Los pluses y las horas extras registrados sí pueden consultarse.');if(noRate)warnings.push(`${noRate} servicio(s) de otra categoría no tienen importe disponible en la tabla de diferencias.`);if(otherYears)warnings.push(`${otherYears} servicio(s) de otros años no se han incluido porque la tabla disponible actualmente es la de 2026.`);
 $('differenceReport').innerHTML=`<div class="period-summary"><div><span>Categoría habitual</span><strong>${esc(categoryName)}</strong></div><div><span>Antigüedad</span><strong>${percent===null?'No indicada':percent+'%'}</strong></div><div><span>Servicios en el periodo</span><strong>${entries.length}</strong></div></div><h3 class="report-heading">DETALLE DE CONCEPTOS</h3>${details}${totals}${warnings.map(w=>`<p class="report-warning">${esc(w)}</p>`).join('')}`;
}
$('periodMonth').addEventListener('change',renderDifference);$('payrollMonth').addEventListener('change',renderPayroll);$('payrollChildren').addEventListener('change',()=>{const n=Math.max(0,Math.min(20,Number.parseInt($('payrollChildren').value||'0',10)||0));state.personal.schoolChildren=String(n);localStorage.setItem(KEYS.personal,JSON.stringify(state.personal));renderPayroll()});$('applyPayrollClose').addEventListener('click',applyPayrollClose);$('resetPayrollClose').addEventListener('click',resetPayrollClose);
function renderDocs(){$('documentsList').innerHTML=docs.map(d=>`<a class="doc-item" href="${encodeURI(d[1])}" target="_blank" rel="noopener"><span><strong>${esc(d[0])}</strong><small>${esc(d[2])}</small></span><span>PDF ↗</span></a>`).join('')}
function renderTables(){const names={salary:'Tabla salarial',differences:'Tabla diferencias de servicio'};$('savedTables').innerHTML=Object.entries(state.tables).map(([k,v])=>`<div class="service-item"><div><strong>${names[k]}</strong><p>${v?`${esc(v.name||'CSV disponible')} · ${v.rows||'—'} filas${v.fechaAplicacion?` · desde ${esc(v.fechaAplicacion)}`:''}${v.source?' · '+esc(v.source):''}`:'No disponible en este dispositivo'}</p></div></div>`).join('');const available=Object.values(state.tables).filter(Boolean).length;$('tableStatus').textContent=available?`Tablas disponibles: ${available} de 2. ${Object.values(state.tables).some(t=>t?.source==='Firebase')?'Sincronización con Firebase activa.':'Se están utilizando las tablas de referencia locales.'}`:'No hay tablas disponibles.'}
$('exportBackup').onclick=()=>{const data={format:'agenda-servicios-pwa-backup-v1',created:new Date().toISOString(),services:state.services,tables:state.tables,personal:state.personal,payrollClose:state.payrollClose};download(`agenda-servicios-copia-${localISO(new Date())}.json`,JSON.stringify(data,null,2),'application/json')};
$('backupFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const b=JSON.parse(await f.text());if(b.format!=='agenda-servicios-pwa-backup-v1')throw Error('Formato no reconocido');if(!confirm('La restauración sustituirá los datos actuales de este navegador. ¿Continuar?'))return;state.services=b.services||[];state.tables=b.tables||{salary:null,differences:null};state.personal=b.personal||{category:'',entryYear:''};state.payrollClose=b.payrollClose||null;save();render();toast('Copia restaurada')}catch(err){alert('No se pudo importar la copia: '+err.message)}e.target.value=''};
$('clearData').onclick=()=>{if(confirm('Se eliminarán los servicios, las tablas importadas y los ajustes de este navegador. ¿Tienes una copia de seguridad?')&&confirm('Esta acción no se puede deshacer. ¿Seguro?')){localStorage.removeItem(KEYS.services);localStorage.removeItem(KEYS.tables);localStorage.removeItem('as_pwa_pin');localStorage.removeItem(KEYS.personal);localStorage.removeItem(KEYS.payrollClose);state.services=[];state.tables={salary:null,differences:null};state.personal={category:'',entryYear:''};state.payrollClose=null;save();toast('Datos locales borrados')}};
function download(name,data,type){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type}));a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
function switchTab(name){document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===name));document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active',p.id===name));if(name==='ajustes')renderTables();if(name==='nomina')renderPayroll()}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));$('addService').onclick=()=>openService();$('prevMonth').onclick=()=>{state.month=new Date(state.month.getFullYear(),state.month.getMonth()-1,1);renderCalendar();renderServices()};$('nextMonth').onclick=()=>{state.month=new Date(state.month.getFullYear(),state.month.getMonth()+1,1);renderCalendar();renderServices()};$('todayBtn').onclick=()=>{state.selected=localISO(new Date());state.month=new Date(new Date().getFullYear(),new Date().getMonth(),1);render()};
window.addEventListener('firebase-tables-updated', e=>{const remote=e.detail?.tables;if(!remote)return;for(const key of ['salary','differences']){if(remote[key])state.tables[key]=remote[key]}localStorage.setItem(KEYS.tables,JSON.stringify(state.tables));render();toast('Tablas oficiales sincronizadas desde Firebase')});
window.addEventListener('firebase-tables-error', e=>{const message=e.detail?.message||'Error de conexión';$('tableStatus').textContent=`No se han podido leer las tablas de Firestore: ${message}. Se mantienen las tablas locales disponibles.`});
async function init(){load();$('periodMonth').value=payrollMonthDefault();$('payrollMonth').value=payrollMonthDefault();if(state.payrollClose)$('payrollCloseDate').value=formatDMY(state.payrollClose);try{if(!state.tables.salary){const r=await fetch('assets/Tablas 2026.csv');if(r.ok)state.tables.salary={name:'Tablas 2026.csv',csv:await r.text(),rows:parseCSV(await (await fetch('assets/Tablas 2026.csv')).text()).length-1,official:true}}if(!state.tables.differences){const r=await fetch('assets/Diferencias.csv');if(r.ok)state.tables.differences={name:'Diferencias.csv',csv:await r.text(),rows:parseCSV(await (await fetch('assets/Diferencias.csv')).text()).length-1,official:true}}}catch(e){console.warn('Las tablas iniciales se cargarán cuando haya conexión',e)}render();if('serviceWorker'in navigator){try{await navigator.serviceWorker.register('./sw.js')}catch(e){console.warn('Service worker no disponible',e)}}updateNetwork()}
function updateNetwork(){$('networkState').textContent=navigator.onLine?'● En línea':'● Sin conexión';$('networkState').style.color=navigator.onLine?'#cce9d9':'#ffd7a1'}window.addEventListener('online',updateNetwork);window.addEventListener('offline',updateNetwork);init();
