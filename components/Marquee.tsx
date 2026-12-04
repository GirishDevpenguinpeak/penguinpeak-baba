const items = [
  "Myofascial Release",
  "CranioSacral Therapy",
  "Visceral Manipulation",
  "McKenzie Protocol",
  "Therapeutic Exercise",
  "Massage Therapy",
  "Yoga Classes",
  "Whole Food Nutrition",
];

function Group() {
  return (
    <div className="marquee-group">
      {items.map((item) => (
        <span key={item}>
          {item}
          <i aria-hidden="true">✳</i>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <Group />
        <Group />
      </div>
    </div>
  );
}
