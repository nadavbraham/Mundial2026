export const GROUPS_DATA = [
  { name: "A", teams: [{ n: "Mexico", nHe: "מקסיקו", f: "🇲🇽" }, { n: "South Africa", nHe: "דרום אפריקה", f: "🇿🇦" }, { n: "South Korea", nHe: "קוריאה הדרומית", f: "🇰🇷" }, { n: "Czechia", nHe: "צ'כיה", f: "🇨🇿" }] },
  { name: "B", teams: [{ n: "Canada", nHe: "קנדה", f: "🇨🇦" }, { n: "Bosnia", nHe: "בוסניה", f: "🇧🇦" }, { n: "Qatar", nHe: "קטאר", f: "🇶🇦" }, { n: "Switzerland", nHe: "שוויץ", f: "🇨🇭" }] },
  { name: "C", teams: [{ n: "Brazil", nHe: "ברזיל", f: "🇧🇷" }, { n: "Morocco", nHe: "מרוקו", f: "🇲🇦" }, { n: "Haiti", nHe: "האיטי", f: "🇭🇹" }, { n: "Scotland", nHe: "סקוטלנד", f: "🏴󠁧󠁢󠁳󠁣󠁴󠁿" }] },
  { name: "D", teams: [{ n: "USA", nHe: 'ארה"ב', f: "🇺🇸" }, { n: "Paraguay", nHe: "פרגוואי", f: "🇵🇾" }, { n: "Australia", nHe: "אוסטרליה", f: "🇦🇺" }, { n: "Turkey", nHe: "טורקיה", f: "🇹🇷" }] },
  { name: "E", teams: [{ n: "Germany", nHe: "גרמניה", f: "🇩🇪" }, { n: "Curaçao", nHe: "קוראסאו", f: "🇨🇼" }, { n: "Ivory Coast", nHe: "חוף השנהב", f: "🇨🇮" }, { n: "Ecuador", nHe: "אקוודור", f: "🇪🇨" }] },
  { name: "F", teams: [{ n: "Netherlands", nHe: "הולנד", f: "🇳🇱" }, { n: "Japan", nHe: "יפן", f: "🇯🇵" }, { n: "Sweden", nHe: "שוודיה", f: "🇸🇪" }, { n: "Tunisia", nHe: "תוניסיה", f: "🇹🇳" }] },
  { name: "G", teams: [{ n: "Belgium", nHe: "בלגיה", f: "🇧🇪" }, { n: "Egypt", nHe: "מצרים", f: "🇪🇬" }, { n: "Iran", nHe: "איראן", f: "🇮🇷" }, { n: "New Zealand", nHe: "ניו זילנד", f: "🇳🇿" }] },
  { name: "H", teams: [{ n: "Spain", nHe: "ספרד", f: "🇪🇸" }, { n: "Cabo Verde", nHe: "כף ורדה", f: "🇨🇻" }, { n: "Saudi Arabia", nHe: "ערב הסעודית", f: "🇸🇦" }, { n: "Uruguay", nHe: "אורוגוואי", f: "🇺🇾" }] },
  { name: "I", teams: [{ n: "France", nHe: "צרפת", f: "🇫🇷" }, { n: "Senegal", nHe: "סנגל", f: "🇸🇳" }, { n: "Iraq", nHe: "עיראק", f: "🇮🇶" }, { n: "Norway", nHe: "נורווגיה", f: "🇳🇴" }] },
  { name: "J", teams: [{ n: "Argentina", nHe: "ארגנטינה", f: "🇦🇷" }, { n: "Algeria", nHe: "אלג'יריה", f: "🇩🇿" }, { n: "Austria", nHe: "אוסטריה", f: "🇦🇹" }, { n: "Jordan", nHe: "ירדן", f: "🇯🇴" }] },
  { name: "K", teams: [{ n: "Portugal", nHe: "פורטוגל", f: "🇵🇹" }, { n: "DR Congo", nHe: "קונגו DR", f: "🇨🇩" }, { n: "Uzbekistan", nHe: "אוזבקיסטן", f: "🇺🇿" }, { n: "Colombia", nHe: "קולומביה", f: "🇨🇴" }] },
  { name: "L", teams: [{ n: "England", nHe: "אנגליה", f: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" }, { n: "Croatia", nHe: "קרואטיה", f: "🇭🇷" }, { n: "Ghana", nHe: "גאנה", f: "🇬🇭" }, { n: "Panama", nHe: "פנמה", f: "🇵🇦" }] },
];

export const INITIAL_GAMES = [
  { id: 1, homeKey: "Mexico", awayKey: "South Africa", hf: "🇲🇽", af: "🇿🇦", status: "open", result: null, group: "A", date: "11 Jun" },
  { id: 2, homeKey: "South Korea", awayKey: "Czechia", hf: "🇰🇷", af: "🇨🇿", status: "open", result: null, group: "A", date: "11 Jun" },
  { id: 3, homeKey: "Canada", awayKey: "Bosnia", hf: "🇨🇦", af: "🇧🇦", status: "open", result: null, group: "B", date: "12 Jun" },
  { id: 4, homeKey: "Qatar", awayKey: "Switzerland", hf: "🇶🇦", af: "🇨🇭", status: "open", result: null, group: "B", date: "13 Jun" },
  { id: 5, homeKey: "Brazil", awayKey: "Morocco", hf: "🇧🇷", af: "🇲🇦", status: "open", result: null, group: "C", date: "13 Jun" },
  { id: 6, homeKey: "Haiti", awayKey: "Scotland", hf: "🇭🇹", af: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", status: "open", result: null, group: "C", date: "13 Jun" },
  { id: 7, homeKey: "USA", awayKey: "Paraguay", hf: "🇺🇸", af: "🇵🇾", status: "open", result: null, group: "D", date: "12 Jun" },
  { id: 8, homeKey: "Australia", awayKey: "Turkey", hf: "🇦🇺", af: "🇹🇷", status: "open", result: null, group: "D", date: "13 Jun" },
  { id: 9, homeKey: "Germany", awayKey: "Curaçao", hf: "🇩🇪", af: "🇨🇼", status: "open", result: null, group: "E", date: "14 Jun" },
  { id: 10, homeKey: "Ivory Coast", awayKey: "Ecuador", hf: "🇨🇮", af: "🇪🇨", status: "open", result: null, group: "E", date: "14 Jun" },
  { id: 11, homeKey: "Netherlands", awayKey: "Japan", hf: "🇳🇱", af: "🇯🇵", status: "open", result: null, group: "F", date: "14 Jun" },
  { id: 12, homeKey: "Sweden", awayKey: "Tunisia", hf: "🇸🇪", af: "🇹🇳", status: "open", result: null, group: "F", date: "14 Jun" },
  { id: 13, homeKey: "Belgium", awayKey: "Egypt", hf: "🇧🇪", af: "🇪🇬", status: "open", result: null, group: "G", date: "15 Jun" },
  { id: 14, homeKey: "Iran", awayKey: "New Zealand", hf: "🇮🇷", af: "🇳🇿", status: "open", result: null, group: "G", date: "15 Jun" },
  { id: 15, homeKey: "Spain", awayKey: "Cabo Verde", hf: "🇪🇸", af: "🇨🇻", status: "open", result: null, group: "H", date: "15 Jun" },
  { id: 16, homeKey: "Saudi Arabia", awayKey: "Uruguay", hf: "🇸🇦", af: "🇺🇾", status: "open", result: null, group: "H", date: "15 Jun" },
  { id: 17, homeKey: "France", awayKey: "Senegal", hf: "🇫🇷", af: "🇸🇳", status: "open", result: null, group: "I", date: "16 Jun" },
  { id: 18, homeKey: "Iraq", awayKey: "Norway", hf: "🇮🇶", af: "🇳🇴", status: "open", result: null, group: "I", date: "16 Jun" },
  { id: 19, homeKey: "Argentina", awayKey: "Algeria", hf: "🇦🇷", af: "🇩🇿", status: "open", result: null, group: "J", date: "16 Jun" },
  { id: 20, homeKey: "Austria", awayKey: "Jordan", hf: "🇦🇹", af: "🇯🇴", status: "open", result: null, group: "J", date: "16 Jun" },
  { id: 21, homeKey: "Portugal", awayKey: "DR Congo", hf: "🇵🇹", af: "🇨🇩", status: "open", result: null, group: "K", date: "17 Jun" },
  { id: 22, homeKey: "Uzbekistan", awayKey: "Colombia", hf: "🇺🇿", af: "🇨🇴", status: "open", result: null, group: "K", date: "17 Jun" },
  { id: 23, homeKey: "England", awayKey: "Croatia", hf: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", af: "🇭🇷", status: "open", result: null, group: "L", date: "17 Jun" },
  { id: 24, homeKey: "Ghana", awayKey: "Panama", hf: "🇬🇭", af: "🇵🇦", status: "open", result: null, group: "L", date: "17 Jun" },
];

export const INITIAL_PLAYERS = [
  { id: 1, name: "אתה / You", pts: 0, me: true },
  { id: 2, name: "דני", pts: 0, me: false },
  { id: 3, name: "מיכל", pts: 0, me: false },
  { id: 4, name: "יוסי", pts: 0, me: false },
  { id: 5, name: "שירה", pts: 0, me: false },
];

export function getTeamName(key, lang, groupsData) {
  for (const g of groupsData) {
    for (const t of g.teams) {
      if (t.n === key) return lang === "he" ? t.nHe : t.n;
    }
  }
  return key;
}
