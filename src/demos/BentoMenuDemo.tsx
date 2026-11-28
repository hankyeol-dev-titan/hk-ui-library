import { BentoMenu } from '../ui';

export default function BentoMenuDemo() {
  return (
    <div className="demo-popover-stage">
      <BentoMenu
        align="center"
        items={[
          { id: 'lectures', label: '강의', description: '일정과 정원', href: '#bento-menu', size: 'wide' },
          { id: 'settle', label: '정산', description: '월 마감 현황', href: '#bento-menu', size: 'tall', tone: 'dark' },
          { id: 'instructors', label: '강사', href: '#bento-menu' },
          { id: 'revenue', label: '매출', href: '#bento-menu' },
          { id: 'alerts', label: '알림', description: '읽지 않은 3건', href: '#bento-menu', size: 'wide' },
          { id: 'settings', label: '설정', href: '#bento-menu' },
        ]}
      />
    </div>
  );
}
