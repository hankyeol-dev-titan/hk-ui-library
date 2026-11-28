import { VeggieBurger } from '../ui';

const items = ['홈', '강의', '내 정보'].map((label) => ({ id: label, label }));

export default function VeggieBurgerDemo() {
  return <VeggieBurger items={items} />;
}
