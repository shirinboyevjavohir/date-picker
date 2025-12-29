import { useRef, useState } from "react";
import { Button, Form, Calendar } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { IMaskInput } from "react-imask";
import { DownOutlined } from "@ant-design/icons";
import "./datePikerModal.css";

type ChildProps = {
  onClose: () => void;
};

const getMaxDay = (day: number, month: number, year: number): number => {
  if (String(year).length === 4) {
    // Kabisa yili
    if (month === 2) {
      return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28;
    }

    // 30 kunli oylar
    if ([4, 6, 9, 11].includes(month)) return 30;

    // 31 kunli oylar
    return 31;
  } else {
    return day;
  }
};

const normalizeDate = (value: string): string => {
  if (!value) return "";

  const parts = value.split(".");
  let [day, month, year] = parts;

  // kun validatsiya
  if (day.length === 1 && day > "3") day = `0${day}`;
  if (day === "00") day = "01";
  if (Number(day) > 31) day = "31";

  // oy validatsiya
  if (month) {
    if (month.length === 1 && month > "1") month = `0${month}`;
    if (month === "00") month = "01";
    if (Number(month) > 12) month = "12";
  }

  // yil validatsiya
  const currentYear = dayjs().year();
  const MIN_YEAR = 1900;
  const MAX_YEAR = currentYear + 10;

  if (year && year.length == 4) {
    const yearNum = Number(year);
    if (yearNum < MIN_YEAR) year = String(MIN_YEAR);
    if (yearNum > MAX_YEAR) year = String(MAX_YEAR);
  }

  const maxDay = getMaxDay(Number(day), Number(month), Number(year));

  if (+day > maxDay) day = String(maxDay);

  const fixed = `${day}.${month}.${year}`;
  return fixed;
};

const normalizeTime = (value: string): string => {
  if (!value) return "";

  const parts = value.split(":");
  let [hour, minute] = parts;

  let hNum = Number(hour);
  let mNum = Number(minute);

  // soat validatsiya
  if (hour.length === 1 && hNum > 2) hour = `0${hour}`;
  if (hour === "00") hour = "01";
  if (hNum > 23) hour = "23";

  // minut validatsiya
  if (minute) {
    if (minute.length === 1 && mNum > 5) minute = `0${minute}`;
  }

  const fixed = `${hour}:${minute}`;

  return fixed;
};

export const DatePikerModal = ({ onClose }: ChildProps) => {
  const [form] = Form.useForm();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [valueTime, setValueTime] = useState("");
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());

  const handleAccept = (val: string) => {
    const normalized = normalizeDate(val);
    const parsed = dayjs(normalized, "DD.MM.YYYY", true);

    if (parsed.isValid()) {
      setSelectedDate(parsed);
    }
  };

  const handleAcceptTime = (val: string) => {
    const time = normalizeTime(val);
    setValueTime(time);
  };

  const onSelect = (value: Dayjs) => {
    setSelectedDate(value);
  };

  const onFinish = () => {
    console.log("Final sana:", valueTime);
  };

  return (
    <div className="container">
      <Form form={form} onFinish={onFinish}>
        <header className="header">
          <IMaskInput
            mask="00.00.0000"
            placeholder="DD.MM.YYYY"
            inputRef={inputRef}
            value={selectedDate.format("DD.MM.YYYY")}
            unmask={false}
            lazy={true}
            definitions={{
              "0": /\d/,
            }}
            overwrite={false}
            onAccept={(val) => handleAccept(val as string)}
            className="date"
          />
          <IMaskInput
            mask="00:00"
            placeholder="HH:mm"
            inputRef={inputRef}
            value={valueTime}
            unmask={false}
            lazy={true}
            definitions={{
              "0": /\d/,
            }}
            overwrite={false}
            onAccept={(val) => handleAcceptTime(val as string)}
            className="time"
          />
        </header>
        <section className="section">
          <p className="section_title">Oktabr 2025</p>
          <div className="section_btn_container">
            <Button className="btn today">Bugun</Button>
            <Button className="btn">
              <DownOutlined className="down_outlined" />
            </Button>
            <Button className="btn">
              <DownOutlined className="up_outlined" />
            </Button>
          </div>
        </section>

        <main>
          <Calendar
            fullscreen={false}
            headerRender={() => null}
            className="calendar"
            value={selectedDate?.isValid() ? selectedDate : undefined}
            onSelect={onSelect}
          />
        </main>

        <footer className="footer">
          <Button onClick={() => onClose()} className="footer_btn btn_close">
            Yopish
          </Button>
          <Button
            type="primary"
            className="footer_btn btn_select"
            onClick={() => form.submit()}
            disabled={selectedDate.format("DD.MM.YYYY").length !== 10}
          >
            Tanlash
          </Button>
        </footer>
      </Form>
    </div>
  );
};
