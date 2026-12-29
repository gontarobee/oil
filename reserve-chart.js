/**
 * 資源エネルギー庁「石油備蓄の状況（推計値の速報）」PDF の表に基づく時系列。
 * 更新時は pl001 の最新 PDF を確認し、本配列を差し替えてください。
 */
/** SVG は UA/CSS によって stroke が効かず黒塗りになることがあるため、主要な色は属性でも指定する */
const CHART_LINE_STROKE = '#ff8c00';
const CHART_LINE_WIDTH = 2.75;
const CHART_GRID_STROKE = 'rgba(255,255,255,0.14)';
const CHART_POINT_FILL = '#1a1528';
const CHART_POINT_STROKE = '#ffb84d';

/** script.js の供給ダッシュボードから参照 */
const RESERVE_HISTORY = [
  { published: '2026-03-17', asOf: '2026-03-14', national: 146, private: 90, joint: 6, total: 242 },
  { published: '2026-03-18', asOf: '2026-03-15', national: 146, private: 89, joint: 6, total: 241 },
  { published: '2026-03-19', asOf: '2026-03-16', national: 146, private: 89, joint: 6, total: 241 },
  { published: '2026-03-20', asOf: '2026-03-17', national: 146, private: 90, joint: 6, total: 242 },
  { published: '2026-03-21', asOf: '2026-03-18', national: 146, private: 92, joint: 6, total: 244 },
  { published: '2026-03-22', asOf: '2026-03-19', national: 146, private: 90, joint: 6, total: 242 },
  { published: '2026-03-23', asOf: '2026-03-20', national: 146, private: 89, joint: 6, total: 241 },
  { published: '2026-03-24', asOf: '2026-03-21', national: 146, private: 88, joint: 6, total: 240 },
  { published: '2026-03-25', asOf: '2026-03-22', national: 146, private: 86, joint: 6, total: 238 },
  { published: '2026-03-26', asOf: '2026-03-23', national: 146, private: 87, joint: 6, total: 239 },
  { published: '2026-03-27', asOf: '2026-03-24', national: 146, private: 87, joint: 6, total: 239 },
  { published: '2026-03-28', asOf: '2026-03-25', national: 146, private: 87, joint: 6, total: 239 },
  { published: '2026-03-29', asOf: '2026-03-26', national: 146, private: 87, joint: 6, total: 239 },
  { published: '2026-03-30', asOf: '2026-03-27', national: 146, private: 85, joint: 6, total: 237 },
  { published: '2026-03-31', asOf: '2026-03-28', national: 146, private: 85, joint: 6, total: 237 },
  { published: '2026-04-01', asOf: '2026-03-29', national: 146, private: 83, joint: 6, total: 235 },
  { published: '2026-04-02', asOf: '2026-03-30', national: 146, private: 82, joint: 6, total: 234 },
  { published: '2026-04-03', asOf: '2026-03-31', national: 146, private: 82, joint: 6, total: 234 },
  { published: '2026-04-04', asOf: '2026-04-01', national: 146, private: 83, joint: 6, total: 235 },
  { published: '2026-04-05', asOf: '2026-04-02', national: 146, private: 81, joint: 6, total: 233 },
  { published: '2026-04-06', asOf: '2026-04-03', national: 146, private: 80, joint: 6, total: 232 },
  { published: '2026-04-07', asOf: '2026-04-04', national: 145, private: 80, joint: 6, total: 231 },
  { published: '2026-04-08', asOf: '2026-04-05', national: 143, private: 81, joint: 6, total: 230 },
  { published: '2026-04-09', asOf: '2026-04-06', national: 143, private: 81, joint: 6, total: 230 },
  { published: '2026-04-10', asOf: '2026-04-07', national: 143, private: 80, joint: 5, total: 228 },
  { published: '2026-04-11', asOf: '2026-04-08', national: 142, private: 80, joint: 5, total: 227 },
  { published: '2026-04-12', asOf: '2026-04-09', national: 141, private: 80, joint: 5, total: 226 },
  { published: '2026-04-13', asOf: '2026-04-10', national: 141, private: 78, joint: 5, total: 225 },
  { published: '2026-04-14', asOf: '2026-04-11', national: 141, private: 78, joint: 5, total: 224 },
  { published: '2026-04-15', asOf: '2026-04-12', national: 139, private: 78, joint: 5, total: 222 },
  { published: '2026-04-16', asOf: '2026-04-13', national: 138, private: 79, joint: 4, total: 221 },
  { published: '2026-04-17', asOf: '2026-04-14', national: 138, private: 78, joint: 4, total: 220 },
  { published: '2026-04-18', asOf: '2026-04-15', national: 136, private: 79, joint: 4, total: 218 },
  { published: '2026-04-19', asOf: '2026-04-16', national: 136, private: 78, joint: 3, total: 217 },
  { published: '2026-04-20', asOf: '2026-04-17', national: 135, private: 78, joint: 3, total: 216 },
  { published: '2026-04-21', asOf: '2026-04-18', national: 134, private: 79, joint: 3, total: 216 },
  { published: '2026-04-22', asOf: '2026-04-19', national: 133, private: 79, joint: 3, total: 215 },
  { published: '2026-04-23', asOf: '2026-04-20', national: 132, private: 80, joint: 3, total: 215 },
  { published: '2026-04-24', asOf: '2026-04-21', national: 131, private: 81, joint: 3, total: 214 },
  { published: '2026-04-25', asOf: '2026-04-22', national: 131, private: 81, joint: 2, total: 214 },
  { published: '2026-04-26', asOf: '2026-04-23', national: 130, private: 80, joint: 2, total: 212 },
  { published: '2026-04-27', asOf: '2026-04-24', national: 129, private: 80, joint: 2, total: 212 },
  { published: '2026-04-28', asOf: '2026-04-25', national: 128, private: 81, joint: 2, total: 211 },
  { published: '2026-04-29', asOf: '2026-04-26', national: 128, private: 81, joint: 2, total: 210 },
  { published: '2026-04-30', asOf: '2026-04-27', national: 128, private: 81, joint: 2, total: 211 },
  { published: '2026-05-01', asOf: '2026-04-28', national: 128, private: 81, joint: 2, total: 211 },
  { published: '2026-05-02', asOf: '2026-04-29', national: 127, private: 81, joint: 2, total: 209 },
  { published: '2026-05-03', asOf: '2026-04-30', national: 127, private: 80, joint: 2, total: 209 },
  { published: '2026-05-04', asOf: '2026-05-01', national: 126, private: 82, joint: 1, total: 208 },
  { published: '2026-05-05', asOf: '2026-05-02', national: 125, private: 83, joint: 1, total: 208 },
  { published: '2026-05-06', asOf: '2026-05-03', national: 123, private: 83, joint: 1, total: 207 },
  { published: '2026-05-07', asOf: '2026-05-04', national: 123, private: 83, joint: 1, total: 207 },
  { published: '2026-05-08', asOf: '2026-05-05', national: 122, private: 83, joint: 1, total: 206 },
  { published: '2026-05-09', asOf: '2026-05-06', national: 122, private: 82, joint: 1, total: 205 },
  { published: '2026-05-10', asOf: '2026-05-07', national: 121, private: 84, joint: 1, total: 206 },
  { published: '2026-05-11', asOf: '2026-05-08', national: 121, private: 83, joint: 1, total: 205 },
  { published: '2026-05-12', asOf: '2026-05-09', national: 121, private: 84, joint: 1, total: 205 },
  { published: '2026-05-13', asOf: '2026-05-10', national: 120, private: 85, joint: 1, total: 206 },
  { published: '2026-05-14', asOf: '2026-05-11', national: 120, private: 86, joint: 1, total: 207 },
  { published: '2026-05-15', asOf: '2026-05-12', national: 120, private: 87, joint: 1, total: 208 },
  { published: '2026-05-16', asOf: '2026-05-13', national: 119, private: 87, joint: 1, total: 207 },
  { published: '2026-05-17', asOf: '2026-05-14', national: 118, private: 87, joint: 1, total: 205 },
  { published: '2026-05-18', asOf: '2026-05-15', national: 117, private: 88, joint: 1, total: 206 },
  { published: '2026-05-19', asOf: '2026-05-16', national: 117, private: 87, joint: 1, total: 205 },
  { published: '2026-05-20', asOf: '2026-05-17', national: 117, private: 88, joint: 1, total: 205 },
  { published: '2026-05-21', asOf: '2026-05-18', national: 116, private: 89, joint: 1, total: 206 },
  { published: '2026-05-22', asOf: '2026-05-19', national: 115, private: 90, joint: 1, total: 205 },
  { published: '2026-05-23', asOf: '2026-05-20', national: 113, private: 90, joint: 1, total: 204 },
  { published: '2026-05-24', asOf: '2026-05-21', national: 112, private: 90, joint: 1, total: 203 },
  { published: '2026-05-25', asOf: '2026-05-22', national: 112, private: 89, joint: 1, total: 202 },
  { published: '2026-05-26', asOf: '2026-05-23', national: 112, private: 90, joint: 1, total: 203 },
  { published: '2026-05-27', asOf: '2026-05-24', national: 111, private: 92, joint: 1, total: 203 },
  { published: '2026-05-28', asOf: '2026-05-25', national: 111, private: 91, joint: 2, total: 203 },
  { published: '2026-05-29', asOf: '2026-05-26', national: 110, private: 92, joint: 2, total: 204 },
  { published: '2026-05-30', asOf: '2026-05-27', national: 110, private: 92, joint: 2, total: 204 },
  { published: '2026-05-31', asOf: '2026-05-28', national: 109, private: 92, joint: 2, total: 203 },
  { published: '2026-06-01', asOf: '2026-05-29', national: 109, private: 92, joint: 2, total: 203 },
  { published: '2026-06-02', asOf: '2026-05-30', national: 109, private: 92, joint: 2, total: 203 },
  { published: '2026-06-03', asOf: '2026-05-31', national: 109, private: 91, joint: 3, total: 203 },
  { published: '2026-06-04', asOf: '2026-06-01', national: 109, private: 91, joint: 3, total: 203 },
  { published: '2026-06-05', asOf: '2026-06-02', national: 109, private: 90, joint: 3, total: 202 },
  { published: '2026-06-06', asOf: '2026-06-03', national: 109, private: 91, joint: 3, total: 202 },
  { published: '2026-06-07', asOf: '2026-06-04', national: 108, private: 92, joint: 3, total: 203 },
  { published: '2026-06-08', asOf: '2026-06-05', national: 108, private: 92, joint: 3, total: 202 },
  { published: '2026-06-09', asOf: '2026-06-06', national: 108, private: 90, joint: 3, total: 201 },
  { published: '2026-06-10', asOf: '2026-06-07', national: 108, private: 91, joint: 3, total: 201 },
  { published: '2026-06-11', asOf: '2026-06-08', national: 107, private: 92, joint: 3, total: 201 },
  { published: '2026-06-12', asOf: '2026-06-09', national: 107, private: 92, joint: 3, total: 202 },
  { published: '2026-06-13', asOf: '2026-06-10', national: 107, private: 92, joint: 3, total: 201 },
  { published: '2026-06-14', asOf: '2026-06-11', national: 107, private: 91, joint: 3, total: 201 },
  { published: '2026-06-15', asOf: '2026-06-12', national: 106, private: 90, joint: 3, total: 199 },
  { published: '2026-06-16', asOf: '2026-06-13', national: 106, private: 91, joint: 3, total: 200 },
  { published: '2026-06-17', asOf: '2026-06-14', national: 106, private: 92, joint: 3, total: 200 },
  { published: '2026-06-18', asOf: '2026-06-15', national: 106, private: 91, joint: 3, total: 200 },
  { published: '2026-06-19', asOf: '2026-06-16', national: 106, private: 92, joint: 3, total: 201 },
  { published: '2026-06-20', asOf: '2026-06-17', national: 106, private: 91, joint: 3, total: 200 },
  { published: '2026-06-21', asOf: '2026-06-18', national: 106, private: 91, joint: 3, total: 199 },
  { published: '2026-06-22', asOf: '2026-06-19', national: 106, private: 91, joint: 3, total: 199 },
  { published: '2026-06-23', asOf: '2026-06-20', national: 106, private: 91, joint: 3, total: 200 },
  { published: '2026-06-24', asOf: '2026-06-21', national: 106, private: 92, joint: 3, total: 201 },
  { published: '2026-06-25', asOf: '2026-06-22', national: 106, private: 93, joint: 3, total: 202 },
  { published: '2026-06-26', asOf: '2026-06-23', national: 106, private: 93, joint: 3, total: 202 },
  { published: '2026-06-27', asOf: '2026-06-24', national: 106, private: 95, joint: 3, total: 203 },
  { published: '2026-06-28', asOf: '2026-06-25', national: 106, private: 94, joint: 3, total: 203 },
  { published: '2026-06-29', asOf: '2026-06-26', national: 106, private: 94, joint: 3, total: 202 },
  { published: '2026-06-30', asOf: '2026-06-27', national: 106, private: 92, joint: 3, total: 201 },
  { published: '2026-07-01', asOf: '2026-06-28', national: 106, private: 91, joint: 3, total: 200 },
  { published: '2026-07-02', asOf: '2026-06-29', national: 106, private: 91, joint: 3, total: 199 },
  { published: '2026-07-03', asOf: '2026-06-30', national: 105, private: 91, joint: 3, total: 199 },
  { published: '2026-07-04', asOf: '2026-07-01', national: 105, private: 91, joint: 3, total: 199 },
  { published: '2026-07-05', asOf: '2026-07-02', national: 105, private: 92, joint: 3, total: 200 },
  { published: '2026-07-06', asOf: '2026-07-03', national: 105, private: 92, joint: 3, total: 200 },
  { published: '2026-07-07', asOf: '2026-07-04', national: 105, private: 91, joint: 3, total: 199 },
  { published: '2026-07-08', asOf: '2026-07-05', national: 105, private: 91, joint: 3, total: 199 },
  { published: '2026-07-09', asOf: '2026-07-06', national: 105, private: 94, joint: 4, total: 203 },
  { published: '2026-07-10', asOf: '2026-07-07', national: 104, private: 95, joint: 4, total: 204 },
  { published: '2026-07-11', asOf: '2026-07-08', national: 104, private: 95, joint: 4, total: 203 },
  { published: '2026-07-12', asOf: '2026-07-09', national: 104, private: 94, joint: 4, total: 202 },
  { published: '2026-07-13', asOf: '2026-07-10', national: 104, private: 93, joint: 4, total: 201 },
  { published: '2026-07-14', asOf: '2026-07-11', national: 104, private: 94, joint: 4, total: 201 },
  { published: '2026-07-15', asOf: '2026-07-12', national: 104, private: 94, joint: 4, total: 201 },
  { published: '2026-07-16', asOf: '2026-07-13', national: 103, private: 95, joint: 4, total: 202 },
  { published: '2026-07-17', asOf: '2026-07-14', national: 103, private: 97, joint: 4, total: 203 },
  { published: '2026-07-18', asOf: '2026-07-15', national: 103, private: 98, joint: 4, total: 204 },
  { published: '2026-07-19', asOf: '2026-07-16', national: 103, private: 97, joint: 4, total: 204 },
  { published: '2026-07-21', asOf: '2026-07-18', national: 103, private: 97, joint: 4, total: 203 },
  { published: '2026-07-22', asOf: '2026-07-19', national: 103, private: 95, joint: 4, total: 202 },
  { published: '2026-07-23', asOf: '2026-07-20', national: 103, private: 96, joint: 4, total: 202 },
  { published: '2026-07-24', asOf: '2026-07-21', national: 103, private: 96, joint: 4, total: 203 },
  { published: '2026-07-25', asOf: '2026-07-22', national: 103, private: 96, joint: 4, total: 203 },
  { published: '2026-07-26', asOf: '2026-07-23', national: 103, private: 95, joint: 4, total: 202 },
  { published: '2026-07-27', asOf: '2026-07-24', national: 103, private: 95, joint: 4, total: 202 },
  { published: '2026-07-28', asOf: '2026-07-25', national: 103, private: 95, joint: 4, total: 202 },
  { published: '2026-07-29', asOf: '2026-07-26', national: 103, private: 94, joint: 4, total: 201 },
  { published: '2026-07-30', asOf: '2026-07-27', national: 103, private: 95, joint: 4, total: 202 },
  { published: '2026-07-31', asOf: '2026-07-28', national: 103, private: 96, joint: 4, total: 203 },
  { published: '2026-08-01', asOf: '2026-07-29', national: 103, private: 95, joint: 4, total: 202 },
  { published: '2026-08-02', asOf: '2026-07-30', national: 103, private: 97, joint: 4, total: 204 },
  { published: '2026-08-03', asOf: '2026-07-31', national: 103, private: 97, joint: 4, total: 203 },
  { published: '2026-08-04', asOf: '2026-08-01', national: 103, private: 95, joint: 4, total: 202 },
  { published: '2026-08-05', asOf: '2026-08-02', national: 103, private: 96, joint: 4, total: 202 },
  { published: '2026-08-06', asOf: '2026-08-03', national: 103, private: 95, joint: 4, total: 202 },
  { published: '2026-08-07', asOf: '2026-08-04', national: 103, private: 98, joint: 4, total: 205 },
  { published: '2026-08-08', asOf: '2026-08-05', national: 103, private: 97, joint: 4, total: 204 },
  { published: '2026-08-09', asOf: '2026-08-06', national: 103, private: 97, joint: 4, total: 203 },
  { published: '2026-08-10', asOf: '2026-08-07', national: 103, private: 96, joint: 4, total: 202 },
  { published: '2026-08-11', asOf: '2026-08-08', national: 103, private: 94, joint: 4, total: 201 },
  { published: '2026-08-12', asOf: '2026-08-09', national: 103, private: 93, joint: 4, total: 199 },
  { published: '2026-08-13', asOf: '2026-08-10', national: 103, private: 93, joint: 4, total: 199 },
  { published: '2026-08-14', asOf: '2026-08-11', national: 103, private: 94, joint: 4, total: 200 },
  { published: '2026-08-15', asOf: '2026-08-12', national: 103, private: 95, joint: 4, total: 202 },
  { published: '2026-08-16', asOf: '2026-08-13', national: 103, private: 97, joint: 4, total: 204 },
  { published: '2026-08-17', asOf: '2026-08-14', national: 103, private: 99, joint: 4, total: 205 },
  { published: '2026-08-18', asOf: '2026-08-15', national: 103, private: 98, joint: 4, total: 205 },
  { published: '2026-08-19', asOf: '2026-08-16', national: 103, private: 99, joint: 4, total: 205 },
  { published: '2026-08-20', asOf: '2026-08-17', national: 103, private: 98, joint: 4, total: 204 },
  { published: '2026-08-21', asOf: '2026-08-18', national: 103, private: 98, joint: 4, total: 205 },
  { published: '2026-08-22', asOf: '2026-08-19', national: 103, private: 98, joint: 4, total: 205 },
  { published: '2026-08-23', asOf: '2026-08-20', national: 103, private: 98, joint: 4, total: 205 },
  { published: '2026-08-24', asOf: '2026-08-21', national: 103, private: 98, joint: 4, total: 204 },
  { published: '2026-08-25', asOf: '2026-08-22', national: 103, private: 97, joint: 4, total: 204 },
  { published: '2026-08-26', asOf: '2026-08-23', national: 103, private: 97, joint: 4, total: 203 },
  { published: '2026-08-27', asOf: '2026-08-24', national: 103, private: 97, joint: 4, total: 203 },
  { published: '2026-08-28', asOf: '2026-08-25', national: 103, private: 97, joint: 4, total: 203 },
  { published: '2026-08-29', asOf: '2026-08-26', national: 103, private: 96, joint: 4, total: 202 },
  { published: '2026-08-30', asOf: '2026-08-27', national: 103, private: 95, joint: 4, total: 201 },
  { published: '2026-08-31', asOf: '2026-08-28', national: 103, private: 94, joint: 4, total: 200 },
  { published: '2026-09-01', asOf: '2026-08-29', national: 103, private: 95, joint: 4, total: 201 },
  { published: '2026-09-02', asOf: '2026-08-30', national: 103, private: 94, joint: 4, total: 200 },
  { published: '2026-09-03', asOf: '2026-08-31', national: 103, private: 93, joint: 4, total: 200 },
  { published: '2026-09-04', asOf: '2026-09-01', national: 103, private: 94, joint: 4, total: 200 },
  { published: '2026-09-05', asOf: '2026-09-02', national: 103, private: 95, joint: 4, total: 201 },
  { published: '2026-09-06', asOf: '2026-09-03', national: 103, private: 94, joint: 4, total: 201 },
  { published: '2026-09-07', asOf: '2026-09-04', national: 103, private: 94, joint: 4, total: 200 },
  { published: '2026-09-08', asOf: '2026-09-05', national: 103, private: 94, joint: 4, total: 200 },
  { published: '2026-09-09', asOf: '2026-09-06', national: 103, private: 93, joint: 4, total: 199 },
  { published: '2026-09-10', asOf: '2026-09-07', national: 103, private: 95, joint: 4, total: 201 },
  { published: '2026-09-11', asOf: '2026-09-08', national: 103, private: 94, joint: 4, total: 200 },
  { published: '2026-09-12', asOf: '2026-09-09', national: 103, private: 93, joint: 4, total: 199 },
  { published: '2026-09-13', asOf: '2026-09-10', national: 103, private: 94, joint: 4, total: 200 },
  { published: '2026-09-14', asOf: '2026-09-11', national: 103, private: 94, joint: 4, total: 201 },
  { published: '2026-09-15', asOf: '2026-09-12', national: 102, private: 94, joint: 4, total: 200 },
  { published: '2026-09-16', asOf: '2026-09-13', national: 102, private: 94, joint: 4, total: 201 },
  { published: '2026-09-18', asOf: '2026-09-15', national: 102, private: 93, joint: 4, total: 199 },
  { published: '2026-09-19', asOf: '2026-09-16', national: 102, private: 93, joint: 4, total: 199 },
  { published: '2026-09-20', asOf: '2026-09-17', national: 102, private: 94, joint: 4, total: 200 },
  { published: '2026-09-21', asOf: '2026-09-18', national: 102, private: 94, joint: 4, total: 200 },
  { published: '2026-09-23', asOf: '2026-09-20', national: 102, private: 94, joint: 4, total: 200 },
  { published: '2026-09-24', asOf: '2026-09-21', national: 102, private: 94, joint: 4, total: 200 },
  { published: '2026-09-25', asOf: '2026-09-22', national: 102, private: 92, joint: 4, total: 198 },
  { published: '2026-09-26', asOf: '2026-09-23', national: 102, private: 91, joint: 4, total: 197 },
  { published: '2026-09-27', asOf: '2026-09-24', national: 102, private: 90, joint: 4, total: 196 },
  { published: '2026-09-28', asOf: '2026-09-25', national: 102, private: 89, joint: 4, total: 195 },
  { published: '2026-09-29', asOf: '2026-09-26', national: 102, private: 92, joint: 4, total: 199 },
  { published: '2026-09-30', asOf: '2026-09-27', national: 102, private: 92, joint: 4, total: 198 },
  { published: '2026-10-01', asOf: '2026-09-28', national: 102, private: 91, joint: 4, total: 197 },
  { published: '2026-10-02', asOf: '2026-09-29', national: 102, private: 91, joint: 4, total: 197 },
  { published: '2026-10-03', asOf: '2026-09-30', national: 102, private: 91, joint: 4, total: 197 },
  { published: '2026-10-04', asOf: '2026-10-01', national: 102, private: 91, joint: 5, total: 198 },
  { published: '2026-10-05', asOf: '2026-10-02', national: 102, private: 93, joint: 5, total: 200 },
  { published: '2026-10-06', asOf: '2026-10-03', national: 102, private: 93, joint: 5, total: 200 },
  { published: '2026-10-07', asOf: '2026-10-04', national: 102, private: 93, joint: 5, total: 200 },
  { published: '2026-10-08', asOf: '2026-10-05', national: 102, private: 93, joint: 5, total: 200 },
  { published: '2026-10-09', asOf: '2026-10-06', national: 102, private: 95, joint: 5, total: 202 },
  { published: '2026-10-10', asOf: '2026-10-07', national: 102, private: 96, joint: 5, total: 203 },
  { published: '2026-10-11', asOf: '2026-10-08', national: 102, private: 95, joint: 5, total: 203 },
  { published: '2026-10-12', asOf: '2026-10-09', national: 102, private: 95, joint: 5, total: 202 },
  { published: '2026-10-13', asOf: '2026-10-10', national: 102, private: 95, joint: 5, total: 202 },
  { published: '2026-10-14', asOf: '2026-10-11', national: 102, private: 94, joint: 5, total: 202 },
  { published: '2026-10-15', asOf: '2026-10-12', national: 102, private: 94, joint: 5, total: 201 },
  { published: '2026-10-16', asOf: '2026-10-13', national: 102, private: 94, joint: 5, total: 201 },
  { published: '2026-10-17', asOf: '2026-10-14', national: 102, private: 94, joint: 5, total: 202 },
  { published: '2026-10-19', asOf: '2026-10-16', national: 102, private: 93, joint: 5, total: 200 },
  { published: '2026-10-20', asOf: '2026-10-17', national: 102, private: 93, joint: 5, total: 201 },
  { published: '2026-10-21', asOf: '2026-10-18', national: 102, private: 94, joint: 5, total: 202 },
  { published: '2026-10-22', asOf: '2026-10-19', national: 102, private: 94, joint: 5, total: 202 },
  { published: '2026-10-24', asOf: '2026-10-21', national: 102, private: 96, joint: 5, total: 203 },
  { published: '2026-10-25', asOf: '2026-10-22', national: 102, private: 94, joint: 5, total: 201 },
  { published: '2026-10-26', asOf: '2026-10-23', national: 102, private: 94, joint: 5, total: 201 },
  { published: '2026-10-27', asOf: '2026-10-24', national: 101, private: 94, joint: 5, total: 200 },
  { published: '2026-10-29', asOf: '2026-10-26', national: 101, private: 94, joint: 5, total: 200 },
  { published: '2026-10-30', asOf: '2026-10-27', national: 101, private: 95, joint: 5, total: 201 },
  { published: '2026-10-31', asOf: '2026-10-28', national: 101, private: 94, joint: 5, total: 201 },
  { published: '2026-11-01', asOf: '2026-10-29', national: 101, private: 94, joint: 5, total: 200 },
  { published: '2026-11-02', asOf: '2026-10-30', national: 101, private: 94, joint: 5, total: 200 },
  { published: '2026-11-03', asOf: '2026-10-31', national: 101, private: 92, joint: 5, total: 199 },
  { published: '2026-11-04', asOf: '2026-11-01', national: 101, private: 94, joint: 5, total: 200 },
  { published: '2026-11-05', asOf: '2026-11-02', national: 101, private: 95, joint: 5, total: 201 },
  { published: '2026-11-06', asOf: '2026-11-03', national: 101, private: 95, joint: 5, total: 201 },
  { published: '2026-11-07', asOf: '2026-11-04', national: 101, private: 94, joint: 5, total: 200 },
  { published: '2026-11-08', asOf: '2026-11-05', national: 101, private: 95, joint: 5, total: 201 },
  { published: '2026-11-09', asOf: '2026-11-06', national: 101, private: 97, joint: 4, total: 202 },
  { published: '2026-11-10', asOf: '2026-11-07', national: 101, private: 100, joint: 4, total: 205 },
  { published: '2026-11-11', asOf: '2026-11-08', national: 101, private: 99, joint: 4, total: 204 },
  { published: '2026-11-12', asOf: '2026-11-09', national: 101, private: 98, joint: 4, total: 203 },
  { published: '2026-11-13', asOf: '2026-11-10', national: 101, private: 99, joint: 4, total: 204 },
  { published: '2026-11-14', asOf: '2026-11-11', national: 101, private: 98, joint: 4, total: 203 },
  { published: '2026-11-15', asOf: '2026-11-12', national: 101, private: 98, joint: 4, total: 203 },
  { published: '2026-11-16', asOf: '2026-11-13', national: 101, private: 98, joint: 4, total: 203 },
  { published: '2026-11-17', asOf: '2026-11-14', national: 101, private: 96, joint: 4, total: 201 },
  { published: '2026-11-18', asOf: '2026-11-15', national: 101, private: 96, joint: 4, total: 201 },
  { published: '2026-11-19', asOf: '2026-11-16', national: 101, private: 95, joint: 4, total: 200 },
  { published: '2026-11-20', asOf: '2026-11-17', national: 101, private: 96, joint: 4, total: 201 },
  { published: '2026-11-21', asOf: '2026-11-18', national: 101, private: 95, joint: 4, total: 200 },
  { published: '2026-11-22', asOf: '2026-11-19', national: 101, private: 95, joint: 4, total: 200 },
  { published: '2026-11-23', asOf: '2026-11-20', national: 101, private: 95, joint: 4, total: 200 },
  { published: '2026-11-24', asOf: '2026-11-21', national: 101, private: 94, joint: 4, total: 199 },
  { published: '2026-11-25', asOf: '2026-11-22', national: 101, private: 95, joint: 4, total: 200 },
  { published: '2026-11-26', asOf: '2026-11-23', national: 101, private: 95, joint: 4, total: 200 },
  { published: '2026-11-27', asOf: '2026-11-24', national: 101, private: 96, joint: 4, total: 201 },
  { published: '2026-11-29', asOf: '2026-11-26', national: 101, private: 95, joint: 4, total: 200 },
  { published: '2026-11-30', asOf: '2026-11-27', national: 101, private: 94, joint: 5, total: 200 },
  { published: '2026-12-01', asOf: '2026-11-28', national: 101, private: 93, joint: 5, total: 199 },
  { published: '2026-12-02', asOf: '2026-11-29', national: 101, private: 94, joint: 5, total: 199 },
  { published: '2026-12-03', asOf: '2026-11-30', national: 101, private: 95, joint: 5, total: 201 },
  { published: '2026-12-04', asOf: '2026-12-01', national: 101, private: 95, joint: 5, total: 200 },
  { published: '2026-12-05', asOf: '2026-12-02', national: 101, private: 95, joint: 5, total: 201 },
  { published: '2026-12-06', asOf: '2026-12-03', national: 101, private: 96, joint: 5, total: 202 },
  { published: '2026-12-07', asOf: '2026-12-04', national: 101, private: 97, joint: 5, total: 203 },
  { published: '2026-12-10', asOf: '2026-12-07', national: 101, private: 97, joint: 5, total: 203 },
  { published: '2026-12-11', asOf: '2026-12-08', national: 101, private: 96, joint: 5, total: 201 },
  { published: '2026-12-12', asOf: '2026-12-09', national: 101, private: 95, joint: 6, total: 202 },
  { published: '2026-12-13', asOf: '2026-12-10', national: 101, private: 95, joint: 6, total: 201 },
  { published: '2026-12-14', asOf: '2026-12-11', national: 101, private: 95, joint: 6, total: 202 },
  { published: '2026-12-15', asOf: '2026-12-12', national: 101, private: 100, joint: 7, total: 208 },
  { published: '2026-12-16', asOf: '2026-12-13', national: 102, private: 98, joint: 8, total: 208 },
  { published: '2026-12-17', asOf: '2026-12-14', national: 102, private: 99, joint: 8, total: 209 },
  { published: '2026-12-18', asOf: '2026-12-15', national: 102, private: 100, joint: 8, total: 211 },
  { published: '2026-12-19', asOf: '2026-12-16', national: 102, private: 99, joint: 8, total: 209 },
  { published: '2026-12-20', asOf: '2026-12-17', national: 102, private: 99, joint: 8, total: 209 },
  { published: '2026-12-21', asOf: '2026-12-18', national: 102, private: 98, joint: 8, total: 208 },
  { published: '2026-12-22', asOf: '2026-12-19', national: 102, private: 101, joint: 8, total: 212 },
  { published: '2026-12-23', asOf: '2026-12-20', national: 102, private: 100, joint: 8, total: 210 },
  { published: '2026-12-24', asOf: '2026-12-21', national: 102, private: 100, joint: 8, total: 210 },
  { published: '2026-12-25', asOf: '2026-12-22', national: 102, private: 100, joint: 8, total: 210 },
  { published: '2026-12-26', asOf: '2026-12-23', national: 102, private: 101, joint: 9, total: 212 },
  { published: '2026-12-27', asOf: '2026-12-24', national: 102, private: 100, joint: 9, total: 212 },
  { published: '2026-12-28', asOf: '2026-12-25', national: 102, private: 100, joint: 9, total: 211 },
];

function formatMd(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${m}/${d}`;
}

function formatJaDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${y}年${m}月${d}日`;
}

/** 横軸ラベルが重ならないよう、等間隔で最大 max 個のインデックスだけ返す */
function xLabelIndices(n, max) {
  if (n <= 0) return [];
  if (n <= max) return Array.from({ length: n }, (_, i) => i);
  const raw = [];
  for (let k = 0; k < max; k++) {
    raw.push(Math.round((k / (max - 1)) * (n - 1)));
  }
  return [...new Set(raw)].sort((a, b) => a - b);
}

function buildChart() {
  const wrap = document.getElementById('reserveChartWrap');
  const hint = document.getElementById('chartHint');
  const tbody = document.getElementById('reserveHistoryBody');
  if (!wrap || !tbody) return;

  const defaultChartHint =
    (hint && hint.textContent.trim()) ||
    '横軸の日付は見やすさのため間引きです。全件は下の表で確認できます。点にマウスを当てると公表日・データ時点・内訳が表示されます。';

  const data = RESERVE_HISTORY;
  const vals = data.map((r) => r.total);
  const yMin = Math.min(...vals) - 2;
  const yMax = Math.max(...vals) + 2;

  const W = 720;
  const H = 260;
  const padL = 44;
  const padR = 16;
  const padT = 16;
  const padB = 52;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const n = data.length;

  const xAt = (i) => padL + (n === 1 ? plotW / 2 : (i / (n - 1)) * plotW);
  const yAt = (v) => padT + (1 - (v - yMin) / (yMax - yMin)) * plotH;

  const points = data.map((row, i) => ({
    x: xAt(i),
    y: yAt(row.total),
    row,
    i,
  }));

  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const yTicks = 4;
  let gridAndY = '';
  for (let t = 0; t <= yTicks; t++) {
    const v = yMin + (t / yTicks) * (yMax - yMin);
    const y = yAt(v);
    gridAndY += `<line class="reserve-chart-grid" x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${CHART_GRID_STROKE}" stroke-width="1" />`;
    gridAndY += `<text class="reserve-chart-ytick" x="${padL - 8}" y="${y + 4}">${Math.round(v)}</text>`;
  }

  const maxXLabels = 11;
  const xIdx = xLabelIndices(n, maxXLabels);
  let xLabels = '';
  xIdx.forEach((i) => {
    const p = points[i];
    xLabels += `<text class="reserve-chart-xtick" text-anchor="middle" x="${p.x}" y="${H - 22}">${formatMd(p.row.asOf)}</text>`;
  });

  let circles = '';
  points.forEach((p) => {
    const title = `公表: ${formatJaDate(p.row.published)} / データ時点: ${formatJaDate(p.row.asOf)} / 合計 ${p.row.total}日分（国${p.row.national}・民${p.row.private}・産油国${p.row.joint}）`;
    circles += `<circle class="reserve-chart-point" role="button" tabindex="0" cx="${p.x}" cy="${p.y}" r="6" data-i="${p.i}" fill="${CHART_POINT_FILL}" stroke="${CHART_POINT_STROKE}" stroke-width="2">
      <title>${title}</title>
    </circle>`;
  });

  wrap.innerHTML = `
    <svg class="reserve-chart-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-label="備蓄日数合計の推移">
      ${gridAndY}
      <text class="reserve-chart-axis-label" x="${(padL + W - padR) / 2}" y="${H - 4}" text-anchor="middle">データ時点（月/日）</text>
      ${pathD ? `<path class="reserve-chart-line" d="${pathD}" fill="none" stroke="${CHART_LINE_STROKE}" stroke-width="${CHART_LINE_WIDTH}" stroke-linecap="round" stroke-linejoin="round" />` : ''}
      ${circles}
      ${xLabels}
    </svg>
  `;

  tbody.innerHTML = data
    .slice()
    .reverse()
    .map(
      (r) =>
        `<tr>
          <td>${formatJaDate(r.published)}</td>
          <td>${formatJaDate(r.asOf)}</td>
          <td>${r.national}</td>
          <td>${r.private}</td>
          <td>${r.joint}</td>
          <td><strong>${r.total}</strong></td>
        </tr>`,
    )
    .join('');

  wrap.querySelectorAll('.reserve-chart-point').forEach((el) => {
    const i = Number(el.getAttribute('data-i'));
    const row = data[i];
    const text = `公表 ${formatJaDate(row.published)} ／ データ時点 ${formatJaDate(row.asOf)} ／ 合計 ${row.total}日分（国家${row.national}・民間${row.private}・産油国${row.joint}）`;
    el.addEventListener('mouseenter', () => {
      if (hint) hint.textContent = text;
    });
    el.addEventListener('mouseleave', () => {
      if (hint) hint.textContent = defaultChartHint;
    });
    el.addEventListener('focus', () => {
      if (hint) hint.textContent = text;
    });
    el.addEventListener('blur', () => {
      if (hint) hint.textContent = defaultChartHint;
    });
  });
}

window.RESERVE_HISTORY = RESERVE_HISTORY;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', buildChart);
} else {
  buildChart();
}
