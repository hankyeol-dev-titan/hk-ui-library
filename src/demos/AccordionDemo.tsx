import { Accordion } from '../ui';

export default function AccordionDemo() {
  return (
    <div className="demo-md">
      <Accordion
        defaultOpen={['apply']}
        items={[
          {
            id: 'apply',
            title: '수강 신청은 어떻게 하나요?',
            content:
              '강의 상세 페이지에서 신청 버튼을 누르고 결제 수단을 고르면 끝납니다. 신청 내역은 마이페이지에서 확인할 수 있습니다.',
          },
          {
            id: 'refund',
            title: '환불은 언제까지 가능한가요?',
            content: '개강 3일 전까지는 전액 환불됩니다. 그 이후에는 수강한 회차만큼 금액이 차감됩니다.',
          },
          {
            id: 'receipt',
            title: '영수증을 받을 수 있나요?',
            content: '결제 완료 메일에 있는 링크에서 바로 내려받을 수 있습니다.',
          },
        ]}
      />
    </div>
  );
}
