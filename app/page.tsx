"use client";

import { useState } from "react";

export default function Page() {
  const [data, setData] = useState({
    date_day: "",
    date_month: "",
    date_year: "",
    doc_no: "",
    customer_name: "",
    province: "",
    customer_code: "",
    return_sender: "",
    phone: "",
    other_type: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div style={{ padding: 40, background: "#f3f4f6", minHeight: "100vh" }}>
      <div style={{ maxWidth: 900, margin: "auto", background: "white", padding: 30, borderRadius: 16 }}>

        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>
          แบบฟอร์มรับคืนพัสดุ
        </h1>

        {Object.entries({
          date_day: "วัน",
          date_month: "เดือน",
          date_year: "ปี",
          doc_no: "เลขเอกสาร",
          customer_name: "ชื่อลูกค้า",
          province: "จังหวัด",
          customer_code: "รหัสลูกค้า",
          return_sender: "ผู้ส่งคืน",
          phone: "เบอร์โทร",
          other_type: "อื่น ๆ",
        }).map(([key, label]) => (
          <input
            key={key}
            name={key}
            placeholder={label}
            onChange={handleChange}
            style={{
              width: "100%",
              border: "1px solid #ddd",
              padding: "10px",
              borderRadius: 8,
              marginTop: 10
            }}
          />
        ))}

        <div style={{ marginTop: 40, border: "1px solid #ccc", padding: 20 }}>
          วันที่ {data.date_day} เดือน {data.date_month} พ.ศ. {data.date_year}

          <div style={{ marginTop: 20 }}>
            ประเภทการขอรับ
            <div>☐ รับคืนสินค้า</div>
            <div>☐ รับคืนแลกเปลี่ยน</div>
            <div>☐ อื่นๆ {data.other_type}</div>
          </div>

          <div style={{ marginTop: 20, border: "1px dashed #aaa", padding: 10 }}>
            เลขเอกสาร {data.doc_no}
          </div>

          <div style={{ marginTop: 20 }}>
            บริษัท/หน่วยงาน {data.customer_name}
          </div>

          <div>จังหวัด {data.province}</div>
          <div>รหัส {data.customer_code}</div>

          <div style={{ marginTop: 20 }}>
            ผู้คืน/ผู้แจ้ง {data.return_sender}
          </div>

          <div>โทร {data.phone}</div>
        </div>

      </div>
    </div>
  );
}