// Original vector artwork. Each instance has its own paint, wheels and SVG definitions.
class ApexCar extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="100%" height="100%" class="apex-car" viewBox="0 0 1000 350" role="img" aria-label="Apex performance coupe in side profile">
  <style>
    :host([data-wheels="mesh"]) .apex-car { --apex-sport: none; --apex-mesh: inline; }
  </style>
  <defs>
    <!-- Neutral reflections leave the underlying selectable paint visible. -->
    <linearGradient id="apex-clearcoat" x2=".12" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#fff" stop-opacity=".74"/>
      <stop offset=".24" stop-color="#fff" stop-opacity=".21"/>
      <stop offset=".40" stop-color="#080d15" stop-opacity=".19"/>
      <stop offset=".53" stop-color="#fff" stop-opacity=".57"/>
      <stop offset=".58" stop-color="#fff" stop-opacity=".11"/>
      <stop offset=".74" stop-color="#101821" stop-opacity=".35"/>
      <stop offset=".88" stop-color="#070b10" stop-opacity=".47"/>
      <stop offset="1" stop-color="#19212a" stop-opacity=".78"/>
    </linearGradient>
    <linearGradient id="apex-glass" x1="0" y1="0" x2=".65" y2="1">
      <stop stop-color="#8395a0"/><stop offset=".24" stop-color="#4f616d"/>
      <stop offset=".57" stop-color="#293b48"/><stop offset="1" stop-color="#0c1721"/>
    </linearGradient>
    <linearGradient id="apex-face" x1=".2" y1="0" x2=".72" y2="1">
      <stop stop-color="#f2f4f5"/><stop offset=".27" stop-color="#adb6bc"/>
      <stop offset=".52" stop-color="#68727b"/><stop offset=".78" stop-color="#303944"/>
      <stop offset="1" stop-color="#bdc2c4"/>
    </linearGradient>
    <radialGradient id="apex-rubber" cx=".48" cy=".4" r=".62">
      <stop offset=".73" stop-color="#15181b"/><stop offset=".87" stop-color="#35383a"/>
      <stop offset=".96" stop-color="#17191c"/><stop offset="1" stop-color="#07090b"/>
    </radialGradient>
    <radialGradient id="apex-disk">
      <stop stop-color="#171b20"/><stop offset=".51" stop-color="#474c51"/>
      <stop offset=".8" stop-color="#767a7d"/><stop offset=".97" stop-color="#454a4e"/><stop offset="1" stop-color="#22292e"/>
    </radialGradient>
    <radialGradient id="apex-shadow">
      <stop stop-color="#040505" stop-opacity=".75"/><stop offset=".64" stop-color="#040505" stop-opacity=".43"/>
      <stop offset="1" stop-color="#040505" stop-opacity="0"/>
    </radialGradient>
    <path id="apex-shell" d="M41 202Q41 189 48 179L56 161 51 154 57 150 93 151Q153 145 206 142L238 136C285 116 329 80 382 64Q411 54 451 56C528 55 580 93 640 136Q738 137 850 152Q893 158 923 172L938 184Q947 194 946 212L952 224 949 244 935 255 861 270 850 269C851 226 839 200 813 184C788 168 753 171 731 188C705 207 697 233 700 270L310 277C311 240 303 209 282 189C263 171 236 164 209 173C173 182 151 213 151 257L151 267 90 260 57 248 46 238Z"/>
    <clipPath id="apex-body-clip"><use xlink:href="#apex-shell"/></clipPath>
    <path id="apex-split-spoke" d="M-6-6-8-25-19-46-15-48-2-29 0-48 6-49 6-28 8-12 5-5Z"/>
    <path id="apex-mesh-spoke" d="M-3-8-4-26-16-47-12-48 0-32 9-49 13-48 3-26 4-9Z"/>
    <g id="apex-wheel">
      <circle r="65.5" fill="#0c0e10" stroke="#08090b" stroke-width="2"/>
      <circle r="64" fill="url(#apex-rubber)"/>
      <circle r="61.8" fill="none" stroke="#626569" stroke-dasharray="1 3" opacity=".28"/>
      <circle r="57.5" fill="none" stroke="#46494c" stroke-width=".8"/>
      <circle r="52.5" fill="#0b1014" stroke="#171c20" stroke-width="2"/>
      <circle r="49.3" fill="#10161a" stroke="url(#apex-face)" stroke-width="3.3"/>
      <circle r="39" fill="url(#apex-disk)" stroke="#3b4247"/>
      <g fill="none" stroke="#1d2227" stroke-width="2.3">
        <circle r="34" stroke-dasharray="1.3 8"/>
        <circle r="29.6" stroke-dasharray="1.5 8" transform="rotate(6)"/>
      </g>
      <path d="M26-22Q39-21 40-10L39 3 35 12 27 12 24 3 26-8 23-15Z" fill="#9b562d" stroke="#463023" stroke-width="1.5"/>
      <g fill="url(#apex-face)" stroke="#232b31" stroke-width="1.1" stroke-linejoin="round" style="display:var(--apex-sport,inline)">
        <use xlink:href="#apex-split-spoke"/><use xlink:href="#apex-split-spoke" transform="rotate(72)"/>
        <use xlink:href="#apex-split-spoke" transform="rotate(144)"/><use xlink:href="#apex-split-spoke" transform="rotate(216)"/>
        <use xlink:href="#apex-split-spoke" transform="rotate(288)"/>
      </g>
      <g fill="#92999f" stroke="#202830" stroke-width=".9" style="display:var(--apex-mesh,none)">
        <use xlink:href="#apex-mesh-spoke"/><use xlink:href="#apex-mesh-spoke" transform="rotate(36)"/>
        <use xlink:href="#apex-mesh-spoke" transform="rotate(72)"/><use xlink:href="#apex-mesh-spoke" transform="rotate(108)"/>
        <use xlink:href="#apex-mesh-spoke" transform="rotate(144)"/><use xlink:href="#apex-mesh-spoke" transform="rotate(180)"/>
        <use xlink:href="#apex-mesh-spoke" transform="rotate(216)"/><use xlink:href="#apex-mesh-spoke" transform="rotate(252)"/>
        <use xlink:href="#apex-mesh-spoke" transform="rotate(288)"/><use xlink:href="#apex-mesh-spoke" transform="rotate(324)"/>
      </g>
      <circle r="11.8" fill="url(#apex-face)" stroke="#13191d" stroke-width="1.5"/>
      <circle r="6.6" fill="#222931" stroke="#67737b" stroke-width=".8"/>
      <path d="m-4 2.5 3.5-6 4.5 6h-2L0-1.2l-1.9 3.7Z" fill="#d6dadb"/>
      <circle r="9" fill="none" stroke="#2d3438" stroke-width="2.1" stroke-dasharray="2.6 8.7"/>
    </g>
  </defs>
  <ellipse cx="499" cy="309" rx="477" ry="17" fill="url(#apex-shadow)"/>
  <path d="m49 214 103-39 66-28 100 22 370 3 78-20 118 44 55 33-17 31-63 14-16-4-139 6-396 7-33-4-143-4-44-10-34-15Z" fill="#101317"/>
  <use xlink:href="#apex-wheel" x="231" y="246"/>
  <use xlink:href="#apex-wheel" x="776" y="246"/>
  <use xlink:href="#apex-shell" style="fill:var(--car-paint,#adb5be)" stroke="#161d22" stroke-width="1.6"/>
  <use xlink:href="#apex-shell" fill="url(#apex-clearcoat)"/>
  <!-- The shoulder, door scallop and sill carry the same reflections around both arches. -->
  <g clip-path="url(#apex-body-clip)">
    <path d="M41 180Q127 165 162 156Q218 128 264 142Q348 170 440 164C575 156 674 153 731 145Q816 135 915 169L949 193Q872 169 825 164Q776 146 731 162C652 187 489 179 409 178Q321 175 278 157Q238 141 201 151Q124 176 46 184Z" fill="#fff" opacity=".23"/>
    <path d="M42 185Q116 178 161 163Q222 138 261 153Q316 180 395 181C527 181 692 159 741 150" fill="none" stroke="#fff" stroke-opacity=".64" stroke-width="1.3"/>
    <path d="M273 173Q317 201 406 198L687 178Q666 206 621 218Q474 261 360 250Q327 242 313 220Z" fill="#17222a" opacity=".14"/>
    <path d="M307 213Q330 249 387 250Q509 248 665 215Q605 239 554 246L359 266 315 256Z" fill="#101a22" opacity=".4"/>
    <path d="M314 239Q344 262 384 259L640 229Q675 224 701 208Q669 238 636 245L359 274 312 265Z" fill="#fff" opacity=".29"/>
    <path d="M309 266Q351 276 385 271L633 252Q675 248 700 236L685 262 656 270 311 278Z" fill="#131b20" opacity=".75"/>
    <path d="M51 216Q94 206 146 201L130 220 53 231Z" fill="#050b0f" opacity=".27"/>
    <path d="M55 239Q101 251 151 250L152 271 80 259Z" fill="#18232a" opacity=".48"/>
    <path d="M696 221Q700 156 774 154Q818 152 851 186L836 185Q809 163 770 165Q726 165 696 221Z" fill="#fff" opacity=".31"/>
    <path d="M843 179Q897 180 945 195L954 212 866 193Z" fill="#080e14" opacity=".28"/>
    <path d="M864 236Q905 237 950 227L949 253 864 271 847 270Z" fill="#1b232b" opacity=".53"/>
    <path d="M156 252C153 218 171 186 196 174C232 155 266 164 287 189" fill="none" stroke="#fff" stroke-opacity=".53" stroke-width="2"/>
    <path d="M704 252C703 219 717 193 743 180Q794 153 830 194" fill="none" stroke="#fff" stroke-opacity=".57" stroke-width="2.2"/>
  </g>
  <!-- Cabin, pillars and door glass. -->
  <path d="M253 141Q283 119 334 90Q379 63 413 61C510 49 558 89 627 136L632 144Q509 148 381 152Q301 154 253 148Z" fill="#172026" stroke="#cad1d4" stroke-opacity=".8" stroke-width="1.6"/>
  <path d="M270 142Q301 119 340 98Q364 84 392 76L378 140Q316 145 270 145Z" fill="url(#apex-glass)"/>
  <path d="M408 72Q460 60 506 74Q556 91 614 136L614 140 393 145Z" fill="url(#apex-glass)"/>
  <path d="M412 75Q462 66 500 76Q542 89 579 114Q498 97 402 116Z" fill="#e8f7ff" opacity=".08"/>
  <path d="M329 111Q353 95 384 84L377 96 301 129Z" fill="#e9f3f8" opacity=".2"/>
  <path d="m389 77 13-4-14 73-13 1Z" fill="#10181d"/>
  <path d="m401 75 3-1-13 70" fill="none" stroke="#8c9ba7" opacity=".65"/>
  <path d="M269 146Q434 153 620 138" fill="none" stroke="#aab9c2" stroke-width="1.25" opacity=".8"/>
  <path d="M336 88Q388 54 442 58Q519 54 580 99" fill="none" stroke="#fff" opacity=".67" stroke-width="1.4"/>
  <!-- Door, flush handle, mirror, front wing vent and lighting. -->
  <path d="M388 151Q382 156 373 159C364 170 355 188 351 209Q345 232 363 245Q370 250 386 249L588 227Q615 222 633 194L648 165Q650 155 641 146" fill="none" stroke="#1b2225" stroke-opacity=".77" stroke-width="1.55" stroke-linecap="round"/>
  <path d="M364 247Q372 252 389 251L587 229" fill="none" stroke="#f0f0e8" stroke-opacity=".4" stroke-width="1.2"/>
  <path d="M383 164l24-1q3 0 1 3l-26 2q-4-1 1-4Z" fill="#263038"/>
  <path d="m386 164 20-.8" fill="none" stroke="#e1e3e2" stroke-width="1.1"/>
  <path d="m618 144 3-8-2-6 5-1 7 11-4 5Z" fill="#172128"/>
  <path d="M606 127q9-9 25-7 9 1 12 6l-4 5-17 3-13-2Z" style="fill:var(--car-paint,#adb5be)" stroke="#263039" stroke-width="1.3"/>
  <path d="M607 128q14 4 35-2l-4 6-16 3-13-3Z" fill="#182127"/>
  <path d="M611 125q10-5 22-3" fill="none" stroke="#fff" opacity=".54"/>
  <path d="m655 177 38-9-8 8-36 11Z" fill="#152028"/>
  <path d="m652 184 33-10m-28 5 31-8" stroke="#aab0af" stroke-width="1" opacity=".64"/>
  <path d="M647 140q77 4 150 9 43 2 90 12" fill="none" stroke="#222c31" stroke-width="1.3" opacity=".63"/>
  <path d="M656 138q85 0 174 13" fill="none" stroke="#fff" opacity=".6" stroke-width="1.7"/>
  <path d="M875 166q30 4 47 10l15 13-31-6-32-13Z" fill="#17232c" stroke="#4f5960"/>
  <path d="m880 168 35 8 11 6-26-8Z" fill="#f3fcff"/>
  <path d="m902 176 23 6 7 4-21-5Z" fill="#b4d7ed"/>
  <path d="m878 207 57 4 12-7-1 15-17 9-56 7Z" fill="#10171d"/>
  <g fill="none" stroke="#49535b" stroke-width="1.5">
    <path d="m884 213 45 2 13-5m-61 11 48-2 14-4m-64 13 48-5 10-5"/>
  </g>
  <path d="m873 244 48-5 29-12 2 8-20 17-76 17 2-7 60-14Z" fill="#101820"/>
  <path d="m50 177 57-7 24-5-7 7-38 10-37 4Z" fill="#4a171b"/>
  <path d="m50 178 63-8-12 5-51 8Z" fill="#ec4741"/>
  <path d="m50 179 49-6" stroke="#ff9688" stroke-width="1.3"/>
  <path d="m54 207 30-5 28-2-9 8-46 7Z" fill="#1b242c"/>
  <path d="m50 234 56 10-17 12-31-11Z" fill="#222b30"/>
  <path d="m59 237 24 4-9 4-11-3Z" fill="#6e7477"/>
  <path d="m55 154 94-4 44-5-29 6-107 9Z" fill="#252f36"/>
  <path d="m57 151 36 1 75-6" fill="none" stroke="#e6edf0" opacity=".8"/>
</svg>
`;
  }
}

customElements.define("apex-car", ApexCar);
