import React, { useState } from "react";
import { Button, Popover } from "antd";
import { DatePikerModal } from "./components/date-piker-modal/DatePickerModal";

const App: React.FC = () => {
  const [open, setOpen] = useState(false);

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  return (
    <Popover
      content={<DatePikerModal />}
      trigger="click"
      open={open}
      arrow={false}
      onOpenChange={handleOpenChange}
    >
      <Button type="primary">Click me</Button>
    </Popover>
  );
};

export default App;
