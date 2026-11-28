import { WaffleMenu } from '../ui';

const items = ['메인', '강의', '커뮤니티', '스토어', '멘토링', '채용'].map((label) => ({ id: label, label }));

export default function WaffleMenuDemo() {
  return (
    <div className="demo-popover-stage">
      <WaffleMenu items={items} />
    </div>
  );
}
