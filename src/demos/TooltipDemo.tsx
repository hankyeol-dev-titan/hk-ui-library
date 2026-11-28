import { Button, Icon, Tooltip } from '../ui';

export default function TooltipDemo() {
  return (
    <div className="demo-tooltips">
      <Tooltip content="위쪽에 표시" placement="top"><Button variant="line">top</Button></Tooltip>
      <Tooltip content="아래쪽에 표시" placement="bottom"><Button variant="line">bottom</Button></Tooltip>
      <Tooltip content="왼쪽에 표시" placement="left"><Button variant="line">left</Button></Tooltip>
      <Tooltip content="삭제" placement="right">
        <Button variant="line" iconOnly aria-label="삭제"><Icon name="trash" /></Button>
      </Tooltip>
    </div>
  );
}
