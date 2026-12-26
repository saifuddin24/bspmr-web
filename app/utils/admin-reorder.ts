// vuedraggable-এর বদলে নেটিভ drag/↑↓ বাটনে ক্রম বদলানোর হেল্পার।
// তালিকা জায়গাতেই (in-place) বদলায়, তাই আগের মতো index+1 দিয়ে priority সেট করা যায়।
export function adminMoveItem<T>(list: T[], from: number, to: number) {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return false;
  const [item] = list.splice(from, 1);
  list.splice(to, 0, item as T);
  return true;
}
