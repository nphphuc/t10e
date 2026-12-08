import SubjectPage, { countOf } from '../ui/SubjectPage';
import { hcm202Map } from './ReviewPage';

const DECKS = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'];
const TOTAL = DECKS.reduce((n, k) => n + countOf(hcm202Map[k]), 0);

export default function Hcm202Landing() {
  return (
    <SubjectPage
      code="HCM202"
      name="Tư tưởng Hồ Chí Minh"
      icon="star"
      intro={`${TOTAL} câu gom từ file ôn quiz, đã bỏ câu trùng và chia thành 6 đề. Chỉ khoảng 25 câu có đáp án sẵn trong file; các câu còn lại được giải theo giáo trình. Mỗi câu đều có giải thích.`}
      sections={[
        {
          title: 'Luyện đề',
          decks: [
            { to: '/hcm202/mix', title: 'Đề trộn', desc: '50 câu ngẫu nhiên từ cả 6 đề. Mỗi lần làm lại là một bộ mới.', count: 50, icon: 'shuffle', featured: true },
            ...DECKS.map((k, i) => ({ to: `/hcm202/${k}`, title: `Đề ${i + 1}`, count: countOf(hcm202Map[k]), icon: 'exam' as const })),
          ],
        },
      ]}
    />
  );
}
