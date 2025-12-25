import { useState } from "react";
import { Button, Form } from "antd";
import { Input } from "antd";
import "./datePikerModal.css";
import dayjs, { Dayjs } from "dayjs";

export const DatePikerModal = () => {
  const [formInstance] = Form.useForm();
  const [inputValue, setInputValue] = useState<string>(""); // UI uchun
  const [date, setDate] = useState<Dayjs | null>(null);

  const handleChange = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const allowedKeys = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
      "Tab",
    ];

    if (allowedKeys.includes(e.key)) return;

    const pos = e.currentTarget.selectionStart || 0;

    // 0 index faqat raqam va [0, 1, 2, 3] eng katta kun 31 bo'lgani uchun max number 3
    if (pos === 0 && !/[0-3]/.test(e.key)) {
      e.preventDefault();
      return;
    }

    // 1 index faqat raqam va [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] hamma raqmni kiritish mumkin
    if (pos === 1 && !/[0-9]/.test(e.key)) {
      e.preventDefault();
      return;
    }

    // 3 index faqat "." kirita oladi
    if (pos === 2 && !/[.]/.test(e.key)) {
      e.preventDefault();
      return;
    }

    // 4 index faqat raqam va [0, 1] oy bo'lgani uchun 0 va 1 kiritish mumkin max oy 12
    if (pos === 3 && !/[0-1]/.test(e.key)) {
      e.preventDefault();
      return;
    }

    // 5 index faqat raqam va [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] hamma raqmni kiritish mumkin
    if (pos === 4 && !/[0-9]/.test(e.key)) {
      e.preventDefault();
      return;
    }

    // 6 index faqat "." kirita oladi
    if (pos === 5 && !/[.]/.test(e.key)) {
      e.preventDefault();
      return;
    }

    // 7 index faqat raqam va [2, 3, 4, 5, 6, 7, 8, 9] kiritishi mumkin.
    // Saba: Bu date picker dedline uchun qilinmoda shuning uchun hozirgi vaqatdan
    // oldingi vaqtni tanlash imkoniyati yoplishi lozim
    if (pos === 6 && !/[2-9]/.test(e.key)) {
      e.preventDefault();
      return;
    }

    // 8, 9, 10 index faqat raqam va [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] hamma raqmni kiritish mumkin
    if (pos > 6 && pos < 11 && !/[0-9]/.test(e.key)) {
      e.preventDefault();
      return;
    }
  };

  const changeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e);
  };

  const onFinish = (fields: any) => {
    //TODO:
  };

  return (
    <div className="container">
      <Form form={formInstance} onFinish={onFinish}>
        <header className="header">
          <Form.Item name="date">
            <Input
              placeholder="DD.MM.YYYY"
              value={inputValue}
              onKeyDown={(e) => handleChange(e)}
              onChange={(e) => changeInput(e)}
              maxLength={10}
              className="date"
            />
          </Form.Item>

          <Form.Item name="time">
            <Input placeholder="HH:MM" className="time" />
          </Form.Item>
        </header>

        <footer className="footer">
          <Button className="btn btn_close">Yopish</Button>
          <Button
            type="primary"
            className="btn btn_select"
            onClick={() => formInstance.submit()}
          >
            Tanlash
          </Button>
        </footer>
      </Form>
    </div>
  );
};
