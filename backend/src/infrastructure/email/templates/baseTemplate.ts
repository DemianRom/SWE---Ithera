export const baseTemplate = ({
  title,
  content,
}: {
  title: string;
  content: string;
}) => {
  return `
    <div style="margin:0; padding:24px; background-color:#f4f9fa;">
      <div
        style="
          max-width:560px;
          margin:0 auto;
          background-color:#ffffff;
          border-radius:16px;
          padding:32px 24px;
          font-family:Arial, Helvetica, sans-serif;
          color:#183f51;
          text-align:center;
          box-shadow:0 4px 14px rgba(0,0,0,0.06);
        "
      >
        <div style="margin-bottom:24px; font-size:26px; font-weight:800; letter-spacing:-0.02em; color:#0878cf;">
          Traveling
        </div>

        <h2
          style="
            margin:0 0 16px 0;
            font-size:28px;
            line-height:1.2;
            color:#073b52;
          "
        >
          ${title}
        </h2>

        <div
          style="
            font-size:15px;
            line-height:1.6;
            color:#526c79;
            text-align:center;
          "
        >
          ${content}
        </div>

        <div
          style="
            margin-top:32px;
            padding-top:20px;
            border-top:1px solid #cbdde3;
            font-size:12px;
            line-height:1.5;
            color:#526c79;
          "
        >
          Traveling • Las cuentas compartidas de tu viaje
        </div>
      </div>
    </div>
  `;
};
