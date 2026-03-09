export type Region = 'HK' | 'Mainland' | 'Both';
export type Category = 'Free' | 'Paid' | 'Combo' | 'Gov';
export type VaccineTag = '香港免费' | '香港自费' | '内地免费' | '内地自费';

export interface VaccineDef {
  id: string;
  name: string;
  ageInMonths: number; // 0 for birth
  region: Region[];
  category: Category[];
  costTags?: VaccineTag[];
  description?: string;
  purpose?: string;
  sideEffects?: string;
  replaces?: string[]; // IDs of vaccines this replaces (e.g., 5-in-1 replaces DTaP and Polio)
  manufacturers?: string[]; // List of common manufacturers
  schoolRequirement?: 'HK' | 'Mainland' | 'Both'; // Required for school entry
  notes?: string; // Additional notes, e.g., differences between combo vaccines
  dosesInfo?: string; // Information about number of doses and intervals
}

export const VACCINES: VaccineDef[] = [
  // Birth
  { id: 'bcg', name: '卡介苗 (BCG)', ageInMonths: 0, region: ['Both'], category: ['Gov', 'Free'], costTags: ['香港免费', '内地免费'], purpose: '预防结核病', sideEffects: '接种部位可能出现红肿、化脓结痂，属正常反应。', manufacturers: ['成都生物', '上海生物', '香港卫生署指定'], schoolRequirement: 'Both', dosesInfo: '共1剂，出生时接种。' },
  { id: 'hepb_1', name: '乙肝疫苗 第1剂', ageInMonths: 0, region: ['Both'], category: ['Gov', 'Free'], costTags: ['香港免费', '内地免费'], purpose: '预防乙型肝炎', sideEffects: '轻微发热、接种部位红肿疼痛。', manufacturers: ['康泰生物', '华北制药', '大连汉信', 'GSK (香港)'], schoolRequirement: 'Both', dosesInfo: '共3剂。分别在出生时、1个月、6个月接种。' },

  // 1 Month
  { id: 'hepb_2', name: '乙肝疫苗 第2剂', ageInMonths: 1, region: ['Both'], category: ['Gov', 'Free'], costTags: ['香港免费', '内地免费'], purpose: '预防乙型肝炎', sideEffects: '轻微发热、接种部位红肿疼痛。', manufacturers: ['康泰生物', '华北制药', '大连汉信', 'GSK (香港)'], schoolRequirement: 'Both' },

  // 2 Months
  { id: 'hk_dtap_ipv_1', name: '四合一混合疫苗 第1剂', ageInMonths: 2, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '预防白喉、破伤风、百日咳及小儿麻痹', sideEffects: '发热、烦躁、接种部位红肿。', manufacturers: ['Sanofi (Tetraxim)', 'GSK (Infanrix-IPV)'], schoolRequirement: 'HK', notes: '与内地五联疫苗相比，缺少HiB（b型流感嗜血杆菌）成分。如已接种五联，则无需接种此疫苗。', dosesInfo: '共4剂。分别在2个月、4个月、6个月及18个月接种。' },
  { id: 'hk_pcv_1', name: '肺炎球菌疫苗 第1剂', ageInMonths: 2, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '预防肺炎球菌感染', sideEffects: '发热、食欲不振、接种部位疼痛。', manufacturers: ['Pfizer (Prevenar 13/15)'], schoolRequirement: 'HK', dosesInfo: '共3剂。分别在2个月、4个月及12个月接种。' },
  { id: 'ml_polio_1', name: '脊灰疫苗 第1剂', ageInMonths: 2, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '预防脊髓灰质炎(小儿麻痹)', sideEffects: '口服减毒活疫苗偶有轻度腹泻，注射灭活疫苗偶有红肿。', manufacturers: ['昆明生物 (OPV/bOPV)', '北生研 (IPV)', 'Sanofi (IPV)'], schoolRequirement: 'Mainland', dosesInfo: '共4剂。分别在2个月、3个月、4个月及18个月接种。' },
  { id: 'ml_5in1_1', name: '五联疫苗 第1剂', ageInMonths: 2, region: ['Mainland'], category: ['Combo'], costTags: ['内地自费', '香港自费'], replaces: ['ml_polio_1', 'ml_dtap_1'], purpose: '预防白喉、破伤风、百日咳、脊髓灰质炎和b型流感嗜血杆菌', sideEffects: '发热、局部红肿硬结、烦躁哭闹。', manufacturers: ['Sanofi (Pentaxim 潘太欣)'], notes: '比香港四合一疫苗多出HiB（b型流感嗜血杆菌）成分。接种五联后无需再接种四合一、脊灰、百白破及单独的HiB疫苗。', dosesInfo: '共4剂。分别在2个月、3个月、4个月及18个月接种。' },
  { id: 'ml_13vpcv_1', name: '13价肺炎疫苗 第1剂', ageInMonths: 2, region: ['Mainland'], category: ['Paid'], costTags: ['内地自费'], purpose: '预防13种常见肺炎球菌感染', sideEffects: '发热、食欲不振、接种部位疼痛。', manufacturers: ['Pfizer (沛儿13)', '沃森生物 (沃安欣)', '康泰生物 (维民康)'], dosesInfo: '共4剂。分别在2个月、4个月、6个月及15个月接种。' },
  { id: 'ml_rota_1', name: '轮状病毒疫苗 第1剂', ageInMonths: 2, region: ['Mainland'], category: ['Paid'], costTags: ['内地自费', '香港自费'], purpose: '预防轮状病毒引起的秋季腹泻', sideEffects: '轻度腹泻、呕吐、发热。', manufacturers: ['兰州生物 (LLR)', 'MSD (Rotateq 乐儿德)', 'GSK (Rotarix)'], dosesInfo: '共3剂（五价）。分别在2个月、4个月、6个月口服。' },

  // 3 Months
  { id: 'ml_polio_2', name: '脊灰疫苗 第2剂', ageInMonths: 3, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '预防脊髓灰质炎(小儿麻痹)', sideEffects: '同第1剂。', manufacturers: ['昆明生物 (OPV/bOPV)', '北生研 (IPV)', 'Sanofi (IPV)'], schoolRequirement: 'Mainland' },
  { id: 'ml_dtap_1', name: '百白破疫苗 第1剂', ageInMonths: 3, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '预防百日咳、白喉、破伤风', sideEffects: '发热、接种部位红肿、硬结。', manufacturers: ['武汉生物', '成都生物', '玉溪沃森'], schoolRequirement: 'Mainland', dosesInfo: '共4剂。分别在3个月、4个月、5个月及18个月接种。' },
  { id: 'ml_5in1_2', name: '五联疫苗 第2剂', ageInMonths: 3, region: ['Mainland'], category: ['Combo'], costTags: ['内地自费', '香港自费'], replaces: ['ml_polio_2', 'ml_dtap_2'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Sanofi (Pentaxim 潘太欣)'], notes: '同第1剂' },

  // 4 Months
  { id: 'hk_dtap_ipv_2', name: '四合一混合疫苗 第2剂', ageInMonths: 4, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Sanofi (Tetraxim)', 'GSK (Infanrix-IPV)'], schoolRequirement: 'HK', notes: '同第1剂' },
  { id: 'hk_pcv_2', name: '肺炎球菌疫苗 第2剂', ageInMonths: 4, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Pfizer (Prevenar 13/15)'], schoolRequirement: 'HK' },
  { id: 'ml_polio_3', name: '脊灰疫苗 第3剂', ageInMonths: 4, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['昆明生物 (OPV/bOPV)', '北生研 (IPV)', 'Sanofi (IPV)'], schoolRequirement: 'Mainland' },
  { id: 'ml_dtap_2', name: '百白破疫苗 第2剂', ageInMonths: 4, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['武汉生物', '成都生物', '玉溪沃森'], schoolRequirement: 'Mainland' },
  { id: 'ml_5in1_3', name: '五联疫苗 第3剂', ageInMonths: 4, region: ['Mainland'], category: ['Combo'], costTags: ['内地自费', '香港自费'], replaces: ['ml_polio_3', 'ml_dtap_3'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Sanofi (Pentaxim 潘太欣)'], notes: '同第1剂' },
  { id: 'ml_13vpcv_2', name: '13价肺炎疫苗 第2剂', ageInMonths: 4, region: ['Mainland'], category: ['Paid'], costTags: ['内地自费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Pfizer (沛儿13)', '沃森生物 (沃安欣)', '康泰生物 (维民康)'] },
  { id: 'ml_rota_2', name: '轮状病毒疫苗 第2剂', ageInMonths: 4, region: ['Mainland'], category: ['Paid'], costTags: ['内地自费', '香港自费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['兰州生物 (LLR)', 'MSD (Rotateq 乐儿德)', 'GSK (Rotarix)'] },

  // 5 Months
  { id: 'ml_dtap_3', name: '百白破疫苗 第3剂', ageInMonths: 5, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['武汉生物', '成都生物', '玉溪沃森'], schoolRequirement: 'Mainland' },

  // 6 Months
  { id: 'hk_dtap_ipv_3', name: '四合一混合疫苗 第3剂', ageInMonths: 6, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Sanofi (Tetraxim)', 'GSK (Infanrix-IPV)'], schoolRequirement: 'HK', notes: '同第1剂' },
  { id: 'hk_pcv_3', name: '肺炎球菌疫苗 第3剂', ageInMonths: 6, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Pfizer (Prevenar 13/15)'], schoolRequirement: 'HK' },
  { id: 'hk_hepb_3', name: '乙肝疫苗 第3剂', ageInMonths: 6, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['GSK (香港)'], schoolRequirement: 'HK' },
  { id: 'ml_hepb_3', name: '乙肝疫苗 第3剂', ageInMonths: 6, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['康泰生物', '华北制药', '大连汉信'], schoolRequirement: 'Mainland' },
  { id: 'ml_mena_1', name: 'A群流脑疫苗 第1剂', ageInMonths: 6, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '预防A群脑膜炎球菌引起的流行性脑脊髓膜炎', sideEffects: '轻微发热、局部红肿。', manufacturers: ['武汉生物', '兰州生物', '绿竹生物'], schoolRequirement: 'Mainland', dosesInfo: '共2剂。分别在6个月、9个月接种。' },
  { id: 'ml_13vpcv_3', name: '13价肺炎疫苗 第3剂', ageInMonths: 6, region: ['Mainland'], category: ['Paid'], costTags: ['内地自费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Pfizer (沛儿13)', '沃森生物 (沃安欣)', '康泰生物 (维民康)'] },
  { id: 'ml_rota_3', name: '轮状病毒疫苗 第3剂', ageInMonths: 6, region: ['Mainland'], category: ['Paid'], costTags: ['内地自费', '香港自费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['兰州生物 (LLR)', 'MSD (Rotateq 乐儿德)', 'GSK (Rotarix)'] },
  { id: 'ml_ev71_1', name: '手足口疫苗 (EV71) 第1剂', ageInMonths: 6, region: ['Mainland'], category: ['Paid'], costTags: ['内地自费'], purpose: '预防EV71型肠道病毒引起的手足口病', sideEffects: '发热、局部红肿疼痛。', manufacturers: ['昆明生物', '北京科兴', '武汉生物'], dosesInfo: '共2剂。分别在6个月、7个月接种（间隔1个月）。' },

  // 7 Months
  { id: 'ml_ev71_2', name: '手足口疫苗 (EV71) 第2剂', ageInMonths: 7, region: ['Mainland'], category: ['Paid'], costTags: ['内地自费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['昆明生物', '北京科兴', '武汉生物'] },

  // 8 Months
  { id: 'ml_mr_1', name: '麻腮风疫苗 第1剂', ageInMonths: 8, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '预防麻疹、风疹、流行性腮腺炎', sideEffects: '发热、皮疹（通常在接种后1-2周出现）。', manufacturers: ['上海生物', '北京生物'], schoolRequirement: 'Mainland', dosesInfo: '共2剂。分别在8个月、18个月接种。' },
  { id: 'ml_je_1', name: '乙脑疫苗 第1剂', ageInMonths: 8, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '预防流行性乙型脑炎', sideEffects: '发热、局部红肿。', manufacturers: ['成都生物 (减毒)', '辽宁成大 (灭活)', '武汉生物 (灭活)'], schoolRequirement: 'Mainland', dosesInfo: '减毒活疫苗共2剂（8个月、24个月）；灭活疫苗共4剂（8个月两剂间隔7-10天，2岁、6岁各一剂）。' },

  // 9 Months
  { id: 'ml_mena_2', name: 'A群流脑疫苗 第2剂', ageInMonths: 9, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['武汉生物', '兰州生物', '绿竹生物'], schoolRequirement: 'Mainland' },

  // 12 Months
  { id: 'hk_mmr_1', name: '麻疹、流行性腮腺炎及德国麻疹混合疫苗 第1剂', ageInMonths: 12, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '预防麻疹、流行性腮腺炎及德国麻疹(风疹)', sideEffects: '发热、皮疹。', manufacturers: ['GSK (Priorix)', 'MSD (M-M-R II)'], schoolRequirement: 'HK', dosesInfo: '共2剂。分别在12个月及18个月接种（第2剂通常与水痘疫苗合并为四合一MMRV）。' },
  { id: 'hk_pcv_booster', name: '肺炎球菌疫苗 加强剂', ageInMonths: 12, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Pfizer (Prevenar 13/15)'], schoolRequirement: 'HK' },
  { id: 'hk_varicella_1', name: '水痘疫苗 第1剂', ageInMonths: 12, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '预防水痘', sideEffects: '发热、接种部位红肿、少数可能出现轻微水痘样皮疹。', manufacturers: ['GSK (Varilrix)', 'MSD (Varivax)'], schoolRequirement: 'HK', dosesInfo: '共2剂。分别在12个月及18个月接种（第2剂通常与MMR合并为四合一MMRV）。' },

  // 15 Months
  { id: 'ml_13vpcv_4', name: '13价肺炎疫苗 第4剂', ageInMonths: 15, region: ['Mainland'], category: ['Paid'], costTags: ['内地自费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Pfizer (沛儿13)', '沃森生物 (沃安欣)', '康泰生物 (维民康)'] },

  // 18 Months
  { id: 'hk_dtap_ipv_booster', name: '四合一混合疫苗 加强剂', ageInMonths: 18, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Sanofi (Tetraxim)', 'GSK (Infanrix-IPV)'], schoolRequirement: 'HK', notes: '同第1剂' },
  { id: 'hk_mmrv_2', name: '麻疹、流行性腮腺炎、德国麻疹及水痘混合疫苗 第2剂', ageInMonths: 18, region: ['HK'], category: ['Gov'], costTags: ['香港免费'], purpose: '预防麻疹、流行性腮腺炎、德国麻疹及水痘', sideEffects: '发热、皮疹。', manufacturers: ['GSK (Priorix-Tetra)', 'MSD (ProQuad)'], schoolRequirement: 'HK' },
  { id: 'ml_dtap_booster', name: '百白破疫苗 加强剂', ageInMonths: 18, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['武汉生物', '成都生物', '玉溪沃森'], schoolRequirement: 'Mainland' },
  { id: 'ml_mmr_2', name: '麻腮风疫苗 第2剂', ageInMonths: 18, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['上海生物', '北京生物'], schoolRequirement: 'Mainland' },
  { id: 'ml_polio_4', name: '脊灰疫苗 第4剂', ageInMonths: 18, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['昆明生物 (OPV/bOPV)', '北生研 (IPV)', 'Sanofi (IPV)'], schoolRequirement: 'Mainland' },
  { id: 'ml_5in1_4', name: '五联疫苗 第4剂', ageInMonths: 18, region: ['Mainland'], category: ['Combo'], costTags: ['内地自费', '香港自费'], replaces: ['ml_dtap_booster', 'ml_polio_4'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['Sanofi (Pentaxim 潘太欣)'], notes: '同第1剂' },

  // 24 Months
  { id: 'ml_je_2', name: '乙脑疫苗 第2剂', ageInMonths: 24, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '同第1剂', sideEffects: '同第1剂。', manufacturers: ['成都生物 (减毒)', '辽宁成大 (灭活)', '武汉生物 (灭活)'], schoolRequirement: 'Mainland' },

  // 36 Months
  { id: 'ml_menac_1', name: 'A群C群流脑疫苗 第1剂', ageInMonths: 36, region: ['Mainland'], category: ['Free'], costTags: ['内地免费'], purpose: '预防A群和C群脑膜炎球菌引起的流行性脑脊髓膜炎', sideEffects: '轻微发热、局部红肿。', manufacturers: ['沃森生物', '智飞生物', '罗益生物'], schoolRequirement: 'Mainland', dosesInfo: '共2剂。分别在3岁、6岁接种。' },
];
