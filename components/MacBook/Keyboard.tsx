/*
 * Layout keyboard MacBook Pro — proporsi tiap tombol
 * mengikuti angka flex, jadi rasio lebar delete/tab/
 * caps/shift/space terlihat seperti aslinya.
 */

const FN_ROW = Array(14).fill(1);

/* 13 tombol angka + delete lebar */
const NUMBER_ROW = [
  ...Array<number>(13).fill(1),
  1.65,
];

/* tab lebar + QWERTYUIOP + [ ] \ */
const QWERTY_ROW = [
  1.65,
  ...Array<number>(13).fill(1),
];

/* caps lebar + home row + return lebar */
const HOME_ROW = [
  1.95,
  ...Array<number>(11).fill(1),
  1.95,
];

/* shift terlebar + bottom letters + shift */
const SHIFT_ROW = [
  2.5,
  ...Array<number>(10).fill(1),
  2.5,
];

export default function Keyboard() {
  return (
    <div
      className="mac-kb"
      aria-hidden="true"
    >
      {/* function row — tombol pendek */}
      <div className="mac-kb-row mac-kb-row-fn">
        {FN_ROW.map((_, index) => (
          <span
            key={index}
            className="mac-key"
          />
        ))}
      </div>

      {[NUMBER_ROW, QWERTY_ROW, HOME_ROW, SHIFT_ROW].map(
        (row, rowIndex) => (
          <div
            key={rowIndex}
            className="mac-kb-row"
          >
            {row.map((flex, keyIndex) => (
              <span
                key={keyIndex}
                className="mac-key"
                style={{ flexGrow: flex }}
              />
            ))}
          </div>
        )
      )}

      {/* bottom row: fn ctrl opt cmd + space + cmd opt + arrows */}
      <div className="mac-kb-row">
        <span
          className="mac-key"
          style={{ flexGrow: 1 }}
        />
        <span
          className="mac-key"
          style={{ flexGrow: 1 }}
        />
        <span
          className="mac-key"
          style={{ flexGrow: 1 }}
        />
        <span
          className="mac-key"
          style={{ flexGrow: 1.3 }}
        />

        <span
          className="mac-key mac-key-space"
          style={{ flexGrow: 5.6 }}
        />

        <span
          className="mac-key"
          style={{ flexGrow: 1.3 }}
        />
        <span
          className="mac-key"
          style={{ flexGrow: 1 }}
        />

        {/* cluster panah inverted-T khas MacBook */}
        <span className="mac-kb-arrows">
          <span className="mac-key mac-arrow mac-arrow-up" />
          <span className="mac-key mac-arrow mac-arrow-left" />
          <span className="mac-key mac-arrow mac-arrow-down" />
          <span className="mac-key mac-arrow mac-arrow-right" />
        </span>
      </div>
    </div>
  );
}
