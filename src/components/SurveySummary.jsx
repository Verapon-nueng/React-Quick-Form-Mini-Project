// หน้าสรุปหลังส่งสำเร็จ
function SummaryItem({ label, value }) {
  return (
    <div className="border-b border-slate-100 pb-3">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="font-medium break-words text-slate-800">{value}</dd>
    </div>
  );
}

function SurveySummary({ data, onRestart }) {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold text-green-600">ส่งแบบสำรวจสำเร็จ 🎉</h2>
      <dl className="space-y-3">
        <SummaryItem label="ชื่อ" value={data.name} />
        <SummaryItem label="อีเมล" value={data.email} />
        <SummaryItem label="หนังที่เลือก" value={data.movie} />
        {data.comment.trim() && <SummaryItem label="ความคิดเห็น" value={data.comment} />}
      </dl>
      <button
        type="button"
        onClick={onRestart}
        className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700"
      >
        เริ่มทำแบบสำรวจใหม่
      </button>
    </div>
  );
}

export default SurveySummary;
