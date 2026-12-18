import SubjectPage, { countOf } from '../ui/SubjectPage';
import { vnr202Map } from './ReviewPage';

const CHAPTERS: { title: string; decks: { key: string; title: string; desc: string }[] }[] = [
  {
    title: 'Chương 1 — Đảng ra đời và lãnh đạo giành chính quyền (1930–1945)',
    decks: [
      { key: 'c1a', title: '1.1 Bối cảnh & Đảng ra đời', desc: 'Pháp xâm lược, phong trào yêu nước, Nguyễn Ái Quốc, thành lập Đảng 2/1930.' },
      { key: 'c1b', title: '1.2 Giành chính quyền 1930–1945', desc: 'Luận cương, 1930–1931, 1936–1939, chuyển hướng 1939–1941, Cách mạng Tháng Tám.' },
    ],
  },
  {
    title: 'Chương 2 — Hai cuộc kháng chiến (1945–1975)',
    decks: [
      { key: 'c2a', title: '2.1 Chống Pháp 1945–1954', desc: 'Giữ chính quyền, hòa hoãn Tưởng – Pháp, toàn quốc kháng chiến, Điện Biên Phủ, Giơnevơ.' },
      { key: 'c2b', title: '2.2 Chống Mỹ 1954–1975', desc: 'Hai miền hai chiến lược, Đồng khởi, các chiến lược chiến tranh của Mỹ, Pari, 30/4/1975.' },
    ],
  },
  {
    title: 'Chương 3 — Cả nước quá độ lên CNXH và đổi mới (1975–nay)',
    decks: [
      { key: 'c3a', title: '3.1 Giai đoạn 1975–1986', desc: 'Thống nhất nhà nước, Đại hội IV, V, các bước đột phá tư duy kinh tế.' },
      { key: 'c3b', title: '3.2 Đổi mới 1986–1996', desc: 'Đại hội VI, VII, Cương lĩnh 1991, Khoán 10, gia nhập ASEAN.' },
      { key: 'c3c', title: '3.3 CNH, HĐH & hội nhập 1996–nay', desc: 'Đại hội VIII → XIII, Cương lĩnh 2011, các nghị quyết Trung ương.' },
    ],
  },
  {
    title: 'Kết luận',
    decks: [
      { key: 'kl', title: 'Thắng lợi & bài học', desc: 'Nhân tố quyết định, bài học lớn, xây dựng Đảng.' },
    ],
  },
];

const KEYS = CHAPTERS.flatMap((c) => c.decks.map((d) => d.key));
const TOTAL = KEYS.reduce((n, k) => n + countOf(vnr202Map[k]), 0);

export default function Vnr202Landing() {
  return (
    <SubjectPage
      code="VNR202"
      name="Lịch sử Đảng Cộng sản Việt Nam"
      icon="book"
      theme="theme-vnr"
      intro={`${TOTAL} câu từ file ôn tập, chia theo chương của giáo trình. Đáp án lấy theo file.`}
      sections={[
        {
          title: 'Luyện tổng hợp',
          decks: [
            { to: '/vnr202/mix', title: 'Đề trộn', desc: '50 câu ngẫu nhiên từ tất cả các chương. Mỗi lần làm lại là một bộ mới.', count: 50, icon: 'shuffle', featured: true },
          ],
        },
        {
          title: 'Ôn lý thuyết',
          decks: [
            { to: '/vnr202', href: 'tools/vnr202-timeline.html', title: 'Dòng thời gian 1858–1975', desc: 'Vuốt để đi qua 156 mốc lịch sử của Chương 1 và 2; lọc theo chương, mốc then chốt, tìm kiếm.', count: 156, unit: 'mốc', icon: 'calendar' },
          ],
        },
        ...CHAPTERS.map((c) => ({
          title: c.title,
          decks: c.decks.map((d) => ({ to: `/vnr202/${d.key}`, title: d.title, desc: d.desc, count: countOf(vnr202Map[d.key]), icon: 'exam' as const })),
        })),
      ]}
    />
  );
}
