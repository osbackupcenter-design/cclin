/**
 * Code.gs — Auto-expire data tagihan
 * Deploy sebagai Web App: Execute as "Me", Access "Anyone"
 * URL /exec tidak berubah.
 */

const DATA = [
  { "bulan": "Januari 2027", "tanggal": "2027-01-18", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Januari 2027", "tanggal": "2027-01-16", "jumlah": 223719, "expiredAt": "2027-02-01" },
  { "bulan": "Januari 2027", "tanggal": "2027-01-15", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Januari 2027", "tanggal": "2027-01-09", "jumlah": 895814, "expiredAt": "2027-02-01" },
  { "bulan": "Januari 2027", "tanggal": "2027-01-22", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Januari 2027", "tanggal": "2027-01-18", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Januari 2027", "tanggal": "2027-01-25", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Januari 2027", "tanggal": "2027-01-29", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Januari 2027", "tanggal": "", "label": "BMDS", "jumlah": 207000, "expiredAt": "2027-02-01" },

  { "bulan": "Februari 2027", "tanggal": "2027-02-18", "jumlah": 186432, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-16", "jumlah": 223719, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-15", "jumlah": 186432, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-15", "jumlah": 186432, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-12", "jumlah": 186432, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-10", "jumlah": 261005, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-09", "jumlah": 186432, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-01", "jumlah": 186432, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-21", "jumlah": 144328, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-03", "jumlah": 186433, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-03", "jumlah": 186433, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-27", "jumlah": 56668, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-02-09", "jumlah": 1545818, "expiredAt": "2027-03-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-01-18", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-01-25", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Februari 2027", "tanggal": "2027-01-29", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Februari 2027", "tanggal": "", "label": "BMDS", "jumlah": 207000, "expiredAt": "2027-03-01" },

  { "bulan": "Maret 2027", "tanggal": "2027-03-18", "jumlah": 186433, "expiredAt": "2027-04-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-03-16", "jumlah": 223718, "expiredAt": "2027-04-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-03-15", "jumlah": 186433, "expiredAt": "2027-04-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-03-15", "jumlah": 186433, "expiredAt": "2027-04-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-03-12", "jumlah": 186433, "expiredAt": "2027-04-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-03-10", "jumlah": 261006, "expiredAt": "2027-04-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-03-09", "jumlah": 186433, "expiredAt": "2027-04-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-03-01", "jumlah": 186433, "expiredAt": "2027-04-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-03-21", "jumlah": 144328, "expiredAt": "2027-04-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-03-27", "jumlah": 56668, "expiredAt": "2027-04-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-01-18", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-01-25", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Maret 2027", "tanggal": "2027-01-29", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "Maret 2027", "tanggal": "", "label": "BMDS", "jumlah": 207000, "expiredAt": "2027-04-01" },

  { "bulan": "April 2027", "tanggal": "2027-04-21", "jumlah": 144328, "expiredAt": "2027-05-01" },
  { "bulan": "April 2027", "tanggal": "2027-04-26", "jumlah": 56668, "expiredAt": "2027-05-01" },
  { "bulan": "April 2027", "tanggal": "2027-04-27", "jumlah": 56668, "expiredAt": "2027-05-01" },
  { "bulan": "April 2027", "tanggal": "2027-01-18", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "April 2027", "tanggal": "2027-01-25", "jumlah": 186432, "expiredAt": "2027-02-01" },
  { "bulan": "April 2027", "tanggal": "2027-01-29", "jumlah": 186432, "expiredAt": "2027-02-01" },

  { "bulan": "Mei 2027", "tanggal": "2027-05-21", "jumlah": 144325, "expiredAt": "2027-06-01" },
  { "bulan": "Mei 2027", "tanggal": "2027-05-26", "jumlah": 56668, "expiredAt": "2027-06-01" },
  { "bulan": "Mei 2027", "tanggal": "2027-05-27", "jumlah": 56668, "expiredAt": "2027-06-01" },

  { "bulan": "Juni 2027", "tanggal": "2027-06-26", "jumlah": 56663, "expiredAt": "2027-07-01" },
  { "bulan": "Juni 2027", "tanggal": "2027-06-27", "jumlah": 56668, "expiredAt": "2027-07-01" },

  { "bulan": "Juli 2027", "tanggal": "2027-07-27", "jumlah": 56663, "expiredAt": "2027-08-01" }
];

function doGet(e) {
  const now = new Date();
  const active = DATA.filter(d => new Date(d.expiredAt) > now);

  const grouped = {};
  active.forEach(d => {
    if (!grouped[d.bulan]) grouped[d.bulan] = { items: [], subtotal: 0 };
    grouped[d.bulan].items.push(d);
    grouped[d.bulan].subtotal += d.jumlah;
  });

  const total = active.reduce((s, d) => s + d.jumlah, 0);
  const result = {
    generatedAt: now.toISOString(),
    total: total,
    bulan: Object.keys(grouped).map(k => ({
      nama: k,
      items: grouped[k].items,
      subtotal: grouped[k].subtotal
    }))
  };

  const callback = e && e.parameter && e.parameter.callback;
  if (callback && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callback)) {
    return ContentService
      .createTextOutput(callback + "(" + JSON.stringify(result) + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}
