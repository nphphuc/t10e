import SubjectPage, { countOf } from '../ui/SubjectPage';
import { ite302cMap } from './ReviewPage';

export default function Ite302cLanding() {
  return (
    <SubjectPage
      code="ITE302c"
      name="Ethics in IT — AI & Data Ethics"
      icon="shield"
      intro="Ba đề FE (SU26, SP26, SP26-RE), câu hỏi giữ nguyên tiếng Anh như đề gốc. Đề không có bảng đáp án nên được giải theo kiến thức môn; mỗi câu đều có giải thích tiếng Việt."
      sections={[
        {
          title: 'Đề thi thật',
          decks: [
            { to: '/ite302c/mix', title: 'Đề trộn', desc: '50 câu ngẫu nhiên từ cả 3 đề, đã bỏ câu trùng. Mỗi lần làm lại là một bộ mới.', count: 50, icon: 'shuffle', featured: true },
            { to: '/ite302c/su26', title: 'Đề SU26', count: countOf(ite302cMap['su26']), icon: 'exam' },
            { to: '/ite302c/sp26', title: 'Đề SP26', count: countOf(ite302cMap['sp26']), icon: 'exam' },
            { to: '/ite302c/sp26re', title: 'Đề SP26-RE', count: countOf(ite302cMap['sp26re']), icon: 'exam' },
          ],
        },
        {
          title: 'Ôn lý thuyết',
          decks: [
            { to: '/ite302c', href: 'tools/ite302c-mindmap.html', title: 'Sơ đồ tư duy & từ vựng', desc: 'Mindmap 7 nhánh kiến thức, tra từ, flashcard và quiz nghĩa từ (Anh – Việt).', count: 264, unit: 'từ', icon: 'compass' },
          ],
        },
      ]}
    />
  );
}
