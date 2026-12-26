var Jd;(Jd=window.__qy6ba44deffb39a8)==null||Jd.call(window,"6ba44deffb39a8",`
[data-wait], [hidden] { display: none !important; }
* {
 box-sizing: border-box;
}
[hidden] {
 display: none !important;
}
body {
 margin: 0;
 background: transparent;
}
#tide > section,
#tide > #entry {
 --ink: #0a1528;
 --panel: #142338;
 --gold: #eed39a;
 --mint: #8aead5;
 --red: #ff9985;
 --dim: #afc1d3;
 --line: #9db6ce38;
 --serif: "Songti SC", "STSong", "Noto Serif CJK SC", "SimSun", serif;
 font:
 14px/1.42 "PingFang SC",
 "Microsoft Yahei",
 sans-serif;
 color: #f5f3e9;
 letter-spacing: 0.3px;
 color-scheme: dark;
}
#tide :is(button, input, select, textarea) {
 font: inherit;
 color: inherit;
}
#tide button {
 cursor: pointer;
 position: relative;
 border: 1px solid transparent;
 padding: 0;
 background: none;
 display: inline-flex;
 justify-content: center;
 align-items: center;
 gap: 0.42em;
 vertical-align: middle;
 white-space: nowrap;
 touch-action: manipulation;
 transition:
 filter 0.15s,
 color 0.15s,
 border-color 0.15s;
}
#tide button:focus-visible {
 outline: 2px solid var(--gold);
 outline-offset: 2px;
}
#tide button:hover {
 filter: brightness(1.23);
 color: white;
}
#tide button:active {
 filter: brightness(1.44);
}
#tide button:disabled {
 cursor: default;
 filter: grayscale(0.3);
 opacity: 0.48;
}
#tide svg {
 height: 1.35em;
 width: 1.35em;
 flex: none;
 vertical-align: middle;
}
#tide strong,
#tide h1,
#tide h2,
#tide h3 {
 font-family: var(--serif);
 font-weight: 800;
 margin: 0;
}
#tide small {
 font-family: inherit;
 font-size: 12px;
 color: var(--dim);
}
#tide b,
#tide i {
 font-style: normal;
}
#tide #entry {
 position: absolute;
 top: 18%;
 background: linear-gradient(145deg, #2f4560, #09142a 68%);
 border: 1px solid #dbbd7a;
 box-shadow:
 inset 0 0 0 3px #142037,
 0 3px 15px #0006;
 padding: 8px 10px;
 border-radius: 9px;
 font-weight: bold;
}
#tide #entry.hot:after {
 content: "";
 position: absolute;
 right: -3px;
 top: -3px;
 width: 10px;
 height: 10px;
 border-radius: 50%;
 background: #ff7663;
 box-shadow: 0 0 10px #f53;
}
#shell {
 position: absolute;
 inset: 0;
 background:
 radial-gradient(ellipse at 25% 20%, #20415c72, transparent 60%),
 radial-gradient(ellipse at 85% 90%, #26345377, transparent 60%), #080f1d;
 display: flex;
 flex-direction: column;
 overflow: hidden;
}
#shell:before {
 content: "";
 position: absolute;
 inset: 0;
 opacity: 0.24;
 background:
 repeating-linear-gradient(45deg, #89a8c413 0px 1px, transparent 1px 38px),
 repeating-linear-gradient(-45deg, #89a8c413 0px 1px, transparent 1px 38px);
 pointer-events: none;
}
#scroll {
 position: relative;
 overflow: auto;
 min-height: 0;
 overscroll-behavior: contain;
 flex: auto;
 display: flex;
 flex-direction: column;
 scrollbar-width: thin;
}
#tide header,
#tide .line {
 display: flex;
 align-items: center;
 gap: 10px;
}
#tide header {
 position: relative;
 z-index: 2;
 border-bottom: 1px solid #d4b47966;
 flex: none;
 gap: 16px;
}
#tide header h1 {
 white-space: nowrap;
 display: flex;
 align-items: center;
 gap: 8px;
}
#tide h1 svg {
 width: 43px;
 height: 46px;
 filter: drop-shadow(0 0 6px #f4ae4244);
}
#tide .sep {
 height: 25px;
 width: 1px;
 background: linear-gradient(transparent, #d5b674, transparent);
 flex: none;
}
#tide .grow {
 flex: 1;
 min-width: 0;
}
#tide #map {
 font-weight: bold;
 max-width: 32%;
 letter-spacing: 1px;
 min-width: 0;
}
#tide .clip {
 white-space: nowrap;
 overflow: hidden;
 text-overflow: ellipsis;
}
#tide header button {
 height: 36px;
 color: #e3e8ec;
 font-size: 14px;
}
#tide header button svg {
 color: var(--gold);
}
#tide .square {
 width: 34px;
 border: 1px solid #b6c5d02e;
 border-radius: 5px;
}
#tide #wrap {
 margin: auto;
 position: relative;
}
#tide .game {
 display: grid;
 grid-template-columns: minmax(0, 1fr) clamp(262px, 23vw, 316px);
}
#tide .left {
 min-width: 0;
 display: flex;
 flex-direction: column;
}
#tide .case {
 position: relative;
}
#tide .stage {
 padding: 4px;
 isolation: isolate;
 flex: auto;
 min-height: 380px;
 overflow: hidden;
}
#field {
 width: calc(100% - 8px);
 height: calc(100% - 8px);
 position: absolute;
 inset: 4px;
 display: block;
 touch-action: none;
 cursor: crosshair;
 background: radial-gradient(ellipse at 50% -20%, #647889, #223149);
}
#tide .rim {
 pointer-events: none;
 position: absolute;
 inset: 4px;
}
#tide .top {
 position: absolute;
 left: 2%;
 right: 2%;
 top: 14px;
 display: flex;
 justify-content: space-between;
 align-items: center;
 pointer-events: none;
}
#tide .top > span {
 display: flex;
 align-items: center;
 gap: 6px;
 color: white;
 padding: 6px 12px;
 font-size: 13px;
}
#tide .top > span:first-child {
 color: var(--mint);
}
#tide .top > span:last-child {
 color: #ffb29c;
 box-shadow: inset -2px 0 0 currentColor;
}
#tide #timer {
 position: absolute;
 top: -12px;
 left: 50%;
 transform: translateX(-50%);
 white-space: nowrap;
 min-width: 150px;
 text-align: center;
}
#tide .tools {
 display: flex;
 gap: 6px;
 position: absolute;
 bottom: 14px;
 right: 14px;
}
#tide .tools button,
#tide .ghost {
 padding: 7px 13px;
 background: #142439e6;
 color: #e3edf6;
 border: 1px solid #7288a678;
 border-radius: 4px;
 min-height: 34px;
}
#tide .tools button {
 font-size: 13px;
}
#tide button.chosen {
 box-shadow: inset 0 0 15px #4adfbb25;
 color: var(--mint);
 border-color: #61ccb8aa;
 background: #143438;
}
#tide #hint {
 display: flex;
 align-items: center;
 gap: 8px;
 font-size: 13px;
 color: #bee0ed;
}
#tide #hint svg {
 color: var(--gold);
}
#tide #hint button {
 color: var(--gold);
}
#tide .bench {
 display: grid;
 grid-template-columns: 1fr minmax(145px, 23%);
 gap: 14px;
}
#tide #team {
 display: grid;
 grid-template-columns: repeat(5, 1fr);
 min-width: 0;
}
#tide .member {
 min-width: 0;
 overflow: hidden;
 touch-action: none;
 align-items: flex-end;
}
#tide .member .artbox {
 max-width: 100%;
}
#tide .member.on {
 border: 2px solid #f8d38a;
}
#tide .member.on:after {
 content: "";
 width: 18px;
 height: 9px;
 background: #ffd78e;
 position: absolute;
 top: -1px;
 left: 50%;
 transform: translateX(-50%);
 clip-path: polygon(0 0, 100% 0, 50% 100%);
}
#tide .art {
 display: block;
 background-repeat: no-repeat;
 position: absolute;
 inset: 0;
 pointer-events: none;
 user-select: none;
}
#tide .artbox {
 position: absolute;
 inset: 0;
 overflow: hidden;
 background: radial-gradient(ellipse at top, #48617d, #122036);
}
#tide .member .caption,
#tide .tile .caption {
 color: white;
 background: linear-gradient(transparent, #061021d9 53%, #071426);
 padding: 28px 4px 7px;
 line-height: 1.4;
 position: absolute;
 bottom: 0;
 left: 0;
 right: 0;
 font-weight: bold;
 text-shadow: 0 2px 4px black;
}
#tide .tag {
 position: absolute;
 top: 5px;
 left: 4px;
 padding: 2px 5px;
 background: #051425d9;
 border-radius: 2px;
 font-size: 11px;
 color: #ffdf96;
}
#tide .go {
 display: flex;
 flex-direction: column;
 justify-content: stretch;
 gap: 8px;
 min-width: 0;
}
#tide .go > button {
 flex: 1;
}
#tide .command {
 min-height: 45px;
 font: bold 19px var(--serif);
 letter-spacing: 2px;
 color: #292113;
 text-shadow: 0 1px 1px #fff5bc;
 border: 1px solid #fff2bf;
 border-radius: 4px;
 padding: 6px 14px;
}
#tide .command:hover {
 color: #261900;
}
#tide #detail {
 display: flex;
 flex-direction: column;
 min-width: 0;
 overflow: hidden;
 padding: 4px;
}
#tide #portrait {
 width: 100%;
 display: block;
 min-height: 175px;
 flex: 1 1 215px;
 background: #20324a;
 border-bottom: 1px solid #bda270;
}
#tide #portrait .artbox {
 bottom: auto;
 top: 0;
}
#tide #portrait .headinfo {
 position: absolute;
 bottom: 0;
 left: 0;
 right: 0;
 text-align: left;
 padding: 34px 12px 9px;
}
#tide .headinfo strong {
 font-size: 22px;
 text-shadow: 0 2px 4px #000;
}
#tide .gold {
 color: var(--gold);
}
#tide .expand {
 position: absolute;
 right: 8px;
 top: 8px;
 background: #091527ac;
 color: #fff3cb;
 padding: 4px;
 border-radius: 3px;
 font-size: 12px;
}
#tide #vitals {
 margin: 9px 13px 4px;
}
#tide .stat {
 display: grid;
 grid-template-columns: 32px 1fr 82px;
 align-items: center;
 gap: 7px;
 font-size: 12px;
 line-height: 19px;
 font-variant-numeric: tabular-nums;
}
#tide .stat b {
 font-weight: 500;
 color: var(--dim);
}
#tide .stat span {
 text-align: right;
}
#tide .track {
 display: block;
 height: 6px;
 background: #040d1ccc;
 border-radius: 2px;
 overflow: hidden;
 box-shadow: 0 1px #92b2e327;
}
#tide .track i {
 height: 100%;
 display: block;
 box-shadow: inset 0 1px 0 #ffffff66;
}
#tide .member .track {
 height: 4px;
 margin: 4px 3px 0;
}
#tide #skillHead {
 margin: 4px 13px 7px;
 font-size: 13px;
 justify-content: space-between;
}
#tide #skillHead:before {
 content: "";
 position: absolute;
}
#tide #skillHead button {
 font-size: 12px;
 color: var(--gold);
}
#tide #skills {
 display: flex;
 flex-flow: column;
 gap: 6px;
 padding: 0 9px 10px;
 max-height: 245px;
 overflow: auto;
 scrollbar-width: thin;
}
#tide .skill {
 border: 1px solid color-mix(in srgb, var(--tint) 34%, #152944);
 padding: 5px 7px;
 display: flex;
 justify-content: flex-start;
 gap: 9px;
 text-align: left;
 min-height: 49px;
 overflow: hidden;
 flex: none;
}
#tide .skill.ultimate {
 border-color: #d9ae65;
 color: #ffe3a5;
}
#tide .skill .glyph {
 width: 35px;
 height: 35px;
 display: grid;
 place-items: center;
 flex: none;
 color: var(--tint);
}
#tide .glyph svg {
 width: 24px;
 height: 24px;
 filter: drop-shadow(0 0 4px currentColor);
}
#tide .skill b,
#tide .skill small {
 display: block;
 white-space: nowrap;
 overflow: hidden;
 text-overflow: ellipsis;
 position: relative;
}
#tide .skill small {
 font-size: 11px;
}
#tide .skill em {
 color: var(--tint);
 font: 12px sans-serif;
 margin-right: 5px;
}
#tide .skill .key {
 color: #ced9e6;
 background: #09111f85;
 border: 1px solid #adc1db4a;
 padding: 2px 5px;
 border-radius: 4px;
 font: 12px sans-serif;
 z-index: 1;
}
#tide .skill .cool {
 position: absolute;
 inset: 0 0 0 auto;
 background: #021020a3;
}
#tide footer {
 margin-top: 15px;
 display: flex;
 justify-content: center;
 gap: 14px;
 align-items: center;
 font-size: 12px;
 color: #a2b4c7;
}
#tide footer:before,
#tide footer:after {
 content: "";
 height: 1px;
 flex: 1;
 background: linear-gradient(90deg, transparent, #8396a650);
}
#tide footer:after {
 transform: rotate(180deg);
}
#tide #modal {
 position: absolute;
 z-index: 4;
 inset: 0;
 background: #020918c9;
 backdrop-filter: blur(5px);
 display: grid;
 place-items: center;
 padding: 12px;
}
#tide #window {
 width: min(870px, 100%);
 max-height: 95%;
 min-height: 0;
 display: flex;
 flex-direction: column;
 padding: 4px;
 overflow: hidden;
}
#tide .bar {
 padding: 12px 15px;
 border-bottom: 1px solid #b894604f;
}
#tide .bar h2 {
 font-size: 20px;
 letter-spacing: 2px;
 color: var(--gold);
}
#tide #inside {
 min-height: 0;
 padding: 16px;
 overflow: auto;
 overscroll-behavior: contain;
 scrollbar-width: thin;
 line-height: 1.7;
}
#tide .filters {
 display: flex;
 flex-wrap: wrap;
 gap: 7px;
 margin-bottom: 14px;
}
#tide .grid {
 display: grid;
 grid-template-columns: repeat(auto-fill, minmax(111px, 1fr));
 gap: 9px;
}
#tide .tile {
 overflow: hidden;
 border-radius: 4px;
 min-width: 0;
 border: 1px solid #7790ac78;
 aspect-ratio: 0.94;
}
#tide .tile:hover {
 border-color: var(--gold);
}
#tide .profile {
 display: grid;
 grid-template-columns: min(45%, 355px) minmax(0, 1fr);
 gap: 18px;
}
#tide .profilePic {
 position: relative;
 aspect-ratio: 1/1;
 align-self: start;
 overflow: hidden;
 border: 1px solid var(--gold);
 border-radius: 5px;
}
#tide .sheetrow {
 padding: 9px 0;
 display: flex;
 gap: 10px;
 align-items: center;
 border-bottom: 1px solid var(--line);
 flex-wrap: wrap;
}
#tide .sheetrow > span {
 min-width: 0;
 overflow-wrap: anywhere;
}
#tide input,
#tide textarea,
#tide select {
 border-radius: 4px;
 background: #09182b;
 border: 1px solid #536578;
 padding: 7px 10px;
 max-width: 100%;
 min-width: 0;
}
#tide textarea {
 width: 100%;
 min-height: 100px;
 resize: vertical;
}
#tide h3 {
 color: #ffe6b7;
 letter-spacing: 1px;
 margin: 6px 0;
}
#tide p {
 margin: 6px 0 13px;
 color: #c1d2e2;
}
#tide #toast {
 position: absolute;
 bottom: 22px;
 background: #0c1e34f7;
 border: 1px solid #dab775;
 color: #ffe8b6;
 padding: 9px 13px;
 z-index: 8;
 pointer-events: none;
 left: 50%;
 transform: translateX(-50%);
 max-width: 90%;
 width: max-content;
 border-radius: 5px;
 box-shadow: 0 4px 18px #0005;
}
#tide .drag {
 position: fixed;
 z-index: 10;
 width: 85px;
 height: 85px;
 pointer-events: none;
 transform: translate(-50%, -80%);
 filter: drop-shadow(0 3px 6px #07152080);
}
#tide .log {
 font-variant-numeric: tabular-nums;
 font-size: 13px;
}
#tide .log time {
 color: var(--gold);
 display: inline-block;
 width: 65px;
}
@media (max-width: 1030px) {
 #tide header {
 gap: 10px;
 }
 #tide .game {
 grid-template-columns: minmax(0, 1fr) 246px;
 }
 #tide .bench {
 gap: 9px;
 grid-template-columns: 1fr 130px;
 }
 #tide .command {
 font-size: 16px;
 }
 #tide .stage {
 min-height: 400px;
 }
 #tide .skill {
 min-height: 45px;
 padding: 3px 6px;
 }
 #tide footer {
 display: none;
 }
}
@media (max-width: 840px) {
 #tide #wrap {
 margin: 0 auto;
 }
 #tide .game {
 display: flex;
 flex-direction: column;
 }
 #tide header h1 {
 gap: 5px;
 }
 #tide h1 svg {
 height: 32px;
 width: 30px;
 }
 #tide header button,
 #tide #map {
 font-size: 13px;
 }
 #tide .stage {
 min-height: 0;
 }
 #tide .bench {
 grid-template-columns: 1fr 24%;
 }
 #tide #hint {
 gap: 5px;
 font-size: 12px;
 }
 #tide #detail {
 display: grid;
 grid-template-columns: 130px 1fr;
 grid-template-rows: auto auto auto;
 column-gap: 6px;
 padding: 6px;
 }
 #tide #portrait {
 grid-row: 1/3;
 min-height: 114px;
 height: 100%;
 flex: none;
 }
 #tide .headinfo strong {
 font-size: 16px;
 }
 #tide #portrait .headinfo {
 padding: 25px 5px 5px;
 }
 #tide #portrait small {
 display: none;
 }
 #tide .headinfo .line {
 gap: 3px;
 font-size: 11px;
 }
 #tide #vitals {
 margin: 3px 7px;
 }
 #tide #skills {
 display: grid;
 grid-template-columns: repeat(4, minmax(0, 1fr));
 gap: 6px;
 padding: 6px 0 0;
 max-height: 180px;
 }
 #tide .skill {
 padding: 7px 3px;
 gap: 4px;
 white-space: normal;
 flex-direction: column;
 font-size: 12px;
 text-align: center;
 }
 #tide .skill .grow {
 max-width: 100%;
 flex: none;
 }
 #tide .skill .glyph {
 width: 30px;
 height: 30px;
 }
 #tide .skill .key {
 position: absolute;
 top: 3px;
 right: 2px;
 padding: 2px 3px;
 }
 #tide .skill em {
 display: block;
 font-size: 10px;
 margin: 0;
 }
 #tide .skill small {
 font-size: 10px;
 }
 #tide .skill .cool {
 bottom: auto;
 height: 35px;
 }
 #tide #inside {
 padding: 10px;
 }
 #tide .profile {
 gap: 12px;
 }
}
@media (max-width: 600px) {
 #tide header {
 gap: 5px;
 }
 #tide header .text,
 #tide header .sep {
 display: none;
 }
 #tide header .square {
 width: 26px;
 height: 30px;
 border: none;
 }
 #tide header h1 svg {
 width: 22px;
 }
 #tide header #map {
 font-size: 12px;
 max-width: 34%;
 }
 #tide .top {
 top: 10px;
 left: 10px;
 right: 10px;
 }
 #tide .top > span {
 font-size: 10px;
 gap: 3px;
 padding: 4px 6px;
 }
 #tide #timer {
 font-size: 12px;
 min-width: 0;
 top: -7px;
 }
 #tide .tools {
 bottom: 9px;
 right: 9px;
 gap: 4px;
 }
 #tide .tools button {
 min-height: 26px;
 font-size: 11px;
 gap: 3px;
 }
 #tide .bench {
 gap: 6px;
 grid-template-columns: 1fr 90px;
 }
 #tide .go {
 gap: 5px;
 }
 #tide .go button {
 font-size: 12px;
 min-height: 30px;
 padding: 1px 4px;
 letter-spacing: 0;
 }
 #tide .member .caption {
 font-size: 11px;
 }
 #tide .member .tag {
 font-size: 9px;
 left: 1px;
 top: 2px;
 padding: 0 3px;
 }
 #tide .member .track {
 height: 3px;
 margin: 2px 2px 0;
 }
 #tide #detail {
 grid-template-columns: 105px 1fr;
 }
 #tide #portrait {
 min-height: 98px;
 }
 #tide .stat {
 grid-template-columns: 26px 1fr 68px;
 font-size: 11px;
 line-height: 17px;
 gap: 4px;
 }
 #tide #vitals {
 margin: 2px 4px;
 }
 #tide #skillHead {
 font-size: 11px;
 margin: 1px 4px;
 }
 #tide #skillHead button {
 font-size: 11px;
 }
 #tide #skills {
 gap: 4px;
 }
 #tide .skill b {
 font-size: 11px;
 }
 #tide .skill {
 min-height: 79px;
 gap: 3px;
 padding: 5px 2px;
 }
 #tide .skill small {
 font-size: 9px;
 }
 #tide .grid {
 grid-template-columns: repeat(3, minmax(0, 1fr));
 gap: 6px;
 }
 #tide .tile .caption {
 font-size: 12px;
 }
 #tide .profile {
 display: block;
 }
 #tide .profilePic {
 width: min(100%, 295px);
 margin: 0 auto 9px;
 }
 #tide .filters {
 gap: 5px;
 }
 #tide .ghost {
 font-size: 12px;
 padding: 5px 7px;
 min-height: 30px;
 }
 #tide #modal {
 padding: 5px;
 }
 #tide #window {
 max-height: 98%;
 }
 #tide .bar {
 padding: 7px 9px;
 }
 #tide .bar h2 {
 font-size: 16px;
 }
}
@media (max-width: 379px) {
 #tide header h1 {
 gap: 0;
 }
 #tide header #map {
 max-width: 40%;
 }
 #tide .bench {
 grid-template-columns: 1fr 80px;
 }
 #tide #hint {
 font-size: 11px;
 }
}
#tide .go .ghost {
 background: linear-gradient(125deg, #21344b, #14243b);
}
#tide button > * {
 pointer-events: none;
}
#tide .grade {
 color: #f6da9e;
 font-family: var(--serif);
}
#tide .perf {
 display: grid;
 grid-template-columns: 52px minmax(0, 1fr) minmax(100px, 30%);
 gap: 10px;
 align-items: center;
 margin: 8px 0;
}
#tide .perf .tile {
 width: 52px;
 height: 52px;
}
#tide .perf span {
 min-width: 0;
}
#tide .perf .track {
 height: 5px;
}
#tide .perf small {
 font-variant-numeric: tabular-nums;
}
#tide #go > svg {
 width: 1.2em;
}
#tide .skill .key {
 font-size: 11px;
}
#tide #entry {
 font:
 600 14px/1.5 "Microsoft YaHei",
 sans-serif;
 color: var(--gold);
}
@media (min-width: 841px) and (max-height: 770px) {
 #tide .game {
 grid-template-columns: minmax(0, 1fr) 260px;
 }
 #tide .stage {
 min-height: 389px;
 }
 #tide #portrait {
 flex-basis: 184px;
 }
 #tide .skill {
 min-height: 44px;
 padding: 3px 7px;
 }
 #tide footer {
 display: none;
 }
}
@media (min-width: 841px) and (max-width: 1150px) {
 #tide #portrait {
 flex-basis: 180px;
 }
 #tide .bench {
 grid-template-columns: 1fr 128px;
 }
}
@media (max-width: 600px) and (min-height: 735px) {
 #tide .bench {
 margin: 3px 0;
 }
 #tide .skill {
 padding: 7px 1px;
 }
 #tide .skill b {
 font-size: 12px;
 }
}
#tide #gap {
 position: absolute;
 left: 14px;
 bottom: 14px;
 padding: 7px 10px;
 display: block;
 text-overflow: ellipsis;
 overflow: hidden;
 font-size: 13px;
 min-height: 34px;
}
@media (max-width: 600px) {
 #tide #gap {
 bottom: 9px;
 left: 9px;
 min-height: 26px;
 padding: 3px 6px;
 font-size: 11px;
 }
}
#tide .member .artbox {
 margin: 0;
 top: 0;
 left: 50%;
 right: auto;
 bottom: auto;
 width: 100%;
 height: auto;
 min-height: 0;
 transform: translateX(-50%);
 aspect-ratio: 1;
}
#tide .member {
 background: #081831;
}
#tide .member .caption {
 padding-top: 30px;
}
#tide .member {
 max-width: 196px;
}
#tide #team {
 max-width: 100%;
}
@media (max-width: 600px) {
 #tide .member .artbox {
 min-width: 75px;
 }
 #tide .member .caption {
 padding-top: 14px;
 }
}
@media (max-width: 840px) and (min-height: 601px) and (max-height: 710px) {
 #tide .stage {
 height: clamp(250px, calc(100dvh - 379px), 330px);
 }
 #tide #detail {
 grid-template-columns: 100px 1fr;
 }
 #tide #portrait {
 min-height: 90px;
 }
 #tide #skills {
 gap: 5px;
 }
 #tide .skill {
 min-height: 79px;
 padding: 4px 2px;
 }
}
@media (min-width: 601px) and (max-width: 840px) and (min-height: 711px) {
 #tide .stage {
 max-height: calc(100dvh - 428px);
 }
}
#tide #entry {
 right: 8px;
 max-width: 94vw;
}
#tide #wrap {
 width: min(97%, 1710px, max(1050px, calc((100dvh - 246px) * 2.52)));
 padding: 12px 0;
}
#tide header {
 padding: 0 2%;
 min-height: 58px;
}
#tide .stage {
 aspect-ratio: 1.91;
}
#tide #hint {
 min-height: 38px;
}
#tide .viewbar {
 display: flex;
 position: absolute;
 bottom: 14px;
 left: 50%;
 transform: translateX(-50%);
}
#tide .viewbar button {
 font: 16px sans-serif;
 width: 32px;
 height: 32px;
 color: white;
}
#tide .viewbar #view {
 font: 600 12px sans-serif;
 width: 46px;
 color: #ffeec7;
}
#tide .viewbar #track {
 color: #89ffda;
 border-radius: 3px;
}
#tide #gap {
 max-width: 37%;
}
#tide .portraitArt {
 position: absolute;
 inset: 0;
 width: 100%;
 height: 100%;
 object-fit: cover;
 object-position: 50% 13%;
}
#tide #portrait .portraitArt {
 object-position: 50% 8%;
}
#tide .profilePic.fullArt {
 aspect-ratio: 2/3;
}
#tide .profilePic.fullArt .portraitArt {
 object-fit: contain;
 object-position: center;
}
#tide #passives {
 margin: 0 10px 8px;
 font-size: 12px;
 display: block;
 text-align: left;
 padding: 5px 8px;
 overflow: hidden;
 text-overflow: ellipsis;
}
#tide .previewRow {
 display: flex;
 align-items: center;
 gap: 12px;
 margin: 12px 0;
 background: radial-gradient(ellipse at 30% 80%, #396276, #0c1c2f);
 border-radius: 6px;
 padding: 6px 12px;
}
#tide .previewRow canvas {
 width: min(68%, 242px);
 height: auto;
 image-rendering: pixelated;
}
#tide .previewRow .filters {
 flex-direction: column;
 margin: 0;
}
#tide .tools button {
 padding: 6px 10px;
}
#tide .member .caption {
 padding: 23px 3px 5px;
}
#tide .member {
 height: clamp(94px, 8vw, 130px);
}
#tide #detail {
 min-height: 0;
}
#tide #team {
 gap: 8px;
}
#tide footer {
 margin: 12px 0 0;
}
#tide .game {
 gap: 13px;
}
#tide #skillHead {
 min-height: 20px;
}
#tide .command {
 font-weight: 900;
}
#tide .sheetrow {
 overflow-wrap: anywhere;
}
@media (min-width: 841px) and (max-height: 820px) {
 #tide header {
 min-height: 50px;
 }
 #tide .member {
 height: 94px;
 }
 #tide #wrap {
 width: min(97%, max(985px, calc((100dvh - 200px) * 2.42)));
 padding: 8px 0;
 }
 #tide .stage {
 aspect-ratio: auto;
 }
 #tide #portrait {
 min-height: 134px;
 flex-basis: 155px;
 }
 #tide .skill {
 min-height: 45px;
 padding: 4px 6px;
 }
 #tide #skills {
 gap: 4px;
 }
 #tide footer {
 display: none;
 }
}
@media (max-width: 1080px) {
 #tide .stage {
 aspect-ratio: auto;
 }
 #tide .viewbar {
 left: 44%;
 }
 #tide #gap {
 max-width: 31%;
 }
 #tide .tools button {
 padding: 6px 7px;
 }
}
@media (max-width: 840px) {
 #tide #wrap {
 padding: 6px 0;
 width: 98%;
 }
 #tide header {
 gap: 6px;
 min-height: 46px;
 }
 #tide .game {
 gap: 6px;
 }
 #tide #hint {
 min-height: 30px;
 }
 #tide .stage {
 aspect-ratio: 1.71;
 }
 #tide .member {
 height: 78px;
 }
 #tide #team {
 gap: 4px;
 }
 #tide #passives {
 grid-column: 1/3;
 margin: 3px 1px 1px;
 padding: 3px 6px;
 font-size: 11px;
 }
 #tide #skills {
 grid-column: 1/3;
 }
 #tide .viewbar {
 left: 46%;
 }
 #tide #skillHead {
 margin: 0 5px;
 }
}
@media (max-width: 640px) {
 #tide header {
 padding: 0 6px;
 gap: 4px;
 }
 #tide .tools button {
 padding: 3px 6px;
 }
 #tide header .square {
 width: 27px;
 }
 #tide header h1 {
 gap: 0;
 }
 #tide #map {
 max-width: 38%;
 }
 #tide .viewbar {
 transform: none;
 }
 #tide .viewbar button {
 font-size: 15px;
 }
 #tide .viewbar #view {
 font-size: 10px;
 }
 #tide .stage {
 aspect-ratio: 1.24;
 }
 #tide .member {
 height: 66px;
 }
 #tide #hint {
 font-size: 11px;
 }
 #tide .member .caption {
 padding: 14px 3px 5px;
 }
 #tide .member .tag {
 display: none;
 }
 #tide .member:first-child .tag {
 display: block;
 }
}
@media (max-width: 640px) and (min-height: 750px) {
 #tide .stage {
 aspect-ratio: 1.12;
 }
 #tide .member {
 height: 72px;
 }
}
@media (min-width: 841px) {
 #tide .stage {
 aspect-ratio: auto;
 }
 #tide #portrait {
 flex: 1 1 0;
 min-height: 146px;
 }
 #tide #skills {
 max-height: clamp(206px, 28vh, 285px);
 }
}
@media (min-width: 841px) and (max-height: 820px) {
 #tide #skills {
 max-height: 212px;
 }
}
#tide #portrait .artbox {
 min-height: 0;
 height: 100%;
 aspect-ratio: auto;
}
#tide #portrait .artbox .art {
 height: auto;
 aspect-ratio: 1;
 width: 100%;
 top: 0;
}
#tide .previewRow canvas {
 background: radial-gradient(ellipse 29% 5% at 48% 86%, #0d1a29a6, transparent);
}
#tide #passives {
 flex: none;
}
#tide #state {
 min-width: 0;
 overflow: hidden;
 white-space: nowrap;
 text-overflow: ellipsis;
}
@media (max-width: 640px) {
 #tide .stage {
 overflow: visible;
 margin-bottom: 31px;
 }
 #tide .viewbar {
 left: auto;
 right: 0;
 bottom: -34px;
 }
 #tide #hint #msg {
 max-width: calc(100% - 74px);
 }
 #tide .viewbar button {
 height: 26px;
 width: 32px;
 }
 #tide #gap {
 max-width: calc(100% - 192px);
 }
 #tide .viewbar #view {
 width: 39px;
 }
}
#tide #landInfo {
 display: none;
}
@media (max-width: 640px) {
 #tide #landInfo {
 display: block;
 position: absolute;
 bottom: -29px;
 left: 3px;
 color: #9ad5ce;
 font-size: 11px;
 }
}
#tide #hint button:not(#all) {
 color: #a6b9bf;
 border-radius: 4px;
 padding: 2px 6px;
 border: 1px solid #526879;
 flex-shrink: 0;
}
#tide #hint button.lit:not(#all) {
 background: #1c414d;
 color: #abffde;
 border-color: #509d91;
}
#tide .focusSkill {
 box-shadow: inset 0 0 0 1.5px #ffdd8b;
 background: #38302d;
}
@media (max-width: 560px) {
 #tide #hint #all {
 font-size: 0;
 }
 #tide #hint button:not(#all) {
 padding: 2px 4px;
 }
}
@media (max-width: 640px) and (min-height: 604px) {
 #tide .stage {
 height: clamp(238px, 69vw, 343px);
 aspect-ratio: auto;
 }
}
#tide .warbar {
 display: flex;
 align-items: center;
 gap: 12px;
 margin: 0 0 8px;
 font-size: 13px;
 min-width: 0;
 color: #b4d5db;
}
#tide #config {
 padding: 6px 12px;
 border: 1px solid #557982;
 border-radius: 4px;
 letter-spacing: 1px;
 white-space: nowrap;
 font-weight: 700;
}
#tide #config:hover {
 border-color: #f4d994;
}
#tide .warbar i {
 flex: 1;
}
#tide .vhead {
 padding: 14px 16px;
 background: linear-gradient(96deg, #1a444c, #172a42);
 border-left: 3px solid #d2b074;
 color: #c9ebe7;
 white-space: pre-line;
 line-height: 1.7;
}
#tide .vhead b {
 display: block;
 color: #ffdf9a;
 font-size: 17px;
}
#tide #team {
 overflow: hidden;
}
#tide .skill {
 flex-shrink: 0;
}
#tide .warbar .clip {
 min-width: 0;
}
#tide #config:focus-visible {
 outline: 2px solid gold;
}
@media (max-width: 840px) {
 #tide .warbar {
 font-size: 11px;
 gap: 7px;
 margin: 0 0 4px;
 }
 #tide #config {
 font-size: 11px;
 padding: 4px 6px;
 }
 #tide .warbar i {
 display: none;
 }
}
@media (min-width: 841px) {
 #tide .stage {
 min-height: clamp(375px, calc(100dvh - 321px), min(52vw, 740px));
 }
 #tide #detail {
 max-height: calc(100dvh - 153px);
 }
}
@media (min-width: 841px) and (max-height: 820px) {
 #tide .stage {
 min-height: clamp(335px, calc(100dvh - 263px), 47vw);
 }
 #tide #detail {
 max-height: max(475px, calc(100dvh - 123px));
 }
}
#tide .crop {
 overflow: hidden;
 container-type: size;
 background: #132338;
}
#tide .crop img {
 position: absolute;
 max-width: none;
 width: max(calc(var(--div) * 101cqw), calc(202cqh));
 height: auto;
 left: 50%;
 top: 36%;
 transform: translate(calc(-100% * (var(--cx) + 0.5) / var(--div)), calc(-50% * (var(--cy) + 0.36)));
}
#tide .member .crop img {
 top: 42%;
 transform: translate(calc(-100% * (var(--cx) + 0.5) / var(--div)), calc(-50% * (var(--cy) + 0.358)));
}
#tide .fullArt:has(.squareFace) {
 aspect-ratio: 1;
}
#shell {
 padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom)
 env(safe-area-inset-left);
}
#tide .orders {
 display: flex;
 gap: 5px;
 min-width: 0;
}
#tide #manage {
 flex: 1;
 min-width: 0;
 padding: 4px;
 overflow: hidden;
}
#tide #retreat {
 border-color: #c575696e;
 padding: 4px 12px;
}
#tide #mods {
 width: auto;
 flex: none;
 font-size: 13px;
 padding: 4px 11px;
 border: 1px solid #806a4b;
 border-radius: 4px;
}
#tide .left {
 position: relative;
}
#tide #castline {
 position: absolute;
 top: 56px;
 left: 50%;
 transform: translateX(-50%);
 min-width: 196px;
 max-width: 75%;
 font-size: 13px;
 color: #fff3c9;
 text-align: center;
 white-space: nowrap;
 overflow: hidden;
 text-overflow: ellipsis;
 padding: 5px 9px 7px;
 pointer-events: none;
}
#tide .skill.depleted:not(.ready) {
 border-color: #9caeb747;
}
#tide .skill.depleted .glyph {
 opacity: 0.65;
}
#tide .skill.ready .glyph {
 color: #ffedac;
 box-shadow:
 0 0 14px #ffd07761,
 inset 0 0 6px #ebad545c;
}
#tide .skill .key:empty {
 display: none;
}
#tide #detail .stat:first-child .track {
 height: 8px;
}
#tide .track i {
 transition: width 0.12s;
}
#tide .warbar #sceneNote {
 min-width: 0;
}
#tide #detail .headinfo .line {
 overflow: hidden;
}
#tide .headinfo .gold {
 flex: none;
}
#tide #state {
 font-variant-numeric: tabular-nums;
}
#tide .filters button {
 min-height: 36px;
}
#tide #dock button {
 max-width: 100%;
 min-height: 42px;
}
#tide #skills {
 overscroll-behavior: contain;
}
#tide .tools button {
 font-variant-numeric: tabular-nums;
}
#tide #auto {
 min-width: 77px;
}
#tide #speed {
 min-width: 61px;
}
#tide .stat span {
 letter-spacing: 0;
}
#tide #go {
 white-space: nowrap;
}
#tide #hint #msg {
 flex: 1;
 min-width: 0;
}
@media (min-width: 841px) and (max-width: 1050px) {
 #tide .bench {
 grid-template-columns: 1fr 175px;
 }
 #tide #gap {
 max-width: 25%;
 }
}
@media (max-width: 840px), (max-height: 555px) {
 #tide #wrap {
 padding: 6px 0;
 width: calc(100% - 16px);
 margin: 0 auto;
 min-width: 0;
 flex: 1;
 display: flex;
 flex-direction: column;
 }
 #tide header {
 padding: 0 8px;
 gap: 3px;
 min-height: 43px;
 }
 #tide header h1,
 #tide .sep,
 #tide #sync,
 #tide #atlas,
 #tide footer,
 #tide #landInfo,
 #tide .warbar i {
 display: none;
 }
 #tide header #map {
 max-width: 55%;
 font-size: 14px;
 }
 #tide header .square,
 #tide header #log {
 min-width: 37px;
 height: 39px;
 font-size: 15px;
 border: 0;
 }
 #tide .warbar {
 gap: 7px;
 min-width: 0;
 margin-bottom: 6px;
 font-size: 11px;
 }
 #tide .warbar #config {
 font-size: 11px;
 letter-spacing: 0;
 padding: 5px 6px;
 min-height: 33px;
 flex: none;
 }
 #tide .warbar #sceneNote {
 flex: auto;
 }
 #tide #mods {
 font-size: 12px;
 min-height: 33px;
 padding: 5px 8px;
 }
 #tide .game {
 flex: 1;
 min-width: 0;
 gap: 7px;
 }
 #tide .left {
 gap: 5px;
 flex: auto;
 min-width: 0;
 }
 #tide .stage {
 width: 100%;
 min-height: 190px;
 margin: 0 0 41px;
 overflow: visible;
 aspect-ratio: auto;
 height: auto;
 flex: 1;
 }
 #tide .top {
 top: 11px;
 left: 10px;
 right: 10px;
 }
 #tide .top > span {
 font-size: 11px;
 padding: 4px 7px;
 }
 #tide #timer {
 min-width: 0;
 top: -8px;
 }
 #tide .viewbar {
 bottom: -43px;
 left: 0;
 right: auto;
 transform: none;
 }
 #tide .viewbar button {
 height: 36px;
 width: 38px;
 font-size: 18px;
 }
 #tide .viewbar #view {
 font-size: 12px;
 width: 46px;
 }
 #tide .tools {
 right: 0;
 bottom: -43px;
 gap: 5px;
 }
 #tide .tools button {
 padding: 3px 9px;
 min-height: 38px;
 font-size: 13px;
 gap: 4px;
 }
 #tide #gap {
 max-width: 82%;
 left: 10px;
 bottom: 9px;
 min-height: 28px;
 padding: 3px 7px;
 font-size: 11px;
 }
 #tide #castline {
 top: 40px;
 font-size: 12px;
 min-width: 157px;
 }
 #tide #hint {
 min-height: 30px;
 gap: 5px;
 font-size: 11px;
 }
 #tide #hint button:not(#all),
 #tide #all {
 font-size: 11px;
 min-height: 30px;
 }
 #tide #hint #msg {
 max-width: 100%;
 }
 #tide #hint #msg svg {
 display: none;
 }
 #tide .bench {
 width: 100%;
 display: flex;
 flex-direction: column;
 gap: 5px;
 }
 #tide #team {
 display: none;
 }
 #tide .go {
 display: flex;
 flex-direction: row;
 gap: 7px;
 }
 #tide .orders {
 flex: 1.22;
 gap: 6px;
 }
 #tide .go button {
 min-height: 44px;
 font-size: 13px;
 padding: 5px;
 letter-spacing: 0;
 }
 #tide #go {
 min-width: 130px;
 font-size: 16px;
 letter-spacing: 1px;
 }
 #tide #detail {
 display: grid;
 grid-template-columns: minmax(80px, 28%) minmax(0, 1fr);
 grid-template-rows: auto auto auto auto;
 padding: 7px;
 column-gap: 6px;
 flex: none;
 min-height: 0;
 max-height: none;
 }
 #tide #portrait {
 grid-row: 1/3;
 min-height: 98px;
 height: 100%;
 border: 0;
 }
 #tide #portrait .headinfo {
 padding: 28px 2px 3px;
 }
 #tide #portrait .headinfo .line {
 justify-content: center;
 }
 #tide #portrait .headinfo strong {
 font-size: 13px;
 }
 #tide #portrait .headinfo small,
 #tide #portrait .expand,
 #tide #portrait .gold {
 display: none;
 }
 #tide #vitals {
 margin: 0 5px;
 }
 #tide #vitals small {
 display: none;
 }
 #tide .stat {
 font-size: 12px;
 line-height: 18px;
 gap: 5px;
 grid-template-columns: 26px minmax(0, 1fr) 80px;
 }
 #tide #skillHead {
 margin: 0 5px;
 gap: 4px;
 font-size: 11px;
 }
 #tide #skillHead button {
 font-size: 11px;
 min-height: 28px;
 flex: none;
 }
 #tide #passives {
 display: block;
 grid-column: 1/3;
 min-width: 0;
 font-size: 12px;
 margin: 6px 0 0;
 padding: 5px 7px;
 }
 #tide #skills {
 display: flex;
 grid-column: 1/3;
 flex-flow: row nowrap;
 max-height: none;
 gap: 5px;
 overflow: auto hidden;
 scroll-snap-type: x proximity;
 padding: 6px 0 0;
 }
 #tide .skill {
 scroll-snap-align: start;
 flex: 1 0 26%;
 min-width: 88px;
 min-height: 79px;
 display: flex;
 flex-direction: column;
 gap: 2px;
 padding: 6px 3px 5px;
 text-align: center;
 justify-content: center;
 }
 #tide .skill .grow {
 max-width: 100%;
 flex: none;
 }
 #tide .skill .glyph {
 width: 28px;
 height: 28px;
 margin-bottom: 2px;
 }
 #tide .skill .glyph svg {
 width: 21px;
 height: 21px;
 }
 #tide .skill b {
 font-size: 12px;
 }
 #tide .skill em {
 display: none;
 }
 #tide .skill small {
 font-size: 10px;
 }
 #tide .skill .key {
 top: 3px;
 right: 3px;
 position: absolute;
 font-size: 11px;
 }
 #tide .skill .cool {
 height: 100%;
 }
 #tide #toast {
 top: 64px;
 bottom: auto;
 font-size: 13px;
 }
 #tide .bar #close {
 min-height: 36px;
 min-width: 36px;
 }
 #tide #window {
 max-width: 100%;
 }
 #tide .filters {
 flex-wrap: wrap;
 }
 #tide .profile .previewRow canvas {
 min-width: 0;
 }
}
@media (max-width: 365px) {
 #tide .tools button {
 padding: 3px 6px;
 }
 #tide .viewbar button {
 width: 32px;
 }
 #tide #speed {
 min-width: 51px;
 }
 #tide #auto {
 min-width: 68px;
 }
 #tide #hint #all svg,
 #tide #manage svg,
 #tide header .text {
 display: none;
 }
 #tide .stat {
 font-size: 11px;
 grid-template-columns: 23px auto 70px;
 }
}
@media (max-height: 720px) and (max-width: 840px) {
 #tide #hint {
 display: none;
 }
 #tide #passives {
 font-size: 11px;
 min-height: 25px;
 margin-top: 4px;
 padding: 3px 6px;
 }
 #tide #detail {
 padding: 5px;
 }
 #tide .skill {
 min-height: 65px;
 padding: 4px 2px;
 }
 #tide .skill .glyph {
 height: 23px;
 width: 23px;
 }
 #tide .skill .glyph svg {
 width: 18px;
 height: 18px;
 }
 #tide #skills {
 padding-top: 4px;
 }
}
@media (max-height: 555px) and (orientation: landscape) {
 #tide #wrap {
 padding: 4px 0;
 width: calc(100% - 10px);
 }
 #tide header {
 min-height: 37px;
 }
 #tide header .square,
 #tide header #log {
 height: 35px;
 }
 #tide .warbar {
 display: none;
 }
 #tide .game {
 display: grid;
 grid-template-columns: minmax(0, 1fr) clamp(204px, 32vw, 320px);
 gap: 6px;
 }
 #tide #hint,
 #tide #portrait,
 #tide #gap {
 display: none;
 }
 #tide .left {
 gap: 2px;
 }
 #tide .stage {
 margin-bottom: 39px;
 min-height: 148px;
 }
 #tide .tools,
 #tide .viewbar {
 bottom: -39px;
 }
 #tide .tools button {
 min-height: 34px;
 font-size: 12px;
 }
 #tide .viewbar button {
 height: 32px;
 width: 34px;
 }
 #tide .go button {
 min-height: 36px;
 }
 #tide #detail {
 display: flex;
 flex-direction: column;
 gap: 4px;
 padding: 7px;
 min-width: 0;
 overflow: auto;
 }
 #tide #skillHead,
 #tide #passives {
 margin: 0;
 }
 #tide .stat {
 font-size: 11px;
 line-height: 17px;
 grid-template-columns: 25px minmax(0, 1fr) 74px;
 }
 #tide #skills {
 display: flex;
 flex-direction: column;
 overflow: hidden auto;
 gap: 4px;
 flex: auto;
 height: 1px;
 padding: 0;
 }
 #tide .skill {
 flex: 1 0 42px;
 min-height: 42px;
 min-width: 0;
 flex-direction: row;
 text-align: left;
 gap: 9px;
 padding: 3px 7px;
 }
 #tide .skill .grow {
 flex: 1;
 }
 #tide .skill .key {
 position: static;
 }
 #tide .skill .glyph {
 height: 24px;
 width: 24px;
 }
 #tide .skill b {
 font-size: 12px;
 }
 #tide #passives {
 padding: 4px;
 }
 #tide header #atlas {
 display: inline-flex;
 min-width: 36px;
 }
}
@media (max-width: 840px) and (max-height: 625px) and (orientation: portrait) {
 #tide #wrap {
 padding: 3px 0;
 }
 #tide .warbar {
 display: none;
 }
 #tide .stage {
 min-height: 138px;
 }
 #tide #portrait {
 min-height: 80px;
 }
 #tide .stat {
 line-height: 16px;
 }
 #tide .go button {
 min-height: 39px;
 }
}
@media (max-height: 555px) and (orientation: landscape) {
 #tide #detail {
 align-items: stretch;
 }
 #tide #passives {
 min-height: 25px;
 }
 #tide #skills {
 min-height: 99px;
 }
 #tide .skill {
 flex-basis: 44px;
 }
 #tide #skillHead button {
 min-height: 25px;
 }
 #tide #skillHead {
 min-height: 25px;
 }
 #tide #timer {
 font-size: 11px;
 }
 #tide .go .orders button {
 padding: 2px 7px;
 }
}
@media (max-height: 350px) and (orientation: landscape) {
 #tide #detail {
 padding: 4px;
 gap: 2px;
 }
 #tide .stat {
 line-height: 15px;
 }
 #tide .skill {
 flex-basis: 38px;
 min-height: 38px;
 padding: 2px 5px;
 }
 #tide #skills {
 gap: 3px;
 }
 #tide #skillHead button,
 #tide #skillHead {
 min-height: 22px;
 }
 #tide #passives {
 min-height: 22px;
 font-size: 11px;
 padding: 2px 4px;
 }
 #tide .skill small {
 font-size: 9px;
 }
}
@media (max-width: 840px) {
 #tide .skill .cool {
 background: #06101e78;
 }
 #tide .skill .key {
 background: #061423ef;
 }
 #tide .skill.depleted .grow small {
 color: #c1ccde;
 }
 #tide .skill.ready .grow small {
 color: #ffeaa0;
 }
}
#tide .bar h2,
#tide .stat,
#tide .skill .grow {
 min-width: 0;
}
#tide #detail :is(#passives, #info) {
 cursor: pointer;
}
#tide .skill small {
 z-index: 1;
}
#tide .skill b {
 z-index: 1;
}
#tide .skill .glyph {
 z-index: 1;
}
#tide .go .orders button {
 letter-spacing: 0;
}
#tide #paper {
 padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom)
 env(safe-area-inset-left);
}
@media (max-width: 380px) {
 #tide #map {
 min-width: 0;
 }
 #tide .orders #manage {
 font-size: 12px;
 }
 #tide .stat {
 font-size: 11px;
 }
}
#tide header {
 border-bottom-color: #c3a6758a;
}
#tide .square {
 border-color: #59728e70;
 background: #121e35;
}
#tide .warbar i {
 height: 1px;
 position: relative;
}
#tide #config,
#tide #mods {
 background: linear-gradient(105deg, #51374a, #192539);
 color: #ffe5a6;
 border-color: #b99863;
}
#tide #config {
 background: linear-gradient(105deg, #184052, #192539);
 border-color: #83b8c999;
}
#tide .case {
 border: 1px solid #b4996f;
 background:
 radial-gradient(ellipse at top right, #2d3d65, transparent 68%), linear-gradient(130deg, #162944, #0b1429);
 box-shadow:
 inset 0 0 0 2px #070f23,
 inset 0 0 0 3px #d8bd8540,
 0 8px 28px #02061399;
 border-radius: 5px;
}
#tide .stage {
 border-color: #e3c28f;
}
#tide .viewbar,
#tide .tools button,
#tide #gap {
 background: #07162ee8;
 border-color: #8394a77d;
}
#tide #auto.chosen {
 background: linear-gradient(108deg, #14544e, #10324a);
 border-color: #54d3ba;
 color: #99ffea;
}
#tide #portrait .headinfo strong {
 color: #fff2d5;
 letter-spacing: 0.06em;
}
#tide .stat .track {
 height: 8px;
 border-radius: 0;
 transform: skew(-15deg);
 box-shadow:
 0 1px #a3c5da44,
 0 -1px #041129;
}
#tide .stat span {
 color: #f5f5ff;
 font-weight: 600;
}
#tide #passives {
 color: #afffe0;
 background: linear-gradient(90deg, #1d5357a1, #0a252f42);
 border-left: 2px solid #6cf2c8;
}
#tide .skill {
 background: linear-gradient(112deg, color-mix(in srgb, var(--tint) 24%, #0d1933), #11243e 46%, #0c1830);
 border-radius: 3px;
 box-shadow: inset 0 1px #f9e6bc23;
}
#tide .skill .glyph {
 border-radius: 4px;
 transform: rotate(45deg) scale(0.82);
 background: radial-gradient(ellipse at bottom, color-mix(in srgb, var(--tint) 57%, #152340), #10172c 80%);
 box-shadow:
 0 0 0 1px var(--tint),
 inset 0 0 0 3px #0c1939,
 inset 0 0 0 4px #ebf8ff3b,
 0 0 12px color-mix(in srgb, var(--tint) 33%, transparent);
}
#tide .glyph svg {
 transform: rotate(-45deg) scale(1.12);
}
#tide .skill.ultimate {
 background: linear-gradient(118deg, #7d4932, #3e2440 66%, #222039);
 border: 1px solid #d6a261;
}
#tide .skill.ready {
 border-color: #ffd67d;
 box-shadow:
 inset 0 0 22px #ffac3952,
 0 0 9px #d995242c;
 background: linear-gradient(115deg, #8a4831, #66363d 66%, #42253d);
}
#tide .skill.ready:after {
 content: "";
 position: absolute;
 inset: 0;
 pointer-events: none;
 background: linear-gradient(110deg, transparent 42%, #fff8b52e 50%, transparent 58%) 130%/280% 100%;
}
#tide .command {
 background:
 linear-gradient(105deg, transparent 30%, #fff5b18c 55%, transparent 72%), linear-gradient(#ffe3a5, #e9ae59);
 box-shadow:
 inset 0 0 0 2px #ffdf92,
 inset 0 0 0 3px #996636,
 inset 0 0 0 5px #fff1b570,
 0 2px 0 #60412b;
}
#tide #castline {
 background: linear-gradient(90deg, transparent, #091631f5 12%, #18203af7 88%, transparent);
 text-shadow: 0 1px 3px #000;
}
#tide #castline b {
 box-shadow: 0 0 7px #ffedab;
}
#tide .folio {
 background: linear-gradient(110deg, #1b304cde, #0c1b34ee);
 border-color: #bca47a85;
}
#tide .skill.ready:after {
 animation: flare12 3.8s ease-in-out infinite;
}
@keyframes flare12 {
 50%,
 100% {
 background-position: -30%;
 }
}
@media (max-width: 840px) and (orientation: portrait), (min-height: 556px) and (max-width: 840px) {
 #tide #skills .skill {
 flex: 1 0 calc(25% - 4px);
 min-width: 0;
 }
 #tide .skill .key {
 right: 1px;
 font-size: 10px;
 padding: 0 2px;
 top: 2px;
 }
 #tide #skills .skill .grow {
 width: 100%;
 }
 #tide #skills .skill small {
 font-size: clamp(9px, 2.58vw, 11px);
 }
 #tide #skills .skill b {
 font-size: clamp(11px, 3vw, 14px);
 }
 #tide .skill .glyph {
 margin-bottom: 4px;
 }
 #tide .stat .track {
 height: 7px;
 }
 #tide #hint #msg {
 color: #e3f1f4;
 }
}
@media (max-width: 365px) {
 #tide #skills {
 gap: 3px;
 }
 #tide #skills .skill {
 flex-basis: calc(25% - 3px);
 }
}
@media (orientation: landscape) and (max-height: 385px) {
 #tide #skills {
 gap: 3px;
 }
 #tide #skills .skill {
 min-height: 37px;
 flex-basis: 37px;
 padding-block: 2px;
 }
 #tide .skill small {
 font-size: 10px;
 }
 #tide #detail {
 gap: 2px;
 }
}
@media (orientation: landscape) and (max-height: 330px) {
 #tide #skills .skill {
 flex-basis: 35px;
 min-height: 35px;
 padding-block: 1px;
 }
}
#tide #bond13,
#tide #restart {
 background: linear-gradient(110deg, #164f61, #14324e);
 border: 1px solid #64dacf;
 color: #affff1;
 padding: 5px 12px;
 flex: none;
 font-weight: 700;
 border-radius: 4px;
}
#tide #restart {
 color: #ffe9a3;
 background: #101b36eb;
 border-color: #d9b873;
}
#tide .member.on {
 outline-offset: -2px;
}
#tide .member.on .tag {
 color: #14213c;
}
#tide .relay13 {
 display: flex;
 gap: 10px;
 flex-wrap: wrap;
 align-items: center;
 background: #142c46;
 margin: 10px 0;
 padding: 12px;
 border-left: 3px solid #ffdc91;
}
#tide .relay13 button {
 padding: 10px 15px;
 min-height: 40px;
}
#tide .relay13 .chosen {
 background: linear-gradient(135deg, #ffecaf, #efb268);
 color: #14213c;
 font-weight: bold;
}
#tide .relay13 small {
 font-size: 12px;
 color: #cedef6;
}
#tide .noImage {
 background: linear-gradient(135deg, #192943, #203553);
}
#tide #dock button {
 box-shadow:
 0 4px 12px #0109257a,
 inset 0 0 0 3px #04122878;
}
#tide #dock #entry {
 border-color: #ffc37d;
}
#tide #window .jr {
 gap: 8px;
}
@media (max-width: 840px), (max-height: 555px) {
 #tide #bond13 {
 font-size: 11px;
 min-height: 32px;
 padding: 4px 6px;
 }
 #tide .relay13 {
 gap: 5px;
 padding: 7px;
 }
 #tide .relay13 button {
 padding: 8px;
 }
}
@media (max-width: 510px) {
 #tide .warbar #sceneNote {
 font-size: 10px;
 }
}
#tide #retreat,
#tide #mods.e14,
#tide [data-do="escape"] {
 background: #742f35;
 border: 1px solid #fdad83;
 color: #fff2db;
 font-weight: 700;
 white-space: nowrap;
 min-width: 54px;
 touch-action: manipulation;
}
#tide .way14 {
 display: flex;
 gap: 10px;
 margin-top: 16px;
 flex-wrap: wrap;
}
#tide .way14 button {
 min-height: 44px;
 flex: auto;
 padding: 9px 12px;
 font-size: 15px;
}
#tide .way14 [data-do="retreat"] {
 background: #85362c;
 color: #fff5de;
 border: 1px solid #ffc799;
}
#tide #mods.e14 {
 display: block;
 padding: 4px 9px;
 flex: none;
}
#tide #mods.e14[hidden],
#tide #retreat[hidden],
#tide #seal[hidden] {
 display: none !important;
}
#tide #retreat:hover,
#tide #mods.e14:hover,
#tide .way14 [data-do="retreat"]:hover {
 background: #a54438;
}
#tide header #mods.e14 {
 width: auto;
 min-width: 54px;
 min-height: 30px;
 margin: 0 3px;
 line-height: 1.3;
 padding: 4px 9px;
 letter-spacing: 0.04em;
}
@media (max-width: 380px) {
 #tide header #mods.e14 {
 min-width: 45px;
 padding: 3px 5px;
 margin: 0;
 }
 #tide header #map {
 max-width: 28vw;
 }
}
#tide .member .artbox.f34 {
 width: auto;
 max-width: 100%;
 height: 112%;
 min-height: 0;
 top: -20%;
 bottom: auto;
 background: transparent;
}
#tide.idle #shell > header,
#tide.idle #scroll,
#tide #shell:has(#paper:not([hidden])) > header,
#tide #shell:has(#paper:not([hidden])) #scroll {
 display: none;
}
#tide #dock {
 position: absolute;
 right: 11px;
 display: grid;
 width: max-content;
 max-width: 76%;
 font:
 600 13px/1.2 "Noto Serif CJK SC",
 serif;
 color: #ffedbf;
 z-index: 8;
}
#tide #dock #entry {
 display: block;
 position: relative;
 inset: auto;
 max-width: 100%;
 border: 3px double #eed294;
 font:
 700 14px/1.4 "Noto Serif CJK SC",
 serif;
 box-shadow: 0 2px 6px #391e2a54;
 border-radius: 6px;
}
#tide #atlas15 {
 --ser: "Noto Serif CJK SC", "Songti SC", "SimSun", serif;
 display: flex;
 flex-direction: column;
 position: absolute;
 right: min(2%, 15px);
 z-index: 12;
 overflow: hidden;
 color: var(--tx);
 font:
 14px/1.65 "Noto Sans CJK SC",sans-serif,
 "Microsoft YaHei",
 sans-serif;
}
#tide #atlas15 button {
 color: var(--a);
 border-radius: 4px;
 min-height: 34px;
 font-size: 14px;
 white-space: normal;
 line-height: 1.35;
}
#tide #atlas15 button:hover {
 background: var(--panel);
 filter: none;
}
#tide .a15top {
 display: flex;
 flex-direction: column;
 justify-content: space-between;
 align-items: flex-start;
 flex: none;
 position: relative;
 padding: 14px 19px 13px;
 min-height: 116px;
 touch-action: none;
 color: #fff1ca;
 background:
 radial-gradient(ellipse at 76% 10%, #7c5ba4, transparent 65%),
 linear-gradient(135deg, #312648, #332f55 57%, #234f5a);
 border-bottom: 1px solid #e7c59280;
 text-shadow: 0 1px 6px #0c161e;
}
#tide #a15addr {
 align-items: baseline;
 gap: 7px 12px;
 flex-wrap: wrap;
 max-width: 100%;
 overflow-wrap: anywhere;
 font-size: 13px;
}
#tide #a15addr b {
 max-width: 100%;
}
#tide #atlas15 #fold15 {
 position: absolute;
 right: 10px;
 font: 24px/1 Georgia;
 width: 35px;
 border-radius: 50%;
}
#tide #a15nav {
 flex: none;
 display: grid;
 grid-template-columns: repeat(6, minmax(0, 1fr));
}
#tide #a15nav button {
 min-height: 43px;
 font: 600 14px/1.25 var(--ser);
 background: none;
 border-bottom: 3px solid transparent;
 border-radius: 0;
 color: var(--b);
}
#tide #a15nav button[aria-pressed="true"] {
 color: var(--a);
 border-bottom-color: var(--a);
 background: var(--pg);
}
#tide #a15page {
 overscroll-behavior: contain;
 min-height: 0;
 flex: auto;
 overflow: auto;
 overflow-wrap: anywhere;
 scrollbar-color: var(--edge) transparent;
}
#tide #a15page h3 {
 font: 700 16px/1.5 var(--ser);
 margin: 19px 0 9px;
 letter-spacing: 0.06em;
 color: var(--a);
 display: flex;
 align-items: center;
 gap: 7px;
}
#tide #a15page h3:first-child {
 margin-top: 0;
}
#tide #a15page h3:before {
 content: "✦";
 color: var(--b);
 font-size: 13px;
}
#tide #a15page h3:after {
 content: "";
 flex: 1;
 height: 1px;
 background: linear-gradient(90deg, var(--edge), transparent);
}
#tide #a15page p {
 margin: 7px 0;
 line-height: 1.9;
}
#tide #atlas15 .alight {
 font-size: 13px;
 color: var(--b);
 white-space: pre-line;
}
#tide #a15page .line15 {
 display: grid;
 grid-template-columns: 26% minmax(0, 1fr);
 align-items: baseline;
 gap: 9px;
 padding: 6px 0;
 border-bottom: 1px dashed var(--edge);
}
#tide #a15page .line15 span {
 color: var(--b);
 font-size: 13px;
}
#tide .line15 em {
 font-style: normal;
 white-space: pre-wrap;
}
#tide #atlas15 .afill,
#tide #atlas15 #a15fight {
 background: var(--a);
 color: var(--pg);
 font-size: 13px;
 padding: 7px 12px;
 max-width: 100%;
 min-height: 38px;
}
#tide #atlas15 .afill {
 margin: 6px 7px 0 0;
}
#tide #atlas15 .aback {
 border: 1px solid var(--edge);
 padding: 7px 11px;
 font-size: 13px;
 margin: 6px 6px 0 0;
}
#tide #a15foot {
 border-top: 1px solid var(--edge);
 padding: 9px 14px;
 display: flex;
 gap: 7px;
 align-items: center;
 justify-content: space-between;
 background: var(--panel);
 flex: none;
}
#tide #a15foot > button {
 padding: 7px;
}
#tide #a15toast {
 position: absolute;
 left: 9px;
 right: 9px;
 bottom: 59px;
 padding: 10px 14px;
 background: var(--a);
 color: var(--pg);
 text-align: center;
 font-size: 13px;
 border-radius: 6px;
 box-shadow: 0 1px 7px #0002;
}
#tide #a15page details {
 margin: 7px 0;
 border-left: 2px solid var(--b);
 padding: 8px 11px;
}
#tide #a15page summary {
 color: var(--a);
 cursor: pointer;
 font-weight: 600;
}
#tide #a15page textarea {
 width: 100%;
 border: 1px solid var(--edge);
 padding: 8px 10px;
 resize: vertical;
 background: var(--pg);
 color: var(--tx);
 font-size: 14px;
 line-height: 1.6;
}
#tide .arecord {
 white-space: pre-wrap;
 font: 13px/1.85 var(--ser);
}
@media (max-height: 480px) {
 #tide .a15top {
 min-height: 49px;
 padding: 8px 50px 8px 13px;
 }
 #tide #a15addr b {
 font-size: 16px;
 }
 #tide #a15nav button {
 min-height: 34px;
 }
 #tide #a15foot {
 padding: 2px 12px;
 }
}
#tide #inside .verse {
 color: #ffdfac;
 padding: 9px 14px;
 line-height: 1.7;
 border-left: 2px solid #debc7d;
}
#tide #shell .case {
 border-color: #b9a37582;
}
#tide #a15page hr {
 border: none;
 border-top: 1px solid var(--edge);
 margin: 17px auto;
}
#tide #atlas15 button:focus-visible,
#tide #dock button:focus-visible {
 outline: 2px solid #c59041;
 outline-offset: -2px;
}
#tide #fort35 {
 flex: none;
 min-height: 31px;
 padding: 4px 10px;
 border-radius: 7px;
 background: #362f50;
 color: #ffe1a3;
 border: 1px solid #e3c98b68;
 font-size: 13px;
}
@media (max-width: 500px) {
 #tide #fort35 {
 padding: 3px 7px;
 font-size: 12px;
 }
 #tide .warbar {
 gap: 4px;
 }
}
#tide #dock {
 gap: 6px;
 justify-items: end;
}
#tide #dock :is(#seal, #bag36, #entry) {
 display: flex;
 border-radius: 14px;
 background: #102533f5;
 border: 1px solid #9ac4cb55;
 box-shadow: 0 4px 16px #061e3233;
 color: #f8e2ae;
 letter-spacing: 0.06em;
 font: 500 12px/1.2 "Noto Sans CJK SC",sans-serif;
 min-width: 50px;
 padding: 8px 7px;
 flex-direction: column;
 gap: 4px;
 touch-action: none;
}
#tide #dock #seal svg,
#tide #dock #bag36 svg {
 width: 24px;
 height: 24px;
}
#tide #dock #entry {
 color: #192536;
 background: #f4d69f;
 padding: 10px 12px;
 font-weight: 700;
}
#tide #a15page .pack36,
#tide .pending36 div,
#tide .step36,
#tide .summary36,
#tide .confirm36,
#tide .sort36 {
 display: flex;
 align-items: center;
 gap: 8px;
 justify-content: space-between;
}
#tide .pack36 {
 flex-wrap: wrap;
}
#tide .pack36 b {
 font: 600 18px/1.55 var(--ser);
 color: #f9e5be;
}
#tide .pack36 span,
#tide #atlas15 small {
 font: 12px/1.6 "Noto Sans CJK SC",sans-serif;
 color: var(--b);
}
#tide .load36 {
 height: 3px;
 border-radius: 6px;
 background: var(--panel);
 margin-top: 12px;
}
#tide .load36 i {
 display: block;
 height: 100%;
 background: #81cabc;
 border-radius: 6px;
}
#tide .sort36 {
 gap: 3px;
 margin: 13px 0;
 justify-content: start;
}
#tide #atlas15 .sort36 button {
 flex: 1;
 color: var(--b);
 min-height: 33px;
}
#tide #atlas15 .sort36 #find36 {
 margin-left: auto;
 flex: 0 0 35px;
 color: var(--tx);
}
#tide #grid36 {
 display: grid;
 grid-template-columns: repeat(5, minmax(0, 1fr));
 gap: 12px 8px;
 margin-bottom: 13px;
}
#tide #grid36 p {
 grid-column: 1/-1;
}
#tide #grid36 .item36 {
 display: flex;
 flex-direction: column;
 gap: 5px;
 min-width: 0;
 min-height: 0;
 text-align: center;
 color: #d8e5ea;
 border: 0;
 border-radius: 10px;
}
#tide #grid36 .item36 span {
 position: relative;
 display: grid;
 place-items: center;
 aspect-ratio: 1/1;
 width: 100%;
 border: 1px solid #abced424;
 border-radius: 11px;
 background: radial-gradient(ellipse at 50% 40%, #294451, #172834);
 overflow: hidden;
}
#tide #grid36 .item36:hover span {
 border-color: var(--a);
}
#tide #atlas15 .loot36 {
 height: auto;
 width: 69%;
 margin-bottom: 6px;
 filter: drop-shadow(0 0 6px color-mix(in srgb, var(--h) 24%, transparent));
}
#tide #grid36 .item36 b,
#tide #grid36 .item36 i {
 position: absolute;
 bottom: 2px;
 right: 5px;
 font: 600 11px/1.3 "Noto Sans CJK SC",sans-serif;
 color: white;
 text-shadow: 0 1px 3px #000;
}
#tide #grid36 .item36 i {
 inset: 1px auto auto 4px;
 color: #f4d69f;
 font-weight: 400;
}
#tide #grid36 .item36 em {
 font: 12px/1.55 "Noto Sans CJK SC",sans-serif;
 white-space: nowrap;
 max-width: 100%;
 text-overflow: ellipsis;
 overflow: hidden;
}
#tide .pending36 {
 background: #1b3340;
 padding: 9px 13px;
 border-radius: 12px;
 margin: 16px 0 8px;
}
#tide .pending36 b {
 font-size: 13px;
}
#tide #atlas15 .pending36 button {
 font-size: 13px;
 flex: none;
}
#tide #atlas15 #send36 {
 width: 100%;
 margin: 7px 0 4px;
}
#tide #sheet36 {
 position: absolute;
 inset: 0;
 display: flex;
 align-items: flex-end;
 background: #020b13a6;
 backdrop-filter: blur(3px);
 z-index: 3;
}
#tide #sheet36 section {
 background: #162936;
 border: 1px solid #83bcbb40;
 border-radius: 21px 21px 0 0;
 padding: 22px;
 width: 100%;
 max-height: 98%;
 overflow: auto;
 overflow-wrap: anywhere;
 overscroll-behavior: contain;
}
#tide #sheet36 .summary36 {
 justify-content: start;
 gap: 13px;
 margin-bottom: 13px;
}
#tide #sheet36 .loot36 {
 width: 66px;
 height: 66px;
 border: 1px solid var(--edge);
 background: #1b3443;
 padding: 6px;
 border-radius: 12px;
 margin: 0;
}
#tide #sheet36 .summary36 b {
 display: block;
 font: 600 18px/1.6 var(--ser);
 color: #ffebbe;
}
#tide #sheet36 p {
 font-size: 14px;
 color: #d2dfe6;
}
#tide #sheet36 button,
#tide #sheet36 input,
#tide #atlas15 #query36,
#tide #sheet36 textarea {
 background: #0e1e2b;
 border: 1px solid var(--edge);
 border-radius: 9px;
 min-height: 40px;
 min-width: 34px;
 text-align: center;
}
#tide #atlas15 #query36,
#tide #sheet36 textarea {
 display: block;
 text-align: left;
 width: 100%;
 padding: 7px 12px;
 margin-bottom: 14px;
}
#tide .step36 {
 justify-content: end;
 gap: 5px;
 margin: 16px 0 6px;
}
#tide .step36 span {
 flex: 1;
}
#tide #sheet36 #qty36 {
 width: 61px;
 appearance: textfield;
}
#tide #qty36::-webkit-inner-spin-button {
 display: none;
}
#tide #sheet36 #max36 {
 padding: 0 9px;
}
#tide .confirm36 {
 margin-top: 20px;
}
#tide #sheet36 .confirm36 button {
 flex: 1;
 color: var(--tx);
 height: 43px;
}
#tide #sheet36 #discard36 {
 background: #ffb6a5;
 color: #421b1a;
 font-weight: 700;
}
#tide #sheet36 #write36 {
 background: #91daca;
 color: #102c35;
}
@media (max-width: 395px) {
 #tide #grid36 {
 grid-template-columns: repeat(4, minmax(0, 1fr));
 }
 #tide #sheet36 section {
 padding: 15px;
 }
}
@media (max-height: 615px) {
 #tide #a15addr span,
 #tide #a15nav svg {
 display: none;
 }
 #tide #a15foot {
 padding: 3px 12px;
 }
}
#tide #shell {
 --gold: #f4d6a4;
 --dim: #adc3cd;
 --mint: #95dfcd;
 background: radial-gradient(ellipse at 10% 0, #193744, transparent 68%), #0a1622;
 color: #edf4f5;
}
#tide #shell:before,
#tide .rim:before,
#tide .rim:after,
#tide #timer:before,
#tide #timer:after,
#tide .command:before,
#tide .command:after,
#tide .warbar i:after {
 display: none;
}
#tide header {
 background: #0d202d;
 border-color: #aac6c52b;
 box-shadow: none;
}
#tide header h1 {
 font-size: 21px;
 letter-spacing: 0.08em;
 text-shadow: none;
 color: #f1dfbf;
}
#tide #shell .case {
 background: #122330;
 border: 1px solid #94b1bc3d;
 box-shadow: 0 8px 20px #00101c33;
 border-radius: 13px;
}
#tide #shell .stage {
 background: #0c1821;
}
#tide #field,
#tide .rim {
 border-radius: 11px;
}
#tide .rim {
 box-shadow: inset 0 0 40px #06152455;
 background: linear-gradient(#06162366, transparent 19%, transparent 82%, #06142177);
}
#tide #shell .warbar {
 color: #bcd3dd;
}
#tide .warbar i {
 background: #a7c9ce26;
}
#tide #shell :is(.square, #config, #fort35, #bond13, #manage, #restart, .ghost, #close) {
 border-radius: 8px;
 color: #cee2e9;
 border: 1px solid #9ebac236;
 background: #192f3e;
 box-shadow: none;
 font-weight: 500;
}
#tide #shell #bond13,
#tide #shell #auto.chosen {
 color: #acf4dd;
 background: #1b4647;
 border-color: #76d9be66;
}
#tide #shell :is(#retreat, #mods.e14) {
 color: #ffb6a5;
 background: #3f2b31;
 border-color: #f292803f;
 font-weight: 500;
 border-radius: 8px;
}
#tide #shell .command,
#tide #shell .gold {
 color: #19252b;
 background: #efd4a1;
 border: 0;
 border-radius: 9px;
 text-shadow: none;
 box-shadow: none;
}
#tide #shell .command {
 font: 650 16px/1.4 "Noto Sans CJK SC",sans-serif;
 letter-spacing: 0.08em;
}
#tide .top > span,
#tide .tools button,
#tide .viewbar,
#tide #gap,
#tide #castline {
 box-shadow: none;
 background-color: #0c1f30eb;
 border: 1px solid #bcd4da52;
 border-radius: 8px;
}
#tide .top > span {
 background: #0c1f30e6;
 font-weight: 500;
}
#tide #timer {
 background: #0c1f30f2;
 color: #f9e5bf;
 font: 600 15px/1.4 "Noto Sans CJK SC",sans-serif;
 font-variant-numeric: tabular-nums;
 letter-spacing: 0.07em;
 padding: 7px 24px;
 clip-path: none;
 border-radius: 0 0 12px 12px;
 text-shadow: none;
}
#tide .member {
 border: 1px solid #b3d2db44;
 box-shadow: none;
 border-radius: 10px;
}
#tide .member.on {
 outline: 2px solid #91e1ce;
 box-shadow: none;
}
#tide .member.on .tag {
 background: #9ce5cf;
}
#tide .member .tag {
 background: #092031e0;
 border: none;
 color: #eaf1ec;
 font-weight: 500;
}
#tide .member .caption {
 font-family: "Noto Sans CJK SC",sans-serif;
 letter-spacing: 0;
}
#tide #portrait {
 border-radius: 9px;
 overflow: hidden;
}
#tide #portrait .headinfo {
 text-shadow: none;
}
#tide #shell .track {
 transform: none;
 border: none;
 border-radius: 5px;
 background: #071623;
 box-shadow: none;
}
#tide .track i {
 background: var(--bar);
 border-radius: 6px;
}
#tide #shell .skill {
 background: #1a3040;
 border-radius: 9px;
 border: 1px solid #a3c5ce2e;
 box-shadow: none;
}
#tide #shell .skill.ready {
 background: #39352f;
 border-color: #edc77c99;
}
#tide #shell .skill .glyph {
 transform: none;
 border-radius: 8px;
 background: color-mix(in srgb, var(--tint) 10%, #0e2331);
 box-shadow: none;
 border: 0;
}
#tide #shell .skill .glyph svg {
 transform: none;
 filter: none;
}
#tide .skill .grow b {
 color: #eff6f4;
 letter-spacing: 0;
}
#tide #shell .skill.ultimate b {
 color: #ffe0a4;
}
#tide #shell .skill .cool {
 background: #07162166;
}
#tide #shell .skill .key {
 border: none;
 border-radius: 5px;
 font-size: 11px;
 background: #0c202dcf;
 color: #d8e4e7;
}
#tide #shell #passives {
 border-radius: 6px;
 border: none;
 background: #19383f;
 color: #a4e4d1;
}
#tide #shell #dodge36,
#tide #focus36 {
 position: absolute;
 bottom: 56px;
 right: 15px;
 min-height: 48px;
 gap: 6px;
 background: #102431f5;
 color: #abffea;
 border: 1px solid #98daca9e;
 box-shadow: 0 3px 11px #06191f40;
 border-radius: 13px;
 padding: 7px 14px;
 font: 600 14px/1.4 "Noto Sans CJK SC",sans-serif;
 opacity: 1;
 z-index: 2;
}
#tide #dodge36 b {
 min-width: 30px;
 font-variant-numeric: tabular-nums;
}
#tide #shell #dodge36:disabled {
 background: #122435cf;
 color: #bac9cd;
 border-color: #b5bbbf69;
}
#tide #shell #dodge36.urgent36 {
 background: #ffdfab;
 color: #412513;
 border-color: #fff3c9;
}
#tide #focus36 {
 flex-direction: column;
 align-items: stretch;
 left: 14px;
 bottom: 12px;
 right: auto;
 gap: 3px;
 color: #f8eeea;
 width: min(199px, 31%);
 padding: 8px 12px;
 border-color: #e2b8a452;
 font: 500 12px/1.3 "Noto Sans CJK SC",sans-serif;
 text-align: left;
 pointer-events: auto;
}
#tide #focus36 span {
 display: flex;
 align-items: center;
 justify-content: space-between;
 gap: 6px;
 min-width: 0;
}
#tide #focus36 em {
 font-style: normal;
 color: #ffb6a3;
}
#tide #focus36 small {
 color: #ffdc99;
 font-size: 11px;
}
#tide #focus36 i {
 height: 5px;
 border-radius: 3px;
 background: linear-gradient(to right, #fe9b85 var(--v), #414450 var(--v));
}
#tide #focus36 i + i {
 height: 3px;
 background: linear-gradient(to right, #f1cf89 var(--v), #414450 var(--v));
}
#tide #focus36.alarm36 small {
 color: #ffae91;
}
#tide #shell .previewRow {
 background: radial-gradient(ellipse at 38% 68%, #386272, #0a1d2c 82%);
 border: 1px solid #91dae834;
 border-radius: 13px;
 padding: 11px;
}
#tide #shell .previewRow canvas {
 width: min(70%, 288px);
 background: radial-gradient(ellipse 26% 4% at 40% 86%, #081925af, transparent);
}
#tide #shell #window .bar {
 background: #132e3c;
 border-color: #a1c6ce40;
}
#tide #shell #inside .verse {
 background: #1d3340;
 border-color: #dbc99b;
 border-radius: 0 9px 9px 0;
}
@media (max-width: 840px), (max-height: 555px) {
 #tide #shell #dodge36 {
 right: 10px;
 bottom: 9px;
 padding: 6px 10px;
 min-height: 44px;
 font-size: 13px;
 }
 #tide #focus36 {
 bottom: 9px;
 left: 10px;
 width: min(165px, 53%);
 font-size: 11px;
 padding: 6px 9px;
 border-radius: 9px;
 }
 #tide #focus36 i {
 height: 4px;
 }
 #tide #timer {
 font-size: 13px;
 padding: 5px 12px 7px;
 }
 #tide #shell .command {
 font-size: 15px;
 letter-spacing: 0;
 }
 #tide #shell header #map {
 min-width: 0;
 flex-shrink: 1;
 }
 #tide #shell header .square {
 border: none;
 background: none;
 min-width: 32px;
 width: 34px;
 }
 #tide #shell .skill .glyph {
 background: none;
 }
}
@media (max-width: 365px) {
 #tide #shell header #map > svg {
 display: none;
 }
 #tide header {
 padding-inline: 4px;
 gap: 1px;
 }
 #tide #shell header #map {
 max-width: 25%;
 }
 #tide #shell header .square {
 width: 31px;
 min-width: 30px;
 }
}
@media (max-height: 480px) {
 #tide #focus36 {
 gap: 2px;
 padding: 4px 7px;
 width: min(145px, 42%);
 }
 #tide #shell #dodge36 {
 min-height: 35px;
 }
}
#tide #castWing361 {
 position: absolute;
 z-index: 1;
 pointer-events: none;
 border-radius: 8px;
 box-shadow: 0 3px 12px #03102088;
}
#tide #dock {
 top: clamp(4px, 16%, max(4px, 100% - 282px));
 max-height: calc(100% - 8px);
 overflow: auto;
 padding: 3px;
 scrollbar-width: none;
}
#tide #dock #toggle37 {
 flex-direction: column;
 gap: 5px;
 border-radius: 14px;
 padding: 8px 5px;
 min-width: 49px;
 font: 500 12px/1.25 "Noto Sans CJK SC",sans-serif;
}
#tide #toggle37 i {
 border-radius: 20px;
 background: #48747a;
 display: block;
 width: 29px;
 padding: 3px;
}
#tide #toggle37 i:before {
 display: block;
 content: "";
 width: 10px;
 height: 10px;
 border-radius: 50%;
 background: white;
}
#tide #toggle37[aria-checked="true"] i:before {
 background: #13313b;
 margin-left: auto;
}
#tide #dock #entry.story37,
#tide #toText37 {
 border: 1px solid #95d5c584;
 border-radius: 9px;
 color: #aae8d5;
 background: #112d37;
 font-size: 13px;
 padding: 7px 10px;
}
#tide #shell .warbar {
 flex-wrap: wrap;
 height: auto;
}
#tide #shell #toText37 {
 min-height: 32px;
 flex: none;
}
#tide #a15foot {
 flex-wrap: wrap;
}
#tide #switch37 {
 position: absolute;
 z-index: 32;
 top: min(4%, 20px);
 right: min(3%, 16px);
 width: min(370px, 94%);
 max-height: 92%;
 overflow: auto;
 overscroll-behavior: contain;
 padding: 15px;
 box-shadow: 0 16px 48px #030f1890;
 border-radius: 16px;
 color: #e4f0ee;
 font: 14px/1.55 "Noto Sans CJK SC",sans-serif;
 --gold: #ffdda4;
}
#switch37 .bar37,
#switch37 .m37,
#switch37 .op37 {
 display: flex;
 align-items: center;
 gap: 6px;
}
#switch37 .bar37 {
 justify-content: space-between;
 margin-bottom: 10px;
 font: 700 19px serif;
 color: #ffe3ad;
}
#tide #switch37 button {
 color: #d3ece8;
 flex: 1;
 background: #213c4a;
 border: 1px solid #91ced337;
 min-height: 39px;
 padding: 6px 10px;
 border-radius: 9px;
 font-weight: 600;
}
#tide #switch37 #out37 {
 font: 23px/1 "Noto Sans CJK SC",sans-serif;
 min-height: 33px;
 padding: 1px 9px;
 flex: none;
}
#tide #switch37 button[aria-pressed="true"],
#tide #switch37 #post37 {
 color: #10313b;
 background: #9ee2ce;
}
#tide #switch37 #post37 {
 flex: 2;
}
#tide #switch37 #go37 {
 width: 100%;
 margin-top: 9px;
 color: #ffe0aa;
}
#tide #draft37 {
 display: block;
 width: 100%;
 min-height: 76px;
 resize: vertical;
 border: 1px solid #a9c7dc36;
 background: #081722b3;
 color: #ebf1ef;
 padding: 10px;
 border-radius: 9px;
 font-size: 14px;
 line-height: 1.6;
}
#tide #hint37,
#tide #state37 {
 font-size: 13px;
 color: #c1d2dc;
 overflow-wrap: anywhere;
 margin: 11px 0;
}
#tide #state37 {
 color: #ffdda4;
}
#tide #now37 {
 color: #92dfca;
 margin-bottom: 6px;
 overflow-wrap: anywhere;
 font-weight: 600;
}
#tide #switch37 #act37 {
 display: block;
 width: 100%;
 margin: 0 0 8px;
 padding: 10px;
 border: 1px solid #80c8c7ab;
 border-radius: 9px;
 color: #fff;
 background: #1a3946;
 font-size: 16px;
}
#tide #act37::placeholder {
 color: #bed6db;
}
#tide #switch37 #draft37 {
 max-height: 30vh;
}
@media (max-width: 369px) {
 #tide #a15foot {
 padding: 4px;
 gap: 3px;
 }
 #tide #atlas15 #a15foot button {
 padding: 6px 8px;
 font-size: 12px;
 }
}
#tide #atlas15 {
 width: min(460px, 96%);
 max-height: 96%;
 height: min(858px, 96%);
 top: min(2%, 14px);
 animation: skOpen 0.24s ease-out;
}
#tide .a15top:before,
#tide .a15top:after {
 content: "";
 position: absolute;
 inset: 0;
 z-index: -1;
}
#tide .a15top:before {
 background: none 50% var(--sky, 1%) / 100% 330% no-repeat;
}
#tide [data-sky="1"] {
 --sky: 50%;
 --shade: #ff9f4925;
}
#tide [data-sky="2"] {
 --sky: 99%;
 --shade: #10186075;
}
#tide #a15addr {
 display: block;
 width: 100%;
 color: #fff;
}
#tide #a15addr span,
#tide #a15addr b {
 display: block;
 text-overflow: ellipsis;
 overflow: hidden;
 white-space: nowrap;
}
#tide #a15addr b {
 font: 700 24px/1.55 var(--ser);
 letter-spacing: 0.06em;
}
#tide #a15addr span {
 font-size: 12px;
}
#tide #atlas15 #skdir {
 position: absolute;
 right: 51px;
 font-size: 12px;
 border-radius: 20px;
}
#tide #skindex {
 position: absolute;
 z-index: 3;
 inset: 50px 7px 7px;
 background: #0c2341f7;
 display: grid;
 grid-template-columns: 1fr 1fr;
 align-content: start;
 gap: 7px;
 padding: 12px;
 overflow: auto;
}
#tide #skindex button {
 background: #224669;
 border: 1px solid #bb955f96;
 padding: 10px 6px;
 text-align: left;
 font-size: 13px;
 min-height: 50px;
}
#tide #a15nav {
 box-shadow: 0 2px 8px #07183166;
}
#tide #atlas15 #a15nav button {
 flex-direction: column;
 border-bottom: 2px solid transparent;
 padding: 3px 0;
}
#tide #atlas15 #a15nav button[aria-pressed="true"] {
 border-color: #ffe3a2;
}
#tide #a15nav svg {
 width: 20px;
 height: 20px;
 pointer-events: none;
}
#tide #a15page {
 padding: 13px;
 scrollbar-width: thin;
}
#tide .skmeter {
 margin-top: 6px;
 font: 600 12px/1.5 "Noto Sans CJK SC",sans-serif;
 font-variant-numeric: tabular-nums;
}
#tide .skmeter > div:first-child {
 display: flex;
 gap: 4px;
 align-items: center;
 flex-wrap: wrap;
 margin-bottom: 3px;
}
#tide .skmeter b {
 margin-right: auto;
 color: color-mix(in srgb, var(--tone), white 34%);
 letter-spacing: 0.04em;
}
#tide #atlas15 .skmeter small {
 font: 11px/1.3 "Noto Sans CJK SC",sans-serif;
 color: #e1e8fc;
 width: 42px;
 text-align: right;
}
#tide .skrail {
 height: 10px;
 background: #09152e;
 border: 1px solid #d7c29899;
 box-shadow: 0 1px #ffffff25;
 overflow: hidden;
 border-radius: 9px;
 padding: 1px;
}
#tide .skrail i {
 display: block;
 height: 100%;
 border-radius: 9px;
 background:
 linear-gradient(#ffffff80, transparent 48%, #061d5030),
 linear-gradient(90deg, var(--tone), color-mix(in srgb, var(--tone), white 35%));
 box-shadow: 0 0 7px var(--tone);
 animation: skGrow 0.45s ease-out;
 transform-origin: left;
}
#tide #a15page details {
 border: 1px solid var(--edge);
 background: #102847;
 border-radius: 6px;
}
#tide #a15page .folio {
 margin: 10px 0;
 padding: 0;
 background: var(--deep);
 overflow: hidden;
 border-color: #bb9e646e;
}
#tide #a15page .folio > summary {
 display: flex;
 align-items: center;
 gap: 10px;
 padding: 9px 13px;
 list-style: none;
 color: #ffeac3;
 background: linear-gradient(110deg, var(--light), var(--deep));
 font: 700 15px/1.55 var(--ser);
 letter-spacing: 0.04em;
}
#tide .folio > summary::-webkit-details-marker {
 display: none;
}
#tide .folio > summary i {
 color: #ffe2a2;
 font: italic 17px Georgia;
 border-right: 1px solid #b2cff389;
 padding-right: 11px;
}
#tide .folio > summary:after {
 content: "＋";
 margin-left: auto;
}
#tide .folio[open] > summary:after {
 content: "−";
}
#tide .ftext {
 padding: 10px 12px;
}
#tide .skstats b {
 margin-left: 6px;
 color: #fff;
}
#tide #atlas15 .skstats small {
 font: 10px Georgia;
 display: block;
 letter-spacing: 0.14em;
 color: #ffda91;
}
#tide .skpoints {
 padding-top: 8px;
}
#tide .skbudget {
 color: #ffe1a1;
 display: flex;
 align-items: center;
 gap: 6px;
 font-size: 13px;
}
#tide .skbudget b {
 margin-right: auto;
 font: 700 15px var(--ser);
}
#tide .skbudget strong {
 font: italic 23px Georgia;
}
#tide .skstep {
 display: flex;
 align-items: center;
 gap: 5px;
 min-height: 45px;
 border-bottom: 1px solid var(--edge);
 font-size: 14px;
}
#tide .skstep span {
 flex: 1;
 line-height: 1.5;
}
#tide .skstep b {
 font: 600 13px "Noto Sans CJK SC",sans-serif;
 min-width: 25px;
 text-align: center;
}
#tide #atlas15 .skstep button {
 width: 35px;
 height: 35px;
 color: #ffe6af;
 font: 20px Georgia;
}
#tide .skstep button:disabled {
 opacity: 0.38;
}
#tide .skactions {
 display: flex;
 gap: 8px;
}
#tide .skactions button {
 flex: 1;
 background: #244777;
 border: 1px solid #ffe3a552;
}
#tide .skcheck {
 color: #ffe1a1;
 margin-top: 8px;
 font-size: 13px;
}
#tide #atlas15 :is(.afill, #a15fight, [data-step="ok"]) {
 color: #172646;
 background: linear-gradient(#fff2c0, #e8b86a 95%);
 border: 1px solid #ffd784;
 font-weight: 700;
}
#tide #atlas15 #a15foot {
 border-top: 1px solid #e3c38177;
}
#tide #dock #seal,
#tide #dock #bag36,
#tide #dock #toggle37 {
 color: #ffe6af;
 border: 1px solid #ffda8e;
 background: linear-gradient(140deg, #254d7e, #0b1b37);
 box-shadow:
 0 4px 13px #01173550,
 inset 0 0 0 2px #132747;
}
#tide #dock #seal {
 padding: 5px 4px 7px;
 border-radius: 30px 30px 11px 11px;
 min-width: 54px;
}
#tide #dock #seal svg {
 width: 41px;
 height: 41px;
 background:
 radial-gradient(closest-side, #194987 82%, transparent 84%), conic-gradient(#ffdf8d var(--exp, 0%), #5a7698 0);
 padding: 4px;
 border-radius: 50%;
}
#tide #toggle37[aria-checked="true"] i {
 background: #94ddec;
}
#tide #switch37 {
 background: linear-gradient(135deg, #204573, #0d203e);
 border: 1px solid #edc986;
}
#tide #atlas15 .sort36 [aria-pressed="true"] {
 background: #2d578c;
 color: #ffebad;
}
#tide #atlas15 .sort36 button {
 font-size: 12px;
}
@keyframes skOpen {
 from {
 opacity: 0;
 transform: translateY(6px);
 }
}
@keyframes skGrow {
 from {
 transform: scaleX(0.1);
 }
}
@keyframes skRain {
 to {
 background-position: -9px 33px;
 }
}
@keyframes skSnow {
 to {
 background-position:
 28px 93px,
 0 88px;
 }
}
@media (max-height: 615px) {
 #tide #a15addr b {
 font-size: 17px;
 }
 #tide .a15top:before {
 background-size: 100% 430%;
 }
}
@media (max-width: 365px) {
 #tide #a15page {
 padding: 9px;
 }
 #tide #skindex {
 grid-template-columns: 1fr;
 }
 #tide .ftext {
 padding: 9px;
 }
 #tide .skstep span small {
 display: block;
 }
 #tide .skmeter b {
 font-size: 11px;
 }
}
@media (prefers-reduced-motion: reduce) {
 #tide #atlas15,
 #tide .skrail i {
 animation: none;
 }
}
#tide #atlas15 #a15addr {
 max-width: 100%;
}
#tide #dock #seal {
 display: flex;
 flex-direction: column;
 gap: 4px;
}
:root {
 color-scheme: light dark;
 background: transparent;
}
#tide #dock #seal .mini4 {
 width: 40px;
 height: 4px;
 background: #04162e;
 border-radius: 1px;
}
#tide .mini4 i {
 display: block;
 height: 100%;
 border-radius: 1px;
 transition: width 0.3s;
}
#tide #dock #seal .mini4 + .mini4 {
 margin-top: -2px;
}
#tide [data-weather] .a15top {
 background-color: #3d6582;
}
#tide [data-weather] .a15top .fall4 {
 position: absolute;
 inset: 0;
 pointer-events: none;
}
#tide [data-weather="雪"] .fall4 {
 background:
 radial-gradient(#ffffffb3 1px, transparent 2px) 0 0/28px 31px,
 radial-gradient(#fff 1px, transparent 1px) 0 0/38px 44px;
 animation: skSnow 6s linear infinite;
}
#tide [data-weather="雨"] .fall4 {
 background: linear-gradient(105deg, transparent 45%, #ddf6ff66 48%, transparent 51%) 0 0/27px 33px;
 mask-image: repeating-linear-gradient(0deg, transparent, #000 7px, transparent 14px, transparent 23px);
 animation: skRain 0.6s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
 #tide #atlas15 .fall4 {
 animation: none;
 }
}
#tide #atlas15 {
 background: linear-gradient(125deg, var(--deep), #0c1b2a);
 outline-offset: -4px;
}
#tide #atlas15[data-job="1"] {
 --light: #34598c;
 --deep: #122039;
 --b: #c8e8ff;
 --panel: #27375d;
}
#tide #atlas15[data-job="2"] {
 --light: #644da3;
 --deep: #221942;
 --b: #e5d9ff;
 --panel: #443565;
}
#tide #atlas15 .a15top {
 min-height: 60px;
 padding: 6px 94px 6px 17px;
 background: linear-gradient(120deg, var(--light), var(--deep));
 justify-content: center;
 isolation: isolate;
 overflow: hidden;
}
#tide .a15top:before {
 opacity: 0.24;
 background-position: 70% var(--sky, 1%);
}
#tide #atlas15 .a15title {
 display: none;
}
#tide #atlas15 #a15addr b {
 font: 700 19px/1.4 var(--ser);
}
#tide #a15addr b:before {
 content: "✧";
 color: var(--a);
 margin-right: 7px;
}
#tide #atlas15 #a15addr span {
 display: block;
 font: 12px/1.7 var(--ser);
}
#tide #atlas15 #skdir,
#tide #atlas15 #fold15 {
 top: 12px;
 background: var(--deep);
 color: var(--a);
 border: 1px solid #dabe8070;
}
#tide #atlas15 #skdir {
 padding: 0 7px;
}
#tide #a15nav {
 background: linear-gradient(#fffdf3, #e7d7b5);
 padding: 0 5px;
 border-bottom: 2px solid #b28b4b;
}
#tide #atlas15 #a15nav button {
 min-height: 48px;
 font: 700 13px/1.4 var(--ser);
 gap: 1px;
 border: 0;
 border-radius: 0;
}
#tide #atlas15 #a15nav button[aria-pressed="true"] {
 background: linear-gradient(var(--light), var(--deep));
 text-shadow: none;
}
#tide #atlas15 #a15nav svg {
 display: block;
 width: 19px;
 height: 19px;
}
#tide #atlas15 #a15page {
 padding: 8px;
 scrollbar-width: none;
}
#tide #atlas15 #a15foot {
 background: var(--deep);
 padding: 2px 13px;
}
#tide #atlas15 .skhero {
 position: relative;
 isolation: isolate;
 background: radial-gradient(ellipse at 0 20%, var(--light), var(--deep) 85%);
 margin: -8px -8px 0;
 color: #fff;
 overflow: hidden;
 container-type: inline-size;
}
#tide .vista7 {
 position: absolute;
 right: 0;
 top: 0;
 bottom: 48px;
 width: 55%;
 overflow: hidden;
 display: grid;
 place-items: center;
}
#tide .ink7 {
 width: 45%;
 padding: 16px 0 8px 4%;
 min-height: clamp(216px, 59cqw, 267px);
 text-shadow: 0 1px 3px #071822;
}
#tide .bars4 .skmeter {
 margin-top: 9px;
}
#tide .bars4 .skmeter > div:first-child {
 margin-bottom: 1px;
}
#tide .bars4 .skrail {
 height: 8px;
 border: 1px solid #fff4d585;
 border-radius: 1px;
 padding: 0;
 transform: skew(-18deg);
}
#tide .bars4 .skrail i {
 border-radius: 0;
}
#tide .travel7 {
 display: grid;
 grid-template-columns: repeat(3, 1fr);
 gap: 7%;
 padding: 5px 5% 8px;
 background: #00112247;
 border-top: 1px solid #cda5618f;
 height: 48px;
}
#tide .travel7 .skmeter {
 margin: 0;
}
#tide .travel7 .skrail {
 height: 5px;
 border: none;
}
#tide .kit4 {
 margin: 0 -8px 9px;
 padding: 0 4%;
 background: radial-gradient(ellipse, #fffefa, #fff9ed 60%, #efe2c1);
 color: #57391d;
 border-block: 2px solid #cea258;
}
#tide .ktitle4 {
 display: flex;
 align-items: center;
 gap: 11px;
 font: 700 17px/2.35 var(--ser);
 letter-spacing: 0.2em;
 color: #634221;
}
#tide .ktitle4 i {
 flex: 1;
 height: 1px;
 background: linear-gradient(90deg, transparent, #af8242);
}
#tide .ktitle4 i:after {
 content: "";
 float: right;
 width: 7px;
 height: 7px;
 transform: translateY(-3px) rotate(45deg);
 background: var(--light);
 outline: 1px solid #bda260;
 outline-offset: 1px;
}
#tide .ktitle4 i + i {
 transform: rotate(180deg);
}
#tide .ktitle4 span {
 font: italic 700 14px Georgia;
 letter-spacing: 0.03em;
}
#tide .gear4 {
 display: grid;
 grid-template-columns: repeat(2, minmax(0, 1fr));
 gap: 0 5%;
}
#tide #atlas15 .gear4 button {
 border-bottom: 1px solid #a172353b;
 text-align: left;
 display: grid;
 grid-template: 1fr 1.3fr / 36px minmax(0, 1fr);
 font: 12px/1.4 "Noto Sans CJK SC",sans-serif;
 align-items: center;
}
#tide #atlas15 .gear4 button:hover {
 background: #c9993317;
}
#tide .gear4 button i {
 grid-row: span 2;
 display: grid;
 place-items: center;
 border: 1px dashed #cdbb97;
 border-radius: 50%;
 height: 36px;
 color: #baab8e;
}
#tide .gear4 svg {
 width: 22px;
 height: 22px;
}
#tide .gear4 b {
 white-space: nowrap;
 overflow: hidden;
 text-overflow: ellipsis;
 color: #90806b;
 font: 600 14px/1.4 var(--ser);
}
#tide .gear4 .wear b {
 color: #213636;
}
#tide .gear4 .wear i {
 border: 1px solid #8d6837;
 color: #fff2bf;
 box-shadow:
 0 0 0 1px #dab77f,
 0 2px 5px #4e310644,
 inset 0 0 0 2px #fff5b999;
 background:
 radial-gradient(circle at 37% 18%, #fff6, transparent 54%), linear-gradient(160deg, var(--hue) 45%, #262535);
}
#tide #atlas15 .gear4 button[aria-pressed="true"] {
 background: #edd7a6;
 box-shadow: 0 0 0 1px #bf944d;
 border-radius: 4px;
}
#tide .note4 {
 font: 13px/1.6 var(--ser);
 padding: 7px 0;
 text-align: center;
}
#tide .note4 b {
 color: var(--light);
}
@media (max-width: 365px) {
 #tide .gear4 button i {
 height: 31px;
 }
 #tide .gear4 b {
 font-size: 13px;
 }
}
@media (max-height: 650px) {
 #tide #atlas15 .a15top {
 min-height: 48px;
 padding-block: 3px;
 }
 #tide #atlas15 #a15nav button {
 min-height: 36px;
 }
 #tide #atlas15 #a15nav svg {
 display: none;
 }
 #tide #atlas15 #skdir,
 #tide #atlas15 #fold15 {
 top: 6px;
 }
}
#tide .skstats {
 display: grid;
 grid-template-columns: repeat(3, 1fr);
 gap: 11px;
 margin: 4px 0 14px;
 text-align: center;
}
#tide .skstats > div {
 border-bottom: 1px solid var(--edge);
 padding-block: 3px;
}
#tide .a15top:after {
 background:
 radial-gradient(circle at 76% 30%, #ffda8c50, transparent 21%), linear-gradient(120deg, #152b3855, transparent);
}
#tide .skhero:before {
 content: "";
 z-index: -2;
 width: 68%;
 aspect-ratio: 1;
 position: absolute;
 left: -22%;
 top: -14%;
 border: 4px double #eed79224;
 border-radius: 50%;
 outline: 1px dashed #ffe5a42b;
 outline-offset: -14px;
 box-shadow: 0 0 0 14px #ffffe308;
}
#tide .gear4 .wear svg {
 fill: #fff2be40;
 stroke: #fff2bf;
}
#tide .travel7 .skrail {
 opacity: 0.86;
}
#tide #atlas15 #model7 {
 height: 100%;
 width: 100%;
 position: absolute;
 inset: 0;
 border: none;
 cursor: zoom-in;
 touch-action: manipulation;
}
#tide #model7 svg {
 width: 100%;
 height: 100%;
 display: block;
 pointer-events: none;
}
#tide .skhero.big7 .vista7 {
 width: 100%;
 height: clamp(280px, 110cqw, 490px);
 position: relative;
 bottom: auto;
}
#tide #atlas15 #model7[aria-pressed="true"] {
 cursor: zoom-out;
}
#tide .inj7 {
 font: 13px/1.5 var(--ser);
 color: #f9e5b1;
 margin-top: 9px;
}
#tide .inj7:not(:empty):before {
 content: "✦ ";
}
#tide .pick7 {
 filter: drop-shadow(0 0 4px #ffe089) brightness(1.42);
}
@keyframes eye7 {
 0%,
 92%,
 96%,
 100% {
 transform: none;
 }
 94% {
 transform: scaleY(0.03);
 }
}
@keyframes wind7 {
 to {
 transform: skewX(-3deg);
 }
}
#tide #a15page .skhero .inj7 {
 color: #fff0bd;
}
#tide #model7:after {
 content: "⤢";
 position: absolute;
 bottom: 4px;
 right: 10px;
 line-height: 1.2;
 color: #ffe9b0;
 font: 18px Georgia;
}
#tide .bars4 .skmeter > div:first-child {
 font-size: 12px;
}
#tide .gear4 .wear i {
 position: relative;
}
#tide .gear4 .wear i:after {
 position: absolute;
 bottom: -3px;
 content: "";
 width: 5px;
 height: 5px;
 background: #ffde88;
 border: 1px solid #8e6a33;
 transform: rotate(45deg);
}
#tide .skhero:not(.big7) .ink7 {
 display: flex;
 flex-direction: column;
 justify-content: center;
}
@media (max-width: 360px) {
 #tide .bars4 .skmeter > div:first-child {
 font-size: 11px;
 }
 #tide .ink7 {
 padding-top: 12px;
 }
 #tide .bars4 .skmeter {
 margin-top: 6px;
 }
 #tide .travel7 .skmeter {
 margin: 0;
 }
}
#tide #dock[data-wait],
#tide #dock[data-preview] button:not(#seal),
#tide #dock[data-preview] .mini4,
#tide #atlas15[data-preview] :is(#a15nav, #skdir, #pref37, #a15fight, #skindex) {
 display: none !important;
}
#tide #dock #seal {
 background: radial-gradient(circle at 52% 26%, #5e5c3e, #24291e 63%, #100f0b);
 border-color: #eac781;
}
#tide #dock :is(#bag36, #toggle37) {
 color: #f4e7c4;
 background: #26281ef5;
 border-color: #9d7e4b;
 border-radius: 2px;
}
#tide #atlas15 .a15top:before {
 background: none;
}
#tide #atlas15[data-zone="wood"] {
 --band: 1%;
}
#tide #atlas15[data-zone="mine"] {
 --band: 50%;
}
#tide #atlas15[data-zone="inn"] {
 --band: 99%;
}
#tide #atlas15:is([data-zone="wood"], [data-zone="mine"], [data-zone="inn"]) .a15top:before {
 background: url(https://imgant.com/v2/0odtSmt.jpeg) 50% var(--band) / 100% auto no-repeat;
}
#tide #atlas15 .a15title {
 color: #e6bb75;
 letter-spacing: 0.2em;
}
#tide #atlas15 #a15nav {
 grid-template-columns: repeat(7, minmax(0, 1fr));
 border-bottom: 1px solid #95754c;
 padding: 0;
}
#tide #atlas15 #a15nav button {
 padding-inline: 0;
}
#tide #atlas15 #a15nav button:hover {
 background: #464431;
}
#tide #atlas15 .skhero {
 background:
 radial-gradient(ellipse at 74% 30%, #8b7045, transparent 55%),
 repeating-linear-gradient(120deg, #efda9605 0 1px, transparent 1px 5px),
 linear-gradient(110deg, #0e1714, #303529);
}
#tide #atlas15 .skhero:before {
 left: 43%;
 top: 2%;
 outline: 1px dashed #ebcb8366;
 border-color: #ebcb8357;
}
#tide #atlas15 #model7 {
 display: grid;
 place-items: center;
 padding: 0;
 box-shadow: none;
 background: none;
}
#tide #atlas15 #model7:after,
#tide #atlas15 #model7:before {
 display: none;
}
#tide #model7 .actor8 {
 height: 100%;
 aspect-ratio: 374/701;
 display: block;
 background: url(https://imgant.com/v2/oUk3AUQ.png) var(--pos) / 300% 200% no-repeat;
 clip-path: inset(0 1% var(--trim) 1%);
 filter: drop-shadow(1px 7px 3px #0007);
 transition: filter 0.25s;
}
#tide #model7:hover .actor8 {
 filter: drop-shadow(0 0 7px #ffc65a77);
}
#tide #atlas15 .vista7 {
 width: 54%;
}
#tide #atlas15 .skhero:not(:has(#model7)) .ink7 {
 width: 93%;
}
#tide #atlas15 .skhero.big7 .vista7 {
 width: 100%;
 height: min(120cqw, 530px);
}
#tide #atlas15 .ink7 {
 min-height: clamp(246px, 66cqw, 301px);
 width: 46%;
}
#tide #atlas15 .travel7 {
 background: #161811b3;
 border-top: 1px solid #a68855;
}
#tide #atlas15 .skrail {
 border-color: #d1c29299;
 background: #100f0c;
 padding: 1px;
}
#tide #atlas15 .skrail i {
 background: linear-gradient(#fffeee70, transparent 40%, #0002 73%), var(--tone);
}
#tide #atlas15 .kit4 {
 border-block: 3px double #a78c50;
}
#tide #atlas15 .gear4 .wear {
 border-bottom: 1px solid #b9935940;
}
#tide #atlas15 .folio > summary {
 border-radius: 0;
}
#tide #atlas15 .folio > summary i {
 border-radius: 0;
}
#tide #atlas15 .skstats > div,
#tide #atlas15 .skpoints,
#tide #atlas15 .line15 {
 border-radius: 0;
}
#tide #atlas15[data-preview] .vista7 {
 bottom: 0;
}
#tide #atlas15 .hunt8 {
 line-height: 1.6;
 padding: 6px;
}
#tide #atlas15 .hunt8 h3 {
 color: #eac282;
 margin: 9px 0;
}
#tide #atlas15 .hunt8 .count8 {
 text-align: center;
 color: #f0debb;
 background: #453824;
 border-block: 1px solid #9b7949;
 padding: 7px 0;
}
#tide #atlas15 .hunt8 footer {
 display: flex;
 gap: 5px;
 margin: 5px 0;
 flex-wrap: wrap;
}
#tide #atlas15 .hunt8 button {
 padding: 5px 10px;
 min-height: 32px;
 font-weight: bold;
}
#tide #atlas15 .hunt8 button + button {
 background: #32453b;
 color: #fce2ac;
}
#tide #atlas15 .skstep button {
 background: linear-gradient(115deg, #674526, #45351e);
 border: 1px solid #cfa669;
 border-radius: 1px;
 box-shadow: inset 0 0 0 2px #261e12;
}
#tide #atlas15 .skstep button:disabled {
 filter: saturate(0.2);
}
#tide #atlas15 .skstep button:hover {
 background: #995634;
}
#tide #atlas15[data-preview] {
 height: auto;
 max-height: 95%;
}
#tide #atlas15 #a15addr b {
 letter-spacing: 0.03em;
}
#tide #atlas15 .hunt8 label {
 cursor: pointer;
}
#tide #atlas15 .hunt8 input {
 accent-color: #c4994e;
}
#tide #atlas15 .hunt8 .tray8 {
 display: grid;
 grid-template-columns: repeat(4, minmax(0, 1fr));
 grid-auto-flow: dense;
 gap: 5px;
 margin: 9px 0 13px;
}
#tide #atlas15 .hunt8 .ore8 {
 --tone: #bea370;
 --wash: #54452d;
}
#tide #atlas15 .hunt8 [data-grade="精"] {
 --tone: #89cfb1;
 --wash: #2b5443;
}
#tide #atlas15 .hunt8 [data-grade="稀"] {
 --tone: #93c7f7;
 --wash: #2e4654;
}
#tide #atlas15 .hunt8 [data-grade="史"],
#tide #atlas15 .hunt8 [data-grade="传"] {
 --tone: #f2ba65;
 --wash: #834b29;
}
#tide #atlas15 .hunt8 [data-grade="咒"] {
 --tone: #ed9887;
 --wash: #6c232f;
}
#tide #atlas15 .hunt8 .ore8 {
 position: relative;
 grid-column: span 2;
 display: flex;
 flex-direction: column;
 justify-content: flex-end;
 align-items: center;
 text-align: center;
 padding: 10px 5px 6px;
 min-width: 0;
 overflow: hidden;
 border: 1px solid var(--tone);
 background:
 radial-gradient(ellipse at top, var(--wash), transparent 73%),
 repeating-linear-gradient(53deg, #fbdc8410 0 1px, transparent 1px 5px), #171912;
 box-shadow:
 inset 0 0 0 3px #15170fe3,
 inset 0 0 0 4px #ae91543f;
}
#tide #atlas15 .hunt8 .ore8:before {
 position: absolute;
 content: "";
 width: 11px;
 height: 11px;
 left: 3px;
 top: 3px;
 background: var(--tone);
 clip-path: polygon(0 0, 100% 0, 0 100%);
 pointer-events: none;
}
#tide #atlas15 .hunt8 .ore8[data-n="2"] {
 grid-column: span 2;
 --sz: 72px;
}
#tide #atlas15 .hunt8 .ore8:not([data-n="1"], [data-n="2"]) {
 grid-row: span 2;
 --sz: clamp(97px, 39cqw, 180px);
 justify-content: center;
}
#tide #atlas15 .hunt8 .ore8:is([data-n="5"], [data-n="6"], [data-n="7"], [data-n="8"]) {
 grid-column: 1/-1;
}
#tide #atlas15 .hunt8 .ore8:only-child {
 grid-column: 1/-1;
}
#tide #atlas15 .hunt8 .rqArt {
 flex: none;
 display: block;
 aspect-ratio: 1;
 width: var(--sz, 46px);
 max-width: 96%;
 background: url(https://imgant.com/v2/XQjXZev.png) var(--ore, 33.333% 100%) / 400% 400% no-repeat;
 filter: drop-shadow(1px 3px 2px #0008);
 margin: auto 0;
}
#tide #atlas15 .hunt8 .ore8 b {
 font:
 700 14px/1.5 "Noto Serif CJK SC",
 serif;
 color: var(--tone);
}
#tide #atlas15 .hunt8 .ore8:not([data-n="1"], [data-n="2"]) b {
 font-size: 18px;
}
#tide #atlas15 .hunt8 .ore8 small {
 display: block;
 font: 12px/1.5 "Noto Sans CJK SC",sans-serif;
 color: #ecdab4;
}
#tide #atlas15 .hunt8 .ore8 p {
 font: 12px/1.6 "Noto Sans CJK SC",sans-serif;
 color: #c9bd9f;
 margin: 3px 6px;
 text-indent: 0;
}
#tide #atlas15 .hunt8 .ore8 footer {
 display: flex;
 justify-content: center;
 gap: 4px;
 flex-wrap: wrap;
 padding-top: 4px;
}
#tide #atlas15 .hunt8 .ore8.new8:after {
 content: "鉴 别 中";
 color: #f6d389;
 display: grid;
 place-items: center;
 position: absolute;
 inset: 0;
 background:
 linear-gradient(0deg, transparent 35%, #d8bc6344 50%, #c7ab6650 51%, transparent 52%) 50% 140%/100% 200%,
 repeating-linear-gradient(45deg, #313628 0 2px, #282b20 2px 5px);
 animation: reveal8 0.7s var(--delay) both;
}
#tide #atlas15 .hunt8 .ore8.new8 > * {
 animation: show8 0.7s var(--delay) both;
}
#tide #atlas15 .hunt8:has(.skip8:checked) .ore8.new8:after {
 display: none;
}
#tide #atlas15 .hunt8:has(.skip8:checked) .ore8.new8 > * {
 animation: none;
}
@keyframes reveal8 {
 0% {
 background-position:
 50% 120%,
 center;
 }
 80% {
 opacity: 1;
 }
 100% {
 opacity: 0;
 visibility: hidden;
 background-position:
 50% -20%,
 center;
 }
}
@keyframes show8 {
 0%,
 72% {
 visibility: hidden;
 opacity: 0;
 }
 100% {
 opacity: 1;
 visibility: visible;
 }
}
@media (prefers-reduced-motion: reduce) {
 #tide #atlas15 .hunt8 .ore8.new8:after {
 display: none;
 }
 #tide #atlas15 .hunt8 .ore8.new8 > * {
 animation: none;
 }
}
#tide
 #atlas15
 .hunt8
 :is([data-art*="矿"], [data-art*="矿脉"], [data-art*="铜矿"], [data-art*="矿石"], [data-art*="矿砂"]) {
 --ore: 0% 0%;
}
#tide #atlas15 .hunt8 :is([data-art*="齿轮"], [data-art*="零件"]) {
 --ore: 33.333% 0%;
}
#tide #atlas15 .hunt8 :is([data-art*="布"], [data-art*="织物"], [data-art*="绷带"]) {
 --ore: 66.667% 0%;
}
#tide #atlas15 .hunt8 :is([data-art*="晶"], [data-art*="宝石"], [data-art*="辉石"]) {
 --ore: 100% 0%;
}
#tide #atlas15 .hunt8 :is([data-art*="牙"], [data-art*="尖爪"], [data-art*="兽骨"]) {
 --ore: 0% 33.333%;
}
#tide #atlas15 .hunt8 :is([data-art*="鳞"], [data-art*="甲片"]) {
 --ore: 33.333% 33.333%;
}
#tide #atlas15 .hunt8 :is([data-art*="皮革"], [data-art*="毛皮"], [data-art*="兽皮"]) {
 --ore: 66.667% 33.333%;
}
#tide #atlas15 .hunt8 :is([data-art*="核心"], [data-art*="魔核"], [data-art*="兽核"]) {
 --ore: 100% 33.333%;
}
#tide #atlas15 .hunt8 :is([data-art*="草药"], [data-art*="药草"], [data-art*="药材"], [data-art*="叶"]) {
 --ore: 0% 66.667%;
}
#tide #atlas15 .hunt8 :is([data-art*="药剂"], [data-art*="药水"], [data-art*="药瓶"]) {
 --ore: 33.333% 66.667%;
}
#tide #atlas15 .hunt8 :is([data-art*="面包"], [data-art*="干粮"]) {
 --ore: 66.667% 66.667%;
}
#tide #atlas15 .hunt8 :is([data-art*="钥匙"]) {
 --ore: 100% 66.667%;
}
#tide #atlas15 .hunt8 :is([data-art*="镐"], [data-art*="工具"]) {
 --ore: 0% 100%;
}
#tide #atlas15 .hunt8 :is([data-art*="宝箱"], [data-art*="木箱"]) {
 --ore: 33.333% 100%;
}
#tide #atlas15 .hunt8 :is([data-art*="行囊"], [data-art*="皮袋"]) {
 --ore: 66.667% 100%;
}
#tide #atlas15 .hunt8 :is([data-art*="角"], [data-art*="号角"]) {
 --ore: 100% 100%;
}
#tide #atlas15 {
 border-color: #9d8964;
}
#tide #atlas15 .a15top {
 border-bottom: 1px solid #897751;
}
#tide #atlas15 .a15top:before {
 opacity: 0.64;
}
#tide #atlas15 .fall4 {
 display: none !important;
}
#tide #atlas15 #a15nav button[data-t="6"] svg {
 display: block;
}
#tide #atlas15 #a15nav button[data-t="6"]:before {
 display: none;
 background: none;
}
#tide #atlas15 .hero82 {
 display: grid;
 grid-template-columns: 49% 51%;
 grid-template-areas: "hd hd" "stats art" "bars bars" "note note";
 color: #eee6d1;
}
#tide #atlas15 .hero82:before {
 border: 1px solid #dfcc953d;
 outline: 1px dashed #cfb67838;
 left: 49%;
 width: 51%;
 top: 16%;
}
#tide #atlas15 .id82 {
 display: flex;
 gap: 10px;
 align-items: center;
 min-width: 0;
 grid-area: hd;
 padding: 12px 4% 9px;
 border-bottom: 1px solid #e9d09436;
}
#tide .id82 strong {
 font: 700 clamp(19px, 6cqw, 26px) / 1.3 var(--ser);
 letter-spacing: 0.04em;
 color: #fff1d4;
 overflow: hidden;
 text-overflow: ellipsis;
 white-space: nowrap;
}
#tide .id82 span,
#tide #portrait .headinfo .gold {
 display: inline-block;
 flex: none;
 font:
 700 14px Georgia,
 serif;
 color: #202b24;
 background: #e0c594;
 border-radius: 4px;
 padding: 2px 6px;
 line-height: 1.25;
}
#tide #atlas15 .id82 small {
 margin-left: auto;
 white-space: nowrap;
}
#tide #atlas15 .hero82 .vista7 {
 grid-area: art;
 width: 100%;
 height: auto;
 min-height: 232px;
 position: relative;
 inset: auto;
 display: block;
 overflow: hidden;
}
#tide #atlas15 .hero82 .ink7 {
 grid-area: stats;
 display: flex;
 flex-direction: column;
 justify-content: center;
 min-height: clamp(238px, 62cqw, 266px);
 padding: 11px 0 10px 8%;
 width: 100%;
 min-width: 0;
 color: #f5f0de;
 text-shadow: none;
}
#tide .bio82 {
 font: 600 14px/1.55 var(--ser);
 color: #efe3be;
 overflow-wrap: anywhere;
}
#tide #atlas15 .hero82 .skmeter {
 margin-top: 10px;
 min-width: 0;
}
#tide #atlas15 .hero82 .skmeter > div:first-child {
 font-size: 12px;
 gap: 1px 5px;
 margin-bottom: 3px;
}
#tide #atlas15 .hero82 .skmeter span {
 font-variant-numeric: tabular-nums;
 overflow-wrap: anywhere;
 font-weight: 500;
}
#tide #atlas15 .hero82 .skrail {
 border-radius: 8px;
 transform: none;
 border: 0;
 background: #0d1715;
 height: 6px;
 padding: 0;
 overflow: hidden;
}
#tide #atlas15 .hero82 .skrail i {
 background: var(--tone);
 border-radius: inherit;
 box-shadow: none;
}
#tide .rem82,
#tide .note82,
#tide .hint82 {
 font: 12px/1.6 "Noto Sans CJK SC",sans-serif;
 color: #c6c5a9;
 padding-top: 6px;
}
#tide .note82 {
 grid-area: note;
 text-align: center;
 padding: 3px 6px;
 background: #18211e;
}
#tide #atlas15 .hero82 .inj7 {
 font: 12px/1.55 "Noto Sans CJK SC",sans-serif;
 max-height: 3.15em;
 overflow: auto;
 color: #e1b59e;
 margin-top: 3px;
 overflow-wrap: anywhere;
}
#tide #atlas15 .hero82 .travel7 {
 grid-area: bars;
 height: auto;
 gap: 5%;
 border-top: 1px solid #a688556e;
 padding: 10px 4% 12px;
}
#tide #atlas15 .hero82 .travel7 .skmeter {
 margin: 0;
}
#tide #atlas15 .hero82 .travel7 .skrail {
 height: 4px;
}
#tide #atlas15 .hero82 #model7 {
 display: flex;
 align-items: center;
 justify-content: center;
 inset: 0 0 auto;
 height: calc(100% - 34px);
 min-height: 0;
 overflow: hidden;
}
#tide #atlas15 .hero82 #model7 .actor8 {
 height: 94%;
 max-width: 96%;
 flex: none;
 filter: drop-shadow(0px 4px 4px #080e0a75);
 background-position: var(--pos);
 clip-path: inset(0.4% 1% var(--trim) 1%);
}
#tide #atlas15 .hero82 #model7 em {
 position: absolute;
 top: 9px;
 right: 10px;
 font: 18px/1 "Noto Sans CJK SC",sans-serif;
 color: #efe4c3;
 opacity: 0.86;
 border-radius: 4px;
 background: #15211d99;
 padding: 4px;
}
#tide #atlas15 .hero82 #swap82 {
 position: absolute;
 left: 50%;
 bottom: 6px;
 transform: translateX(-50%);
 border: 1px solid #c4a87273;
 font: 12px/1.5 var(--ser);
 padding: 3px 13px;
 min-height: 26px;
 white-space: nowrap;
}
#tide #atlas15 .hero82.big7 {
 grid-template-areas: "hd hd" "art art" "stats stats" "bars bars" "note note";
}
#tide #atlas15 .hero82.big7 .vista7 {
 height: min(105cqw, 47vh, 480px);
 min-height: 174px;
}
#tide #atlas15 .hero82.big7 .ink7 {
 display: grid;
 grid-template-columns: repeat(3, minmax(0, 1fr));
 gap: 5px 4%;
 padding: 6px 4% 12px;
 min-height: 0;
}
#tide #atlas15 .hero82.big7 .bio82 {
 grid-column: 1/-1;
}
#tide #atlas15 .hero82.big7 .skmeter {
 margin: 0;
}
#tide #atlas15 .hero82.big7 .rem82,
#tide #atlas15 .hero82.big7 .inj7 {
 display: none;
}
#tide #atlas15 .hero82.big7 .skmeter > div:first-child {
 flex-wrap: wrap;
}
#tide #atlas15 .hero82.big7 .ink7 .skmeter span {
 width: 100%;
 font-size: 11px;
}
#tide .face82 {
 display: block;
 background: radial-gradient(ellipse at center, #54665b, #14241e);
 overflow: hidden;
}
#tide .face82 img {
 position: absolute !important;
 display: block;
 max-width: none !important;
 max-height: none !important;
 width: calc(100% * var(--c)) !important;
 height: calc(100% * var(--r)) !important;
 left: calc(-100% * var(--x)) !important;
 top: calc(-100% * var(--y)) !important;
 object-fit: fill;
}
#tide .face82[style*="--c:1;"] img {
 object-fit: cover;
 object-position: 50% 10%;
}
#tide .face82 i,
#tide #atlas15 #model7 .face82 {
 display: none;
}
#tide .face82.noImage i {
 display: grid;
 height: 100%;
 place-items: center;
 font: 700 30px var(--ser);
 color: #d9c796;
}
#tide #atlas15 .hero82:is(.faceMode82, .faceOnly82) #model7 .face82 {
 display: block;
 position: relative;
 inset: auto;
 height: auto;
 width: min(88%, 45cqw);
 max-height: 95%;
 aspect-ratio: 1/1.08;
 border-radius: 7px;
 border: 1px solid #c4ac7d;
 box-shadow: 0 3px 12px #08141160;
}
#tide #atlas15 .hero82.faceMode82 .actor8 {
 display: none;
}
#tide #atlas15 .hero82.faceOnly82 #model7 {
 height: 100%;
}
#tide #atlas15 .hero82.big7 #model7 .face82 {
 width: min(76%, 36vh, 380px);
 aspect-ratio: 1;
}
#tide #atlas15 .hero82.big7 #model7 .face82 img {
 object-fit: contain;
}
#tide #atlas15 .kit4,
#tide #atlas15 .ftext,
#tide #atlas15 details.folio {
 border-color: #86734f;
}
#tide #portrait .headinfo .gold {
 font-size: 12px;
 border-radius: 5px;
}
#tide #portrait .headinfo small {
 white-space: normal;
 overflow-wrap: anywhere;
 line-height: 1.4;
}
#tide #portrait .headinfo {
 padding-top: 36px;
 background: linear-gradient(transparent, #122331ee 53%, #122331);
}
#tide #detail #vitals .xp82 {
 color: #dfc691;
}
#tide #detail .xp82 span {
 white-space: normal;
 line-height: 1.2;
 overflow-wrap: anywhere;
 font-size: 11px;
}
#tide #detail .xp82 {
 grid-template-columns: 26px minmax(16px, 1fr) minmax(70px, max-content);
}
#tide #detail .xp82 span {
 max-width: 130px;
}
#tide #portrait .face82:not([style*="--c:1;"]) {
 height: auto;
 aspect-ratio: 1;
 inset: 0 0 auto;
}
#tide .profilePic .face82[style*="--c:1;"] img {
 object-fit: contain;
 object-position: center;
}
@media (max-width: 820px) {
 #tide #portrait .headinfo .gold {
 font: 600 10px "Noto Sans CJK SC",sans-serif;
 padding: 1px 4px;
 }
 #tide #portrait .headinfo .line {
 flex-wrap: wrap;
 gap: 2px;
 }
 #tide #portrait .headinfo strong {
 font-size: 12px;
 }
 #tide #detail .xp82 span {
 font-size: 10px;
 }
}
@media (max-height: 650px) {
 #tide #atlas15 #a15nav button[data-t="6"] svg {
 display: none;
 }
}
#tide #atlas15 .hero82 .skrail i {
 display: block;
 height: 100%;
}
#tide #atlas15 .hero82 .skmeter span {
 min-width: 0;
 line-height: 1.5;
}
#tide #atlas15 .hero82 #model7 .actor8 {
 position: relative;
 width: auto;
 align-self: center;
 overflow: hidden;
}
#tide #atlas15 .hero82.sheetOff82 .actor8,
#tide #atlas15 .hero82.sheetOff82 #swap82 {
 display: none;
}
#tide #atlas15 .hero82.sheetOff82 #model7 .face82 {
 display: block;
}
@media (max-height: 555px) and (orientation: landscape) {
 #tide #detail #portrait {
 flex: 0 0 54px;
 display: block;
 min-height: 54px;
 border-radius: 5px;
 background: #122532;
 }
 #tide #detail #portrait .artbox {
 position: absolute;
 inset: 0 auto 0 0;
 height: 54px;
 width: 54px;
 }
 #tide #detail #portrait .headinfo {
 display: flex;
 justify-content: center;
 flex-direction: column;
 left: 56px;
 top: 0;
 padding: 2px 4px;
 background: none;
 }
 #tide #detail #portrait .headinfo strong {
 font-size: 14px;
 }
 #tide #detail #portrait .headinfo small {
 font-size: 10px;
 display: block;
 white-space: nowrap;
 text-overflow: ellipsis;
 overflow: hidden;
 }
 #tide #detail #portrait .expand {
 display: none;
 }
 #tide #detail #skills {
 min-height: 54px;
 }
}
#tide #atlas15 {
 --pg: #101d2b;
 --panel: #192d3e;
 --deep: #0d1925;
 --light: #243c51;
 --tx: #ebf3f5;
 --a: #ead3a0;
 --b: #aec3d2;
 --edge: #67859555;
 color: var(--tx);
 background: linear-gradient(150deg, #1c374a 0, #101e2c 50%, #102332);
 border: 1px solid #627985;
 outline: 0;
 border-radius: 14px;
 box-shadow: 0 10px 32px #08101f70;
 font-variant-numeric: tabular-nums;
}
#tide #atlas15 .a15top {
 background: linear-gradient(107deg, #183b50, #205361);
 border-color: #7abcd43d;
}
#tide #atlas15 .a15top:after {
 background: linear-gradient(105deg, #0a1d30f7, #112b3e99 68%, #0f293750);
}
#tide #atlas15 #a15addr b {
 color: #fff1d9;
 font-size: 17px;
 line-height: 1.55;
}
#tide #atlas15 #a15addr b:before {
 color: #83ddce;
}
#tide #atlas15 #a15addr span {
 font: 12px/1.6 "Noto Sans CJK SC",sans-serif;
 color: #ccdee5;
}
#tide #atlas15 #a15nav,
#tide #atlas15 #a15foot,
#tide #atlas15 #skindex {
 background: #0e1c2a;
 border-color: #7cb1c64d;
}
#tide #atlas15 #a15nav button {
 color: #acc1cf;
 box-shadow: none;
 font: 600 13px/1.45 "Noto Sans CJK SC",sans-serif;
}
#tide #atlas15 #a15nav button[aria-pressed="true"] {
 background: linear-gradient(#24425450, #225061);
 color: #9ce9d9;
 box-shadow: inset 0 -2px #7adaca;
}
#tide #atlas15 button:focus-visible,
#tide #atlas15 summary:focus-visible {
 outline: 2px solid #97e1d7;
 outline-offset: -2px;
}
#tide #atlas15 .hero82 {
 border: 1px solid #526d7e;
 border-radius: 10px;
 overflow: hidden;
 background:
 radial-gradient(ellipse at 82% 40%, #426572, transparent 50%),
 linear-gradient(117deg, #142536 17%, #1e3c51 74%, #213347);
}
#tide #atlas15 .hero82:before {
 border-color: #9acdd140;
 outline-color: #c8e6f12a;
 box-shadow: 0 0 0 7px #9ed8e70b;
}
#tide #atlas15 .id82 {
 background: linear-gradient(108deg, #0b1929bf, #192e3e85 77%, #8cc4ce13 77%);
 border-color: var(--edge);
}
#tide #atlas15 .id82 small,
#tide #atlas15 .bio82 {
 color: #b8d6dc;
}
#tide #atlas15 .hero82 .travel7,
#tide #atlas15 .note82 {
 background: #0b1927ac;
 border-color: var(--edge);
}
#tide #atlas15 .hero82 .rem82 {
 color: #d5c6a2;
}
#tide #atlas15 .hero82 #swap82 {
 border-radius: 6px;
 background: #0e2332;
 color: #a3dfdb;
 border-color: #699b9b;
}
#tide #atlas15 .kit4,
#tide #atlas15 details.folio {
 border: 1px solid var(--edge);
 border-radius: 10px;
 background: #152736;
 color: #eff6fa;
 overflow: hidden;
 margin: 8px 0;
}
#tide #atlas15 .ftext {
 color: #d2e1eb;
 background: #152634;
 font: 14px/1.62 "Noto Sans CJK SC",sans-serif;
 padding: 10px;
}
#tide #atlas15 .folio > summary {
 background: linear-gradient(112deg, #234459, #203749 68%, #1b3142 68%);
 color: #e6f2f3;
 font: 600 15px/1.6 "Noto Sans CJK SC",sans-serif;
 letter-spacing: 0.05em;
 min-height: 40px;
 gap: 10px;
 padding: 7px 12px;
}
#tide #atlas15 .folio > summary i {
 color: #92d6d3;
 font: italic 700 15px Georgia;
 letter-spacing: 0.02em;
 border: 0;
 border-right: 1px solid #ccdfed42;
 background: transparent;
 padding: 0 10px 0 1px;
}
#tide #atlas15 .skstats > div,
#tide #atlas15 .skpoints,
#tide #atlas15 .line15,
#tide #atlas15 .note4 {
 background: #101f2d;
 color: #dae8ed;
 border-color: #64839855;
}
#tide #atlas15 .line15 span {
 color: #a2bdce;
}
#tide #atlas15 .line15 em,
#tide #atlas15 .skstats b {
 color: #f1e4cc;
}
#tide #atlas15 .ktitle4 {
 color: #f0e1c2;
 letter-spacing: 0.12em;
 font-size: 16px;
}
#tide #atlas15 .ktitle4 i {
 background: linear-gradient(90deg, transparent, #7b9fa9);
}
#tide #atlas15 .gear4 {
 gap: 5px;
}
#tide #atlas15 .gear4 button,
#tide #atlas15 .gear4 .wear {
 border: 1px solid #54768b44;
 background: #0c1e2b8a;
 color: #91adbd;
 border-radius: 6px;
 padding: 5px;
 gap: 0 7px;
 grid-template-columns: 32px minmax(0, 1fr);
}
#tide #atlas15 .gear4 button i,
#tide #atlas15 .gear4 .wear i {
 height: 32px;
 border: 1px solid #678ca249;
 border-radius: 5px;
 color: #8aa8b6;
 background: #213848;
 box-shadow: none;
}
#tide #atlas15 .gear4 button b {
 color: #879ba7;
 font-size: 13px;
 white-space: nowrap;
 overflow: hidden;
 text-overflow: ellipsis;
}
#tide #atlas15 .gear4 .wear {
 border-color: #ad95675e;
 color: #ddc695;
 background: linear-gradient(116deg, #3a3e3c, #223342 72%);
}
#tide #atlas15 .gear4 .wear i {
 background: #463e32;
 color: #e8d5a0;
 border-color: #b49965b0;
}
#tide #atlas15 .gear4 .wear b {
 color: #fff0ce;
}
#tide #atlas15 .gear4 button:is(:hover, [aria-pressed="true"]),
#tide #atlas15 .gear4 .wear:is(:hover, [aria-pressed="true"]) {
 border-color: #83cfcc;
 background: #1d4855;
}
#tide #atlas15 .sort36 button,
#tide #atlas15 .afill,
#tide #atlas15 .aback,
#tide #atlas15 .hunt8 button {
 background: #1c3547;
 border: 1px solid #4f7789a6;
 color: #c1dadd;
 border-radius: 6px;
 box-shadow: none;
}
#tide #atlas15 .sort36 button[aria-pressed="true"],
#tide #atlas15 .afill {
 background: #265159;
 border-color: #72b8b8;
 color: #c4f7ed;
}
#tide #atlas15 .afill {
 padding: 6px 14px;
 font: 600 13px/1.6 "Noto Sans CJK SC",sans-serif;
}
#tide #atlas15 .pack36,
#tide #atlas15 .hunt8 {
 color: #e0d1ac;
}
#tide #atlas15 #grid36 .item36 {
 border-radius: 7px;
}
#tide #atlas15 .pf83 {
 display: grid;
 place-items: center;
 width: 100%;
 aspect-ratio: 1;
 overflow: hidden;
 isolation: isolate;
 position: relative;
 border-radius: inherit;
 background: radial-gradient(ellipse at 45% 24%, #3e6279, #182c45);
 color: #efe0bb;
}
#tide #atlas15 .pf83 > i {
 position: absolute;
 inset: 0;
 display: grid;
 place-items: center;
 font: 700 1.65em var(--ser);
 color: inherit;
}
#tide #atlas15 .cell83 {
 display: block;
 position: absolute;
 top: 0;
 left: 0;
 width: 100%;
 height: 100%;
 overflow: hidden;
}
#tide #atlas15 .cell83 img {
 display: block;
 position: absolute !important;
 inset: auto !important;
 left: calc(-100% * var(--x)) !important;
 top: calc(-100% * var(--y)) !important;
 width: calc(100% * var(--c)) !important;
 height: calc(100% * var(--r)) !important;
 object-fit: fill !important;
 transform: none !important;
 max-height: none !important;
 max-width: none !important;
 padding: 0;
 border: 0;
 border-radius: 0;
 margin: 0;
}
#tide #atlas15 .cell83.noImage {
 display: none;
}
#tide #atlas15 .roster83 {
 display: flex;
 gap: 6px;
 margin: 0 0 9px;
 padding: 0;
 overflow-x: auto;
 scrollbar-width: thin;
}
#tide #atlas15 .roster83 button {
 display: flex;
 align-items: center;
 gap: 7px;
 flex: 1 0 auto;
 min-width: 0;
 border-radius: 7px;
 background: #11202e;
 color: #aec5d5;
 border: 1px solid #60819861;
 box-shadow: none;
 font: 600 13px/1.2 "Noto Sans CJK SC",sans-serif;
 padding: 4px 10px 4px 4px;
}
#tide #atlas15 .roster83 button[aria-pressed="true"] {
 border-color: #7ed4c8;
 color: #b8f5e6;
 background: #204853;
}
#tide #atlas15 .roster83 .pf83 {
 width: 33px;
 font-size: 11px;
 border-radius: 4px;
}
#tide #atlas15 .roster83 button > span + span {
 overflow: hidden;
 white-space: nowrap;
 max-width: 6em;
 text-overflow: ellipsis;
}
#tide #atlas15 .unit83 {
 border: 1px solid #4e6b7b;
 border-radius: 10px;
 overflow: hidden;
 background: #112130;
}
#tide #atlas15 .lead83 {
 position: relative;
 display: grid;
 grid-template-columns: 88px minmax(0, 1fr);
 grid-template-columns: clamp(80px, 25cqw, 112px) minmax(0, 1fr);
 gap: 14px;
 align-items: center;
 padding: 12px;
 isolation: isolate;
 overflow: hidden;
 background: linear-gradient(116deg, #284f63, #1e354b 66%, #243d52 66%);
}
#tide #atlas15 .lead83:before {
 content: "";
 position: absolute;
 z-index: -1;
 right: -42px;
 top: -50px;
 width: 188px;
 height: 188px;
 border-radius: 50%;
 border: 1px solid #bfdee333;
 outline: 1px dashed #9fcfde2a;
 outline-offset: -9px;
 box-shadow: 0 0 0 10px #ace0f208;
}
#tide #atlas15 .lead83:after {
 content: "✦";
 color: #c7e4ea21;
 font: 64px/1 Georgia;
 position: absolute;
 right: 24px;
 top: 12px;
 z-index: -1;
}
#tide #atlas15 .lead83 > .pf83,
#tide #atlas15 .lead83 .zoom83 {
 padding: 0;
 display: block;
 position: relative;
 isolation: isolate;
 border: 1px solid #e5cda1b3;
 border-radius: 9px;
 width: 100%;
 aspect-ratio: 1;
 overflow: hidden;
 box-shadow: 0 3px 9px #06152166;
}
#tide #atlas15 .zoom83 em {
 position: absolute;
 right: 0;
 bottom: 0;
 color: #fff1dd;
 background: #0c1e30bd;
 padding: 3px 5px;
 border-radius: 6px 0 0 0;
 font: 15px/1 "Noto Sans CJK SC",sans-serif;
}
#tide #atlas15 .expanded83 {
 grid-template-columns: 1fr;
 gap: 8px;
}
#tide #atlas15 .expanded83 .zoom83 {
 width: min(94%, 320px);
 margin: auto;
}
#tide #atlas15 .who83 {
 overflow-wrap: anywhere;
}
#tide #atlas15 .who83 small {
 font: 600 12px/1.5 "Noto Sans CJK SC",sans-serif;
 color: #95dece;
 letter-spacing: 0.08em;
}
#tide #atlas15 .who83 small:before {
 content: "✦";
 font-size: 11px;
 color: #e7ce96;
 margin-right: 6px;
}
#tide #atlas15 .who83 > div {
 display: flex;
 align-items: center;
 gap: 4px 9px;
 flex-wrap: wrap;
 padding: 3px 0;
}
#tide #atlas15 .who83 strong {
 font: 700 22px/1.3 var(--ser);
 font: 700 clamp(19px, 5.6cqw, 26px) / 1.3 var(--ser);
 color: #fff3d9;
}
#tide #atlas15 .who83 b {
 font: 700 13px/1.35 Georgia;
 color: #112334;
 padding: 1px 6px;
 border-radius: 4px;
 background: #dfc89b;
}
#tide #atlas15 .who83 > span {
 font: 13px/1.6 "Noto Sans CJK SC",sans-serif;
 color: #d1e1e8;
}
#tide #atlas15 .vitals83,
#tide #atlas15 .bond83 {
 padding: 11px 13px;
 display: grid;
 gap: 9px;
 grid-template-columns: minmax(0, 1fr);
}
#tide #atlas15 .bond83 {
 grid-template-columns: repeat(auto-fit, minmax(min(115px, 100%), 1fr));
 gap: 14px;
 background: #172c3d;
 border-top: 1px solid #5a758747;
}
#tide #atlas15 .unit83 .skmeter {
 margin: 0;
 min-width: 0;
}
#tide #atlas15 .unit83 .skmeter > div:first-child {
 display: flex;
 align-items: baseline;
 flex-wrap: wrap;
 color: #e6eef3;
 margin: 0 0 4px;
 gap: 0 6px;
 font: 600 13px/1.5 "Noto Sans CJK SC",sans-serif;
}
#tide #atlas15 .unit83 .skmeter b {
 font: 600 13px/1.4 "Noto Sans CJK SC",sans-serif;
 color: var(--tone);
}
#tide #atlas15 .unit83 .skmeter span {
 margin-left: auto;
 color: #f1f4f6;
 font-variant-numeric: tabular-nums;
}
#tide #atlas15 .unit83 .skmeter small {
 font-size: 11px;
 color: #a9bfcb;
 min-width: 41px;
 text-align: right;
}
#tide #atlas15 .unit83 .bond83 small {
 display: none;
}
#tide #atlas15 .unit83 .skrail {
 height: 6px;
 border: 0;
 padding: 0;
 background: #081521;
 box-shadow: none;
 border-radius: 6px;
 overflow: hidden;
}
#tide #atlas15 .unit83 .skrail i {
 border-radius: inherit;
 box-shadow: none;
 background: var(--tone);
 animation: none;
}
#tide #atlas15 .mind83 {
 background: linear-gradient(115deg, #233347, #1c2c41);
 border: 1px solid #455972;
 border-left: 3px solid #a4a5d6;
 overflow: hidden;
 border-radius: 6px;
 margin: 10px 0;
 color: #e3e5f5;
}
#tide #atlas15 .mind83 summary {
 padding: 7px 12px;
 min-height: 32px;
 background: transparent;
 border: 0;
 color: #c7c5ed;
 font: 600 13px/1.55 "Noto Sans CJK SC",sans-serif;
 cursor: pointer;
}
#tide #atlas15 .mind83 div {
 padding: 0 12px 10px;
 line-height: 1.75;
 overflow-wrap: anywhere;
 font: 15px/1.75 var(--ser);
}
@media (max-width: 360px) {
 #tide #atlas15 #a15page {
 padding: 5px;
 }
 #tide #atlas15 .ftext {
 padding: 7px;
 }
 #tide #atlas15 .lead83 {
 gap: 10px;
 padding: 9px;
 }
 #tide #atlas15 #a15nav button {
 font-size: 12px;
 }
 #tide #atlas15 .gear4 button {
 gap: 0 4px;
 }
}
#tide #atlas15 :is(#fold15, #skdir, #a15foot button) {
 background: #162f40e6;
 color: #d5e6ec;
 border: 1px solid #66869b70;
 border-radius: 6px;
}
#tide #atlas15 #a15foot #a15fight {
 background: #295059;
 color: #bcf0df;
 border-color: #5a928e;
}
#tide #atlas15 #a15page details.folio,
#tide #atlas15 #a15page .mind83 {
 padding: 0;
}
#tide #atlas15 #a15page .ftext details:not(.mind83) {
 background: #172e40;
 border: 1px solid var(--edge);
 border-radius: 6px;
}
#tide #atlas15 #a15page .ftext details:not(.mind83) summary {
 color: #c7dce6;
 font: 600 14px/1.6 "Noto Sans CJK SC",sans-serif;
}
#tide #atlas15 .gear4 .wear i:after {
 display: none;
}
#tide #atlas15 .roster83 .pf83 > i {
 font-size: 15px;
}
#tide #atlas15 .pf83 > i {
 z-index: -1;
}
#tide #atlas15 .cell83.ready83 {
 background: #203247;
}
#tide #atlas15 .roster83 button {
 scroll-margin-inline: 3px;
}
#tide #atlas15 .roster83 button span {
 pointer-events: none;
}
#tide #atlas15 .who83 b {
 white-space: nowrap;
}
#tide #atlas15 .vitals83 .skmeter span,
#tide #atlas15 .bond83 .skmeter span {
 font-family: "Noto Sans CJK SC",sans-serif, sans-serif;
 font-weight: 600;
}
#tide > #modal {
 position: fixed;
 z-index: 40;
 --gold: #f4d6a4;
 --dim: #adc3cd;
 --mint: #95dfcd;
 --ink: #0b1c2a;
 --panel: #14293a;
 --line: #9db6ce38;
 --serif: "Songti SC", serif;
 color: #e4f0f7;
 font: 14px/1.5 "Noto Sans CJK SC",sans-serif;
}
#tide > #modal #window {
 background: #112837;
}
#tide #atlas15 .coins84,
#tide #atlas15 .quick84,
#tide #atlas15 #geoKeys {
 display: grid;
 grid-template-columns: repeat(2, minmax(0, 1fr));
 gap: 6px;
 margin: 0 0 10px;
}
#tide #atlas15 .quick84 .afill {
 margin: 0;
 padding: 9px 3px;
}
#tide #atlas15 .coins84 {
 grid-template-columns: repeat(auto-fit, minmax(58px, 1fr));
 color: #efdbad;
}
#tide #atlas15 .coins84 div {
 padding: 7px;
 background: #10202d;
 text-align: center;
 border: 1px solid #435667;
 border-radius: 7px;
 overflow-wrap: anywhere;
}
#tide #atlas15 .coins84 b,
#tide #atlas15 .quest84 strong {
 display: block;
 font: 700 17px/1.45 var(--ser);
}
#tide #atlas15 .coins84 small {
 font-size: 12px;
 color: #c1ced6;
}
#tide #atlas15 .quest84 {
 padding: 11px;
 margin: 9px 0;
 background: linear-gradient(125deg, #27435a, #1f3042);
 border: 1px solid #c2a67088;
 border-radius: 8px;
}
#tide #atlas15 .quest84 strong {
 margin: 5px 0;
 color: #ffe4af;
}
#tide #atlas15 .node84 {
 display: flex;
 align-items: center;
 justify-content: space-between;
 gap: 5px;
 color: #e8eeea;
 background: #192d40;
 border: 1px solid var(--edge);
 padding: 9px;
 border-radius: 7px;
 margin: 5px 0;
 overflow-wrap: anywhere;
}
#tide #atlas15 .node84 small {
 display: block;
 color: #b1cddb;
}
#tide #atlas15 .node84 > div + div {
 display: flex;
 gap: 4px;
 max-width: 48%;
 flex-wrap: wrap;
 color: #e9d5ae;
 font-size: 13px;
}
#tide #atlas15 #f11 .ftext {
 padding: 5px;
}
#tide #atlas15 #geo {
 font: 14px/1.55 "Noto Sans CJK SC",sans-serif;
 color: #e6f0f3;
 overflow-wrap: anywhere;
 padding: 2px;
 background: #11202e;
}
#tide #atlas15 .cart8 {
 margin: 2px 3px 7px;
}
#tide #atlas15 .cart8 b {
 color: #efd6a8;
 font: 600 16px/1.55 var(--ser);
}
#tide #atlas15 .cart8 small {
 display: block;
 color: #b3c9d3;
}
#tide #atlas15 .cart8:empty {
 display: none;
}
#tide #atlas15 #geo button {
 padding: 3px 8px;
 min-width: 0;
 min-height: 33px;
 border: 1px solid #536c7d9c;
 background: #1a3245;
 color: #d7e6ec;
 font: 13px/1.35 "Noto Sans CJK SC",sans-serif;
 border-radius: 6px;
}
#tide #atlas15 #geo button[aria-pressed="true"] {
 background: #23505a;
 color: #b8f8e7;
 border-color: #6cc2ba;
}
#tide #atlas15 #geo :is(.floor8, .filters8),
#tide #atlas15 #geotools {
 display: flex;
 gap: 4px;
 margin: 5px 0;
 overflow-x: auto;
}
#tide #atlas15 #geo .floor8 button {
 flex: none;
}
#tide #atlas15 #geo .filters8 button {
 padding: 3px 0;
 white-space: nowrap;
 min-width: 36px;
 flex: 1;
 font-size: 12px;
}
#tide #atlas15 #geobox {
 overflow: auto;
 aspect-ratio: 960/710;
 border: 1px solid #7c9b9f;
 border-radius: 9px;
 background: #39564e;
 scrollbar-width: thin;
 overscroll-behavior: contain;
}
#tide #atlas15 #geoc {
 display: block;
 width: 100%;
 height: auto;
 max-width: none;
 max-height: none;
 aspect-ratio: 960/710;
 touch-action: pan-x pan-y;
}
#tide #atlas15 #geoc [data-mark] {
 cursor: pointer;
}
#tide #atlas15 #geo #geotools button {
 flex: 1;
 white-space: nowrap;
 padding: 2px;
}
#tide #atlas15 #geo #geotools #geoFit {
 flex: 1.4;
}
#tide #atlas15 #geoRead {
 color: #f1dfbd;
 background: #1b3444;
 border-left: 3px solid #e4bf7d;
 padding: 7px 10px;
 border-radius: 3px;
}
#tide #atlas15 #geo .hint82 {
 font-size: 12px;
 color: #adbfcc;
 margin-bottom: 7px;
}
#tide #atlas15 #geo #geoKeys button {
 text-align: left;
 overflow-wrap: anywhere;
 padding: 6px 9px;
}
#tide #atlas15 #geoKeys small {
 display: block;
 color: #b0d0d4;
 font-size: 12px;
}
#geotools button {
 min-width: 0;
 font-size: 12px;
}
#geotools #refresh85 {
 color: #a6f6df;
 border-color: #548983;
}
.cart8 small {
 display: block;
 line-height: 1.48;
}
.va86 {
 container-type: inline-size;
 display: block;
 width: 100%;
 aspect-ratio: 960/710;
 position: relative;
 isolation: isolate;
 overflow: hidden;
 border-radius: 10px;
 background: #a4bc83;
 --ink: #132a37;
 --sand: #ffebbc;
 --ring: #b5f9df;
 --bank: #547858;
 --field: #c1cf8e;
 --mid: #85a26b;
 --tree: #1d5749;
 --leaf: #6e9a59;
 --lit: #c3d77b;
 --trace: #355d4329;
 --road: #e3d2a3;
 --rock: #889079;
}
.va86 div,
.va86 span,
.va86 i,
.va86 b,
.va86 em,
.va86 small {
 margin: 0;
 padding: 0;
 border: 0;
 font: inherit;
 color: inherit;
 line-height: 1;
 min-height: 0;
 text-indent: 0;
 letter-spacing: 0;
 box-shadow: none;
}
.va86 .v86land {
 position: absolute;
 inset: 0;
 overflow: hidden;
 font-size: 4px;
 font-size: 1cqw;
 background:
 radial-gradient(ellipse at 46% 55%, var(--field) 2%, transparent 69%),
 radial-gradient(ellipse at 82% 27%, var(--mid), transparent 54%),
 linear-gradient(137deg, var(--bank), var(--mid) 49%, var(--bank));
}
.va86 .v86land * {
 position: absolute;
 display: block;
}
.va86 .v86land *:before,
.va86 .v86land *:after {
 box-sizing: border-box;
 position: absolute;
 display: block;
 pointer-events: none;
}
.va86[data-biome="wood"] {
 --field: #a7bf80;
 --mid: #709960;
 --bank: #215744;
 --tree: #0f483f;
 --leaf: #478058;
 --lit: #a7c369;
}
.va86[data-biome="sand"] {
 --field: #edcf94;
 --mid: #d4a96a;
 --bank: #a97750;
 --rock: #a16545;
 --trace: #8f562c4d;
}
.va86[data-biome="snow"] {
 --field: #f0efe3;
 --mid: #cadfdf;
 --bank: #8fadb3;
 --tree: #29616a;
 --leaf: #8bb5b0;
 --lit: #f7fff7;
 --rock: #849699;
}
.va86[data-biome="shore"] {
 --field: #d6cf95;
 --mid: #9eb17c;
 --bank: #657b58;
}
.va86[data-biome="cave"] {
 --field: #858279;
 --mid: #585e62;
 --bank: #27374a;
 --trace: #cec89933;
 --rock: #566774;
 --road: #a6977e;
}
.va86 .v86grain {
 inset: 0;
 background:
 radial-gradient(ellipse at 30% 65%, #ffffc356 0 0.19em, transparent 0.24em) 0 0/3.9em 4.7em,
 radial-gradient(ellipse at 40% 50%, #24361f26 0 0.16em, transparent 0.27em) 0 0/5em 3.7em;
 opacity: 0.69;
}
.va86 .v86hill {
 width: 74%;
 height: 67%;
 border-radius: 50%;
 transform: rotate(-31deg);
 background: repeating-radial-gradient(
 ellipse,
 var(--trace),
 var(--trace) 0.2em,
 transparent 0.38em,
 transparent 2.35em
 );
 opacity: 0.76;
}
.va86 .v86hill.v86n {
 left: -39%;
 top: -33%;
}
.va86 .v86hill.v86s {
 right: -36%;
 bottom: -34%;
}
.va86 .v86hill.v86w {
 left: -39%;
 bottom: -43%;
 transform: rotate(24deg);
}
.va86 .v86lake,
.va86 .v86area[data-ink="aqua"] {
 background:
 radial-gradient(ellipse at 50% -12%, transparent 39%, #d8f1cf45 42% 48%, transparent 50%) 0 0/4em 2.1em,
 linear-gradient(148deg, #72b5b3, #388090 75%);
}
.va86 .v86lake {
 width: 52%;
 height: 143%;
 top: -13%;
 right: -31%;
 transform: rotate(28deg);
 border-radius: 46% 40% 20% 50%;
 box-shadow:
 0 0 0 0.64em #acded0,
 0 0 0 1.5em #e7d9a9,
 0 0 0 2em #8b986b;
}
.va86 .v86lane {
 height: 4.5em;
 border: 0.34em solid #9f8558aa;
 border-radius: 3em;
 box-shadow: 0 0 0 0.46em #f7dfa35c;
 background: var(--road);
 transform-origin: 0 50%;
}
.va86 .v86lane:before {
 content: "";
 left: 0;
 right: 0;
 top: 42%;
 border-top: 0.38em dashed #93744696;
}
.va86 .v86lane.v86a {
 left: -4%;
 top: 89%;
 width: 70%;
 transform: rotate(-24deg);
}
.va86 .v86lane.v86b {
 left: 49%;
 top: 57%;
 width: 66%;
 transform: rotate(-63deg);
}
.va86 .v86tree,
.va86 .v86rock {
 left: var(--x);
 top: var(--y);
 width: 6em;
 height: 9.8em;
 transform: translate(-50%, -90%) scale(var(--k, 1));
 background: linear-gradient(90deg, #72563e, #3e3928) center bottom/.8em 3.2em no-repeat;
 filter: drop-shadow(0.7em 1em 0.28em #173b324c);
}
.va86 .v86tree:before,
.va86 .v86tree:after {
 content: "";
 inset: 0 0 0.8em;
 background: var(--tree);
 clip-path: polygon(
 50% 0,
 82% 44%,
 70% 40%,
 94% 70%,
 78% 65%,
 100% 100%,
 51% 85%,
 0 100%,
 21% 65%,
 6% 70%,
 31% 37%,
 17% 43%
 );
}
.va86 .v86tree:after {
 inset: 0 0.4em 1.8em 0.36em;
 background: linear-gradient(99deg, var(--lit) 35%, var(--leaf) 36% 56%, var(--tree) 57%);
}
.va86 .v86rock {
 height: 3.6em;
 width: 6.1em;
 background: linear-gradient(125deg, #e2d8b4 35%, var(--rock) 36% 62%, #374541 63%);
 clip-path: polygon(0 72%, 24% 19%, 52% 0, 82% 13%, 100% 79%, 60% 100%, 27% 95%);
}
.va86 .v86house {
 width: 17em;
 height: 8.8em;
 top: var(--y);
 left: var(--x);
 transform: translate(-50%, -100%) scale(var(--k, 1));
 transform-origin: 50% 100%;
 border: 0.6em solid #493427;
 border-radius: 0.5em;
 background: linear-gradient(90deg, #f5deaf 55%, #c99b68 56%);
 box-shadow:
 1.4em 1.5em 0.35em #3944355e,
 inset 0 1em #8a633855;
}
.va86 .v86house:before {
 content: "";
 bottom: 88%;
 left: -1.9em;
 right: -1.9em;
 height: 8.5em;
 background:
 linear-gradient(126deg, #663426 0 24%, #fbce86 24.5% 26.5%, transparent 27%),
 repeating-linear-gradient(#bd5f3b 0 0.7em, #84412e 0.8em 1em, #e39656 1.15em 1.42em);
 clip-path: polygon(26% 0, 75% 0, 100% 100%, 0 100%);
 border-bottom: 0.9em solid #63402b;
}
.va86 .v86house:after {
 content: "";
 height: 5.4em;
 width: 3.9em;
 bottom: 0;
 left: 2.45em;
 border: 0.48em solid #553828;
 border-bottom: 0;
 border-radius: 2.1em 2.1em 0 0;
 background: linear-gradient(90deg, #503428 45%, #322626 47%);
}
.va86 .v86house i {
 right: 1.4em;
 bottom: 2.2em;
 width: 4em;
 height: 3.9em;
 border: 0.46em solid #553524;
 background:
 linear-gradient(90deg, transparent 43%, #5a392c 44% 56%, transparent 57%),
 linear-gradient(#ffd56e 44%, #583326 45% 55%, #ffdd89 56%);
 box-shadow: 0 0 2em #ffcd633b;
}
.va86 .v86house b {
 width: 0.5em;
 height: 4em;
 bottom: calc(100% + 7.4em);
 left: 52%;
 background: #554031;
}
.va86 .v86house b:before {
 content: "";
 border-left: 4em solid #9d422d;
 border-top: 1.1em solid transparent;
 border-bottom: 1.2em solid transparent;
}
.va86 .v86fence {
 top: 45%;
 left: 17%;
 width: 16%;
 height: 5%;
 background:
 repeating-linear-gradient(90deg, #805337 0 0.62em, #b18351 0.65em 1.1em, transparent 1.11em 4.9em),
 linear-gradient(
 transparent 20%,
 #7a5034 21% 35%,
 #dea773 37% 44%,
 transparent 45% 66%,
 #9c7349 67% 82%,
 transparent 83%
 );
 filter: drop-shadow(0.4em 0.6em #29362856);
 transform: rotate(9deg);
}
.va86 .v86mine {
 width: 27%;
 height: 28%;
 left: 36.5%;
 top: 11%;
 clip-path: polygon(0 90%, 9% 37%, 22% 10%, 48% 0, 72% 6%, 91% 26%, 100% 100%, 4% 100%);
 background: linear-gradient(125deg, #a19d88 24%, #727b7f 25% 61%, #374456 62%);
}
.va86 .v86mine:before {
 content: "";
 inset: 29% 23% 0;
 background: #151f2b;
 border: 1.4em solid #332d2c;
 border-bottom: 0;
 border-radius: 1em 1em 0 0;
 box-shadow: 0 0 0 0.92em #ad8960;
}
.va86 .v86mine:after {
 content: "";
 top: 19%;
 left: 13%;
 width: 74%;
 height: 12%;
 background: #997657;
 border: 0.55em solid #463d34;
}
.va86 .v86gem {
 left: var(--x);
 top: var(--y);
 width: 5.4%;
 height: 13%;
 background: linear-gradient(112deg, #affee9 36%, #59c1c6 38% 69%, #476994 70%);
 clip-path: polygon(0 94%, 9% 44%, 33% 60%, 38% 21%, 65% 0, 75% 70%, 98% 54%, 85% 96%, 49% 100%);
 transform: rotate(10deg);
}
.va86 .v86fire {
 left: var(--x);
 top: var(--y);
 width: 1.9em;
 height: 2.9em;
 background: #fff6bf;
 border: 0.48em solid #ffbf4b;
 border-radius: 90% 15% 60% 55%;
 transform: rotate(-22deg);
 box-shadow:
 0 0 1.2em 0.55em #ffb249da,
 0 0 5em 3em #ffa23277;
}
.va86[data-room="yes"] .v86land {
 --rug: #22616b;
 --trim: #e4bf76;
 background:
 repeating-linear-gradient(0deg, #56362b 0 0.4em, transparent 0.4em 3.6em, #ca905e 3.6em 3.82em),
 repeating-linear-gradient(90deg, #8c5836 0 20em, #6d432e 20.1em 20.3em, #986342 20.4em 36em);
}
.va86[data-biome="inn"] .v86land {
 --rug: #8a4030;
}
.va86[data-biome="room"] .v86land {
 --rug: #544255;
}
.va86 .v86wall {
 top: 0;
 left: 0;
 width: 100%;
 height: 29%;
 background: repeating-linear-gradient(#645049 0 2em, #402f2a 2.12em 2.45em);
 border-bottom: 1.3em solid #553223;
 box-shadow:
 inset 0 -1.2em #ab7343,
 0 1em 1em #351e1799;
}
.va86 .v86rug {
 left: 33%;
 width: 34%;
 height: 80%;
 top: 23%;
 background:
 repeating-linear-gradient(45deg, transparent 0 12em, #ebd28b30 12em 12.38em),
 repeating-linear-gradient(-45deg, transparent 0 12em, #ebd28b30 12em 12.38em), var(--rug);
 border: 1.4em double var(--trim);
 box-shadow:
 0 0 0 0.8em var(--rug),
 0 0 0 1em #44291f;
}
.va86 .v86flag {
 top: -1%;
 left: 43%;
 width: 14%;
 height: 23%;
 background: var(--trim);
 clip-path: polygon(0 0, 100% 0, 100% 76%, 50% 100%, 0 76%);
}
.va86 .v86flag:before {
 content: "";
 inset: 0 0.68em 0.94em;
 clip-path: inherit;
 background: var(--rug);
}
.va86 .v86flag:after {
 content: "";
 inset: 23% 20% 21%;
 background: #ffe6a0;
 clip-path: polygon(50% 0, 61% 36%, 99% 49%, 61% 63%, 50% 100%, 38% 64%, 0 50%, 38% 38%);
}
.va86 .v86beam {
 top: 0;
 left: var(--x);
 width: 3.6%;
 height: 100%;
 background: linear-gradient(90deg, #49291d 13%, #a86a3a 15% 28%, #724528 30% 74%, #4e2c1b 77%);
 box-shadow: 0.7em 0 0.2em #2c161654;
}
.va86 .v86shelf,
.va86 .v86board,
.va86 .v86win {
 left: var(--x);
 top: 4%;
 height: 20%;
 width: 15%;
 border: 0.8em solid #44291d;
 box-shadow:
 inset 0 0 0 0.45em #b47e4e,
 0 0.7em 0.25em #23181260;
 background:
 repeating-linear-gradient(0deg, #492c20 0 0.6em, #af7c44 0.61em 1em, transparent 1.02em 4em),
 repeating-linear-gradient(
 90deg,
 #9c4935 0 1.6em,
 #d6ab68 1.61em 2.5em,
 #377475 2.52em 3.8em,
 #572f27 3.9em 4.3em
 );
}
.va86 .v86board {
 background: #693e29;
}
.va86 .v86win {
 height: 18%;
 width: 9%;
 border-radius: 8em 8em 0.6em 0.6em;
 background:
 linear-gradient(90deg, transparent 45%, #482d23 46% 55%, transparent 56%),
 linear-gradient(transparent 46%, #482d23 47% 53%, transparent 54%), linear-gradient(#7faebf, #fff3cd);
}
.va86[data-time="night"] .v86win {
 background:
 linear-gradient(90deg, transparent 45%, #452b22 46% 55%, transparent 55%),
 linear-gradient(transparent 46%, #482d23 47% 53%, transparent 54%), #455975;
}
.va86 .v86bar {
 left: 24%;
 top: 25%;
 width: 52%;
 height: 12%;
 background: linear-gradient(#b6804f, #925634);
 border: 1em solid #4d291d;
 border-radius: 1.2em;
 box-shadow:
 inset 0 0.46em #e6b576,
 0 0.9em #aa6f41,
 0 1.6em #442619,
 0 2.6em 1em #321d194d;
}
.va86 .v86paper {
 left: var(--x);
 top: var(--y);
 width: 4.4em;
 height: 5.3em;
 background:
 radial-gradient(circle at 72% 80%, #b64c36 0 0.62em, transparent 0.66em),
 repeating-linear-gradient(#eddaab 0 0.71em, #997455 0.74em 0.88em);
 border: 0.64em solid #eddaab;
 box-shadow: 0.31em 0.35em #3017157a;
 transform: rotate(var(--r, 10deg));
}
.va86 .v86table {
 left: var(--x);
 top: var(--y);
 width: 17%;
 aspect-ratio: 1;
 border-radius: 50%;
 border: 1em solid #522d1c;
 background: repeating-linear-gradient(94deg, #af7646 0 2.4em, #744529 2.4em 2.66em);
 box-shadow:
 inset 0 0 0 0.55em #d5a568,
 0 0.84em #844b2b,
 0 1.55em #45241a,
 1.2em 3.2em 0.8em #34211d78;
}
.va86 .v86table:before,
.va86 .v86table:after {
 content: "";
 width: 3.5em;
 aspect-ratio: 1;
 top: 34%;
 right: 10%;
 border-radius: 50%;
 background: #65361d;
 border: 0.53em solid #edc77d;
 box-shadow: 0.41em 0.6em #4f2a1c98;
}
.va86 .v86table:after {
 top: 62%;
 right: 29%;
 width: 2.7em;
}
.va86 .v86area,
.va86 .v86seg,
.va86 .v86climate,
.va86 .v86hour,
.va86 .v86rim {
 inset: 0;
 pointer-events: none;
}
.va86 .v86area {
 background: repeating-linear-gradient(132deg, #dac596 0 1.55em, #d5bd87 1.56em 1.88em);
 clip-path: polygon(var(--pts));
}
.va86 .v86area[data-ink="pine"] {
 background:
 radial-gradient(ellipse at 36% 44%, #709767 36%, #4e7e62 38% 52%, transparent 54%) 0 0/5em 6em,
 #547254;
}
.va86 .v86area[data-ink="rock"] {
 background: repeating-linear-gradient(-45deg, #887f6c 0 1.3em, #a39982 1.4em 2.5em);
}
.va86 .v86area[data-ink="risk"] {
 background: repeating-linear-gradient(-45deg, #b06849 0 1.3em, #cc845b 1.4em 2.5em);
}
.va86 .v86seg {
 --w: 1.26em;
 --fill: #ebdaa7;
 --edge: #9e8254;
 background: var(--edge);
 clip-path: polygon(var(--path));
}
.va86 .v86seg:before {
 content: "";
 inset: 0;
 clip-path: polygon(var(--core));
 background: var(--fill);
}
.va86 .v86seg[data-ink="aqua"] {
 --fill: #6bb3b7;
 --edge: #367385;
}
.va86 .v86seg[data-ink="wall"] {
 --fill: #988776;
 --edge: #63513e;
}
.va86 .v86seg[data-ink="risk"] {
 --fill: #d08156;
 --edge: #893f32;
}
.va86 .v86hour {
 background: transparent;
}
.va86[data-time="dusk"] .v86hour {
 background: linear-gradient(133deg, #f88d393a, #7b32391f);
}
.va86[data-time="night"] .v86hour {
 background: linear-gradient(132deg, #11254967, #0b21488c);
}
.va86[data-room="yes"][data-time="night"] .v86hour {
 background: radial-gradient(ellipse, #25111a00, #1227476e);
}
.va86[data-sky="rain"] .v86climate {
 background:
 repeating-linear-gradient(115deg, transparent 0 3.1em, #d8f2fa5c 3.15em 3.39em, transparent 3.42em 6.5em) 0
 0/9em 4em,
 #163f562b;
}
.va86[data-sky="snow"] .v86climate {
 background:
 radial-gradient(circle, #fffe 0 0.4em, transparent 0.53em) 0 0/12em 16em,
 radial-gradient(circle, #fffffff0 0 0.23em, transparent 0.32em) 1em 3em/6.5em 9em,
 #d9ebf12e;
}
.va86[data-sky="fog"] .v86climate {
 background: linear-gradient(16deg, #ebf2eda1, transparent 40%, #d6e4dea6 86%);
}
.va86 .v86rim {
 box-shadow:
 inset 0 0 7em #14282675,
 inset 0 0 0 0.34em #f3dfa780;
 border-radius: inherit;
}
.va86 .v86rose {
 right: 3%;
 top: 4%;
 width: 9.7%;
 aspect-ratio: 1;
 border-radius: 50%;
 background: #102e37e6;
 border: 0.4em solid #f5deac;
 box-shadow: 0 0.6em 1.5em #13272855;
}
.va86 .v86rose:after,
.va86 .v86rose:before {
 content: "";
 inset: 6%;
 background: conic-gradient(
 #ffe1a2 12%,
 #74cabf 12% 25%,
 #edcf94 25% 37%,
 #97ded4 37% 50%,
 #ffe4ae 50% 62%,
 #79b7ab 62% 75%,
 #f6db98 75% 87%,
 #96dad0 87%
 );
 clip-path: polygon(50% 0, 62% 39%, 96% 50%, 62% 61%, 50% 100%, 38% 61%, 4% 50%, 38% 39%);
}
.va86 .v86rose:before {
 transform: rotate(45deg) scale(0.78);
 opacity: 0.66;
}
.va86 .v86tag,
.va86 .v86caption {
 font:
 600 clamp(10px, 2.8cqw, 15px) / 1.5 "Noto Sans CJK SC",sans-serif,
 sans-serif;
 color: #ffebbf;
 border: 1px solid #d0b57d88;
 border-radius: 5px;
 padding: 1px 5px;
 white-space: nowrap;
 background: #102c35ed;
 box-shadow: 0 2px 4px #122d3744;
}
.va86 .v86tag {
 top: 4%;
 left: 3%;
 pointer-events: none;
}
.va86 .v86pin,
.va86 .v86you {
 left: var(--x);
 top: var(--y);
 width: 6.2em;
 height: 6.2em;
 transform: translate(-50%, -50%);
 border-radius: 50%;
 background: #183849;
 border: 0.48em solid #fff0c7;
 box-shadow: 0 0.75em 1.25em #1124226b;
 --dot: #e5ba6d;
 color: #fff4ca;
}
.va86 .v86pin:before {
 content: "";
 inset: 10%;
 border-radius: 50%;
 background: var(--dot);
}
.va86 .v86pin:after {
 content: "";
 inset: 22%;
 background: #fff8e2;
 clip-path: polygon(
 0 32%,
 38% 32%,
 38% 4%,
 62% 4%,
 62% 32%,
 84% 32%,
 100% 52%,
 84% 71%,
 62% 71%,
 62% 100%,
 38% 100%,
 38% 71%,
 0 71%
 );
}
.va86 .v86pin[data-k="1"] {
 --dot: #ac5b4d;
}
.va86 .v86pin[data-k="1"]:after {
 background:
 radial-gradient(ellipse at 50% 72%, #fff3d3 31%, transparent 33%),
 radial-gradient(circle at 16% 34%, #fff3d3 13%, transparent 15%),
 radial-gradient(circle at 50% 16%, #fff3d3 13%, transparent 15%),
 radial-gradient(circle at 84% 34%, #fff3d3 13%, transparent 15%);
 clip-path: none;
}
.va86 .v86pin[data-k="2"] {
 --dot: #3f9464;
}
.va86 .v86pin[data-k="2"]:after {
 clip-path: polygon(7% 100%, 17% 37%, 50% 13%, 100% 0, 91% 63%, 69% 84%, 27% 91%, 78% 27%);
}
.va86 .v86pin[data-k="3"] {
 --dot: #5083a3;
}
.va86 .v86pin[data-k="3"]:after {
 clip-path: polygon(0 90%, 50% 0, 100% 90%, 62% 90%, 50% 54%, 37% 90%);
}
.va86 .v86pin[data-k="4"] {
 --dot: #c24235;
}
.va86 .v86pin[data-k="4"]:after {
 background: linear-gradient(#ffedc7 0 62%, transparent 63% 76%, #ffedc7 77%);
 inset: 21% 41%;
 clip-path: none;
}
.va86 .v86pin[data-hot="1"] {
 outline: 0.7em solid #f5b44b;
 z-index: 4;
}
.va86 .v86you {
 width: 7.4em;
 height: 7.4em;
 pointer-events: none;
 background: #113c42;
 border: 0.56em solid #fff2d8;
 box-shadow:
 0 0 0 1.25em #14504d70,
 0 0 0 1.52em #fff6d1b5,
 0 1em 2em #08182163;
 z-index: 3;
}
.va86 .v86you:before {
 content: "";
 inset: 12% 16% 19%;
 background: #94ffe0;
 clip-path: polygon(50% 0, 100% 100%, 50% 78%, 0 100%);
}
.va86 .v86caption {
 transform: translate(-50%, 0);
 left: clamp(15%, var(--x), 85%);
 top: calc(var(--y) + 4.15cqw);
 max-width: 33%;
 text-overflow: ellipsis;
 overflow: hidden;
 font-size: clamp(10px, 3cqw, 15px);
 z-index: 2;
}
.va86 .v86caption.v86me {
 color: #b2ffec;
 top: calc(var(--y) + 5.6cqw);
 z-index: 3;
}
.va86 .v86caption.v86up {
 top: calc(var(--y) - 5.4cqw);
 transform: translate(-50%, -100%);
}
.va86 .v86caption[data-hot="1"] {
 color: #ffedaa;
 z-index: 5;
}
.va86 .v86pin:focus-visible {
 outline: 0.75em solid #f8ce6b;
}
#geo .va86,
#geo .va86 * {
 box-sizing: border-box;
}
#geoc.va86 {
 border-radius: 0;
}


#tide #dock > button:not(#seal) { display: none !important; }
#tide #dock #seal { position: relative; }
#tide #dock:has(#entry:not([hidden])) #seal::after {
 content: "";
 position: absolute;
 top: 3px;
 right: 3px;
 width: 9px;
 height: 9px;
 border-radius: 50%;
 background: #e66749;
 border: 1px solid #ffe6b5;
 box-shadow: 0 0 0 2px #332619;
}

#tide #atlas15 #a15foot #folio11{
 color:#ffe4a6;border-color:#96794c;
 background:linear-gradient(120deg,#36475c,#252337);
 font-weight:bold;min-height:32px;
}

#echoHall .ehTop,#echoHall .ehFoot{
 display:flex;align-items:center;justify-content:space-between;gap:10px;
 padding:10px max(4vw,calc((100% - 1110px)/2));background:#0c1626;
 border-bottom:1px solid #e3bc7940;
}
#echoHall .ehTop strong{color:#ffe2a3;letter-spacing:3px;font-size:18px}
#echoHall .ehTop strong small{margin-left:10px;letter-spacing:2px;font-size:14px;color:#c0d4e1}



#echoBody{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
#echoHall .ehGrid{
 width:min(1110px,93%);margin:clamp(10px,3vh,32px) auto;
 display:grid;grid-template-columns:minmax(140px,16%) minmax(0,1fr);gap:18px;
}
#echoHall .ehMain{min-width:0}
#tide #echoFloors{display:grid;gap:5px}


#echoHall #echoFloors small{font:italic 19px Georgia;color:#d4b97e}
#echoHall .ehArt{position:relative;height:clamp(177px,32vh,300px);overflow:hidden;border:1px solid #dfc48a75}
#echoScape{width:100%;height:100%;display:block;image-rendering:pixelated;object-fit:cover;object-position:69% 48%}
#echoHall .ehArt>div{
 position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;
 background:linear-gradient(90deg,#071122f5 0%,#09112caf 29%,transparent 65%);padding:4%;text-shadow:0 2px 5px #030617;
}
#echoHall .ehArt small{color:var(--accent);letter-spacing:3px;font-weight:600}
#echoHall .ehArt h2{font-size:clamp(26px,4vw,53px);letter-spacing:.13em;margin:7px 0}
#echoHall .ehArt p{margin:0;color:#e2dfda;max-width:40%;line-height:1.8}
#echoHall .ehOptions{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:14px 0 0}
#echoHall .ehOptions>div{padding:12px 17px 17px;min-width:0;background:#0d182aa6;border-top:1px solid #748da969}
#echoHall .ehOptions h3{display:flex;align-items:center;justify-content:space-between;font-size:16px;letter-spacing:2px;color:var(--gold);margin:3px 0 10px}
#echoHall .ehOptions h3 small{font-weight:400;letter-spacing:1px}
#echoHall :is(#echoStages,#echoLeads,#echoPairs,#echoModes){display:flex;gap:6px}

#tide .epFace{background:radial-gradient(ellipse at center bottom,#42647e,#141a33 77%);display:block;position:absolute;inset:0;overflow:hidden}
#tide .epFace img{display:block;width:100%;height:100%;object-fit:contain;image-rendering:pixelated;transform:scale(1.23)}



#echoHall #echoLeads small{display:block;font-size:11px;color:#b0c2d9}
#echoHall #echoPairs{flex-wrap:wrap;margin:8px 0 14px}

#echoLine{margin:10px 0}
#echoLine>div{display:flex;align-items:center;border-bottom:1px solid var(--edge);padding:3px 0}
#echoLine span:not(.epFace){display:flex;flex:1;align-items:center;flex-direction:column;font-size:12px;color:#efe6ce}
#echoGuide{color:var(--accent);font-size:13px;line-height:1.8;margin:11px 0 0}
#echoHall .ehFoot{border-top:1px solid #ffd88945;border-bottom:0;color:#d1deea}
#echoHall .ehFoot small{display:block;line-height:1.7}

#tide #shell.echoTrial :is(#combatBag36,#sync,#toText37,#mods),#tide #shell:not(.echoTrial) #echoExit{display:none!important}
#tide #shell #echoExit{color:#ffdb99}
#tide #shell #echoBar{
 display:flex;align-items:center;gap:6px;margin:1px 0;flex:none;
 background:linear-gradient(95deg,#183645,#121831 68%);border-block:1px solid #81c7cc51;
 min-height:33px;font-size:13px;
}
#tide #echoBar button{height:32px;flex:none;padding:0 12px;border:0;color:#ffe6a7;letter-spacing:1px}
#tide #echoBar #echoCharge{background:linear-gradient(110deg,#276b6a var(--fill),#153648 var(--fill));min-width:95px;font-variant-numeric:tabular-nums}
#echoInfo{text-align:center;flex:1;color:#d6ecef}
#tide #echoBanner{
 position:absolute;z-index:6;top:14%;left:50%;transform:translateX(-50%);
 max-width:95%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;pointer-events:none;
 background:linear-gradient(90deg,transparent,#151125e8 14% 86%,transparent);padding:5px 26px;
 font:bold clamp(13px,1.42vw,20px) var(--serif);letter-spacing:1px;text-shadow:0 2px #261628
}
#tide .echoRecap{padding:14px;background:linear-gradient(115deg,#214452,#101a30);border:1px solid #ffde825e;line-height:1.75;color:#99ede6}
#tide .echoRecap b{color:#ffdb89;font:700 18px var(--serif)}
#tide .echoRecap p{color:#cadbe5;margin:7px 0}
#tide #window [data-echo-order]:disabled{opacity:.6}
#tide .stage:has(#echoBanner:not([hidden]))+#echoBar+#castline{visibility:hidden}
@media(max-width:900px){
 #echoHall .ehGrid{display:block;margin:9px auto;width:96%}
 #tide #echoFloors{display:flex;overflow:auto;scrollbar-width:thin;margin:0 0 8px;overscroll-behavior:contain}

 #echoHall .ehArt{height:clamp(152px,26vw,205px)}
 #echoHall .ehOptions{gap:9px}
 #echoHall .ehOptions>div{padding:10px}

}
@media(max-width:650px){
 #echoHall .ehOptions{grid-template-columns:1fr;margin-top:8px}
 #echoHall .ehTop strong{font-size:16px;letter-spacing:1px}
 #echoHall .ehTop strong small{font-size:12px;letter-spacing:1px}
 #echoHall .ehArt p{font-size:12px;max-width:54%;line-height:1.65}
 #echoHall .ehArt small{letter-spacing:1px;font-size:11px}
 #echoHall .ehArt h2{margin:3px 0}
 #echoHall .ehFoot span{font-size:11px}
 #echoHall .ehFoot small{font-size:10px}

 #tide #shell #echoBar{font-size:12px;min-height:29px;gap:3px}
 #tide #echoBar button{height:29px;padding:0 7px}
 #tide #echoBar #echoCharge{min-width:84px}
 #tide #echoBanner{top:18%;font-size:12px}


 #echoScape{object-position:65% center}
}

#tide #echoBar #echoWatch{color:#a2f6df;border-left:1px solid #8aedd044;background:#18423f}
#tide #shell.observing :is(header,footer,.warbar,#hint,#detail,.orders,#dodge36,.viewbar,#gap,#landInfo,#auto,#castline,#focus36){display:none!important}
#tide #shell.observing #scroll{overflow:auto;padding:0;display:block}
#tide #shell.observing #wrap{padding:0 5px;width:100%;max-width:min(100vw,205vh);height:100%;min-height:0;margin:auto;display:block}
#tide #shell.observing .game{display:block;height:100%}
#tide #shell.observing .left{height:100%;gap:4px;justify-content:center}
#tide #shell.observing .stage{width:100%;height:auto;min-height:190px;max-height:86vw;flex:1 1 auto}
#tide #shell.observing #field{pointer-events:none}
#tide #shell.observing .bench{display:flex;flex:none;align-items:stretch;min-height:0;height:66px;gap:6px;margin:0 0 6px}
#tide #shell.observing #team{flex:1;min-width:0;overflow-x:auto}
#tide #shell.observing #team button{min-height:0;max-height:65px}
#tide #shell.observing .go{display:flex;flex:0 0 118px;align-items:stretch}
#tide #shell.observing #go{width:100%;min-height:35px;height:auto}
#tide #shell.observing .tools{position:absolute;bottom:10px;right:12px;left:auto;top:auto}
#tide #shell.observing #echoFeed{display:none}
@media(orientation:portrait){
 #tide #shell.observing .left{justify-content:flex-start}
 #tide #shell.observing .bench{order:4;height:82px}
 #tide #shell.observing #team button{max-height:81px;flex:1 0 62px}
 #tide #shell.observing .go{flex-basis:86px}
 #tide #shell.observing #go{font-size:12px;padding:4px}
 #tide #shell.observing #echoFeed{display:block;order:5;white-space:pre-wrap;font-size:13px;line-height:1.9;color:#c3d4db;border-top:1px solid #9dcad05c;padding:12px 9px;overflow:hidden;flex:1 1 0}
 #tide #shell.observing #echoFeed::before{display:block;content:"✦　前线战讯";font:700 16px/2.2 var(--serif);color:#efcc89;letter-spacing:2px}
 #tide #shell.observing #echoFeed::first-line{color:#ffe7ac}
 #tide #shell.observing .stage{flex:0 0 min(86vw,62vh)}
 #tide #shell.observing .stage #speed{width:60px}
}
@media(max-height:470px){
 #tide #shell.observing .bench{height:42px;margin:0}
 #tide #shell.observing #team button{max-height:40px}
 #tide #shell.observing #go{max-height:40px}
}

#tide{
 --vellum:#fff3d5;--foil:#e5bf79;--brass:#ab8951;--edge-gold:#eac6814f;
 --night:#0a0e19;--book:#111727;--mist:#b6bbca;--aqua:#8ee5d2;
 --serif:"Noto Serif CJK SC","Songti SC","SimSun",serif;
 --horizon:0% 0%;--panorama:linear-gradient(90deg,#2c384c,#493a3b);
}
#tide #dock #seal{
 border:1px solid #e8c883;border-radius:26px 26px 9px 9px;
 background:radial-gradient(ellipse at top,#304861 0,#171b2b 51%,#090e19 97%);
 box-shadow:inset 0 0 0 2px #101522,inset 0 0 0 3px #bda06e77,0 4px 15px #050b228c;
 color:#ffdf9d;gap:3px;padding:5px 6px 8px;
}
#tide #dock #seal svg{width:37px;height:37px;border-radius:50%;padding:1px;box-shadow:0 0 12px #fff5b02e;background:conic-gradient(#fee396 var(--exp),#68614d88 0)}
#tide #dock #seal .mini4{width:34px;height:3px;background:#565465}
#tide #dock #seal #skval{font:700 12px/1.35 Georgia,serif;letter-spacing:.5px}
#tide #dock:has(#entry:not([hidden])) #seal::after{background:#ff6041;border:2px solid #ffda8a;box-shadow:0 0 9px #ff6323}
#tide #atlas15,#tide #shell,#tide #echoHall,#tide #window{
 --pg:var(--night);--panel:#181d2d;--deep:#090e1a;--light:#292f40;
 --tx:#f0eee6;--a:#ebcb8e;--b:#c3c8d6;--edge:#dcc8a13f;
 font-variant-numeric:tabular-nums;--gold:#f0ce91;
 color:var(--tx);background:radial-gradient(ellipse at 80% 0,#27304452,transparent 75%),linear-gradient(125deg,#1c1f30,#0c1220 46%,#0a101a);
}
#tide #shell:before{opacity:.08}
#tide #atlas15,#tide #window{
 border:1px solid var(--brass);outline:1px solid #edc27a36;outline-offset:-4px;
 border-radius:5px;box-shadow:0 12px 30px #06081680,inset 0 0 24px #06071588;
}
#tide #atlas15 .a15top{
 background:linear-gradient(100deg,#11131cf7 2%,#151928bf 47%,#16172733 89%),var(--panorama) var(--horizon)/200% 500%;
 border-bottom:1px solid #e5c3837a;text-shadow:0 2px 5px #000;min-height:71px;
}
#tide #atlas15 .a15top:before{background:none}
#tide #atlas15 #a15addr b{font:700 19px/1.4 var(--serif);color:var(--vellum);letter-spacing:1px}
#tide #atlas15 #a15addr b:before{color:#ffdb8a;content:"✦"}
#tide #atlas15 #a15addr span{color:#e3dcc9;letter-spacing:1px}
#tide #atlas15 :is(#fold15,#skdir,#a15foot button){
 border-radius:3px;border-color:#d5bf8c58;color:#f0e5d3;background:#101623c9;
}
#tide #atlas15 :is(#a15nav,#a15foot,#skindex){background:#0a0f1cf7;border-color:var(--edge-gold)}
#tide #atlas15 #a15nav button{color:#b7bac5;font:600 13px/1.55 var(--serif);letter-spacing:1px;padding:1px;min-height:51px}
#tide #atlas15 #a15nav button[aria-pressed=true]{
 color:#ffe6ae;background:linear-gradient(0deg,#a8874b47,transparent);box-shadow:inset 0 -2px var(--foil)
}
#tide #atlas15 #a15foot{padding:6px 9px;gap:4px;flex-wrap:wrap}
#tide #atlas15 #a15foot :is(#folio11,#a15fight),#tide #echoHall #echoAction,#tide #shell #go{
 color:#291e13;background:linear-gradient(112deg,#f6deb1,#ffe3a6 61%,#d4a763);border:1px solid #ecc88b;
 box-shadow:inset 0 0 0 2px #dfb574,inset 0 0 0 3px #fff2c693;letter-spacing:1px;
 border-radius:3px;text-shadow:0 1px #fff1c0;font-family:var(--serif);font-weight:bold
}
#tide #atlas15 #a15page{padding:10px}
#tide #atlas15 :is(.hero82,.kit4,details.folio,.ftext,.roster83,.unit83,.quest84,.node84),#tide #window :is(.info,.box,.row){
 background:linear-gradient(120deg,#192133e8,#101625f2);border:1px solid #c3a8754d;border-radius:3px;
}
#tide #atlas15 #a15page .hero82{
 background:radial-gradient(ellipse at 84% 38%,#395264,#141c2d 52%,#101626 86%);
 border-color:#ddbf8677;
}
#tide #atlas15 .id82,#tide #atlas15 details.folio>summary{
 background:linear-gradient(110deg,#2d3041,#161d2d 75%,#ccb2781c 75%);border-bottom:1px solid var(--edge-gold);
 color:var(--vellum);font-family:var(--serif);letter-spacing:1px;
}
#tide #atlas15 .id82 strong{font:700 22px/1.25 var(--serif)}
#tide #atlas15 .hero82 :is(.bio82,.rem82){color:#d6c8af}
#tide #atlas15 .hero82 .skrail{border:0;height:5px;border-radius:1px;background:#080d17;box-shadow:0 1px #eee7c21f}
#tide #atlas15 .hero82 .skrail i{border-radius:1px;box-shadow:inset 0 1px 0 #fff5}
#tide #atlas15 .hero82 .travel7{background:#0b111eac}
#tide #atlas15 .gear4 button{background:#0e1521c0;border:1px solid #a39f9745;border-radius:3px}
#tide #atlas15 .gear4 button.wear{background:linear-gradient(100deg,#9f834334,#192336);border-color:#e3bd6f88}
#tide #atlas15 .gear4 button:not(.wear){opacity:.8}
#tide #atlas15 :is(.gear4 i,.cell83,.pf83,#geo button,#geobox){border-radius:3px}
#tide #atlas15 #geo button{background:#1c2436;border-color:#9d9fa44a}
#tide #atlas15 #geo button[aria-pressed=true]{background:#3c3529;border-color:#d2ae71;color:#ffe6b8}
#tide #atlas15 #geo #geobox{border:1px solid #d3b071;outline:1px solid #ead4a558;outline-offset:-5px}
#tide #atlas15 #geoRead{background:#222636;border-left:2px solid #d5b370}
#tide #geoc[data-layout=open] .v86land:after{
 content:"";position:absolute;inset:0;pointer-events:none;
 background:repeating-radial-gradient(ellipse at 95% 5%,transparent 0 8%,#f1dfaf30 8.2% 8.4%,transparent 8.6% 13%),
 repeating-radial-gradient(ellipse at 0% 115%,transparent 0 8%,#5e472533 8.3% 8.5%,transparent 8.7% 12%);
 mask-image:linear-gradient(125deg,#000,transparent 35%,transparent 65%,#000)
}
#tide .face82.noImage{--x:0!important;--y:0!important;--c:1!important;--r:1!important}
#tide .face82.noImage i .epFace{background:linear-gradient(#10132677,#090e19b8),var(--panorama) var(--horizon)/200% 500%}
#tide .face82.noImage i .epFace img{transform:scale(1.46);object-fit:contain!important;object-position:center!important}
#tide #atlas15 .hero82 #model7 .face82.noImage i .epFace img{transform:scale(1.5)}
#tide #shell header,#tide #echoHall :is(.ehTop,.ehFoot),#tide #window .bar{
 background:linear-gradient(110deg,#171a28,#0b0e19);border-color:var(--edge-gold);color:var(--vellum);
}
#tide #shell :is(.case,.stage,#detail),#tide #echoHall .ehArt{
 background-color:#0d1421;border-radius:3px;border:1px solid #bca26b78;
}
#tide #shell #detail{background:linear-gradient(150deg,#252d42,#0b1321 70%)}
#tide #shell #portrait .epFace{background:linear-gradient(#14162960,#0e142299),var(--panorama) var(--horizon)/200% 500%}
#tide #shell #portrait .headinfo{background:linear-gradient(transparent,#141828d9 40%,#111827)}
#tide #shell #portrait,#tide #shell button:not(.command){border-radius:3px}
#tide #shell #skills .skill{overflow:hidden;background:linear-gradient(115deg,#222a3c,#151b2a);border-color:#e2d1ac38}
#tide #shell #skills .skill .glyph{color:var(--tint);filter:drop-shadow(0 0 4px color-mix(in srgb,var(--tint),transparent 50%))}
#tide #shell #skills .skill .cool{background:linear-gradient(90deg,#06091c55,#0709139e);border-right:1px solid #ffffff2b}
#tide #shell #skills .skill.ready{
 background:linear-gradient(115deg,#504129,#241f29);border-color:#f4cf88;box-shadow:inset 0 0 14px #fff3a520;
}
#tide #shell #echoBar{background:linear-gradient(90deg,#272638,#0e1220 60%,#171623);border-color:var(--edge-gold)}
#tide #shell #echoBar :is(#echoWatch,#echoCharge){color:#f4d598}
#tide #shell #echoBar #echoWatch{background:#282538;border-left:1px solid #e7d4a649}
#tide #shell #echoBar #echoWatch[aria-pressed=true]{background:#534732;color:var(--vellum)}
#tide #shell.observing .stage{margin:0!important}
#tide #shell.observing .bench{display:flex!important;flex-direction:row!important;flex-wrap:nowrap;gap:6px}
#tide #shell.observing #team{display:flex!important;gap:5px;width:auto;min-width:0}
#tide #shell.observing #team button{display:block;position:relative;flex:1 0 63px;max-width:212px}
#tide #shell.observing .go{width:auto!important;flex-direction:row}
#tide #shell.observing #go{width:100%;max-width:122px;font-size:14px}
#tide #shell.observing #echoFeed{color:#bfc6cf;padding:9px 12px;line-height:1.8}
#tide #shell.observing #echoFeed:before{content:"战讯";color:#dec288}










#tide :is(#shell,#atlas15,#echoHall) button:focus-visible{outline:2px solid #ffe3ab;outline-offset:-3px}
@media(max-width:620px){









 #tide #shell.observing #team button .tag{display:none}
 #tide #shell.observing #team button .caption{font-size:12px}
 #tide #shell.observing #go{font-size:12px;letter-spacing:0}
 #tide #shell.observing .go{flex-basis:78px}
 #tide #shell.observing #team button .epFace img{transform:scale(1.65) translateY(-6%)}
 #tide #atlas15 #a15foot{gap:2px;padding:5px}
}
@media(prefers-reduced-motion:no-preference){

 @keyframes echoIn{from{opacity:.55;transform:scale(1.025)}to{opacity:1;transform:scale(1)}}
}
#tide #shell.observing #go{min-width:0!important;max-width:100%!important;white-space:normal;line-height:1.55}
#tide #shell.observing .stage .tools #speed{min-width:0!important}
#tide #shell.observing #team button .epFace img{transform:scale(1.46) translateY(-4%)}
#tide .face82.noImage i .epFace,#tide #shell #portrait .epFace{background-size:100% 100%,750% 500%;background-position:0 0,var(--portrait-land,21% 0%)}
#tide #atlas15 .hero82 #model7 .face82.noImage i .epFace img{transform:scale(1.25) translate(-2%,-4%)}
#tide #shell.observing #echoFeed{overflow-y:auto;overscroll-behavior:contain}
#tide #shell.observing #echoFeed span{display:block}
#tide #shell.observing #echoFeed .echoScores{display:flex;gap:10px;padding:9px 0 14px;border-bottom:1px solid var(--edge-gold);margin-bottom:10px}
#tide #shell.observing #echoFeed .echoScores span{flex:1;color:#cfdae2;font-size:12px;line-height:1.7}
#tide #shell.observing #echoFeed .echoScores b{display:block;color:#f4d599;font:600 14px/1.55 var(--serif)}
#tide #shell.observing #echoFeed:before{content:none}
#tide #shell.observing #echoFeed .battleEvent{font-size:12px;padding:4px 0;border-bottom:1px solid #e7ce9821}
#tide #shell.observing #echoFeed .battleEvent time{color:#ddbe82;font:13px Georgia;margin-right:12px}
#tide #turn{position:fixed;inset:0;z-index:2147483600;isolation:isolate;overflow:hidden;background:#131f2d;color:#fff8e8;--gold:#eac689;--thin:#ddcc9866;--ivory:#f7e8c5;--shade:#0e141ff2;--serif:"Songti SC","STSong","Noto Serif CJK SC","SimSun",serif;--rate:1;--em:clamp(12px,min(1.22vw,2.05vh),24px);font:var(--em)/1.4 var(--serif);font-weight:600;letter-spacing:.045em;pointer-events:auto;touch-action:manipulation;user-select:none;text-align:left;container-type:size}
#tide #turn *{box-sizing:border-box}
#tide #turn button{color:inherit;cursor:pointer;pointer-events:auto;gap:.4em;border:0;letter-spacing:inherit;font:inherit;white-space:nowrap;line-height:1.3;border-radius:0;min-width:0;min-height:0;box-shadow:none;appearance:none}
#tide #turn button:hover{filter:brightness(1.16);color:var(--gold)}
#tide #turn button:disabled{opacity:.46;cursor:default}
#tide #turn :is(h1,h2,h3,h4,b,strong,p,small){margin:0;color:inherit;font-family:inherit;line-height:1.38}
#tide #turn button>*{pointer-events:none}
#tide #turn img{display:block;object-fit:contain;max-width:100%;max-height:100%;pointer-events:none}
#tide #turn svg{width:1.26em;height:1.26em}
#tide #turn i{font-style:normal}
#tide #turn .qscenery,#tide #turn .qveil,#tide #turn .qair,#tide #turn .qstage,#tide #turn .qfx{position:absolute;inset:0;pointer-events:none}
#tide #turn .qscenery{background-image:var(--land);background-size:100% 100%;background-position:center;filter:var(--tint)}
#tide #turn .qveil{background:linear-gradient(180deg,#080e1bdf 0%,#0e182336 14%,transparent 28%,transparent 51%,#0a152020 62%,#0a111fd6 96%,#070d19 100%),linear-gradient(90deg,#0a121c33 2%,transparent 50%,#08122288 97%),radial-gradient(ellipse at center,transparent 45%,#050b13a8)}
#tide #turn .qair i{position:absolute;width:3px;height:3px;border-radius:50%;box-shadow:0 0 7px 1px #ffbd54;background:#fffacd;animation:qdrift 5s linear infinite}
#tide #turn .qair.snow i,#tide #turn .qair.rain i{animation-direction:reverse;background:white;width:4px;box-shadow:0 0 8px #9eeaff}
#tide #turn .qair.rain i{height:16px;width:1px;animation-duration:.7s!important}
#tide #turn .qhead{position:absolute;top:0;left:2.4%;right:1.9%;display:flex;align-items:flex-start;justify-content:space-between;padding-top:max(2.5vh,env(safe-area-inset-top));gap:1.6%;text-shadow:0 2px 4px #000}
#tide #turn .qloc{min-width:17%;max-width:23%;display:grid;gap:.3em}
#tide #turn .qloc b{font-size:1.35em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;letter-spacing:.1em}
#tide #turn .qloc small,#tide #turn .qgallery small,#tide #turn .qwindow small{color:#f2d6a0;letter-spacing:.16em;font-size:.82em}
#tide #turn .qsequence,#tide #turn .qline,#tide #turn .qtoolbar,#tide #turn .qbottom,#tide #turn .qboost,#tide #turn .qbuttons,#tide #turn .qrow{display:flex;align-items:center;gap:.6em}
#tide #turn .qsequence{position:relative;padding:.15em 1.6em .4em;background:linear-gradient(90deg,transparent,#0c1823c4 18%,#0c18238f 80%,transparent);gap:1.3em;max-width:55%}
#tide #turn .qsequence:after{content:'';position:absolute;bottom:0;height:1px;left:0;right:0;background:linear-gradient(90deg,transparent,#e9dab0 25% 70%,transparent)}
#tide #turn .qround{color:var(--gold);font-size:.9em;display:flex;align-items:center;gap:.42em;white-space:nowrap}
#tide #turn .qround b{font:italic bold 2.2em/1 Georgia,serif;color:white}
#tide #turn .qline{gap:.48em;overflow:hidden;padding:.49em .3em}
#tide #turn .qtoken{height:2.5em;width:2.4em;display:block;position:relative;flex:none;background:linear-gradient(#1a303f,#4e7880);border:1px solid #99c4c1;overflow:hidden;clip-path:polygon(0 17%,16% 0,100% 0,100% 84%,84% 100%,0 100%)}
#tide #turn .qtoken.bad{background:linear-gradient(#522329,#c16544);border-color:#ed9d78}
#tide #turn .qline .qtoken:first-child{transform:scale(1.2);margin-right:.38em;background:linear-gradient(#945625,#ffe594);border:2px solid #ffe8a3}
#tide #turn .qtoken img{height:145%;max-height:none;width:155%;max-width:none;position:absolute;top:0;left:-27%;object-position:top;object-fit:cover;image-rendering:pixelated}
#tide #turn .qline small{color:var(--gold);font-size:.74em;writing-mode:vertical-rl;margin:0 .35em;white-space:nowrap}
#tide #turn .qline small~span{opacity:.76;transform:scale(.88)}
#tide #turn .qtoolbar{gap:.28em;padding-top:.3em}
#tide #turn :is(.qtoolbar,.qbottom) button{font-family:"Microsoft Yahei",sans-serif;min-width:2.35em;height:2.4em;background:#0713209c;border:1px solid #eac68961;padding:0 .62em;font-size:.89em;border-radius:3px}
#tide #turn .qtoolbar .qon{background:#9c6f31;color:white}
#tide #turn .qstage{isolation:isolate}
#tide #turn .qfig{position:absolute;left:var(--x);top:var(--y);width:calc(min(44vw,54vh)*var(--scale));height:calc(min(44vw,54vh)*var(--scale));transform:translate(-50%,-100%);z-index:var(--depth);display:block;overflow:visible;transition:opacity .42s,margin .3s,filter .2s}
#tide #turn .qfig.foe{width:calc(min(42vw,60vh)*var(--scale))}
#tide #turn .qfig.good.now{margin-left:-4vw;z-index:80}
#tide #turn .qbody{width:100%;height:100%;position:relative;transform-origin:50% 100%;animation:qbreathe 2.9s ease-in-out infinite var(--delay)}
#tide #turn .qbody img{position:absolute;inset:0;width:100%;height:100%;object-position:bottom center;filter:drop-shadow(1px 3px 2px #15122366);image-rendering:pixelated}
#tide #turn .large .qbody img{filter:drop-shadow(0 4px 3px #28150a80) drop-shadow(0 0 10px #ffe08340);image-rendering:auto}
#tide #turn .qfig.large .qbody{animation:qhover 5s ease-in-out infinite}
#tide #turn .qfig .mirror{transform:scaleX(-1);filter:hue-rotate(160deg) saturate(.48) brightness(1.4) drop-shadow(0 0 8px #77ceff)}
#tide #turn .qshadow{position:absolute;bottom:-3%;left:14%;width:73%;height:13%;border-radius:100%;background:radial-gradient(ellipse,#291a1c99,#20142077 39%,transparent 70%);transform:skewX(-28deg)}
#tide #turn .qfig.large .qshadow{left:10%;width:82%;height:13%}
#tide #turn .qfig.good.now .qshadow{height:20%;width:102%;left:-1%;bottom:-6%;border:2px solid #ffe396;box-shadow:0 0 12px #ffd764,inset 0 0 14px #ffe990;background:radial-gradient(ellipse,#ffdf7990,#fff5bc38)}
#tide #turn .good.now .qbody,#tide #turn .qfig.charged .qbody{filter:drop-shadow(0 0 5px #ffdc7d)}
#tide #turn .qfig.charged .qbody{filter:drop-shadow(0 0 10px #ff994d) brightness(1.15)}
#tide #turn .qfig.fallen{opacity:.16;pointer-events:none;filter:grayscale(1)}
#tide #turn .foe.fallen{opacity:0}
#tide #turn .qfig.broken{filter:saturate(.35) brightness(.8)}
#tide #turn .qfig.strike .qbody{animation:qlunge calc(.64s * var(--rate)) ease-out}
#tide #turn .foe.strike .qbody{animation:qslam calc(.7s * var(--rate)) ease-out}
#tide #turn .now .qcursor,#tide #turn .foe.chosenQ:not(.large) .qcursor{position:absolute;z-index:3;top:30%;right:101%;width:1.12em;height:1.12em;background:#ffec9c;clip-path:polygon(0 0,100% 50%,0 100%,25% 50%);animation:qcursor .9s infinite alternate}
#tide #turn .foe.chosenQ:not(.large) .qcursor{background:#ff8e70}
#tide #turn .qstatus{position:absolute;left:50%;transform:translateX(-50%);bottom:-1.35em;color:#fff7df;background:#0b1525d4;font-size:.78em;border-radius:3px}
#tide #turn .qstatus i{display:block;width:5em;height:4px;background:linear-gradient(to right,#ff7658 var(--p),#25090f var(--p))}
#tide #turn .qrail{position:absolute;right:0;top:14%;bottom:10%;width:22.6%;display:flex;flex-direction:column;gap:.55em;justify-content:center}
#tide #turn .qmember{flex:none;display:flex;width:100%;height:min(8.5em,15vh);padding:0 6% 0 0;background:linear-gradient(100deg,#0a1324d9,#091423de 75%,#10192899);border-block:1px solid #d9cca263;gap:.68em;transition:transform .25s;clip-path:polygon(5% 0,100% 0,100% 100%,0 100%,0 23%)}
#tide #turn .qmember.now{width:107%;transform:translateX(-6.5%);color:#201910;background:linear-gradient(100deg,#f2deaa,#fff5d8 80%,#efd69e);border-color:#ffe6a9}
#tide #turn .qmember.down{filter:grayscale(1) brightness(.6)}
#tide #turn .qface{position:relative;overflow:hidden;display:block;flex:none;height:100%;width:31%;background-size:contain;background-position:center;background-repeat:no-repeat}
#tide #turn .qface img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 10%}
#tide #turn .qmember .qface img,#tide #turn .qroster .qface img{transform:scale(1.47);transform-origin:50% 15%}
#tide #turn .qmember .qface{mask-image:linear-gradient(102deg,black 75%,transparent 97%)}
#tide #turn .qstats{flex:1;min-width:0;display:grid;gap:.18em;text-align:left;font:600 .93em/1.2 Georgia,"Microsoft Yahei",sans-serif}
#tide #turn .qname{overflow:hidden;text-overflow:ellipsis;font:700 1.22em var(--serif);position:relative;padding-right:2.6em}
#tide #turn .qname small{position:absolute;right:0;top:.26em;color:var(--gold);font:italic .73em Georgia,serif}
#tide #turn .now .qname small{color:#785225}
#tide #turn .qres{display:flex;align-items:center;gap:.44em;font-size:.86em}
#tide #turn .qres i{height:.42em;flex:1;background:linear-gradient(to right,#85d8a2 var(--p),#80838366 var(--p));box-shadow:0 1px 1px #02060499}
#tide #turn .qres+.qres i{background:linear-gradient(to right,#6fb6ff var(--p),#80838366 var(--p))}
#tide #turn .qmember.now .qres i{filter:saturate(1.55) brightness(.77)}
#tide #turn .qres b{font:700 1.25em/1 Georgia,serif;min-width:2.4em;text-align:right;letter-spacing:.02em}
#tide #turn .qdots{display:flex;gap:.55em;align-items:center;font-size:.82em;line-height:1.24}
#tide #turn .qdots i,#tide #turn .qboost i{display:block;width:.65em;height:.65em;transform:rotate(45deg);background:#5f5951;border:1px solid #a8936d}
#tide #turn .qdots i.full,#tide #turn .qboost i.ready{background:#ffe17e;border-color:#e6972c;box-shadow:0 0 5px #e6972c66}
#tide #turn .qdots i.use,#tide #turn .qboost i.selected{background:#ff6928;box-shadow:0 0 7px #ffb340}
#tide #turn[data-size="6"] .qmember{height:11.6vh;font-size:.87em}
#tide #turn[data-size="5"] .qmember{height:13.5vh;font-size:.94em}
#tide #turn .qfoe{position:absolute;width:29%;left:6.1%;top:68%;text-shadow:0 2px 6px #000;text-align:center;background:radial-gradient(ellipse,#070f1cd6,transparent 73%)}
#tide #turn .qename{display:flex;align-items:center;justify-content:center;gap:.7em}
#tide #turn .qename svg{color:#ffdb81}
#tide #turn .qename b{font-size:1.49em;white-space:nowrap;max-width:77%;overflow:hidden;text-overflow:ellipsis;letter-spacing:.09em}
#tide #turn .qename small{font:italic 1em Georgia;color:var(--gold)}
#tide #turn .qhp{height:.55em;margin-top:.5em;border:1px solid var(--thin);background:#32141d;box-shadow:0 2px 5px #000;transform:skewX(-25deg)}
#tide #turn .qhp i{display:block;height:100%;background:linear-gradient(90deg,#b8382b,#f27655,#ffd282);transition:width .3s}
#tide #turn .qvalues{font:italic .98em/1.7 Georgia;letter-spacing:.075em}
#tide #turn .qweak{display:flex;align-items:center;justify-content:center;gap:.48em;font-size:1.04em}
#tide #turn .qweak>b{font:700 1.38em/1.7 Georgia,serif;width:1.54em;height:1.85em;background:linear-gradient(#395576,#1e293b);outline:1px solid var(--gold);clip-path:polygon(50% 0,100% 14%,94% 72%,50% 100%,6% 72%,0 14%);color:#fff1b1}
#tide #turn .qweak span{font-size:.86em;letter-spacing:.12em;color:var(--gold)}
#tide #turn .qweak i{display:flex;align-items:center;gap:.25em;border:1px solid #f7da937a;background:#0e1928ca;padding:.3em .5em}
#tide #turn .qweak i small{font-size:.8em}
#tide #turn .qwarn{max-width:100%;padding:.45em .8em;margin-top:.56em;border-top:1px solid var(--thin);font-size:.9em;white-space:normal;text-align:left}
#tide #turn .qwarn span{color:#ffa786;white-space:nowrap}
#tide #turn .qpanel{position:absolute;bottom:6.7%;left:34%;width:26%;height:38%;display:flex;align-items:flex-end;justify-content:flex-end}
#tide #turn .qhero{width:57%;bottom:-1%;height:91%;position:absolute;left:0;filter:drop-shadow(0 2px 10px #111)}
#tide #turn .qhero .qface{width:100%;mask-image:linear-gradient(90deg,transparent 0%,#000 23% 75%,transparent 97%),linear-gradient(#000 78%,transparent 100%);mask-composite:intersect;clip-path:polygon(0 15%,77% 0,100% 0,100% 100%,0 100%)}
#tide #turn .qhero b,#tide #turn .qhero>span:last-child{position:absolute;left:13%;bottom:12%;text-shadow:0 1px 6px #040713,0 2px 2px #000;font-size:1.3em}
#tide #turn .qhero>span:last-child{bottom:3%;font-size:.79em;letter-spacing:.11em;color:#ffdd9a}
#tide #turn .qmenu{position:relative;width:60%;min-width:12.2em;filter:drop-shadow(0 4px 6px #0409167a)}
#tide #turn .qboost{height:2.66em;justify-content:center;background:linear-gradient(90deg,#0c1822da,#101928f2,#0c1822cf);color:#ffde97;border-top:1px solid var(--gold);gap:.7em}
#tide #turn .qboost i{width:.72em;height:.72em}
#tide #turn .qboost button{width:2em;height:1.88em;border:1px solid var(--thin);background:#64533360;font:1em sans-serif}
#tide #turn .qactions{background:linear-gradient(100deg,#080f1cfa,#121c27ef);border-block:1px solid var(--thin);max-height:44vh;overflow:auto;scrollbar-width:thin}
#tide #turn .qaction{height:2.52em;width:100%;padding:0 .81em;gap:.58em;justify-content:flex-start;border-bottom:1px solid #c8b3832f}
#tide #turn .qaction small{margin-left:auto;color:#dcc89e;font:.76em Georgia,"Microsoft Yahei",sans-serif}
#tide #turn .qaction strong{overflow:hidden;text-overflow:ellipsis}
#tide #turn .qaction.ult{color:#ffe096;letter-spacing:0}
#tide #turn .qactions:not(:has(:hover)) .qaction.prime,#tide #turn .qaction:not(:disabled):hover,#tide #turn .qaction:focus-visible{color:#34200a;background:linear-gradient(96deg,#dfb977,#fff2cd 63%,#edd2a0)}
#tide #turn .qactions:not(:has(:hover)) .prime small,#tide #turn .qaction:hover small{color:#69481d}
#tide #turn .qnote{font-size:.78em;line-height:2.15;text-align:center;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;background:#101525db;color:#e9d9b6}
#tide #turn .qcasting{font-size:1.12em;padding:1em 2em;background:linear-gradient(90deg,transparent,#0b1320ed 22% 78%,transparent);margin:0 auto 2em;text-shadow:0 2px 3px #000}
#tide #turn .qbottom{position:absolute;bottom:max(.7%,env(safe-area-inset-bottom));left:2%;right:2%;justify-content:space-between;color:#ead5ab;font-size:.85em;letter-spacing:.06em}
#tide #turn .qbottom button{height:2em;font-size:1em}

#tide #turn .qfx{z-index:5;overflow:hidden}
#tide #turn .qfloat,#tide #turn .qbreak{position:absolute;white-space:nowrap;font:italic bold 2.4em Georgia,var(--serif);text-shadow:0 2px 3px #150e0f,0 0 10px #350000,2px 2px 2px #351308;animation:qnum calc(1.18s * var(--rate)) both;z-index:5}
#tide #turn .qbreak{margin-top:-10vh;letter-spacing:.1em;color:#ffeaa5;font:900 2.8em var(--serif)}
#tide #turn .qcut{position:absolute;inset:0;background:linear-gradient(108deg,#050d1af5 43%,#111725d9 75%,#0a141f);animation:qcut calc(1.48s * var(--rate)) both;isolation:isolate;overflow:hidden}
#tide #turn .qcut:before,#tide #turn .qcut:after{content:'';position:absolute;left:-10%;top:18%;width:120%;height:1px;box-shadow:0 0 18px 2px var(--light);background:var(--light);transform:rotate(-8deg);opacity:.83}
#tide #turn .qcut:after{top:82%}
#tide #turn .qbig{position:absolute;inset:0 0 0 43%;mask-image:linear-gradient(110deg,transparent 5%,#000 33%);animation:qreveal calc(1.48s * var(--rate)) both}
#tide #turn .qbig .qface{width:100%}
#tide #turn .qwords{position:absolute;z-index:1;top:50%;left:8%;transform:translateY(-50%);text-shadow:0 2px 6px #000}
#tide #turn .qwords b{font-size:clamp(28px,4.45vw,100px);color:#fff7d9;text-shadow:0 2px 8px #112,0 0 18px var(--light);letter-spacing:.1em}
#tide #turn .qwords small{color:var(--light);letter-spacing:.48em;font-size:1.15em}
#tide #turn .qwords p{font-size:1.55em;margin-top:1.1em}
#tide #turn .qsparks{position:absolute;inset:0;background:repeating-linear-gradient(-14deg,transparent 0 3.4em,var(--light) 3.42em,transparent 3.45em 4em),radial-gradient(ellipse at 40% 90%,var(--light),transparent 55%);opacity:.32}
#tide #turn .qsfx{position:absolute;width:18vmin;height:18vmin;transform:translate(-50%,-50%);filter:drop-shadow(0 0 7px var(--light));mix-blend-mode:screen}
#tide #turn .qsfx.big{width:42vmin;height:42vmin}
#tide #turn .qsfx i{position:absolute;top:var(--t);left:var(--l);width:60%;height:1%;background:#fffdf5;box-shadow:0 0 6px 3px var(--light);rotate:var(--a);animation:qslash calc(.42s * var(--rate)) var(--d) both}
#tide #turn .qsfx.rain i{rotate:-40deg;animation-name:qarrow}
#tide #turn .qsfx.ice i{width:8%;height:60%;background:linear-gradient(#fff,#88eeff,#4f92fc);clip-path:polygon(50% 0,100% 55%,50% 100%,0 60%)}
#tide #turn :is(.blast,.star) i{border-radius:50%;background:radial-gradient(#fff,var(--light),transparent);height:12%;width:12%;animation-name:qpulse}
#tide #turn .qsfx.heal i{width:12%;height:12%;border-radius:50%;background:var(--light);animation-name:qnum}
#tide #turn :is(.heal,.star,.blast):after{content:'';position:absolute;inset:0;border:4px double var(--light);box-shadow:0 0 25px var(--light),inset 0 0 42px var(--light);border-radius:50%;animation:qpulse calc(.72s * var(--rate)) both}
#tide #turn .qoverlay{position:absolute;inset:0;z-index:8;backdrop-filter:blur(7px);background:#030715a1;display:grid;place-items:center}
#tide #turn .qwindow{position:relative;border:1px solid var(--thin);outline:1px solid #ecc79480;outline-offset:-6px;background:linear-gradient(140deg,#202e3a,#0b131e 64%);width:min(90%,36em);max-height:90%;overflow:auto;overscroll-behavior:contain;padding:2.1em;box-shadow:0 16px 60px #01030980}
#tide #turn .qwindow h2,#tide #turn .qgallery h2{font-size:2.1em;color:#fff0c6;margin:.18em 0 .45em}
#tide #turn .qwindow h4{color:#ffe397;margin-top:1em}
#tide #turn .qwindow p,#tide #turn .qgallery p{font:400 .95em/1.75 "Microsoft Yahei",sans-serif;margin:.6em 0;color:#e6e2d7}
#tide #turn .qwindow .qrow{padding:.35em 0;border-bottom:1px solid var(--thin);font-size:.92em;gap:1em}
#tide #turn .qrow span:last-child{margin-left:auto}
#tide #turn .qwindow textarea{width:100%;height:8em;background:#080e17;color:var(--ivory);font:400 .9em/1.6 sans-serif;border:1px solid var(--thin);margin-top:1em;user-select:text;padding:.75em}
#tide #turn .qbuttons,#tide #turn .qmodes{justify-content:flex-end;margin-top:1.25em;gap:.6em}
#tide #turn .qbuttons button,#tide #turn .qgallery button,#tide #turn button.qprimary{padding:.63em 1em;border:1px solid var(--thin);background:#111e2c94}
#tide #turn button.qprimary,#tide #turn .qgallery .qselected{color:#291c0b;border-color:#f6d992;background:linear-gradient(110deg,#e4bf7f,#fff1cd)}
#tide #turn .qwindow .qclose{position:absolute;right:1em;top:1em;width:2em;height:2em}
#tide #turn .qdetail{display:flex;gap:1.6em;align-items:center}
#tide #turn .qdetail .qface{width:46%;height:auto;aspect-ratio:2/3;border:1px solid var(--thin)}
#tide #turn .qgallery{position:absolute;inset:0;background:linear-gradient(90deg,#060d19ee,transparent 43%,#07101eef 74%),linear-gradient(#0f1724b8,transparent 35%,#080f1bde 85%);display:grid;grid-template-columns:22% 41% 33%;grid-template-rows:13% 84%;gap:3% 2%;padding:2.2% 4%;overflow:auto;overscroll-behavior:contain}
#tide #turn .qtop{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--thin);padding-bottom:1em}
#tide #turn .qtop h1{font-size:2em;letter-spacing:.16em}
#tide #turn .qfloors{display:flex;flex-direction:column;overflow:auto;gap:.25em;scrollbar-width:thin}
#tide #turn .qfloors button{flex:1;justify-content:flex-start;gap:1em;border-width:0 0 1px;text-align:left;font-size:1.09em}
#tide #turn .qfloors button small{font:italic 1em Georgia;color:inherit}
#tide #turn .qgate{position:relative;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center;min-height:0}
#tide #turn .qmodes{margin:0;display:flex;justify-content:center;font-size:.9em}
#tide #turn img.qlord{min-height:0;width:100%;height:58%;object-fit:contain;filter:drop-shadow(0 4px 18px #0008);animation:qhover 4s infinite}
#tide #turn .qlore{padding:1em 1.15em;background:linear-gradient(90deg,transparent,#0d131ece 13% 87%,transparent);text-shadow:0 2px 4px #000}
#tide #turn .qgallery h2{font-size:1.65em}
#tide #turn .qteam{align-self:center;padding-left:5%;border-left:1px solid var(--thin);max-height:100%;overflow:auto}
#tide #turn .qteam h3{font-size:1.46em;color:var(--ivory)}
#tide #turn .qteam p{font-size:.84em}
#tide #turn .qroster{display:grid;grid-template-columns:repeat(5,1fr);gap:.48em}
#tide #turn .qroster button{height:min(11vh,6.5vw);padding:0;border:1px solid #edd9b337;opacity:.78;overflow:hidden}
#tide #turn .qroster .inparty{border:2px solid var(--gold);opacity:1}
#tide #turn .qroster .qface{width:100%}
#tide #turn .qroster button>span+span{position:absolute;bottom:0;width:100%;font-size:.76em;color:white;background:#080e1ece;text-overflow:ellipsis;overflow:hidden}
#tide #turn .qroster i{position:absolute;right:0;top:0;background:var(--gold);width:1.2em;color:#211604}
#tide #turn .qchosen{display:flex;align-items:flex-end;gap:1%;height:9vh;margin:1.4em 0 .3em}
#tide #turn .qchosen img{width:15%;object-position:bottom}
#tide #turn .qteam .qalert{color:#ffdb8c}
@keyframes qhover{0%,100%{translate:0 0}50%{translate:0 -1.4%}}
@keyframes qbreathe{0%,100%{translate:0 0}50%{translate:0 -2px}}
@keyframes qdrift{0%{opacity:0}45%{opacity:.9}100%{opacity:0;translate:64px -30vh}}
@keyframes qcursor{to{translate:-5px 0}}
@keyframes qlunge{0%,100%{translate:0 0}35%{translate:-13vw -1vh}60%{translate:-12vw 0}}
@keyframes qslam{0%,100%{translate:0 0}38%{translate:6vw -1vh;rotate:3deg}}
@keyframes qnum{0%{transform:translate(-50%,0) scale(.55);opacity:0}20%{transform:translate(-50%,-80%) scale(1.13);opacity:1}75%{opacity:1}100%{transform:translate(-50%,-190%);opacity:0}}
@keyframes qcut{0%,100%{opacity:0;clip-path:polygon(0 58%,100% 40%,100% 41%,0 59%)}12%,85%{opacity:1;clip-path:polygon(0 9%,100% 0,100% 91%,0 100%)}}
@keyframes qreveal{from{transform:translateX(6%) scale(1.04)}to{transform:translateX(0) scale(1.14)}}
@keyframes qslash{0%{transform:scaleX(0);opacity:0}28%{opacity:1}100%{transform:scaleX(1.8);opacity:0}}
@keyframes qarrow{0%{translate:40vw -45vh;opacity:0}40%{opacity:1}100%{translate:-10vw 8vh;opacity:0}}
@keyframes qpulse{0%{transform:scale(.2);opacity:0}35%{opacity:1}100%{transform:scale(1.9);opacity:0}}
@media(max-aspect-ratio: 5/4){
 #tide #turn{--em:clamp(11px,min(2.95vw,1.61vh),19px)}
 #tide #turn .qscenery{background-size:auto 60%;background-position:center top;background-repeat:no-repeat}
 #tide #turn .qveil{background:linear-gradient(#081221ce,transparent 22%,transparent 39%,#0b1522 59%,#080e1a)}
 #tide #turn .qhead{flex-wrap:wrap;gap:.6em 0}
 #tide #turn .qloc{max-width:50%;gap:.06em}
 #tide #turn .qloc b{font-size:1.08em}
 #tide #turn .qsequence{order:3;max-width:100%;width:100%;justify-content:center;gap:.8em;font-size:.85em;padding:.1em .3em}
 #tide #turn .qline{gap:.36em}
 #tide #turn .qtoolbar{font-size:.92em}
 #tide #turn .qstage{bottom:50%;top:9%}
 #tide #turn .qfig{height:calc(min(27vh,54vw)*var(--scale));width:calc(min(27vh,54vw)*var(--scale))}
 #tide #turn .qfig.foe{width:calc(min(27vh,54vw)*var(--scale));margin-left:5%}
 #tide #turn .qfig.good{margin-left:11%;top:calc(var(--y) - 5%)}
 #tide #turn .qfig.good.now{margin-left:4%}
 #tide #turn .qfoe{top:37%;left:3%;width:57%;font-size:.88em}
 #tide #turn .qfoe .qwarn{margin-top:.25em;padding:.3em}
 #tide #turn .qfoe .qvalues{line-height:1.45}
 #tide #turn .qweak i{padding:.26em}
 #tide #turn .qrail{width:47%;top:53%;bottom:6%;gap:.28em}
 #tide #turn .qmember{height:9.55vh;gap:.36em;font-size:.92em;padding-right:4%}
 #tide #turn .qmember.now{width:103%;transform:translateX(-3%)}
 #tide #turn[data-size="5"] .qmember{height:7.7vh;font-size:.82em}
 #tide #turn[data-size="6"] .qmember{height:6.35vh;font-size:.78em}
 #tide #turn[data-size="6"] .qstats{gap:0}
 #tide #turn .qpanel{bottom:6.3%;height:41%;width:47%;left:2%}
 #tide #turn .qhero{bottom:77%;left:0;width:100%;height:25%;display:flex;align-items:center;gap:.8em}
 #tide #turn .qhero .qface{width:35%;height:100%;mask:none;clip-path:none}
 #tide #turn .qhero b,#tide #turn .qhero>span:last-child{left:41%;bottom:47%;font-size:1.14em}
 #tide #turn .qhero>span:last-child{bottom:19%;font-size:.88em}
 #tide #turn .qmenu{width:100%;min-width:0}
 #tide #turn .qaction{height:4.98vh;gap:.35em;padding:0 .56em}
 #tide #turn .qboost{height:4.4vh}
 #tide #turn .qnote{height:2.55vh;font-size:.8em}
 #tide #turn .qactions{max-height:30vh}
 #tide #turn .qbottom{font-size:.94em;bottom:1.2%}
 #tide #turn .qbottom span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 #tide #turn .qbig{inset:0 0 16% 0;mask-image:linear-gradient(black 55%,transparent 100%)}
 #tide #turn .qwords{top:72%}
 #tide #turn .qgallery{display:flex;flex-direction:column;gap:1em;padding:1.6em;font-size:1.12em}
 #tide #turn .qfloors{flex-direction:row;flex:none}
 #tide #turn .qfloors button{font-size:.9em;gap:.5em}
 #tide #turn .qgate{min-height:30em}
 #tide #turn .qgallery .qlord{height:15em}
 #tide #turn .qteam{flex:none;overflow:visible;max-height:none;width:100%;border:0;padding:0 0 1em}
 #tide #turn .qroster button{height:21vw}
 #tide #turn .qchosen{height:14vw}
}
@media(max-height:540px) and (min-aspect-ratio:5/4){
 #tide #turn{--em:clamp(8px,2.17vh,12px)}
 #tide #turn .qaction{height:2.38em}
 #tide #turn .qtoolbar button{font-size:1.16em}
}
@media(prefers-reduced-motion:reduce){#tide #turn .qbody,#tide #turn .qair i,#tide #turn .qbig,#tide #turn img.qlord{animation:none!important}}
#tide #turn .qface .face82{display:block;position:absolute;inset:0;overflow:hidden}
#tide #turn .qface .face82 i{display:none}
#tide #turn .qface .face82 img{position:absolute;width:calc(100% * var(--c));height:calc(100% * var(--r));max-width:none;max-height:none;left:calc(-100% * var(--x));top:calc(-100% * var(--y));object-fit:cover;transform:none}
#tide #turn .qface .artbox>.art{width:100%;height:100%;display:block}
#tide #turn[data-mode=battle] .qscenery{background-size:100% 128%;background-position:center bottom}
#tide #turn .qfig.good.now{margin-left:-2.5vw}
#tide #turn .qfig.good .qshadow{background:radial-gradient(ellipse,#291a1ccc,#20142088 39%,transparent 70%)}
@media(max-aspect-ratio:5/4){
#tide #turn[data-mode=battle] .qscenery{background-size:auto 67%;background-position:center -13vh}
#tide #turn .qfig.good.now{margin-left:4%}
#tide #turn .qfoe{background:linear-gradient(90deg,#060f1a80,#071220a6 60%,transparent);padding-right:2%;padding-top:.2em;top:37%;left:0;padding-left:2%;width:61%}
#tide #turn .qfig.good{margin-left:14%;top:calc(var(--y) - 1%)}
#tide #turn .qfig.good.now{margin-left:6%}
}
#tide #turn .qhead{z-index:3;pointer-events:none}
#tide #turn .qtoolbar{pointer-events:auto}
#tide #turn .qhead button{pointer-events:auto}
@media(max-aspect-ratio:5/4){
 #tide #turn .qfig.foe.large{width:min(53vw,23vh);height:min(53vw,23vh);top:66%}
 #tide #turn:is([data-size="6"],[data-size="5"]) .qfig.good{width:min(12vw,6.1vh);height:min(12vw,6.1vh)}
 #tide #turn:is([data-size="6"],[data-size="5"]) .qfig.good.now{margin-left:10%}
 #tide #turn .qline{padding:.45em .29em}
 #tide #turn .qaction small{flex-shrink:0}
}


[data-stance]{--msec:.72s;--hue:#fbd590;--pace:2.36s;transform-origin:50% 93%}
[data-stance]>.sprite9{transform-origin:50% 92%;animation:walk9 var(--pace) steps(6,end) infinite var(--phase,0s)}
[data-stance=float]>.sprite9{animation-name:levitate9}
[data-stance=aim]>.sprite9{animation-name:arch9}
[data-stance=heavy]>.sprite9{animation-name:armor9}
[data-stance=rest]>.sprite9{animation-name:camp9}
[data-stance]::before{content:'';display:block;pointer-events:none;position:absolute;z-index:-1;left:13%;bottom:1%;width:74%;height:13%;border-radius:50%;box-shadow:inset 0 -1px var(--hue);background:radial-gradient(ellipse,#160e25cf,transparent 72%);animation:ground9 var(--pace) ease-in-out infinite var(--phase,0s)}
[data-stance=float]::after,[data-stance=rest]::after{content:'';position:absolute;top:43%;left:8%;width:4%;height:4%;background:white;box-shadow:0 0 4px 1px var(--hue),.7em .48em var(--hue),-.2em 1em var(--hue);animation:rune9 var(--pace) steps(12) infinite var(--phase,0s);pointer-events:none}
[data-stance][data-act]>.sprite9{animation-duration:var(--msec);animation-delay:0s;animation-iteration-count:1;animation-timing-function:steps(10,end)}
[data-act=dash]>.sprite9{animation-name:blade9}
[data-act=smash]>.sprite9{animation-name:smash9}
[data-act=cast]>.sprite9{animation-name:channel9}
[data-act=shoot]>.sprite9{animation-name:shoot9}
[data-act=guard]>.sprite9{animation-name:brace9}
[data-act=hurt]>.sprite9{animation-name:pain9}
[data-act=win]>.sprite9{animation-name:cheer9}
[data-stance][data-act]::after{content:'';position:absolute;display:block;inset:5% 0 0 -35%;width:auto;height:auto;box-shadow:none;background:none;border:2px solid transparent;border-radius:50%;border-left-color:var(--hue);filter:drop-shadow(0 0 4px var(--hue));animation:arc9 var(--msec) ease-out both;pointer-events:none}
[data-stance][data-act=guard]::after,[data-stance][data-act=cast]::after{inset:0;border-color:var(--hue);border-style:double;animation-name:veil9}
[data-stance][data-act=win]::after{inset:0;border-color:#ffe486;animation-name:veil9}
[data-stance][data-act=hurt]::after{display:none}
@keyframes walk9{0%,100%{translate:0}46%{translate:-1.1% -3.4%;rotate:-1.8deg}68%{translate:-1% -2%}}
@keyframes levitate9{0%,100%{translate:0 -1%}50%{translate:2% -10%;rotate:2deg}}
@keyframes arch9{0%,100%{translate:0}40%{translate:2% -2%;rotate:2deg}72%{translate:-1% -1%}}
@keyframes armor9{0%,100%{translate:0}45%{translate:0 2%;rotate:-1.2deg}}
@keyframes camp9{0%,100%{rotate:-3deg}50%{rotate:4deg;translate:0 -4%}}
@keyframes ground9{0%,100%{opacity:.48}50%{opacity:.9;scale:.84 1}}
@keyframes rune9{0%{translate:0 100%;opacity:0}38%{opacity:.96}100%{translate:220% -850%;opacity:0}}
@keyframes blade9{0%,100%{translate:0}17%{translate:10% 1%;rotate:8deg}36%{translate:-78% -9%;rotate:-12deg;filter:brightness(1.45)}57%{translate:-65% -3%;rotate:-6deg}82%{translate:1% -12%}}
@keyframes smash9{0%,100%{translate:0}18%{translate:7% -24%;rotate:16deg}39%{translate:-42% 1%;rotate:-15deg}57%{translate:-36% 3%;rotate:-10deg}86%{translate:0 -4%}}
@keyframes channel9{0%,100%{translate:0}24%{translate:5% -14%;rotate:5deg}44%,59%{translate:-6% -13%;filter:brightness(1.65) drop-shadow(0 0 7px var(--hue))}84%{translate:0 -1%}}
@keyframes shoot9{0%,100%{translate:0}24%{translate:-8% -4%;rotate:-4deg}40%{translate:12% -2%;rotate:8deg}48%{translate:10% -1%}75%{translate:0}}
@keyframes pain9{0%,100%{translate:0}10%,27%{translate:14% -6%;rotate:10deg;filter:brightness(2.6) sepia(.4)}18%,34%{translate:6% -4%;filter:brightness(.66)}60%{translate:1%}}
@keyframes cheer9{0%,43%,100%{translate:0}20%{translate:-3% -32%;rotate:-7deg}24%{translate:-2% -31%;rotate:-5deg}72%{translate:3% -24%;rotate:5deg}}
@keyframes brace9{0%,100%{translate:0}29%,68%{translate:-2% 3%;rotate:-6deg;filter:drop-shadow(0 0 5px #b5ebff) brightness(1.16)}}
@keyframes arc9{0%,16%{rotate:-105deg;opacity:0}40%{opacity:1}75%,100%{rotate:124deg;opacity:0}}
@keyframes veil9{0%{scale:.35;opacity:0}32%{opacity:.84}100%{scale:1.52;opacity:0}}
@media(prefers-reduced-motion:reduce){[data-stance]>.sprite9,[data-stance]::before,[data-stance]::after{animation:none!important;transition:none!important}[data-stance]::after{display:none!important}}

#tide #turn{--gold:#f8d18b;--thin:#e9c79062;--serif:"Noto Serif CJK SC","Songti SC",STSong,SimSun,serif}
#tide #turn .sprite9{width:100%;height:100%;display:block;position:absolute;inset:0;image-rendering:pixelated;background-image:var(--sheet9);background-size:1000% 500%;background-repeat:no-repeat}
#tide #turn .qbody>.sprite9{filter:drop-shadow(1px 3px 1px #28162088)}
#tide #turn .qtoken .sprite9{transform:scale(1.84);transform-origin:50% 11%}
#tide #turn .crop9{display:block;position:absolute;inset:0;overflow:hidden}
#tide #turn .crop9 img{position:absolute!important;left:calc(var(--col)* -100%)!important;top:calc(var(--row)* -100%)!important;width:calc(100% * var(--cols))!important;height:calc(100% * var(--rows))!important;max-width:none!important;max-height:none!important;object-fit:fill!important;transform:none!important}
#tide .artbox.at9{display:block;position:relative;width:100%;height:100%;overflow:hidden}
#tide .artbox.at9 img{position:absolute!important;max-width:none!important;max-height:none!important;object-fit:fill!important}
#tide #turn .qbig .guest9{width:100%;aspect-ratio:1;position:absolute;height:auto;top:50%;transform:translateY(-45%);mask-image:linear-gradient(90deg,transparent,#000 30%)}
#tide #turn .qbig .guest9 .crop9{transform:scale(1.04)}
#tide #turn .qwords em{display:block;font:500 1.06em/1.7 var(--serif);letter-spacing:.08em;margin:.85em 0;color:white}
#tide #turn .qguest9{font-size:.85em;border:1px solid var(--thin);padding:.5em .85em}
#tide #turn .qgallery{background:linear-gradient(90deg,#0e0d13ed,transparent 45%,#10111aed 72%),linear-gradient(#1717239c,transparent 28%,#100e15db 90%)}
#tide #turn .qteam{display:flex;flex-direction:column;min-height:0;height:100%;align-self:start;overflow:auto;padding-right:3px}
#tide #turn .qteam>*{flex-shrink:0}
#tide #turn .qteam h3{display:flex;align-items:center;gap:.64em;font-size:1.33em}
#tide #turn .qteam h3 button{margin-left:auto;font:12px serif;color:var(--gold);padding:.4em .7em}
#tide #turn .tab9,#tide #turn .filters9{display:flex;gap:.4em;margin-bottom:.6em}
#tide #turn .tab9 button{white-space:nowrap;flex:auto;font-size:.88em;padding:.65em .5em}
#tide #turn .filters9>*{background:#1b1b23;color:#ffefca;border:1px solid #e6cd9177;min-width:0;flex:1;width:46%;padding:.65em;font:inherit;font-size:.88em}
#tide #turn .qroster{padding-right:.32em;overflow:auto;scrollbar-width:thin;scrollbar-color:#c5a471 #1a1822;align-content:start;overscroll-behavior:contain;min-height:7em;flex:1}
#tide #turn .qroster button{height:auto;aspect-ratio:.82;opacity:.94;position:relative;display:block}
#tide #turn .qroster button>span+span{bottom:0;left:0;min-height:1.6em;line-height:1.6;overflow:hidden;text-overflow:ellipsis;font-size:.73em;text-shadow:0 1px 3px #000}
#tide #turn .qroster .none9{grid-column:1/-1;text-align:center;padding:2em}
#tide #turn .qchosen{height:clamp(55px,8.7vh,116px);margin:.4em 0 0;justify-content:start}
#tide #turn .qchosen button{height:100%;width:15.8%;position:relative;border:0;background:transparent;padding:0;display:block}
#tide #turn .qchosen button img{width:100%;height:100%}
#tide #turn .qchosen .sprite9{height:auto;aspect-ratio:1;top:auto}
#tide #turn .qteam .qbuttons{margin-top:.24em}
#tide #turn .qteam .qbuttons button{padding:.72em;flex:1}
#tide #turn .qteam .qbuttons .qprimary{flex:1.6}
#tide #turn .qteam .qalert{min-height:1.55em}
#tide #turn .qteam .qroster .inparty i:not(.sprite9){font-weight:bold;z-index:1}
#tide #turn .qroster .guest9 .sprite9{position:absolute;inset:0;background-color:transparent;width:100%;height:85%}
#tide #turn .qveil{background:radial-gradient(ellipse at 45% 43%,transparent 36%,#100f16a6 96%),linear-gradient(#0d0c14d9,transparent 23% 48%,#0a091088 71%,#080910fa 99%)}
#tide #turn .qscenery{filter:var(--tint) contrast(1.05)}
#tide #turn[data-mode=battle] .qscenery{filter:contrast(1.05) saturate(1.1);image-rendering:auto}
#tide #turn .qsequence{padding:.18em .95em .4em;gap:1em;background:linear-gradient(90deg,transparent,#0d0d17bf 15% 85%,transparent)}
#tide #turn .qtoken{border-color:#e5dcc1af;background:linear-gradient(120deg,#26222c,#544646)}
#tide #turn .qtoken.skip9{filter:grayscale(1) brightness(.55)}
#tide #turn .qtoken.skip9:after{position:absolute;inset:0;content:'╱';color:white;font-size:2.35em;line-height:1}
#tide #turn .qround{letter-spacing:.12em}
#tide #turn .qmember{gap:.8em;background:linear-gradient(90deg,#0c0b15ef,#16141ce8 70%,#0b0d17d1);border-block-color:#f2dcb259}
#tide #turn .qmember.now{color:#fff6db;border-block-color:#fbe0a7;background:linear-gradient(90deg,#62462b,#362617ec 67%,#17141bd6);box-shadow:inset 0 0 1.9em #e0b0654a}
#tide #turn .qmember.now .qname small{color:#f2ce8b}
#tide #turn .qmember.now .qres i{filter:none}
#tide #turn .qres i{height:.32em;transform:skew(-26deg)}
#tide #turn .qmember .qface{mask-image:linear-gradient(98deg,#000 63%,transparent)}
#tide #turn .qdots i.use,#tide #turn .qboost i.selected{background:#fff6c8;box-shadow:0 0 7px 2px #ff6f15}
#tide #turn .qmember .qstats{padding-block:.18em}
#tide #turn .qfig.good.now:not(.strike) .qbody{filter:drop-shadow(0 0 .3em #ffd061aa)}
#tide #turn .qfig.good.charged .qbody:after{content:'';position:absolute;inset:5% 0 0;z-index:-1;background:radial-gradient(ellipse at center bottom,#ffd867e0,transparent 70%);animation:fire9 .58s alternate infinite}
#tide #turn .qfig .qcursor{filter:drop-shadow(0 1px 3px #804600)}
#tide #turn .qfig.foe.large{height:min(50vh,41vw);width:min(52vh,41vw)}
#tide #turn .qfig.good{height:calc(min(40vw,49vh)*var(--scale));width:calc(min(40vw,49vh)*var(--scale))}
#tide #turn .qfig.good.now{margin-left:-3.8vw}
#tide #turn .qmenu{width:100%;min-width:0}
#tide #turn .qboost,#tide #turn .qnote{background:linear-gradient(105deg,#17131dfa,#191820ea);border-color:#eecf8d90}
#tide #turn .qboost{height:2.53em;gap:.9em;padding:0 .55em}
#tide #turn .qboost button:first-child{margin-right:auto}
#tide #turn .qboost button:last-child{margin-left:auto}
#tide #turn .qactions{background:linear-gradient(104deg,#090811f5,#1b1b23ed)}
#tide #turn .qaction{height:2.45em}
#tide #turn .qaction small{flex-shrink:0}
#tide #turn .qnote{color:#ffe1a8;letter-spacing:.04em}
#tide #turn .qactions:not(:has(:hover)) .qaction.prime,#tide #turn .qaction:not(:disabled):hover,#tide #turn .qaction:focus-visible{background:linear-gradient(104deg,#f1cd8c,#fff0ce 62%,#d4b47f);color:#28190c}
#tide #turn .qfoe{background:linear-gradient(90deg,transparent,#090b14bd 26% 74%,transparent);padding:.5em}
#tide #turn .qwarn{padding:.28em .6em}
#tide #turn .qweak i.match9{background:#734c24c9;color:#fff1bd!important;box-shadow:0 0 7px #ffdb7e4d;border-color:#ffe0a1}
#tide #turn .qweak>b{background:linear-gradient(#5f4930,#2d211b);text-shadow:0 0 9px black}
#tide #turn .qbottom span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
#tide #turn .qbreak{font-weight:900;letter-spacing:.2em}
@keyframes fire9{to{scale:1.2 1.48;opacity:.7}}
@media(min-aspect-ratio:5/4){
#tide #turn .qhero{display:none}
#tide #turn .qpanel{left:37%;width:19%;bottom:7.8%;font-size:min(1em,2.1vh)}
#tide #turn .qfoe{width:30%;left:5%;top:67%}
#tide #turn .qmember{height:min(7em,14vh)}
#tide #turn .qrail{width:22%;gap:.55em}
#tide #turn .qfig.good{left:calc(var(--x) + 1.7%)}
#tide #turn .qhead{padding-top:2.6vh}
#tide #turn .qmember .qface.guest9{width:auto;aspect-ratio:1}
}
@media(max-aspect-ratio:5/4){
#tide #turn .qfig.good{height:min(14.5vw,7.2vh);width:min(14.5vw,7.2vh)}
#tide #turn .qfig.good.now{margin-left:5%}
#tide #turn .qfig.foe.large{width:min(50vw,22vh);height:min(50vw,22vh)}
#tide #turn .qveil{background:linear-gradient(#0f0e16dc,transparent 20% 32%,#13111bb3 44%,#0c0c13 55%,#0b0b12)}
#tide #turn .qpanel{width:48%;left:1.5%}
#tide #turn .qmember{gap:.26em}
#tide #turn .qmember .qface{width:32%}
#tide #turn .qmember .qname{font-size:1.03em}
#tide #turn .qmember .qname small{font-size:.69em}
#tide #turn .qaction{height:4.85vh;padding:0 .55em}
#tide #turn .qnote{height:2.8vh;font-size:.85em}
#tide #turn .qhero{bottom:77.5%;height:21%}
#tide #turn .qboost{height:4.3vh}
#tide #turn .qhero .qface.guest9{width:auto;aspect-ratio:1}
#tide #turn .qfig.foe:not(.large){height:calc(min(27vh,54vw)*var(--scale))}
#tide #turn .qteam{display:block;height:auto;overflow:visible}
#tide #turn .qroster{height:auto;max-height:41vh;overflow-y:auto}
#tide #turn .qteam .qchosen{height:14vw}
#tide #turn .qgallery{padding:1.1em 1.1em 3em}
#tide #turn .qgallery .qlord{height:11em}
#tide #turn .qteam .qroster button{height:auto;aspect-ratio:.8}
#tide #turn .qbig .guest9{top:46%}
#tide #turn .qwords{left:5%}
#tide #turn .qwords b{font-size:clamp(16px,5.2vw,34px)}
#tide #turn .qline .qtoken{width:min(2.55em,6.1vw)}
#tide #turn .qsequence{gap:.3em;padding-inline:0}
}
@media(max-height:535px) and (min-aspect-ratio:5/4){#tide #turn{--em:clamp(9px,2.15vh,13px)}#tide #turn .qmember{height:12vh}#tide #turn .qpanel{width:23%;left:34%;font-size:clamp(9px,2.5vh,13px)}#tide #turn .qfoe{font-size:.87em;top:63%}#tide #turn .qmember .qstats{font-size:.84em}}
@media(prefers-reduced-motion:reduce){#tide #turn .qfig.good .qbody,#tide #turn .qfig.good.strike .qbody{animation:none}}
#tide #turn .qfloors button{flex:1 0 auto;white-space:nowrap}
@media(max-width:900px),(max-aspect-ratio:1/1){#tide #turn .qfloors{overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:thin;scrollbar-color:#b59663 transparent}#tide #turn .qfloors button{flex:0 0 auto;scroll-snap-align:center;padding:.72em .85em;min-width:max-content}}

#tide #turn .qface.homeFace9{position:relative;display:block;overflow:hidden;background:#121622}
#tide #turn .qface.homeFace9 .sprite9,#tide #turn .qteam .qroster .qface.homeFace9 .sprite9{position:absolute;inset:0;display:block;width:100%;height:100%;image-rendering:auto;border:0;border-radius:0}
#tide #turn .qfig.foe .qbody>.sprite9{transform:scaleX(-1)}
#tide #turn .qfig.foe .qbody.mirror>.sprite9{transform:scaleX(-1);filter:grayscale(.5) hue-rotate(155deg)}
#tide #turn .qbig .qface.homeFace9{position:absolute;top:45%;width:85%;aspect-ratio:1;left:8%;height:auto}

#tide #turn .qfig.good .qbody[data-stance],#tide #turn .qfig.good.strike .qbody[data-stance]{animation:none;isolation:isolate;overflow:visible}
#tide #turn .qfig.fallen [data-stance]>.sprite9{animation:none}
#tide #turn .qfig.fallen [data-stance]::after,#tide #turn .qfig.fallen [data-stance]::before{display:none}
#tide #turn .victors9{display:flex;gap:.2em;justify-content:center;padding:1em 0 .2em}
#tide #turn .victors9>span{display:block;isolation:isolate;position:relative;width:min(12vw,4em);aspect-ratio:1}
#tide #turn .victors9>span img{object-fit:contain;width:100%;height:100%}
#tide #turn .still9{display:block;position:relative;width:100%;height:100%;overflow:hidden}
#tide #turn .still9 .standing9{position:absolute;display:block;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 24%;background:#11131b}
#tide #turn .still9 .standing9[hidden]{display:none}
#tide #turn .qbig .still9 .standing9{object-fit:cover;object-position:50% 20%}
#tide #turn .qdetail .still9{width:clamp(90px,30vw,13em);height:auto;aspect-ratio:2/3;flex-shrink:0;border:1px solid var(--thin);background:#15141c}
#tide #turn .qdetail .still9 .homeFace9{width:100%;height:auto;aspect-ratio:1;top:16%}
#tide #turn .qdetail{gap:1em}
#tide #turn .qfx .flair9{z-index:0}
#tide #turn .qfx .qfloat,#tide #turn .qfx .qbreak,#tide #turn .qfx .qcut{z-index:1}
#tide #turn .qteam h3 button+button{margin-left:0}
#tide #turn .qteam h3 button.qselected{color:#16151b}
#tide #turn .showcase9{display:flex;align-items:center;gap:1.2em;text-align:left;margin:.4em 0 .75em}
#tide #turn .showcase9 h4{margin:.4em 0}
#tide #turn .showcase9 p{margin:.55em 0;line-height:1.6}
#tide #turn .showcase9 button,#tide #turn .test9 button,#tide #turn .reel9 button{border:1px solid var(--thin);padding:.47em .75em;font-size:.93em;background:#121926bf}
#tide #turn .showcase9 .voice9{display:block;font-size:12px;letter-spacing:0}
#tide #turn .preview9{flex:none;width:min(40%,17vh);aspect-ratio:2/3;border:1px solid var(--thin);overflow:hidden}
#tide #turn .preview9>.qface{display:block;width:100%;height:100%;position:relative;overflow:hidden}
#tide #turn .preview9.portraitSlot9{aspect-ratio:1;width:min(42%,20vh)}
#tide #turn .qdetail>.qface.guest9{aspect-ratio:1;display:block;overflow:hidden;position:relative;flex-shrink:0}
#tide #turn .preview9>.qface .crop9{inset:0}
#tide #turn .preview9>.qface .sprite9{height:96%;top:2%}
#tide #turn .still9 .qface.homeFace9{aspect-ratio:1;top:16%;height:auto}
#tide #turn .yard9{height:clamp(98px,16vh,165px);position:relative;overflow:hidden;border:1px solid var(--thin);background-size:cover;background-position:50% 65%;isolation:isolate}
#tide #turn .yard9>span,#tide #turn .yard9>img{position:absolute;display:block;bottom:14%;right:12%;height:62%;max-height:23vw;aspect-ratio:1;isolation:isolate;filter:drop-shadow(0 2px 1px #141017c0)}
#tide #turn .yard9>img{left:12%;right:auto;object-fit:contain;image-rendering:pixelated}
#tide #turn .yard9 canvas{z-index:2}
#tide #turn .test9{display:flex;gap:.23em;margin:.55em 0}
#tide #turn .test9 button{flex:1;padding:.48em 0;white-space:nowrap}
#tide #turn .reel9 button{display:flex;justify-content:space-between;align-items:center;gap:.7em;text-align:left;width:100%;margin:.38em 0}
#tide #turn .reel9 b{font-weight:500;color:var(--gold)}
#tide #turn .reel9 span{font-size:.9em;line-height:1.45;text-align:right}
#tide #turn .test9 button:active,#tide #turn .reel9 button:active{background:#7c5426}
#tide #turn .doll92{display:block;width:100%;height:100%;max-width:none;max-height:none;pointer-events:none;image-rendering:pixelated;object-fit:contain}
#tide #turn .flip92{transform:scaleX(-1)}
#tide #turn .coin92{display:block;width:2.65em;aspect-ratio:1;position:relative;overflow:hidden;border:1px solid #afbda2aa;background:linear-gradient(135deg,#243545,#346365);border-radius:3px;flex:none}
#tide #turn .coin92.enemy{background:linear-gradient(135deg,#502138,#a44837);border-color:#ffa992}
#tide #turn .coin92.out{opacity:.48}
#tide #turn .coin92 .doll92{position:absolute;width:227%;height:227%;left:-63%;top:-60%}
#tide #turn .coin92 .lord{width:112%;height:112%;left:-6%;top:0}
#tide #turn .coin92 .creature{top:-90%}
#tide #turn[data-mode=battle] .pool92{position:absolute;aspect-ratio:1;transform:translate(-50%,-65%);background:radial-gradient(ellipse, color-mix(in srgb,var(--glint) 47%,transparent),transparent 67%);mix-blend-mode:screen;animation:light92 var(--life) ease-out both}
#tide #turn[data-mode=battle] .pool92:after{content:'';position:absolute;inset:54% 12% 27%;border-radius:50%;border:3px solid var(--glint);box-shadow:0 0 21px var(--glint),inset 0 0 24px var(--glint)}
@keyframes light92{0%,100%{opacity:0}35%,69%{opacity:1}}
#tide #turn[data-mode=battle] .intro92{position:absolute;inset:0;background:linear-gradient(180deg,#03081655,transparent 56%,#050b18d9 78%,#090c17);animation:light92 calc(1.56s * var(--rate)) both;display:flex;flex-direction:column;align-items:center;justify-content:end;padding:0 5% 4vh;text-shadow:0 2px 8px #030618}
#tide #turn[data-mode=battle] .intro92 b{color:white;font:900 clamp(25px,4.25vw,76px)/1.4 var(--serif);text-align:center;text-shadow:0 0 24px var(--glint)}
#tide #turn[data-mode=battle] .intro92 small{font-weight:600;letter-spacing:.36em;color:var(--glint)}
#tide #turn[data-mode=battle] .intro92 span{font:500 1.28em var(--serif);color:#fff2cd}
#tide #turn .zones92{display:flex;gap:.5em;align-items:center}
#tide #turn .zones92 button{border-bottom:2px solid #fae1a452;background:#121f2fea;padding:.64em 1em;color:#ffe6b6}
#tide #turn .zones92 .qselected{background:#f5d8a5;color:#242639}
#tide #turn .qgate .lead92{width:100%;height:61%;min-height:0;display:grid;place-items:center}
#tide #turn .qgate .lead92 .doll92{width:100%;height:100%;min-height:0;object-fit:contain}
#tide #turn .qchosen .doll92{transform:scale(1.25);transform-origin:center bottom}
#tide #turn .yard9>.dummy92{position:absolute;left:8%;bottom:7%;width:31%;height:80%}
#tide #turn .yard9 [data-stance]{height:92%;width:40%;bottom:6%;right:5%;animation:none!important}
#tide #turn .yard9 [data-stance]:before,#tide #turn .yard9 [data-stance]:after{display:none}
#tide #turn .preview9{aspect-ratio:1;background:radial-gradient(#366276,#14192d)}
#tide #turn .preview9 .doll92{transform:scale(1.3);transform-origin:50% 80%}
#tide #turn .victors9>span{position:relative}
#tide #turn .qwindow{overflow:auto}
#tide #turn .qroster .coin92{width:100%;height:auto}
#tide #turn .qteam .qroster{grid-auto-rows:max-content;grid-template-columns:repeat(5,minmax(0,1fr))}
#tide #turn .qteam .qroster button{width:100%;height:auto;overflow:hidden;min-height:0}
#tide #turn .qteam .qroster button .coin92{width:100%;height:100%;inset:0;position:absolute}
#tide #turn .qteam .qroster button .coin92 .doll92{height:179%;width:205%;left:-52%;top:-49%}
#tide #turn .qteam .qroster button>span+span{font-size:max(.75em,10px)}
#tide #turn .qdetail>.doll92{width:30%;height:auto}
#tide #turn .qwindow h4{margin-top:.8em}
#tide #turn .lead92 .lord{transform-origin:50% 78%}
@media(max-width:540px){#tide #turn .qgallery{overflow:auto}#tide #turn .qgate{min-height:24em}#tide #turn .qgate .lead92{height:15em}#tide #turn .qgallery .qteam{flex-shrink:0}#tide #turn .qteam .qroster{min-height:18em}}
#tide #turn[data-mode=battle]{--br:#f3ddb4;--hi:#fff4c7;--ice:#e0f6ff;--faint:#d4d9d4a1;--black:#060b16eb;--rim:#e7d6b87a;--panel:linear-gradient(107deg,#0d1621e8,#080d17d9 75%,#12141cba);font:600 clamp(11px,min(1.25vw,2.12vh),23px)/1.25 var(--serif);color:#fdf9f2;text-shadow:0 2px 3px #000;letter-spacing:.055em}
#tide #turn[data-mode=battle] button{text-shadow:inherit;background:none}
#tide #turn[data-mode=battle] .stage93,#tide #turn[data-mode=battle] .plane93,#tide #turn[data-mode=battle] .lighting92,#tide #turn[data-mode=battle] .haze93,#tide #turn[data-mode=battle] .tint93{position:absolute;inset:0;pointer-events:none}
#tide #turn[data-mode=battle] .stage93{background:var(--land) center/cover;overflow:hidden;isolation:isolate}
#tide #turn[data-mode=battle] .plane93{transform-origin:0 0;background-image:var(--land);background-size:100% 100%;background-position:center;will-change:transform}
#tide #turn[data-mode=battle] .floor93{clip-path:inset(calc(var(--seam93) - 1%) 0 0);filter:brightness(.87) saturate(.86)}
#tide #turn[data-mode=battle] .far93{filter:blur(max(1.2px,.3vh)) brightness(.78) saturate(.88);clip-path:inset(0 0 calc(98% - var(--seam93)))}
#tide #turn[data-mode=battle] .haze93{background:radial-gradient(ellipse 55% 18% at 44% var(--seam93),#86eee344,transparent 85%),linear-gradient(119deg,transparent 46%,#fff6da13 52%,transparent 57%);mix-blend-mode:screen}
#tide #turn[data-mode=battle][data-land=snow] .haze93{background:linear-gradient(#08173926,#68ceea40 55%,#0a1f563d);mix-blend-mode:normal}
#tide #turn[data-mode=battle][data-land=stars] .haze93{background:radial-gradient(ellipse at 45% 70%,#dd94ff28,#29065e55);mix-blend-mode:normal}
#tide #turn[data-mode=battle] .lighting92{background:linear-gradient(#080b17b3,transparent 25%,transparent 74%,#080a1a8f),radial-gradient(ellipse at 46% 47%,transparent 37%,#01071235 68%,#04040ea8 97%)}
#tide #turn[data-mode=battle] .tint93{z-index:2;background:linear-gradient(0deg,#05091580,transparent 15%);box-shadow:inset 0 0 6vw #03041399}
#tide #turn[data-mode=battle] .qair{z-index:2;opacity:.76}
#tide #turn[data-mode=battle] .qair i:nth-child(3n){filter:blur(.17em);width:.4em;height:.4em}
#tide #turn[data-mode=battle] .qair i:nth-child(5n){background:#ccffff;box-shadow:0 0 .68em #33f9ef}
#tide #turn[data-mode=battle] .qair.snow i{animation-name:snow93}
@keyframes snow93{to{transform:translate(-10vw,35vh);opacity:0}}
#tide #turn[data-mode=battle] .qstage{inset:0;z-index:1}
#tide #turn[data-mode=battle] .qstage button.qfig{aspect-ratio:1;margin:0;padding:0;width:var(--unit93);height:var(--unit93);transform:translate(-50%,-93%);transition:opacity .28s,filter .23s;filter:none;pointer-events:auto}
#tide #turn[data-mode=battle] .qstage .qfig .qbody{width:100%;height:100%;display:block;position:relative;transform:none!important;animation:none!important;filter:drop-shadow(1px 2px 1px #08071d80) drop-shadow(-1px -1px 0 #e6ffff4f)!important}
#tide #turn[data-mode=battle] .qstage .qfig .qbody:before,#tide #turn[data-mode=battle] .qstage .qfig .qbody:after{display:none!important}
#tide #turn[data-mode=battle] .qstage .qfig .mirror{filter:hue-rotate(145deg)!important}
#tide #turn[data-mode=battle] .qstage .qfig.fallen{opacity:.18;pointer-events:none;filter:grayscale(1)}
#tide #turn[data-mode=battle] .qstage .qfig.broken{filter:saturate(.2)}
#tide #turn[data-mode=battle] .ground92{display:block;position:absolute;inset:83% 18% -1%;background:radial-gradient(ellipse,#050518f0 0%,#0a0516b0 30%,transparent 70%);border-radius:50%;transform:rotate(-4deg)}
#tide #turn[data-mode=battle] .large .ground92{inset:84% 5% 0%;opacity:.88}
#tide #turn[data-mode=battle] .good.now .ground92{box-shadow:inset 0 0 10px #ffffc1,0 0 16px #ffe0809e;background:radial-gradient(ellipse,#180f30ba,#ffcf62b3 65%,transparent);border:1px solid #fffdd9;transform:none}
#tide #turn[data-mode=battle] .good.now .ground92:after{content:'';position:absolute;inset:-29% -9%;border-radius:50%;border:1px solid #ffebaeb5}
#tide #turn[data-mode=battle] .good.charged .ground92{box-shadow:inset 0 0 16px #ffe9b8,0 -1em 2em #ff5208;background:#ff78347d}
#tide #turn[data-mode=battle] .good.now:before,#tide #turn[data-mode=battle] .foe.chosenQ:not(.large):before{content:'';position:absolute;top:2%;left:45%;width:10%;aspect-ratio:1.15;background:#ffedaa;clip-path:polygon(0 0,50% 27%,100% 0,50% 100%);filter:drop-shadow(0 0 4px black);animation:bob93 1.4s ease-in-out infinite alternate}
#tide #turn[data-mode=battle] .foe.chosenQ:not(.large):before{background:#ff8776;top:10%}
@keyframes bob93{to{translate:0 .45em}}
#tide #turn[data-mode=battle] .state92{position:absolute;top:8%;left:50%;transform:translate(-50%,-40%);font-size:.82em;background:#101627c9;color:var(--hi);pointer-events:none}
#tide #turn[data-mode=battle] .state92:not(:empty){padding:.15em .4em}
#tide #turn[data-mode=battle] .weak93{position:absolute;top:93%;left:50%;display:flex;align-items:center;gap:.2em;transform:translateX(-50%);font-size:.86em}
#tide #turn[data-mode=battle] .weak93 em{position:absolute;bottom:-.17em;left:12%;right:0;height:3px;background:linear-gradient(90deg,#ff958a var(--amt),#160b22 var(--amt))}
#tide #turn[data-mode=battle] .hud92,#tide #turn[data-mode=battle] .deck92{display:contents}
#tide #turn[data-mode=battle] .timeline92,#tide #turn[data-mode=battle] .tools92,#tide #turn[data-mode=battle] .place92,#tide #turn[data-mode=battle] .target92,#tide #turn[data-mode=battle] .console92,#tide #turn[data-mode=battle] .party92,#tide #turn[data-mode=battle] .footer92{position:absolute;z-index:3}
#tide #turn[data-mode=battle] .timeline92,#tide #turn[data-mode=battle] .line93,#tide #turn[data-mode=battle] .tools92,#tide #turn[data-mode=battle] .meter93,#tide #turn[data-mode=battle] .identity93,#tide #turn[data-mode=battle] .member92,#tide #turn[data-mode=battle] .pips93,#tide #turn[data-mode=battle] .enemy93,#tide #turn[data-mode=battle] .enemyLine93,#tide #turn[data-mode=battle] .slots93,#tide #turn[data-mode=battle] .footer92,#tide #turn[data-mode=battle] .bar92,#tide #turn[data-mode=battle] .cast92,#tide #turn[data-mode=battle] button{display:flex;align-items:center}
#tide #turn[data-mode=battle] .timeline92{top:3%;left:2.5%;width:73%;height:8%;gap:2.1em;pointer-events:none}
#tide #turn[data-mode=battle] .timeline92:before{content:'';position:absolute;inset:51% 0 auto 2%;background:linear-gradient(90deg,transparent,#ffefcaab 12%,#c1d3eca6 75%,transparent);height:1px;box-shadow:0 3px 0 #b7e8ff38;z-index:-1}
#tide #turn[data-mode=battle] .cycle93{display:grid;text-align:center;align-content:center;letter-spacing:.16em;font-size:.8em;color:var(--hi);padding:.15em .44em;background:#0d101985;line-height:1}
#tide #turn[data-mode=battle] .cycle93 b{font:italic bold 2.2em/1.1 Georgia;color:white;letter-spacing:0}
#tide #turn[data-mode=battle] .cycle93 em{font-style:normal}
#tide #turn[data-mode=battle] .line93{gap:.41em;position:relative}
#tide #turn[data-mode=battle] .line93 .coin92{border-radius:0;transform:rotate(45deg);width:min(3.29vw,5.4vh);height:auto;box-shadow:0 1px 0 #fff2ce70,0 3px .5em #010614;outline:1px solid #aaa693;outline-offset:2px;border:1px solid #b4bfc9;background:linear-gradient(110deg,#253448,#093252 56%,#53bac0)}
#tide #turn[data-mode=battle] .line93 .coin92.enemy{background:linear-gradient(105deg,#251727,#651b23 60%,#e53d39);border-color:#ffb790}
#tide #turn[data-mode=battle] .line93 .coin92 .doll92{top:-19%;left:-36%;width:182%;height:182%;transform:rotate(-45deg)}
#tide #turn[data-mode=battle] .line93 .coin92 .flip92{transform:rotate(-45deg) scaleX(-1)}
#tide #turn[data-mode=battle] .line93 .coin92 .creature{top:-31%;left:-26%;width:145%;height:145%}
#tide #turn[data-mode=battle] .line93 .coin92 .lord{top:-10%;left:-13%;width:130%;height:130%}
#tide #turn[data-mode=battle] .line93:not(.future93) .coin92:first-child{z-index:2;outline:1px solid #fff1bd;outline-offset:4px;transform:rotate(45deg) scale(1.26);margin-right:1em;box-shadow:0 0 1.3em #f8b955;border-color:#fff5bb}
#tide #turn[data-mode=battle] .future93{margin-left:auto;margin-right:2em;opacity:.84}
#tide #turn[data-mode=battle] .future93 small{position:absolute;right:calc(100% + 1.8em);bottom:52%;font-size:.84em;white-space:nowrap;color:#fff1d3;padding:.1em .5em}
#tide #turn[data-mode=battle] .future93 .coin92{width:min(2.8vw,4.6vh)}
#tide #turn[data-mode=battle] .place92{left:2.7%;top:13.5%;color:#f6ead5}
#tide #turn[data-mode=battle] .where93{letter-spacing:.15em;padding:.4em .7em .4em 0;background:linear-gradient(90deg,#070f2077,transparent);font-size:1.02em}
#tide #turn[data-mode=battle] .where93 i{width:.62em;height:.62em;transform:rotate(45deg);background:#f3d195;border:1px solid #fffcdf;box-shadow:0 0 .5em #ff9900;margin-right:.22em}
#tide #turn[data-mode=battle] .tools92{bottom:2.8%;left:2.8%;gap:1.14em}
#tide #turn[data-mode=battle] .tools92 button,#tide #turn[data-mode=battle] .footer92 button{color:#f6eee1;min-height:2.2em;justify-content:center;padding:.2em .13em;gap:.3em}
#tide #turn[data-mode=battle] .tools92 .on,#tide #turn[data-mode=battle] button:hover{color:var(--hi)}
#tide #turn[data-mode=battle] .tools92 svg,#tide #turn[data-mode=battle] .footer92 svg{width:1.28em;height:1.28em}
#tide #turn[data-mode=battle] .footer92{bottom:2.8%;left:28%;width:45%;gap:1em;font-size:.9em}
#tide #turn[data-mode=battle] .footer92 span{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;flex:1;color:#d5dce0;opacity:.95}
#tide #turn[data-mode=battle] .footer92 button{flex:none}
#tide #turn[data-mode=battle] .party92{right:2.4%;top:3.1%;width:18.55%;display:grid;gap:.32em}
#tide #turn[data-mode=battle] .member92{padding:.27em .64em .37em .24em;position:relative;gap:.1em;min-width:0;width:100%;border-right:2px solid #f2e8d598;background:linear-gradient(95deg,transparent,#080b18d4 30%,#0b101bbb);color:#fcfff5}
#tide #turn[data-mode=battle] .member92.active{border-right-color:#ffe5a1;background:linear-gradient(95deg,transparent,#805325be 35%,#342119db);box-shadow:1px 0 #ffce88}
#tide #turn[data-mode=battle] .member92.active:after{content:'';position:absolute;right:-.28em;top:42%;width:.45em;aspect-ratio:1;transform:rotate(45deg);background:#fff1b2;box-shadow:0 0 8px 3px #ffa557}
#tide #turn[data-mode=battle] .member92.down{opacity:.5;filter:grayscale(1)}
#tide #turn[data-mode=battle] .member92 .coin92{width:24%;border:0;background:none}
#tide #turn .coin92 .hero{width:252%;height:252%;top:-45%;left:-75%}
#tide #turn[data-mode=battle] .member92 .coin92 .hero{top:-42%;filter:drop-shadow(0 2px 2px #07071b)}
#tide #turn[data-mode=battle] .sheet93{flex:1;min-width:0;text-align:left}
#tide #turn[data-mode=battle] .identity93{justify-content:space-between;gap:.14em;line-height:1.05}
#tide #turn[data-mode=battle] .identity93 strong{overflow:hidden;text-overflow:ellipsis;line-height:1.3;font-size:1.04em}
#tide #turn[data-mode=battle] .pips93{color:var(--br);letter-spacing:0;font:600 .68em Georgia;gap:.44em}
#tide #turn[data-mode=battle] .pips93 i,#tide #turn[data-mode=battle] .bar92 i{display:inline-block;width:.62em;height:.62em;transform:rotate(45deg);background:#293446;border:1px solid #a5a6a8}
#tide #turn[data-mode=battle] i.full{background:#fa724b;box-shadow:0 0 .52em #ff4224;border:1px solid #ffcb83}
#tide #turn[data-mode=battle] i.use{background:white;border-color:#ff9a61;box-shadow:0 0 8px 2px #ff5931}
#tide #turn[data-mode=battle] .meter93{position:relative;font:600 .98em/1.07 Georgia;padding:0 0 .21em;margin-top:.16em;letter-spacing:.025em}
#tide #turn[data-mode=battle] .meter93 span{font-size:.65em;margin-right:auto;color:#c9efeb}
#tide #turn[data-mode=battle] .meter93 b{font:inherit}
#tide #turn[data-mode=battle] .meter93 small{font:400 .81em Georgia;opacity:.85}
#tide #turn[data-mode=battle] .meter93 i,#tide #turn[data-mode=battle] .life93{position:absolute;bottom:0;left:0;width:100%;background:#070914;border-bottom:1px solid #a6bbce70;height:max(3px,.25em)}
#tide #turn[data-mode=battle] .meter93 i:before,#tide #turn[data-mode=battle] .life93 i{content:'';display:block;height:100%;width:var(--amt);background:linear-gradient(90deg,#4eac8b,#d8ffbb);box-shadow:0 0 5px #a4fad564;transition:width .2s}
#tide #turn[data-mode=battle] .meter93+.meter93 i:before{background:linear-gradient(90deg,#4c7ba3,#97eaff)}
#tide #turn[data-mode=battle][data-size="5"] .member92,#tide #turn[data-mode=battle][data-size="6"] .member92{font-size:.77em}
#tide #turn[data-mode=battle] .target92{left:5.8%;bottom:10.9%;width:33%;padding:.55em 1.1em .7em;max-width:36em;background:linear-gradient(94deg,#080f20ae,#080d18e6 30%,#111321ad 85%,transparent);border-left:1px solid var(--rim)}
#tide #turn[data-mode=battle] .enemy93{gap:.75em;white-space:nowrap}
#tide #turn[data-mode=battle] .enemy93 b{overflow:hidden;text-overflow:ellipsis;font-size:1.21em;letter-spacing:.11em}
#tide #turn[data-mode=battle] .enemy93>small{color:var(--br);font:italic 1em Georgia}
#tide #turn[data-mode=battle] .enemy93>span{margin-left:auto;font:600 1.05em Georgia}
#tide #turn[data-mode=battle] .enemy93 button{color:var(--br);font-size:.9em}
#tide #turn[data-mode=battle] .enemy93 small{opacity:.83}
#tide #turn[data-mode=battle] .life93{position:relative;height:.35em;background:#190d1b;margin:.36em 0 .55em;box-shadow:0 0 0 1px #cfb6a561}
#tide #turn[data-mode=battle] .life93 i{background:linear-gradient(90deg,#923636,#fa886c);box-shadow:0 0 .58em #f75a4666}
#tide #turn[data-mode=battle] .enemyLine93{gap:.38em;white-space:nowrap}
#tide #turn[data-mode=battle] .shield93{display:grid;place-items:center;position:relative;width:1.9em;height:2.1em;flex:none;clip-path:polygon(0 9%,26% 10%,50% 0,75% 10%,100% 9%,91% 56%,75% 81%,50% 100%,23% 80%,8% 55%);background:linear-gradient(107deg,#78abe1,#fff 50%,#76a2cc)}
#tide #turn[data-mode=battle] .shield93 b{font:700 1.18em Georgia;clip-path:inherit;display:grid;place-items:center;background:linear-gradient(107deg,#679df4,#163570 48%,#13296e 52%,#31539a);width:85%;height:83%;padding-bottom:.18em}
#tide #turn[data-mode=battle] .lost b{background:#8b2237}
#tide #turn[data-mode=battle] .slots93{gap:.15em}
#tide #turn[data-mode=battle] .slots93 i{display:grid;place-items:center;border:1px solid #cdd6e28a;width:1.66em;height:1.66em;background:#0b1120e8;font-style:normal}
#tide #turn[data-mode=battle] .slots93 i.match{border-color:#ffdd9e;box-shadow:inset 0 0 7px #ffb43096}
#tide #turn[data-mode=battle] .slots93 svg{width:1.1em;height:1.1em}
#tide #turn[data-mode=battle] .intent93{display:block;text-overflow:ellipsis;overflow:hidden;margin-left:auto;min-width:0;font-size:.84em;letter-spacing:0}
#tide #turn[data-mode=battle] .intent93 span{color:#ffb496;margin-right:.48em}
#tide #turn[data-mode=battle] .console92{right:2.4%;bottom:3%;width:20.1%;letter-spacing:.055em}
#tide #turn[data-mode=battle] .orders92{border:1px solid #eee5d5a8;box-shadow:0 0 0 2px #02081899,0 0 0 3px #d8d5cb66,0 .5em 1.5em #070c18a8;background:var(--panel);position:relative;text-align:left;padding:.2em}
#tide #turn[data-mode=battle] .orders92:after,#tide #turn[data-mode=battle] .orders92:before{content:'';position:absolute;width:.54em;height:.54em;border:1px solid var(--br);background:#263347;transform:rotate(45deg);right:-.35em;top:-.35em}
#tide #turn[data-mode=battle] .orders92:after{top:auto;right:auto;left:-.35em;bottom:-.35em}
#tide #turn[data-mode=battle] .bar92{position:absolute;bottom:calc(100% + .47em);left:0;right:0;gap:.44em;min-height:2.4em;padding:0 .38em;background:linear-gradient(100deg,#152437d9,#091326e8);border-block:1px solid #cdc6a699}
#tide #turn[data-mode=battle] .bar92>b{font-size:.91em;max-width:30%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#tide #turn[data-mode=battle] .bar92>div{flex:1}
#tide #turn[data-mode=battle] .bar92 strong{font-size:.78em;color:var(--hi)}
#tide #turn[data-mode=battle] .bar92 button{font-size:.8em;color:var(--br);height:2.7em;padding:0 .2em}
#tide #turn[data-mode=battle] .bar92 button:not(:first-of-type){font-size:1.05em;font-family:Georgia;justify-content:center;min-width:1.42em;height:2em}
#tide #turn[data-mode=battle] .bar92 i{width:.49em;height:.49em;flex:none}
#tide #turn[data-mode=battle] .list92{max-height:33.8vh;overflow:auto;scrollbar-width:thin}
#tide #turn[data-mode=battle] .list92 .qaction{position:relative;height:clamp(21px,5.53vh,3.1em);display:flex;padding:0 .62em;gap:.6em;line-height:1.1;border-bottom:1px solid #e2ecfd34;color:#f0f1eb;text-align:left}
#tide #turn[data-mode=battle] .list92 .qaction svg{width:1.05em;height:1.05em;flex:none;color:var(--br)}
#tide #turn[data-mode=battle] .list92 strong{font-size:1em;letter-spacing:.065em}
#tide #turn[data-mode=battle] .list92 .qaction small{color:#dce6f4;font:500 .78em Georgia}
#tide #turn[data-mode=battle] .list92 .qaction.ult,#tide #turn[data-mode=battle] .list92 .qaction.ult *{color:#ffd587}
#tide #turn[data-mode=battle] .list92 .qaction:is(.prime,:hover,:focus-visible){color:#fff;box-shadow:inset 0 0 0 1px #fdf9da,inset 0 0 .72em #a3d5ff93;background:linear-gradient(90deg,#335483,#384a67c4,#121a36)}
#tide #turn[data-mode=battle] .list92 .qaction:is(.prime,:hover,:focus-visible) small{color:white}
#tide #turn[data-mode=battle] .qnote{position:absolute;right:calc(100% + 1.4em);bottom:1.86em;background:linear-gradient(90deg,#0a1020e0 56%,#0a1020a8);width:29vw;height:auto;min-height:2em;display:block;text-align:left;color:#f5efdc;font-size:.9em;padding:.64em 1.1em;border:0;border-left:2px solid #97bfe6;line-height:1.5;white-space:normal;overflow-wrap:anywhere}
#tide #turn[data-mode=battle] .active92,#tide #turn[data-mode=battle] .cast92 .coin92{display:none}
#tide #turn[data-mode=battle] .cast92{justify-content:end;gap:.35em;font-size:1em;white-space:normal;text-align:right}
#tide #turn[data-mode=battle] .cast92 b{flex:none;color:var(--br)}
#tide #turn[data-mode=battle] .qfloat[data-hit]{font-size:1.4em}
#tide #turn[data-mode=battle] .qfloat{font-family:Georgia,var(--serif);font-size:1.95em;filter:drop-shadow(0 0 .18em #532633)}
#tide #turn[data-mode=battle] .party92,#tide #turn[data-mode=battle] .target92{@media(prefers-reduced-motion:no-preference){transition:opacity .23s}}
#tide #turn[data-mode=battle][data-phase93=play] .target92{opacity:.55}
#tide #turn[data-mode=battle][data-phase93=play] .state92,#tide #turn[data-mode=battle] .focus93 .weak93{opacity:.1}
#tide #turn[data-mode=battle] .gate93{display:grid;gap:.6em;margin-top:1.15em}
#tide #turn[data-mode=battle] .gate93 button{justify-content:space-between;padding:.86em;border:1px solid var(--rim);background:#273344}
#tide #turn[data-mode=battle] .gate93 button span{color:var(--br);font-size:.87em}
#tide #turn[data-mode=battle] .gate93 button:hover{background:#465772}
#tide #turn[data-mode=battle] .intro92{background:linear-gradient(transparent 58%,#08071564 73%,#080715ee);bottom:0;padding-bottom:5vh}
#tide #turn[data-mode=battle] .intro92 b{font-size:clamp(26px,3.25vw,72px);letter-spacing:.21em}
#tide #turn[data-mode=battle] .intro92 small{letter-spacing:.16em}
#tide #turn[data-mode=battle] .intro92 span{font-size:1em}
#tide #turn[data-mode=battle] .plane93.far93{clip-path:none;filter:blur(max(1px,.19vh)) brightness(.83) saturate(.81)}
#tide #turn[data-mode=battle] .floor93{clip-path:none;mask-image:linear-gradient(transparent calc(var(--seam93) - 6%),black calc(var(--seam93) + 6%));-webkit-mask-image:linear-gradient(transparent calc(var(--seam93) - 6%),black calc(var(--seam93) + 6%))}
#tide #turn[data-mode=battle] .qstage .qfig .qbody{filter:drop-shadow(1px 2px 1px #08071d80) drop-shadow(-1px -1px 0 #e6ffff36) saturate(.91) brightness(.98)!important}
#tide #turn[data-mode=battle] .qstage .qfig.large .qbody{filter:drop-shadow(1px 3px 1px #05081c9f) drop-shadow(0 0 .42em #a2edff3a) contrast(1.14)!important}
#tide #turn[data-mode=battle] .qstage .qfig.large .doll92{image-rendering:pixelated}
#tide #turn[data-mode=battle] .qstage .qfig.good:not(.now) .doll92{filter:brightness(.92) saturate(.91)}
#tide #turn[data-mode=battle] .qstage .qfig.good .qbody{filter:drop-shadow(.12em .18em 1px #09081a75) saturate(.89)!important}
#tide #turn[data-mode=battle][data-multi=yes] .target92{left:2.5%;top:21%;bottom:auto;width:35%;font-size:.9em}
#tide #turn[data-mode=battle][data-multi=yes] .target92 .shield93,#tide #turn[data-mode=battle][data-multi=yes] .target92 .slots93{display:none}
#tide #turn[data-mode=battle][data-multi=yes] .intent93{margin:0}
#tide #turn[data-mode=battle] .party92{width:18.5%}
#tide #turn[data-mode=battle] .member92 .coin92{width:min(24%,6.4vh)}
#tide #turn[data-mode=battle] .qnote{max-height:12vh;overflow-y:auto;padding:.55em .9em;bottom:2.5em}
#tide #turn[data-mode=battle] .qstage.focus93 button.qfig{transition:none}
#tide #turn[data-mode=battle] .timeline92{max-width:72%}
#tide #turn[data-mode=battle] .line93 .coin92{width:min(3.2vw,5.18vh)}
#tide #turn[data-mode=battle] .future93 .coin92{width:min(2.8vw,4.52vh)}
#tide #turn[data-mode=battle][data-size="6"] .party92,#tide #turn[data-mode=battle][data-size="5"] .party92{gap:.17em}
#tide #turn[data-mode=battle][data-size="6"] .member92,#tide #turn[data-mode=battle][data-size="5"] .member92{padding-block:.13em}
#tide #turn[data-mode=battle] .coin92 .hero{object-fit:contain}
#tide #turn[data-mode=battle] .timeline92 .coin92 .hero{top:-8%;left:-38%;width:179%;height:179%}
#tide #turn[data-mode=battle] .timeline92 .coin92 .lord{top:-1%;left:-14%;width:140%;height:140%}
#tide #turn[data-mode=battle] .tools92{width:23%;justify-content:space-between;gap:.18em}
#tide #turn[data-mode=battle] .meter93 small{font-size:.88em}
#tide #turn .qteam .qroster button .coin92 .hero{width:220%;height:220%;top:-30%;left:-60%}
#tide #turn .preview9 .doll92{transform:scale(1.09)}
#tide #turn .zones92 button{padding:.61em .75em}
@media(max-height:620px) and (min-aspect-ratio:11/10){
 #tide #turn[data-mode=battle] .member92{font-size:clamp(9px,2.25vh,12px);padding-block:.21em}
 #tide #turn[data-mode=battle] .meter93{line-height:.98;margin-top:.05em}
 #tide #turn[data-mode=battle] .meter93 i{height:2px;border:0}
 #tide #turn[data-mode=battle][data-size="6"] .member92,#tide #turn[data-mode=battle][data-size="5"] .member92{font-size:clamp(8px,1.88vh,11px);padding-block:.06em}
 #tide #turn[data-mode=battle][data-size="6"] .member92 .coin92,#tide #turn[data-mode=battle][data-size="5"] .member92 .coin92{width:5.2vh}
 #tide #turn[data-mode=battle] .identity93 strong{line-height:1.14}
 #tide #turn[data-mode=battle] .party92{gap:.16em;top:2%}
 #tide #turn[data-mode=battle] .bar92{gap:.3em;font-size:.95em}
 #tide #turn[data-mode=battle] .bar92 button{height:2.35em}
 #tide #turn[data-mode=battle] .list92 .qaction{height:5.55vh;padding:0 .32em;gap:.35em}
 #tide #turn[data-mode=battle] .target92{padding:.24em .63em;bottom:9.5%;font-size:.88em}
 #tide #turn[data-mode=battle] .target92 .life93{margin:.22em 0}
 #tide #turn[data-mode=battle] .enemy93 b{font-size:1.12em}
 #tide #turn[data-mode=battle] .timeline92{gap:1.65em;top:3.4%}
 #tide #turn[data-mode=battle] .where93{font-size:.92em}
 #tide #turn[data-mode=battle] .tools92,#tide #turn[data-mode=battle] .footer92{bottom:1%}
 #tide #turn[data-mode=battle] .qnote{bottom:1.5em}
 #tide #turn[data-mode=battle] .cycle93{font-size:.74em}
}
@media(max-aspect-ratio:11/10){
 #tide #turn .qtop{flex-wrap:wrap;gap:.45em}
 #tide #turn .zones92{order:3;width:100%;gap:.16em}
 #tide #turn .zones92 button{flex:auto;padding:.7em .15em;font-size:.81em}
 #tide #turn[data-mode=battle]{font-size:clamp(11px,min(3.2vw,1.65vh),17px);--split93:62%;background:radial-gradient(ellipse at 46% 48%,#213d53,#0c1323 58%,#040b15)}
 #tide #turn[data-mode=battle] .stage93{bottom:calc(100% - var(--split93));mask-image:linear-gradient(black 87%,transparent);-webkit-mask-image:linear-gradient(black 87%,transparent)}
 #tide #turn[data-mode=battle] .plane93{background-size:auto 100%;background-position:center}
 #tide #turn[data-mode=battle] .qair{bottom:42%;overflow:hidden}
 #tide #turn[data-mode=battle] .timeline92{left:3.3%;width:92%;max-width:none;top:1.4%;height:5.5%;gap:1.7em}
 #tide #turn[data-mode=battle] .cycle93{font-size:.72em}
 #tide #turn[data-mode=battle] .line93 .coin92{width:min(6vw,4vh)}
 #tide #turn[data-mode=battle] .line93{gap:.31em}
 #tide #turn[data-mode=battle] .line93:not(.future93) .coin92:first-child{margin-right:.53em;outline-offset:2px}
 #tide #turn[data-mode=battle] .future93{margin-right:.5em}
 #tide #turn[data-mode=battle] .future93 .coin92{width:4.5vw}
 #tide #turn[data-mode=battle] .future93 .coin92:nth-child(n+5),#tide #turn[data-mode=battle] .line93:not(.future93) .coin92:nth-child(n+7){display:none}
 #tide #turn[data-mode=battle] .future93 small{right:auto;left:0;bottom:132%;font-size:.7em}
 #tide #turn[data-mode=battle] .place92{top:8.6%;left:3%}
 #tide #turn[data-mode=battle] .tools92{top:8.2%;bottom:auto;right:3.7%;left:auto;width:58%;padding:0 .5em;background:linear-gradient(90deg,transparent,#030d21a1)}
 #tide #turn[data-mode=battle] .tools92 button{height:2.6em;min-width:2.4em}
 #tide #turn[data-mode=battle] .footer92{bottom:max(.52vh,env(safe-area-inset-bottom));left:3.4%;width:93.2%;font-size:.96em}
 #tide #turn[data-mode=battle] .target92,#tide #turn[data-mode=battle][data-multi=yes] .target92{top:14%;left:3.5%;width:93%;max-width:none;bottom:auto;font-size:.95em;padding:.26em .73em}
 #tide #turn[data-mode=battle] .target92 .life93{margin:.11em 0 .21em}
 #tide #turn[data-mode=battle] .enemy93 b{font-size:1.12em}
 #tide #turn[data-mode=battle] .enemy93>span{font-size:.97em}
 #tide #turn[data-mode=battle] .intent93{font-size:.94em}
 #tide #turn[data-mode=battle] .weak93{font-size:.76em}
 #tide #turn[data-mode=battle] .qstage .qfig.foe.large .qbody{transform:scale(1.02)!important;transform-origin:bottom center}
 #tide #turn[data-mode=battle] .party92{top:60.6%;bottom:5.45%;width:40%;left:3%;grid-template-rows:repeat(4,minmax(0,1fr));gap:.58em}
 #tide #turn[data-mode=battle] .member92{font-size:.98em;gap:0;padding:.25em .45em .25em .04em}
 #tide #turn[data-mode=battle] .member92 .coin92{width:24%}
 #tide #turn[data-mode=battle] .pips93{gap:.3em;font-size:.63em}
 #tide #turn[data-mode=battle] .identity93 strong{font-size:1em}
 #tide #turn[data-mode=battle] .meter93{margin-top:.13em;line-height:1}
 #tide #turn[data-mode=battle][data-size="5"] .party92{grid-template-rows:repeat(5,minmax(0,1fr))}
 #tide #turn[data-mode=battle][data-size="6"] .party92{grid-template-rows:repeat(6,minmax(0,1fr))}
 #tide #turn[data-mode=battle][data-size="6"] .member92,#tide #turn[data-mode=battle][data-size="5"] .member92{font-size:min(2.7vw,1.31vh)}
 #tide #turn[data-mode=battle][data-size="6"] .meter93,#tide #turn[data-mode=battle][data-size="5"] .meter93{margin-top:.04em;line-height:.95}
 #tide #turn[data-mode=battle] .console92{width:49%;bottom:5.6%;right:3.4%}
 #tide #turn[data-mode=battle] .list92{max-height:28.4vh}
 #tide #turn[data-mode=battle] .list92 .qaction{height:4.62vh;gap:.4em;padding:0 .54em}
 #tide #turn[data-mode=battle] .list92 .qaction strong{font-size:1.08em;letter-spacing:.035em}
 #tide #turn[data-mode=battle] .bar92{gap:.4em;min-height:4.7vh}
 #tide #turn[data-mode=battle] .bar92 button{height:4.5vh;font-size:.9em}
 #tide #turn[data-mode=battle] .bar92 button:not(:first-of-type){height:4.5vh;font-size:1.24em}
 #tide #turn[data-mode=battle] .bar92 strong{font-size:.83em}
 #tide #turn[data-mode=battle] .bar92 i{width:.47em;height:.47em}
 #tide #turn[data-mode=battle] .qnote{position:absolute;right:-.4vw;bottom:calc(100% + 7.35vh);width:93vw;max-height:4.7vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.34;font-size:.97em;padding:.48em .72em}
 #tide #turn[data-mode=battle] .cast92{flex-direction:column;align-items:flex-end}
 #tide #turn[data-mode=battle] .qfloat{font-size:1.52em}
 #tide #turn[data-mode=battle] .qbreak{font-size:2.1em}
 #tide #turn[data-mode=battle] .intro92{padding-bottom:31vh}
 #tide #turn[data-mode=battle] .intro92 b{font-size:7vw}
 #tide #turn[data-mode=battle] .intro92 span{font-size:1.1em}
}
@media(max-aspect-ratio:11/10) and (min-aspect-ratio:3/5){
 #tide #turn[data-mode=battle] .stage93{top:4.5%}
 #tide #turn[data-mode=battle] .qstage button.qfig.foe.large .qbody{transform:scale(.83)!important}
}
@media(max-width:367px){#tide #turn[data-mode=battle] .list92 .qaction svg{display:none}#tide #turn[data-mode=battle] .bar92{gap:.19em}#tide #turn[data-mode=battle] .member92{font-size:.92em}}
@media(prefers-reduced-motion:reduce){#tide #turn[data-mode=battle] .qair,#tide #turn[data-mode=battle] .pool92{display:none}#tide #turn[data-mode=battle] .good.now:before{animation:none}}
#tide #turn[data-mode=battle][data-land=snow] .plane93{background-size:100% 124%;background-position:center bottom}
#tide #turn[data-mode=battle] .bar92{gap:.31em;white-space:nowrap}
#tide #turn[data-mode=battle] .bar92>b{max-width:32%;min-width:2.5em;flex:1}
#tide #turn[data-mode=battle] .bar92>div{flex:1;min-width:0}
#tide #turn[data-mode=battle] .bar92 strong{white-space:nowrap}
#tide #turn[data-mode=battle] .bar92 button{flex-shrink:0}
#tide #turn[data-mode=battle] .bar92 button:not(:first-of-type){background:#234164aa;border:1px solid #dae3ef69}
#tide #turn[data-mode=battle] .qstage .qfig.large.foe .qbody{filter:drop-shadow(1px 3px 1px #05081caf) contrast(1.15)!important}
@media(max-aspect-ratio:11/10){#tide #turn[data-mode=battle][data-land=snow] .plane93{background-size:auto 124%}
#tide #turn[data-mode=battle] .bar92>div{display:none}
#tide #turn[data-mode=battle] .bar92>b{min-width:2.45em;flex:1;max-width:none}
#tide #turn[data-mode=battle] .bar92 button:first-of-type{font-size:.8em}
#tide #turn[data-mode=battle] .bar92{padding:0 .2em;gap:.24em}
#tide #turn[data-mode=battle] .bar92 button:not(:first-of-type){min-width:1.4em}
#tide #turn[data-mode=battle] .bar92 strong{font-size:.75em}
#tide #turn[data-mode=battle] .bar92 i{width:.41em;height:.41em}
}

@media(min-aspect-ratio:1101/1000){
 #tide #turn[data-mode=battle] .bar92>div{display:none}
 #tide #turn[data-mode=battle] .bar92>b{max-width:none;flex:1;font-size:.83em}
 #tide #turn[data-mode=battle] .bar92{gap:.27em;padding:0 .28em}
 #tide #turn[data-mode=battle] .bar92>button:first-of-type{font-size:.75em;padding:0 .08em}
}
#tide #turn{--vr94:#debd84;--rim94:#ddc69050}
#tide #turn button{touch-action:manipulation}
#tide #turn .light94{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;mix-blend-mode:screen;max-width:none;max-height:none}
#tide #turn[data-mode=battle] .qstage button.qfig{overflow:visible;transition:none}
#tide #turn[data-mode=battle] .qstage .qfig .qbody{overflow:visible}
#tide #turn[data-mode=battle] .qstage .good.now:before,#tide #turn[data-mode=battle] .qstage .foe.chosenQ:not(.large):before{animation:none}
#tide #turn[data-mode=battle] .qstage .good.now .ground92{box-shadow:inset 0 0 7px #ffe3a9,0 0 8px #ffcd6b66}
#tide #turn[data-mode=battle] .qair{display:none}
#tide #turn[data-mode=battle] .banner94{position:absolute;top:15%;text-align:center;left:50%;transform:translateX(-50%);font-family:var(--serif);color:#ffeecd;width:max-content;max-width:95%;padding:.48em 3.3em;background:linear-gradient(90deg,transparent,#09101de5 17%,#09101de5 83%,transparent);text-shadow:0 1px 4px #000;animation:name94 calc(1.19s * var(--rate)) both}
#tide #turn[data-mode=battle] .banner94 b{display:block;color:var(--light);font-size:clamp(16px,2.1vw,32px);letter-spacing:.15em;line-height:1.5}
#tide #turn[data-mode=battle] .banner94 small{letter-spacing:.18em;font-size:.78em}
#tide #turn[data-mode=battle] .banner94 span{display:block;font-size:.94em;font-weight:400}
@keyframes name94{0%{opacity:0}14%,80%{opacity:1}100%{opacity:0}}
#tide #turn[data-mode=battle] .shard94{width:13px;height:15px;position:absolute;clip-path:polygon(0 0,100% 10%,50% 100%);background:linear-gradient(70deg,#eca34e,#fff8c2 52%,#ffc15d 53%)}
#tide #turn[data-mode=battle] .qfloat{font-size:1.65em;white-space:nowrap}
#tide #turn[data-mode=battle] .qfloat.combo94{font-size:1.46em;padding:.04em .3em;text-shadow:0 2px 3px black,1px 1px 2px black}
#tide #turn[data-mode=battle] .qaction small{font-variant-numeric:tabular-nums}
#tide #turn[data-mode=battle] .qaction .cut94{color:#ffde85;margin-right:.5em;letter-spacing:.03em}
#tide #turn[data-mode=battle] .qaction:focus-visible{outline:1px solid #ecd494;outline-offset:-2px}
#tide #turn[data-mode=battle] .qaction .ready94{color:#b6f2fb}
#tide #turn[data-mode=battle] .tools92 button[data-c=lens]{font-size:.9em}
#tide #turn[data-mode=battle] .state92{pointer-events:none}
#tide #turn .comp94,#tide #turn .comp94 *,#tide #turn .panel94,#tide #turn .panel94 *{box-sizing:border-box}
#tide #turn .comp94{position:absolute;inset:0;overflow:hidden;display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.12fr);grid-template-rows:auto minmax(0,1fr);gap:1em 2em;color:#faedd5;font:15px/1.45 var(--serif);padding:clamp(12px,2.3vw,42px) 4.2vw;background:radial-gradient(ellipse at 70% 40%,#263c51,transparent 65%),linear-gradient(120deg,#161923,#111522 70%,#122434)}
#tide #turn .cHead94,#tide #turn .search94,#tide #turn .who94,#tide #turn .moves94{display:flex;align-items:center;gap:.55em}
#tide #turn .cHead94{grid-column:1/-1;border-bottom:1px solid var(--rim94);padding-bottom:.76em;gap:1.25em}
#tide #turn .cHead94 h1,#tide #turn .who94 h2{font-size:clamp(22px,2.45vw,32px);letter-spacing:.1em;line-height:1.25;font-weight:600;margin:.05em 0;color:#fff1cd;text-align:left}
#tide #turn .count94{margin-left:auto;color:var(--vr94);font:italic 18px Georgia}
#tide #turn .comp94 small,#tide #turn .who94 small{font:12px/1.5 var(--serif);color:var(--vr94);letter-spacing:.1em;display:block}
#tide #turn .shelf94{display:grid;grid-template-rows:auto minmax(0,1fr);gap:.8em;min-width:0;min-height:0}
#tide #turn .list94,#tide #turn .reader94{overflow:auto;scrollbar-width:thin;scrollbar-color:#c39e62 #16212e;overscroll-behavior:contain;padding-right:6px}
#tide #turn .list94{display:grid;grid-auto-rows:max-content;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:9px;align-content:start}
#tide #turn .list94 button{display:flex;flex-direction:column;align-items:center;position:relative;background:radial-gradient(ellipse at 48% 65%,#3a495c,#181d2d 77%);border:1px solid #b79e7144;min-width:0;padding:0 0 .36em;overflow:hidden}
#tide #turn .list94 button:hover,#tide #turn .list94 .active94{border-color:#fbda8c;background:radial-gradient(ellipse at 48% 65%,#816240,#241f24 77%);box-shadow:inset 0 0 0 3px #fff2b21b}
#tide #turn .list94 button canvas{width:100%;aspect-ratio:1;height:auto;filter:drop-shadow(1px 2px 2px #070411)}
#tide #turn .list94 button b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;font:500 13px var(--serif);color:#ffeed2}
#tide #turn .search94 input,#tide #turn .search94 select,#tide #turn .cHead94 button,#tide #turn .moves94 button,#tide #turn .strip94 button,#tide #turn .qtop [data-c=codex]{background:#101723ab;border:1px solid var(--rim94);padding:.6em .9em;font:inherit;color:#fff0cf;min-width:0;border-radius:0}
#tide #turn .search94 input{width:58%;flex:1}
#tide #turn .search94 select{width:41%}
#tide #turn .search94 option{background:#172133}
#tide #turn .who94{justify-content:space-between;padding:.18em .16em .73em}
#tide #turn .who94>div:last-child{text-align:right}
#tide #turn .who94 b{font-size:1.12em;letter-spacing:.13em;color:var(--vr94)}
#tide #turn .panel94{width:100%;text-align:left;color:#fff2dc;font:500 clamp(13px,1.15vw,17px)/1.54 var(--serif)}
#tide #turn .yard9.yard94{position:relative;isolation:isolate;overflow:hidden;height:clamp(175px,34vh,456px);width:100%;background-position:center;background-size:cover;border:1px solid var(--rim94);pointer-events:none}
#tide #turn .yard94>.dummy92,#tide #turn .yard94>.demoActor94{position:absolute;aspect-ratio:1;display:block;height:auto;width:min(35%,22vh);bottom:15%;right:9%;max-height:none;isolation:isolate;filter:drop-shadow(1px 4px 3px #0b081989)}
#tide #turn .yard94>.dummy92{left:10%;right:auto;width:min(33%,21vh)}
#tide #turn .yard94>.dummy92[hidden]{display:none}
#tide #turn .yard94>.demoActor94:before,#tide #turn .yard94>.dummy92:before{content:'';display:block!important;position:absolute;inset:85% 15% -1%;background:radial-gradient(ellipse,#130c17e0,transparent 68%);animation:none;box-shadow:none;z-index:-1}
#tide #turn .yard94>.demoActor94:after{display:none}
#tide #turn .demoLabel94{position:absolute;bottom:0;left:0;right:0;color:#fff2c0;text-align:center;padding:.46em;z-index:4;background:linear-gradient(transparent,#030a17db);letter-spacing:.12em;text-shadow:0 2px 3px black}
#tide #turn .moves94{margin:.6em 0;gap:.32em}
#tide #turn .moves94 button{padding:.46em .15em;flex:1;font-size:.9em;text-align:center;white-space:nowrap}
#tide #turn .quote94{font-size:.96em;text-align:center;line-height:1.5;color:#f7dfb7;padding:.22em 0 .53em}
#tide #turn .strip94{display:grid;gap:.42em}
#tide #turn .strip94 button{display:grid;width:100%;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr) auto;align-items:center;gap:.5em;text-align:left;padding:.68em;background:linear-gradient(90deg,#182c41c2,#0c101caa)}
#tide #turn .strip94 button b{font-size:1em;font-weight:500}
#tide #turn .strip94 button span:nth-child(2){font-size:.84em;color:#dadcd8}
#tide #turn .strip94 button small{display:inline-block;font-size:.78em;margin-right:.54em;white-space:nowrap;color:#d8ba83;letter-spacing:.04em}
#tide #turn .strip94 button.ultimate94 b{color:#ffda87}
#tide #turn .panel94 button:hover,#tide #turn .panel94 .play94,#tide #turn .cHead94 button:hover{border-color:#f2cc84;color:white;background:#554336}
#tide #turn .guideText94{font-size:.92em;line-height:1.55;color:#dbc298;margin:.8em 0}
#tide #turn .window94{width:min(95%,43em);max-height:95%;padding:1.45em}
#tide #turn .window94>small,#tide #turn .window94>h2{display:none}
#tide #turn .window94 .who94{padding-right:2.5em}
#tide #turn .window94 .yard94{height:clamp(154px,29vh,360px)}
@media(max-width:740px),(max-aspect-ratio:9/10){
 #tide #turn .comp94{padding:12px 3vw max(10px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:7px;font-size:13px;overflow:auto}
 #tide #turn .cHead94{padding-bottom:.45em;gap:.64em}
 #tide #turn .cHead94 small{font-size:9px}
 #tide #turn .cHead94 button{padding:.5em}
 #tide #turn .count94{font-size:14px}
 #tide #turn .shelf94{display:block;flex:none}
 #tide #turn .search94 input,#tide #turn .search94 select{padding:.46em;font-size:14px}
 #tide #turn .list94{display:flex;flex-wrap:nowrap;gap:5px;padding:6px 0 4px;overflow-x:auto;scroll-snap-type:x proximity}
 #tide #turn .list94 button{flex:0 0 clamp(66px,17vw,88px);scroll-snap-align:start}
 #tide #turn .list94 button b{font-size:11px}
 #tide #turn .reader94{flex:none;padding:0;overflow:visible}
 #tide #turn .who94{padding-top:0}
 #tide #turn .who94 h2{font-size:21px}
 #tide #turn .yard9.yard94{height:clamp(156px,26vh,280px)}
 #tide #turn .strip94 button{padding:.56em .4em;grid-template-columns:1.16fr 1fr auto;gap:.23em}
 #tide #turn .strip94 button small{margin-right:.3em}
 #tide #turn .moves94 button{padding:.56em .2em}
 #tide #turn .qtop [data-c=codex]{font-size:12px}
}
@media(prefers-reduced-motion:reduce){#tide #turn[data-mode=battle] .banner94,#tide #turn[data-mode=battle] .qfloat,#tide #turn[data-mode=battle] .qbreak{animation:none!important}}


#tide #turn[data-mode=battle] .qfx .qfloat.grant94{font-size:clamp(12px,1.32vw,23px);letter-spacing:.02em;background:#081c2f75;padding:0 .22em}
#tide #turn[data-mode=battle] .qfx .qfloat.combo94{animation-name:chain94}
@keyframes chain94{0%{transform:translate(-50%,-75%);opacity:1}29%{transform:translate(-50%,-100%);opacity:1}73%{opacity:1}100%{transform:translate(-50%,-170%);opacity:0}}
@media(prefers-reduced-motion:reduce){#tide #turn[data-mode=battle] .qfloat,#tide #turn[data-mode=battle] .qbreak{transform:translate(-50%,-50%)}}

#tide .artbox.pageDoll94{position:absolute;inset:0;display:block;overflow:hidden;background:radial-gradient(ellipse,#33485d,#121827 85%)}
#tide .artbox.pageDoll94>span{display:block;position:absolute;inset:0 0 6%;background-position:center;background-repeat:no-repeat;background-size:contain;image-rendering:pixelated;filter:drop-shadow(1px 3px 2px #070719ab)}
#tide #atlas15 .pf83 .pageDoll94>span{inset:-13% -39% -67%}
#tide .tile .pageDoll94>span{bottom:15%}
#tide #turn .panel94{position:relative}
#tide #turn .replay94{position:absolute;right:7px;top:6.7em;display:flex;gap:5px;z-index:5}
#tide #turn .replay94 button{font:500 12px/1.6 var(--serif);padding:3px 7px;letter-spacing:.06em;color:#fce6bc;background:#0c1526d9;border:1px solid #dcb47475}
#tide #turn .replay94 button:hover{background:#4e3e31}
#tide #turn .yard9.yard94{position:relative}
#tide #turn .panel94 .replayHost94{position:relative}
#tide #turn .replayHost94 .replay94{top:7px}
#tide .artbox.pageDoll94{container-type:size;display:grid;place-items:center;background:radial-gradient(ellipse at 53% 53%,#69819655,#101e2cee 79%),linear-gradient(35deg,#1d395c,#141328)}
#tide .artbox.pageDoll94>span.art10{inset:auto!important;position:relative;width:100%;width:min(100cqw,100cqh);height:auto;aspect-ratio:1;background-image:var(--art10);background-size:1200% 1400%;background-position:calc(var(--ix)*100% / 11) calc(var(--iy)*100% / 13);margin:0}
#tide .tile .pageDoll94>span.art10{transform:translateY(-6%)}
#tide #atlas15 .pf83 .pageDoll94>span.art10{transform:translateY(19%) scale(1.7)}
#tide #turn[data-mode=battle][data-land=snow] .plane93{background-size:100% 100%}
#tide #turn[data-mode=battle] .foeName10{display:inline-block;max-width:6em;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:.94em;color:#fef6e3;line-height:1.36}
#tide #turn[data-mode=battle] .weak93:not(:empty){padding:0 .19em;gap:.17em;background:linear-gradient(90deg,transparent,#060f27b3 21%,#030c2099 92%,transparent)}
#tide #turn[data-mode=battle] .unknown10{font:600 .95em Georgia;color:#b9cee1}
#tide #turn[data-mode=battle] .eyes10{padding:.22em .51em;color:#b5ebff;letter-spacing:.15em;border:1px solid #78a2cb73;background:#102343b8;font-size:.85em}
#tide #turn[data-mode=battle] .intent93{text-align:right;margin-left:auto}
#tide #turn[data-mode=battle] .bar92{border-block-color:#99b5d789;background:linear-gradient(95deg,#09162bcb 30%,#243551d1 67%,#0d1124dd)}
#tide #turn[data-mode=battle] .bar92 button[data-c=more]:enabled{border:1px solid #ffdef0;border-radius:50%;background:radial-gradient(#731543,#e64990);box-shadow:0 0 0 2px #911560,0 0 .45em .19em #fe72bf94;width:1.45em;min-width:1.45em;aspect-ratio:1;height:auto;color:white;margin-inline:.12em}
#tide #turn[data-mode=battle] .orders92{background:linear-gradient(94deg,#071427f2,#071224d6 58%,#071224b8);border-color:#b6d6e8;box-shadow:0 0 0 2px #010f20ab,0 0 0 3px #abd5ed83,0 .5em 1.5em #070c18a8}
#tide #turn[data-mode=battle] .list92 .qaction.prime{background:linear-gradient(90deg,#7497bc5e,#42649293 55%,#1b2e47ad);box-shadow:inset 0 0 0 1px #ecf8ffab,inset 0 0 .75em #65bfff69}
#tide #turn[data-mode=battle] .list92 .qaction.prime:before{content:'';width:.42em;height:.85em;clip-path:polygon(0 0,100% 50%,0 100%);background:#ffebb5;position:absolute;left:.09em}
#tide #turn[data-mode=battle] .qaction.ult svg{filter:drop-shadow(0 0 .15em #fa9c00)}
#tide #turn[data-mode=battle] .banner94{border-image:linear-gradient(90deg,transparent,var(--light),transparent) 1;border-block:1px solid;border-image-slice:1}
#tide #turn[data-mode=battle] .banner94 small{color:#ffeec9}
#tide #turn[data-mode=battle] .banner94 span{font-size:.83em;line-height:1.45}
#tide #turn[data-mode=battle] .member92.active{background:linear-gradient(94deg,transparent,#624026bb 36%,#392436e3);border-right-color:#ffdf96}
#tide #turn[data-mode=battle] .member92{border-radius:0}
#tide #turn[data-mode=battle] .qnote{border-left-color:#b9e4ff}
#tide #turn[data-mode=battle] .line93 .coin92{outline-offset:1px}
#tide #turn[data-mode=battle] .future93 .coin92{opacity:.89}
@media(prefers-reduced-motion:no-preference){
 #tide #turn[data-mode=battle] .qair.snow{display:block;position:absolute;inset:0;opacity:.56;overflow:hidden;pointer-events:none}
 #tide #turn[data-mode=battle] .qair.snow i{display:block;position:absolute;border-radius:50%;background:#f5fbff;width:.16em;height:.16em;animation:snow93 5s linear infinite}
 #tide #turn[data-mode=battle] .qair.snow i:nth-child(3n){width:.36em;height:.36em}
}
@media(min-aspect-ratio:1101/1000){
 #tide #turn[data-mode=battle][data-multi=yes] .target92{top:19.3%;padding:.38em .87em .48em;max-width:32.5vw}
 #tide #turn[data-mode=battle] .timeline92{max-width:71%}
 #tide #turn[data-mode=battle] .where93{font-size:.94em}
 #tide #turn[data-mode=battle] .footer92{gap:.78em;width:46.8%}
 #tide #turn[data-mode=battle] .tools92{gap:.96em}
}
@media(max-aspect-ratio:11/10){
 #tide #turn[data-mode=battle][data-land=snow] .plane93{background-size:auto 100%}
 #tide #turn[data-mode=battle] .party92{top:64.4%;gap:.38em}
 #tide #turn[data-mode=battle] .member92{font-size:min(3.24vw,1.59vh)}
 #tide #turn[data-mode=battle] .qnote{position:fixed;inset:57.2% 3.5% auto;max-height:4.4%;font-size:min(3.18vw,1.58vh);padding:.4em .6em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #tide #turn[data-mode=battle] .qstage .weak93{font-size:.75em}
 #tide #turn[data-mode=battle] .qstage .foeName10{display:none}
 #tide #turn[data-mode=battle] .qstage .chosenQ .weak93 .foeName10{display:none}
 #tide #turn[data-mode=battle] .weak93 em{left:7%}
 #tide #turn[data-mode=battle] .bar92{min-height:4.48vh}
 #tide #turn[data-mode=battle] .bar92 button[data-c=more]{margin-left:.2em}
 #tide #turn[data-mode=battle] .banner94{top:19%;max-width:97%;padding:.47em 2.1em;background:linear-gradient(90deg,transparent,#091224f2 10%,#091224f2 90%,transparent)}
 #tide #turn[data-mode=battle] .qair.snow{bottom:40%}
 #tide #turn[data-mode=battle] .footer92{gap:.65em}
}
@media(max-aspect-ratio:11/10) and (max-height:720px){
 #tide #turn[data-mode=battle] .qnote{top:56.6%;font-size:1.65vh;padding:.23em .6em}
 #tide #turn[data-mode=battle] .party92{top:63.6%;gap:.2em}
 #tide #turn[data-mode=battle] .member92{font-size:min(3.3vw,1.56vh)}
}
@media(max-width:365px){#tide #turn[data-mode=battle] .footer92{font-size:.84em}}
#tide #turn .replay94 button.chain10{background:#0b1935e0;color:#ffe2a8;border-color:#edce84}

#tide #turn .light94{mix-blend-mode:normal;z-index:3}
#tide #turn .yard94{isolation:isolate}
#tide #turn[data-mode=battle] .verse11{display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:.34em;text-align:right;background:linear-gradient(100deg,transparent 1%,#0b1024db 36%,#0c1527f0);border-right:.21em solid var(--flame);padding:.68em .92em .72em .45em;min-height:5em;text-shadow:0 2px 3px #010206;position:relative}
#tide #turn[data-mode=battle] .verse11 b{color:#fff9e9;letter-spacing:.085em;font-size:clamp(15px,1.58vw,29px);line-height:1.3;overflow-wrap:anywhere}
#tide #turn[data-mode=battle] .verse11 small{color:var(--flame);letter-spacing:.17em;font-size:.84em}
#tide #turn[data-mode=battle] .verse11 span{color:#f5e5c7;font-size:.82em}
#tide #turn[data-mode=battle] .verse11 i{display:block;height:2px;align-self:stretch;background:linear-gradient(90deg,transparent,var(--flame),#fff3c5);transform-origin:right;animation:meter11 var(--beat) ease-out both}
@keyframes meter11{from{transform:scaleX(0)}to{transform:scaleX(1)}}
#tide #turn[data-mode=battle] .coin92.out{position:relative;opacity:.55}
#tide #turn[data-mode=battle] .coin92.out:after{content:'×';position:absolute;inset:0;display:grid;place-items:center;color:#ffe6c3;font:700 1.2em/1 serif;background:#591d24a3}
#tide #turn[data-mode=battle] .qfig[data-spent="1"] .state92{opacity:1;color:#ffdeb6}
#tide #turn[data-mode=battle] .charged .ground92{animation:bp11 1s ease-in-out infinite alternate}
@keyframes bp11{to{box-shadow:0 0 1.05em .27em var(--bp11,#ffe6a1),inset 0 0 1em var(--bp11,#ffd97d)}}
#tide #turn[data-mode=battle] .bar92 i.use{background:var(--bp11,#ffc15c);box-shadow:0 0 .65em var(--bp11,#ffc15c)}
#tide #turn[data-mode=battle] .qfig.broken .ground92{box-shadow:0 0 .5em #ae648d;background:#4116319e}
#tide #turn[data-mode=battle] .party92 .member92.spent11{opacity:.67}
#tide #turn[data-mode=battle] .player11{color:#f9d490}
#tide #turn[data-mode=battle] .list92 .qaction.ult .cut94{color:#632f12}
#tide #turn[data-mode=battle] .foe.chosenQ .weak93 em{box-shadow:0 0 5px #ffd972}
@media(max-aspect-ratio:11/10){
 #tide #turn[data-mode=battle] .verse11{padding:.78em .64em;line-height:1.4}
 #tide #turn[data-mode=battle] .verse11 small{font-size:clamp(10px,2.75vw,14px)}
 #tide #turn[data-mode=battle] .verse11 b{font-size:clamp(15px,4vw,22px)}
 #tide #turn[data-mode=battle] .verse11 span{font-size:clamp(11px,3vw,15px)}
 #tide #turn[data-mode=battle] .tools92 button{min-height:2.7em}
 #tide #turn[data-mode=battle] .footer92{padding-bottom:env(safe-area-inset-bottom,0)}
 #tide #turn[data-mode=battle] .console92{bottom:max(5.6%,calc(1.3em + env(safe-area-inset-bottom,0px)))}
}
@media(prefers-reduced-motion:reduce){#tide #turn[data-mode=battle] .verse11 i,#tide #turn[data-mode=battle] .charged .ground92{animation:none}}
#tide #turn[data-mode=battle] .qstage button.qfig:is(.good,.foe,.now){margin:0!important}
@media(max-aspect-ratio:11/10){
 #tide #turn[data-mode=battle] .qstage .weak93{max-width:128%;white-space:nowrap}
 #tide #turn[data-mode=battle] .qstage .qfig.foe .weak93{bottom:-12%}
 #tide #turn[data-mode=battle][data-size="6"] .party92 .member92,#tide #turn[data-mode=battle][data-size="5"] .party92 .member92{font-size:min(3vw,1.43vh)}
 #tide #turn[data-mode=battle] .console92 .qaction{min-height:3.9vh}
 #tide #turn[data-mode=battle] .foe .weak93 .slots93 i{font-size:1em}
}
#tide #turn .qwindow .qbuttons button.qprimary,#tide #turn .qwindow button.qprimary{background:linear-gradient(115deg,#e4bd78,#fff2cd)!important;border:1px solid #ffe4a9;color:#291a0c!important;text-shadow:none!important;font-weight:700}
#tide #turn .qwindow .qbuttons button{min-height:2.65rem}

`,`<div id="turn" hidden aria-label="剧情遭遇"></div>
<div id="dock" hidden data-wait><button id="seal" type="button" data-huohu-draggable aria-label="打开冒险手札"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#0a1524" stroke="#bc985f"/><circle cx="20" cy="20" r="13.5" fill="none" stroke="#bfa574" stroke-dasharray="1 2.5"/><path d="M20 1 24 16 39 20 24 24 20 39 16 24 1 20 16 16Z" fill="#ffe3a1"/><path d="M20 2 20 20 24 16ZM2 20 20 20 16 16ZM38 20 20 20 24 24ZM20 38 20 20 16 24Z" fill="#b87632"/><path d="M20 14 26 20 20 26 14 20Z" fill="#12373d" stroke="#ffe5b3"/><path d="M20 16 23 20 20 24 17 20Z" fill="#a0fff0"/></svg><span id="skval">旅札</span></button><button id="bag36" type="button">背包</button><button id="toggle37" role="switch" aria-label="战斗画面"></button><button id="entry" hidden>遭遇战</button></div>
<aside id="atlas15" hidden aria-label="冒险手札"><div class="a15top" data-huohu-draggable>
<i class="fall4"></i><div class="a15title">起源大陆</div><button id="skdir" type="button" aria-label="打开旅札目录">目录</button><button id="fold15" aria-label="收起旅札">×</button><div id="a15addr"></div></div><nav id="a15nav" aria-label="手札章节"></nav><div id="skindex" hidden></div><div id="a15page"></div><div id="a15foot"><button type="button" id="a15back">收起手札</button><button id="pref37">战斗方式</button><button id="folio11" hidden>人物志</button><button type="button" id="a15fight" hidden></button></div><div id="a15toast" role="status" hidden></div></aside>












<section id="shell" hidden>
<div id="paper" hidden></div><header><h1><svg viewBox="0 0 56 56" fill="currentColor"><path d="M28 0 34 20 48 16 34 28 28 52 22 28 8 16 22 20ZM1 10 18 17 23 33 12 27 18 28 8 21 16 23ZM55 10 38 17 33 33 44 27 38 28 48 21 40 23Z"/><path d="M28 12 31 24 28 37 25 24Z" fill="#19304a"/><circle cx="28" cy="25" r="18" fill="none" stroke="currentColor" stroke-width=".9"/></svg>起源大陆</h1><span class="sep"></span><button id="map"></button><span class="grow"></span><button id="atlas" title="角色图鉴"></button><button id="combatBag36" class="square" title="背包 (I)" aria-label="背包"></button><button id="log" title="战报"></button><button id="sync" class="square" title="正文同步"></button><button id="sound" class="square" title="音乐与音效"></button><button id="help" class="square" title="操作手册"></button><button id="hide" hidden class="square" title="返回对话"></button></header>
<div id="scroll"><div id="wrap">
<div class="warbar"><button id="config" aria-label="遭遇情报"></button><span class="clip" id="sceneNote"></span><i></i><button id="toText37" title="关闭画面，用文字继续">转文字</button><button id="fort35">工事</button><button id="bond13">连携</button><button id="mods">✧ 冒险手札</button></div><div class="game"><section class="left">
<div class="case stage"><canvas id="field" width="1600" height="856" aria-label="自由移动战场"></canvas><div class="rim"></div><button id="dodge36" hidden title="闪步 (D)"></button><button id="focus36" title="目标与等级差" hidden></button>
<div id="echoBanner" hidden></div><div class="top"><span id="blue"></span><strong id="timer"></strong><span id="red"></span></div>
<span id="landInfo">拖动地图 · 点百分比查看全图</span><div class="viewbar"><button id="minus" title="缩小">−</button><button id="view" title="全图 / 复位">100%</button><button id="plus" title="放大">＋</button><button id="track" title="跟随主控 / 复位"></button></div><button id="gap" title="等级差"></button><div class="tools"><button id="restart" title="撤销上一步布阵"></button><button id="speed"></button><button id="auto"></button></div>
</div>
<div id="echoBar" hidden><button id="echoCharge" title="星辉指令与规则"></button><span id="echoInfo" class="clip"></span><button id="echoView" title="切换追随交锋或主控"></button><button id="echoWatch" aria-pressed="false" title="收起操作面板，自动观战">观战</button></div>
<div id="echoFeed" hidden></div>
<div id="castline" hidden></div><div id="hint"><span id="msg" class="grow clip"></span><button id="mesh">格线</button><button id="range">范围</button><button id="all">全员状态</button></div>
<div class="bench"><div id="team"></div><div class="go"><div class="orders"><button class="ghost" id="manage"></button><button class="ghost" id="retreat" hidden>撤退</button></div><button class="command" id="go"></button></div></div>
</section>
<aside class="case" id="detail"><button id="portrait" title="查看完整立绘与技能"></button><div id="vitals"></div><div class="line" id="skillHead"><span id="state"></span><button id="info"></button></div><button id="passives" hidden></button><div id="skills"></div></aside></div>
<footer id="footer"></footer></div></div>
<div id="modal" hidden><section class="case" id="window" role="dialog" aria-modal="true"><div class="line bar"><h2 class="grow clip" id="title"></h2><button class="square" id="close">✕</button></div><div id="inside"></div></section></div>
<div role="status" id="toast" hidden></div></section><aside id="switch37" hidden aria-label="战斗设置">
<div class="bar37" data-huohu-draggable><b>战斗方式</b><button id="out37" aria-label="关闭战斗设置">×</button></div>
<div class="m37"><button id="story37">文字战斗</button><button id="board37">画面战斗</button></div>
<div id="hint37"></div><div id="now37"></div>
<input id="act37" maxlength="320" placeholder="可选，写下本轮行动" aria-label="本轮行动" hidden>
<textarea id="draft37" aria-label="待发送文字" readonly></textarea>
<div id="state37" role="status"></div>
<div class="op37"><button id="copy37">复制</button><button id="post37">写入聊天</button></div>
<button id="go37">返回战场</button>
</aside>

`,function(){(()=>{"use strict";const So={U:{0:{id:0,n:"露米娅",w:"杖",el:"光",b:"晨星祝福",u:"永恒圣辉之躯",fx:"圣",gr:0,name:"光之女神·露米娅",lv:"∞",heal:!0,ran:3,mv:4,df:1,hp:29,atk:12,extra:"黎明折光",act:"净",tag:"昼",divineName:"初日赦环",domainNote:"净化异常并回复生命",oath:"糟了，天还没亮呀。那就借你们一次日出。"},1:{id:1,n:"诺夜",w:"伞",el:"夜",b:"催眠月尘",u:"夜幕庇护",fx:"梦",gr:0,name:"暗之女神·诺夜",lv:"∞",heal:!1,ran:2,mv:3,df:1,hp:30,atk:13,extra:"月尘摇篮",act:"滞",tag:"眠",divineName:"眠月帷幕",domainNote:"削减敌方战意并减速",oath:"轻一点，别把月亮吵醒。"},2:{id:2,n:"伊芙利雅",w:"环",el:"星",b:"逆鳞光轮",u:"原初星环",fx:"场",gr:0,name:"龙神·伊芙利雅·乌洛波洛斯",lv:"∞",heal:!1,ran:2,mv:4,df:1,hp:31,atk:14,extra:"鳞星回溯",act:"返",tag:"环",divineName:"原初龙庭",domainNote:"赐予龙鳞护盾与反击",oath:"谁许你碰我的孩子了？"},3:{id:3,n:"伊格妮丝",w:"拳",el:"火",b:"熔心重击",u:"烈焰熔炉",fx:"爆",gr:0,name:"火之女神·伊格妮丝",lv:"∞",heal:!1,ran:1,mv:3,df:2,hp:35,atk:13,extra:"烙印传火",act:"炉",tag:"烬",divineName:"赤星熔炉",domainNote:"降下火雨并灼烧",oath:"锤声没停，火就不会熄！"},4:{id:4,n:"芙琉",w:"杖",el:"水",b:"母河清泉",u:"星坠潮汐",fx:"潮",gr:0,name:"水之女神·芙琉",lv:"∞",heal:!1,ran:2,mv:3,df:1,hp:29,atk:13,extra:"支流涌动",act:"泉",tag:"潮",divineName:"母河归潮",domainNote:"回复魔力并推离近敌",oath:"走散的水滴，也会回家。"},5:{id:5,n:"希尔芙",w:"琴",el:"风",b:"风弦疾奏",u:"逐风长歌",fx:"连",gr:0,name:"风之女神·希尔芙",lv:"∞",heal:!1,ran:2,mv:4,df:1,hp:30,atk:14,extra:"拨风换弦",act:"翎",tag:"律",divineName:"千风巡礼",domainNote:"刷新战技冷却并解除束缚",oath:"追得上风的人，随我来！"},6:{id:6,n:"泰拉",w:"锤",el:"岩",b:"岩脊坠",u:"山岳重压",fx:"震",gr:0,name:"土之女神·泰拉",lv:"∞",heal:!1,ran:1,mv:3,df:2,hp:34,atk:13,extra:"大地隆起",act:"砦",tag:"震",divineName:"群山圣垒",domainNote:"稳住架势，护盾与减伤",oath:"这一步，踩稳了再走。"},7:{id:7,n:"维尔蒂亚",w:"书",el:"森",b:"萌芽祷言",u:"千树春醒",fx:"圣",gr:0,name:"森之女神·维尔蒂亚",lv:"∞",heal:!0,ran:3,mv:3,df:1,hp:32,atk:13,extra:"种子契约",act:"芽",tag:"林",divineName:"永歌花冠",domainNote:"持续回复并缠绕敌人",oath:"别踩坏了，这里明年会开花。"},8:{id:8,n:"琉璃",w:"杖",el:"冰",b:"霜华晶刺",u:"绝对零度之冠",fx:"冻",gr:0,name:"冰之女神·琉璃",lv:"∞",heal:!1,ran:2,mv:3,df:1,hp:29,atk:14,extra:"雪镜封息",act:"默",tag:"碎",divineName:"寂冬王座",domainNote:"冻结未免控的敌军",oath:"请安静。听雪落下。"},9:{id:9,n:"艾尔米娜",w:"书",el:"金",b:"点金术",u:"贤者熔金阵",fx:"破",gr:0,name:"炼金女神·艾尔米娜",lv:"∞",heal:!1,ran:2,mv:3,df:1,hp:30,atk:12,extra:"转金镀甲",act:"镀",tag:"金",divineName:"黄金天秤",domainNote:"消去敌方护盾并为己方镀金",oath:"这份等价交换，由我付账。"},10:{id:10,n:"艾希亚",w:"环",el:"星",b:"折叠次元",u:"星门共振",fx:"场",gr:0,name:"空间女神·艾希亚",lv:"∞",heal:!1,ran:2,mv:3,df:1,hp:31,atk:13,extra:"折跃置换",act:"移",tag:"井",divineName:"万象星门",domainNote:"将敌人拉向星门并暴露破绽",oath:"从这里到终点，只隔一扇门。"},11:{id:11,n:"洛音",w:"琴",el:"音",b:"弦上回音",u:"天籁交响",fx:"奏",gr:0,name:"音律女神·洛音·清初",lv:"∞",heal:!0,ran:3,mv:3,df:1,hp:32,atk:14,extra:"重奏前拍",act:"律",tag:"颂",divineName:"天弦终曲",domainNote:"鼓舞同伴并恢复战意",oath:"最后一节，请和我一起唱。"},12:{id:12,n:"奥古斯都",w:"剑",el:"光",b:"王者剑",u:"破晓天穹斩",fx:"斩",gr:1,name:"奥古斯都·冯·格兰托亚",lv:"97",heal:!1,ran:1,mv:3,df:3,hp:35,atk:13,extra:"王旗集结",act:"列",tag:"昼"},13:{id:13,n:"莱昂纳多",w:"枪",el:"星",b:"龙骑突刺",u:"苍穹流星群",fx:"雨",gr:1,name:"莱昂纳多·冯·格兰托亚",lv:"87",heal:!1,ran:2,mv:4,df:3,hp:36,atk:13,extra:"银枪钉翼",act:"钉",tag:"翎"},14:{id:14,n:"尤里乌斯",w:"书",el:"金",b:"绝对价值剖析",u:"等价契约法则",fx:"夺",gr:1,name:"尤里乌斯·冯·格兰托亚",lv:"72",heal:!1,ran:2,mv:3,df:1,hp:31,atk:14,extra:"价格冻结",act:"滞",tag:"偷",mind:"冷静"},15:{id:15,n:"阿波罗",w:"球",el:"火",b:"爆炎弹",u:"炎阳落星",fx:"爆",gr:1,name:"阿波罗·冯·格兰托亚",lv:"65",heal:!1,ran:2,mv:3,df:1,hp:32,atk:12,extra:"双日焚斑",act:"炉",tag:"烬",mind:"强攻"},16:{id:16,n:"狄安娜",w:"杖",el:"冰",b:"冰锥咏唱",u:"凛冬碎星",fx:"冻",gr:1,name:"狄安娜·冯·格兰托亚",lv:"65",heal:!1,ran:2,mv:3,df:1,hp:29,atk:13,extra:"寒流封脉",act:"锁",tag:"碎"},17:{id:17,n:"塞拉菲娜",w:"杖",el:"光",b:"圣光礼赞",u:"圣光天幕庇护",fx:"圣",gr:1,name:"塞拉菲娜·冯·格兰托亚",lv:"58",heal:!0,ran:3,mv:3,df:1,hp:30,atk:14,extra:"圣坛赦令",act:"解",tag:"净",mind:"守护"},18:{id:18,n:"艾莉诺",w:"剑",el:"光",b:"晨曦之棘",u:"狮心百烈光牙",fx:"连",gr:1,name:"艾莉诺·冯·格兰托亚",lv:"81",heal:!1,ran:1,mv:4,df:3,hp:37,atk:13,extra:"狮心追猎",act:"猎",tag:"列"},19:{id:19,n:"加兰德",w:"盾",el:"岩",b:"塔盾冲撞",u:"绝对王城防线",fx:"守",gr:1,name:"加兰德·铁壁·克劳利",lv:"92",heal:!1,ran:1,mv:2,df:4,hp:41,atk:13,extra:"城门喝阵",act:"挑",tag:"砦"},20:{id:20,n:"塞西莉亚",w:"杖",el:"冰",b:"镜霜飞沫",u:"永冬水镜天幕",fx:"冻",gr:1,name:"塞西莉亚·冯·温蒂妮",lv:"95",heal:!1,ran:2,mv:3,df:1,hp:29,atk:14,extra:"湖光折镜",act:"镀",tag:"返"},21:{id:21,n:"艾丽西娅",w:"杖",el:"光",b:"星命预言",u:"无咏唱神圣大治愈",fx:"圣",gr:1,name:"艾丽西娅",lv:"50",heal:!0,ran:3,mv:3,df:1,hp:30,atk:12,extra:"星辉续命",act:"芽",tag:"抚"},22:{id:22,n:"缇娅拉",w:"伞",el:"星",b:"皇权敕令",u:"绝对王权重力场",fx:"场",gr:2,name:"缇娅拉·冯·瓦尔哈拉",lv:"84",heal:!1,ran:2,mv:3,df:1,hp:31,atk:13,extra:"敕令缄默",act:"默",tag:"井"},23:{id:23,n:"雷因哈特",w:"剑",el:"火",b:"黑炎重剑",u:"焚天黑炎霸王斩",fx:"爆",gr:2,name:"雷因哈特·冯·巴尔巴罗萨",lv:"96",heal:!1,ran:1,mv:3,df:3,hp:38,atk:15,extra:"征服印",act:"烬",tag:"列"},24:{id:24,n:"齐格飞",w:"枪",el:"火",b:"龙骑贯枪",u:"红莲龙牙贯穿",fx:"穿",gr:2,name:"齐格飞·龙牙·克劳狄乌斯",lv:"88",heal:!1,ran:2,mv:4,df:3,hp:35,atk:12,extra:"穿心引擎",act:"钉",tag:"炉"},25:{id:25,n:"薇尔莉特",w:"刃",el:"夜",b:"毒刃双切",u:"曼陀罗华尔兹",fx:"毒",gr:2,name:"薇尔莉特·夜语",lv:"83",heal:!1,ran:1,mv:4,df:2,hp:33,atk:14,extra:"曼陀罗汁",act:"蛊",tag:"猎"},26:{id:26,n:"巴尔托洛梅奥",w:"炮",el:"火",b:"破甲弹",u:"攻城魔导火炮",fx:"爆",gr:2,name:"巴尔托洛梅奥·铁砧",lv:"79",heal:!1,ran:3,mv:2,df:3,hp:37,atk:14,extra:"焦土弹坑",act:"烬",tag:"震"},27:{id:27,n:"芙蕾雅",w:"鞭",el:"雷",b:"电弧锁链",u:"雷鸣断罪之刑",fx:"锁",gr:2,name:"芙蕾雅·冯·瓦尔基里",lv:"82",heal:!1,ran:2,mv:3,df:1,hp:32,atk:12,extra:"电枷",act:"导",tag:"锁"},28:{id:28,n:"米兰达",w:"扇",el:"金",b:"幻境谈判桌",u:"黄金万宝箱",fx:"奏",gr:3,name:"米兰达·金叶",lv:"76",heal:!0,ran:3,mv:3,df:1,hp:29,atk:13,extra:"黄金担保",act:"镀",tag:"律"},29:{id:29,n:"德雷克",w:"刀",el:"水",b:"潮汐弯刀",u:"狂鲨破浪斩",fx:"潮",gr:3,name:"德雷克·黑潮",lv:"91",heal:!1,ran:1,mv:4,df:2,hp:33,atk:15,extra:"卷锚",act:"拖",tag:"潮"},30:{id:30,n:"巴洛克",w:"拳",el:"岩",b:"修罗重拳",u:"狮王碎星轰",fx:"震",gr:3,name:"巴洛克·碎星",lv:"93",heal:!1,ran:1,mv:3,df:3,hp:37,atk:13,extra:"拳罡回振",act:"震",tag:"挑"},31:{id:31,n:"露露",w:"锅",el:"火",b:"黄金甜饼",u:"星辉蜜汁烤龙肉",fx:"宴",gr:3,name:"露露·蜜糖",lv:"68",heal:!0,ran:3,mv:3,df:1,hp:32,atk:13,extra:"焦糖沾衣",act:"锁",tag:"抚"},32:{id:32,n:"泽菲尔",w:"枪",el:"风",b:"掠空冲刺",u:"超音速天翔",fx:"穿",gr:3,name:"泽菲尔·追风",lv:"78",heal:!1,ran:2,mv:4,df:1,hp:29,atk:14,extra:"折翼回身",act:"翎",tag:"钉"},33:{id:33,n:"妮可",w:"炮",el:"金",b:"校准射击",u:"真理鉴定师",fx:"破",gr:3,name:"妮可·星锤",lv:"70",heal:!1,ran:3,mv:2,df:1,hp:30,atk:12,extra:"瞄准弱点",act:"钉",tag:"金"},34:{id:34,n:"索林",w:"锤",el:"火",b:"熔炉锤击",u:"地心火山大喷发",fx:"爆",gr:4,name:"索林·炉心·铜须",lv:"94",heal:!1,ran:1,mv:3,df:3,hp:37,atk:14,extra:"炉渣迸射",act:"震",tag:"炉"},35:{id:35,n:"蒂法",w:"环",el:"星",b:"星辰微雕符文术",u:"七彩符文浮游盾",fx:"护",gr:4,name:"蒂法·星锤",lv:"78",heal:!0,ran:3,mv:3,df:1,hp:32,atk:14,extra:"游星相位",act:"移",tag:"镀"},36:{id:36,n:"莫格林",w:"盾",el:"岩",b:"大地脉动",u:"黑铁不落城",fx:"守",gr:4,name:"莫格林·黑铁",lv:"89",heal:!1,ran:1,mv:2,df:4,hp:38,atk:12,extra:"铸铁军令",act:"挑",tag:"列"},37:{id:37,n:"甘道尔",w:"杖",el:"岩",b:"探矿震波",u:"大地开山手",fx:"震",gr:4,name:"甘道尔·白须",lv:"74",heal:!1,ran:2,mv:3,df:1,hp:30,atk:13,extra:"矿脉共振",act:"导",tag:"震"},38:{id:38,n:"巴林",w:"斧",el:"风",b:"破空掷斧",u:"弑神大风车",fx:"旋",gr:4,name:"巴林·破龙锤",lv:"86",heal:!1,ran:2,mv:3,df:3,hp:37,atk:14,extra:"回旋刃",act:"拖",tag:"猎"},39:{id:39,n:"布伦希尔德",w:"拳",el:"火",b:"烈火醉拳",u:"醉八仙·连环碎山击",fx:"连",gr:4,name:"布伦希尔德·麦酒桶",lv:"82",heal:!1,ran:1,mv:3,df:2,hp:35,atk:13,extra:"醉步反击",act:"影",tag:"震"},40:{id:40,n:"艾露恩",w:"书",el:"森",b:"藤蔓缠绕",u:"万木皆兵·森罗天谴",fx:"锁",gr:5,name:"艾露恩·叶语·希尔瓦娜",lv:"95",heal:!1,ran:2,mv:3,df:1,hp:29,atk:13,extra:"根脉复苏",act:"芽",tag:"林"},41:{id:41,n:"诺克蒂丝",w:"弓",el:"夜",b:"暗影穿梭",u:"无声月蚀箭",fx:"穿",gr:5,name:"诺克蒂丝·月影",lv:"91",heal:!1,ran:3,mv:3,df:1,hp:30,atk:14,extra:"追命无声",act:"默",tag:"猎"},42:{id:42,n:"温蒂",w:"弓",el:"风",b:"追风双矢",u:"千羽暴风箭雨",fx:"雨",gr:5,name:"温蒂·追风者",lv:"85",heal:!1,ran:3,mv:4,df:1,hp:31,atk:12,extra:"风向标",act:"钉",tag:"翎"},43:{id:43,n:"旅人",w:"剑",el:"风",b:"流光突刺",u:"星落千刃",fx:"斩",gr:12,name:"逐星剑士 · 旅人",lv:"42",heal:!1,ran:1,mv:3,df:2,hp:35,atk:14,extra:"返风步",act:"影",tag:"环",job:"逐星剑士"},44:{id:44,n:"芙萝拉",w:"瓶",el:"森",b:"百花蜜",u:"世界树晨露灵药",fx:"宴",gr:5,name:"芙萝拉·百花蜜",lv:"77",heal:!0,ran:3,mv:3,df:1,hp:29,atk:14,extra:"蒸馏净露",act:"解",tag:"芽"},45:{id:45,n:"莉莉丝·星纱",w:"环",el:"星",b:"星纱粉尘",u:"星夜迷梦回廊",fx:"梦",gr:5,name:"莉莉丝·星纱",lv:"82",heal:!1,ran:2,mv:3,df:1,hp:30,atk:12,extra:"摘月",act:"眠",tag:"井"},46:{id:46,n:"斐洛",w:"刃",el:"冰",b:"花舞双刀流",u:"银叶千重雪",fx:"连",gr:5,name:"斐洛·银叶",lv:"88",heal:!1,ran:1,mv:4,df:3,hp:37,atk:14,extra:"凝华",act:"锁",tag:"翎"},47:{id:47,n:"雷欧奈",w:"拳",el:"光",b:"兽威破",u:"狮皇破晓拳",fx:"破",gr:6,name:"雷欧奈·黄金鬃",lv:"95",heal:!1,ran:1,mv:3,df:3,hp:38,atk:15,extra:"金鬃号令",act:"列",tag:"震"},48:{id:48,n:"芬里厄",w:"刀",el:"冰",b:"霜牙拔刀",u:"天狼九闪·残月",fx:"连",gr:6,name:"芬里厄·霜牙",lv:"90",heal:!1,ran:1,mv:4,df:2,hp:32,atk:13,extra:"霜原标记",act:"猎",tag:"碎"},49:{id:49,n:"乌尔萨",w:"锤",el:"岩",b:"图腾震荡",u:"大地母神之拥抱",fx:"守",gr:6,name:"乌尔萨·山崩",lv:"88",heal:!1,ran:1,mv:3,df:3,hp:36,atk:14,extra:"祖灵咆哮",act:"挑",tag:"砦"},50:{id:50,n:"露娜莉亚",w:"球",el:"火",b:"先祖英灵呼唤",u:"九尾惑心炎",fx:"梦",gr:6,name:"露娜莉亚·星尾",lv:"83",heal:!1,ran:2,mv:3,df:1,hp:31,atk:14,extra:"狐火萦梦",act:"眠",tag:"烬"},51:{id:51,n:"迦楼罗",w:"枪",el:"风",b:"鹰翼穿刺",u:"黄金羽刃风暴",fx:"雨",gr:6,name:"迦楼罗·金羽",lv:"84",heal:!1,ran:2,mv:4,df:1,hp:32,atk:12,extra:"鹰坠",act:"导",tag:"翎"},52:{id:52,n:"潘朵拉",w:"爪",el:"火",b:"豹步挠击",u:"赤豹瞬狱杀",fx:"连",gr:6,name:"潘朵拉·赤炎",lv:"79",heal:!1,ran:1,mv:4,df:2,hp:32,atk:14,extra:"掠影",act:"影",tag:"猎"},53:{id:53,n:"莱昂",w:"剑",el:"岩",b:"锈铁斩",u:"苍穹一断",fx:"斩",gr:7,name:"苍穹断剑·莱昂",lv:"94",heal:!1,ran:1,mv:3,df:2,hp:33,atk:15,extra:"剑断沉默",act:"默",tag:"钉",mind:"守护"},54:{id:54,n:"玛蒙",w:"书",el:"金",b:"预支军费",u:"金鳞无限授信",fx:"奏",gr:7,name:"黄金算盘·玛蒙",lv:"52",heal:!0,ran:3,mv:3,df:3,hp:37,atk:12,extra:"利息回收",act:"偷",tag:"镀"},55:{id:55,n:"奥恩",w:"锤",el:"火",b:"秘银锻打",u:"熔火重铸",fx:"破",gr:7,name:"熔火独眼·奥恩",lv:"89",heal:!1,ran:1,mv:3,df:3,hp:38,atk:14,extra:"火钳淬甲",act:"镀",tag:"炉"},56:{id:56,n:"艾尔莎",w:"杖",el:"森",b:"万森药露",u:"生命净化结界",fx:"圣",gr:7,name:"青叶之叹·艾尔莎",lv:"90",heal:!0,ran:3,mv:3,df:1,hp:29,atk:14,extra:"百草共鸣",act:"芽",tag:"解"},57:{id:57,n:"戈尔什",w:"斧",el:"雷",b:"战斧撕裂",u:"雷霆双斧咆哮",fx:"旋",gr:7,name:"雷霆咆哮·戈尔什",lv:"91",heal:!1,ran:1,mv:3,df:3,hp:36,atk:13,extra:"战吼",act:"挑",tag:"导"},58:{id:58,n:"影",w:"伞",el:"夜",b:"暮色暗针",u:"千面枭影",fx:"梦",gr:7,name:"暮色千面·影",lv:"86",heal:!1,ran:2,mv:3,df:1,hp:31,atk:13,extra:"幻容折返",act:"影",tag:"滞"},59:{id:59,n:"希尔薇娅",w:"剑",el:"冰",b:"苍银刺剑",u:"零度吐息",fx:"冻",gr:8,name:"希尔薇娅·冯·阿金托拉",lv:"96",heal:!1,ran:1,mv:4,df:3,hp:38,atk:15,extra:"银龙展翼",act:"翎",tag:"碎"},60:{id:60,n:"塞巴斯蒂安",w:"爪",el:"雷",b:"龙语空间折叠",u:"黑曜破灭雷爪",fx:"穿",gr:8,name:"塞巴斯蒂安·冯·法夫纳",lv:"94",heal:!1,ran:1,mv:4,df:2,hp:32,atk:13,extra:"龙爪牵引",act:"拖",tag:"导",mind:"守护"},61:{id:61,n:"蕾欧娜",w:"爪",el:"火",b:"龙鳞爪",u:"焚世红莲龙息",fx:"潮",gr:8,name:"蕾欧娜·冯·伊格尼尔",lv:"91",heal:!1,ran:1,mv:4,df:2,hp:33,atk:14,extra:"赤龙火痕",act:"炉",tag:"烬"},62:{id:62,n:"奥菲莉亚",w:"杖",el:"森",b:"翡翠梦境行走",u:"万物复苏龙息",fx:"圣",gr:8,name:"奥菲莉亚·冯·伊瑟拉",lv:"89",heal:!0,ran:3,mv:4,df:1,hp:31,atk:14,extra:"梦境庇护",act:"净",tag:"林"},63:{id:63,n:"梅林",w:"书",el:"星",b:"龙语魔弹",u:"万卷星龙禁典",fx:"场",gr:8,name:"梅林·冯·玛里苟斯",lv:"87",heal:!1,ran:2,mv:3,df:1,hp:32,atk:12,extra:"禁典页签",act:"滞",tag:"井"},64:{id:64,n:"巴尔",w:"球",el:"夜",b:"万法吞噬",u:"虚空大湮灭",fx:"夺",gr:9,name:"虚空之眼·巴尔",lv:"99",heal:!1,ran:2,mv:3,df:3,hp:35,atk:13,extra:"噬法反流",act:"偷",tag:"渊"},65:{id:65,n:"德拉科",w:"爪",el:"火",b:"黑鳞撕咬",u:"逆鳞暴走",fx:"连",gr:9,name:"第一刃：不朽黑鳞·德拉科",lv:"98",heal:!1,ran:1,mv:4,df:3,hp:36,atk:15,extra:"黑鳞逆击",act:"炉",tag:"猎"},66:{id:66,n:"瑟琳娜",w:"刃",el:"夜",b:"影舞步",u:"千影杀阵",fx:"连",gr:9,name:"第二刃：幻影之舞·瑟琳娜",lv:"97",heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"残影替身",act:"影",tag:"默"},67:{id:67,n:"莫德雷德",w:"杖",el:"夜",b:"亡者大行军",u:"死灵王座",fx:"吸",gr:9,name:"第三刃：骸骨大公·莫德雷德",lv:"97",heal:!1,ran:2,mv:3,df:3,hp:38,atk:13,extra:"骸骨号角",act:"援",tag:"墓"},68:{id:68,n:"萨麦尔",w:"瓶",el:"毒",b:"瘴液飞溅",u:"溶解核爆",fx:"毒",gr:9,name:"第四刃：瘟疫之源·萨麦尔",lv:"96",heal:!1,ran:2,mv:3,df:3,hp:35,atk:14,extra:"腐蚀脓池",act:"蛊",tag:"瘟"},69:{id:69,n:"乌尔格",w:"拳",el:"岩",b:"碎地重拳",u:"痛觉转化·碎界拳",fx:"震",gr:9,name:"第五刃：裂地者·乌尔格",lv:"96",heal:!1,ran:1,mv:3,df:3,hp:36,atk:13,extra:"蓄痛震拳",act:"挑",tag:"怒"},70:{id:70,n:"莉莉丝·织梦",w:"鞭",el:"夜",b:"魇丝",u:"梦魇降临·颠倒视界",fx:"梦",gr:9,name:"第六刃：织梦者·莉莉丝",lv:"95",heal:!1,ran:2,mv:4,df:1,hp:31,atk:13,extra:"入梦线",act:"眠",tag:"魇"},71:{id:71,n:"泽拉图",w:"刃",el:"星",b:"深渊虫洞跳跃",u:"空间大碎裂",fx:"场",gr:9,name:"第七刃：虚空行者·泽拉图",lv:"96",heal:!1,ran:1,mv:4,df:2,hp:35,atk:15,extra:"裂隙钩索",act:"拖",tag:"裂"},72:{id:72,n:"弗拉德",w:"刀",el:"血",b:"沸血魔瞳",u:"血神降临",fx:"吸",gr:9,name:"第八刃：猩红男爵·弗拉德",lv:"95",heal:!1,ran:1,mv:4,df:2,hp:32,atk:13,extra:"血债印",act:"契",tag:"血"},73:{id:73,n:"齿轮",w:"炮",el:"毒",b:"自爆魔晶蜘蛛",u:"终焉歼灭巨神兵",fx:"爆",gr:9,name:"第九刃：废墟工匠·齿轮",lv:"95",heal:!1,ran:3,mv:2,df:3,hp:36,atk:13,extra:"布雷引信",act:"钉",tag:"械"},74:{id:74,n:"无名",w:"环",el:"夜",b:"镜像极意",u:"深渊投影",fx:"夺",gr:9,name:"第十刃：千面人·无名",lv:"95",heal:!1,ran:2,mv:3,df:1,hp:31,atk:14,extra:"黑镜复写",act:"镜",tag:"像"},75:{id:75,n:"艾丝黛尔",w:"书",el:"光",b:"存在感抹除",u:"法则平息",fx:"护",gr:10,name:"艾丝黛尔 Estelle",lv:"—",heal:!0,ran:3,mv:3,df:1,hp:32,atk:12,extra:"无声庇佑",act:"净",tag:"镀"},76:{id:76,n:"加拉哈德",w:"盾",el:"岩",b:"绝对承受",u:"因果宽恕",fx:"护",gr:10,name:"加拉哈德 Galahad",lv:"—",heal:!0,ran:3,mv:2,df:4,hp:38,atk:12,extra:"替罪宣誓",act:"挑",tag:"净"},77:{id:77,n:"克洛伊",w:"瓶",el:"森",b:"万物催化",u:"法则刻印",fx:"毒",gr:10,name:"克洛伊 Chloe",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:30,atk:14,extra:"催化孢子",act:"蛊",tag:"林"},78:{id:78,n:"尤里安",w:"书",el:"金",b:"等价赐予",u:"财富涌动",fx:"奏",gr:10,name:"尤里安 Julian",lv:"—",heal:!0,ran:3,mv:3,df:1,hp:31,atk:12,extra:"赠予",act:"护",tag:"律"},79:{id:79,n:"莉莉安娜",w:"杖",el:"光",b:"绝对净化",u:"法则隔离",fx:"护",gr:10,name:"莉莉安娜 Liliana",lv:"—",heal:!0,ran:3,mv:4,df:1,hp:32,atk:13,extra:"洁净圣水",act:"解",tag:"砦"},80:{id:80,n:"西蒙",w:"拳",el:"岩",b:"欲望封印",u:"能量中和",fx:"破",gr:10,name:"西蒙 Simon",lv:"—",heal:!1,ran:1,mv:3,df:3,hp:35,atk:15,extra:"缴械禁制",act:"默",tag:"偷"},81:{id:81,n:"奥莉薇亚",w:"书",el:"森",b:"万物安抚",u:"空间亲和",fx:"宴",gr:10,name:"奥莉薇亚 Olivia",lv:"—",heal:!0,ran:3,mv:3,df:1,hp:30,atk:12,extra:"慰藉花环",act:"芽",tag:"返"},82:{id:82,n:"梅丽塔",w:"球",el:"血",b:"感官剥夺",u:"欲望引爆",fx:"梦",gr:11,name:"梅丽塔 Melita",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:31,atk:13,extra:"蒙眼",act:"眠",tag:"契"},83:{id:83,n:"艾丝瑟莉丝",w:"扇",el:"夜",b:"无底之胃",u:"概念吞噬",fx:"吸",gr:11,name:"艾丝瑟莉丝 Seraphina",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:32,atk:14,extra:"鲸吞",act:"拖",tag:"偷"},84:{id:84,n:"瓦妮娅",w:"环",el:"金",b:"绝对占有",u:"概念掠夺",fx:"夺",gr:11,name:"瓦妮娅 Vania",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:29,atk:12,extra:"宝石收税",act:"偷",tag:"金"},85:{id:85,n:"埃拉拉",w:"炮",el:"星",b:"动能归零",u:"时间停滞",fx:"冻",gr:11,name:"埃拉拉 Elara",lv:"—",heal:!1,ran:3,mv:2,df:1,hp:30,atk:13,extra:"时针倒拨",act:"滞",tag:"锁"},86:{id:86,n:"凯莉娅",w:"鞭",el:"火",b:"情绪点燃",u:"毁灭倾泻",fx:"爆",gr:11,name:"凯莉娅 Kaelia",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:31,atk:14,extra:"烈怒烙痕",act:"炉",tag:"震"},87:{id:87,n:"伊索尔德",w:"球",el:"夜",b:"属性复刻",u:"因果置换",fx:"夺",gr:11,name:"伊索尔德 Isolde",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:32,atk:12,extra:"赝作",act:"镜",tag:"移"},88:{id:88,n:"罗莎琳德",w:"杖",el:"光",b:"绝对支配",u:"法则号令",fx:"锁",gr:11,name:"罗莎琳德 Rosalind",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:29,atk:13,extra:"高庭裁断",act:"挑",tag:"默"},89:{id:89,n:"曦",w:"杖",el:"风",b:"测绘光弹",u:"地脉波纹测绘术",fx:"破",gr:12,name:"晨曦的引路人·曦",lv:"42",heal:!1,ran:2,mv:3,df:1,hp:30,atk:14,extra:"等高线",act:"钉",tag:"导"},90:{id:90,n:"无忧",w:"琴",el:"星",b:"星屑独奏",u:"寂静星海回响",fx:"场",gr:12,name:"寂静星海的独奏者·无忧",lv:"48",heal:!1,ran:2,mv:3,df:1,hp:31,atk:12,extra:"月相复调",act:"律",tag:"颂"},91:{id:91,n:"秦王",w:"炮",el:"金",b:"怪奇机关弹",u:"万界造物大暴走",fx:"爆",gr:12,name:"自封的万界造物主·秦王（唐王）",lv:"40",heal:!1,ran:3,mv:2,df:1,hp:32,atk:13,extra:"磁悬机关",act:"导",tag:"械"},92:{id:92,n:"汐汐",w:"锅",el:"水",b:"甘泉感知",u:"大气浮游·开饭啦",fx:"宴",gr:12,name:"抱锅干饭的深海幼崽·汐汐",lv:"15",heal:!0,ran:3,mv:3,df:1,hp:29,atk:14,extra:"米香扑鼻",act:"抚",tag:"泉"},93:{id:93,n:"小风",w:"扇",el:"风",b:"风刃诱导",u:"逆风棋局",fx:"锁",gr:12,name:"软萌皮囊下的小恶魔·小风",lv:"45",heal:!1,ran:2,mv:3,df:1,hp:30,atk:12,extra:"风阵调度",act:"移",tag:"翎"},94:{id:94,n:"阿奔",w:"踢",el:"风",b:"疾风蹬",u:"金蝉脱壳·绝对风驰",fx:"退",gr:12,name:"疾风鸵鸟娘·阿奔",lv:"55",heal:!1,ran:1,mv:6,df:2,hp:34,atk:14,extra:"扬蹄佯退",act:"影",tag:"列"},95:{id:95,n:"戴冠哥布林王",w:"刃",el:"风",b:"交叉双刃",u:"暴君狂宴",fx:"吸",gr:13,name:"草原暴君·戴冠哥布林王",lv:"15",heal:!1,ran:1,mv:4,df:3,hp:38,atk:15,extra:"暴君召集",act:"援",tag:"契"},96:{id:96,n:"双头九婴",w:"爪",el:"毒",b:"毒沼獠牙",u:"双蛇瘴潮",fx:"毒",gr:13,name:"腐水霸主·双头九婴蛇怪",lv:"26",heal:!1,ran:1,mv:4,df:2,hp:32,atk:13,extra:"双生蜕皮",act:"解",tag:"瘟"},97:{id:97,n:"弥诺陶洛斯",w:"斧",el:"岩",b:"机关重斧",u:"千机碾压",fx:"震",gr:13,name:"回廊典狱长·百炼魔像弥诺陶洛斯",lv:"38",heal:!1,ran:1,mv:3,df:3,hp:36,atk:14,extra:"回廊怒踏",act:"震",tag:"拖"},98:{id:98,n:"卡米拉",w:"扇",el:"血",b:"蔷薇刺",u:"绯红假面",fx:"吸",gr:13,name:"绯红假面·古血族公爵卡米拉",lv:"50",heal:!1,ran:2,mv:4,df:1,hp:31,atk:14,extra:"夜宴召蝠",act:"援",tag:"血"},99:{id:99,n:"伊格尼尔",w:"爪",el:"火",b:"岩浆爪",u:"裂谷焚天",fx:"爆",gr:13,name:"地心暴君·熔岩古龙伊格尼尔",lv:"63",heal:!1,ran:1,mv:4,df:3,hp:38,atk:13,extra:"龙巢火种",act:"炉",tag:"烬"},100:{id:100,n:"镜花冰晶龙",w:"爪",el:"冰",b:"镜花冰棱",u:"极光结界",fx:"冻",gr:13,name:"凛冬女王·镜花冰晶龙",lv:"72",heal:!1,ran:1,mv:4,df:2,hp:32,atk:14,extra:"镜面寒鳞",act:"镀",tag:"碎"},101:{id:101,n:"千年妖树王",w:"杖",el:"森",b:"菌丝寄生",u:"千蕈腐根",fx:"锁",gr:13,name:"森罗腐化者·千年妖树王",lv:"82",heal:!1,ran:2,mv:3,df:3,hp:36,atk:14,extra:"蕈孢催熟",act:"蛊",tag:"林"},102:{id:102,n:"六翼黄金巨神兵",w:"枪",el:"光",b:"黄金长矛",u:"神代裁断",fx:"穿",gr:13,name:"神代守门人·六翼黄金巨神兵",lv:"92",heal:!1,ran:2,mv:4,df:3,hp:37,atk:12,extra:"六翼列阵",act:"列",tag:"钉"},103:{id:103,n:"阿斯特拉",w:"环",el:"星",b:"虚空光锥",u:"次元撕裂",fx:"场",gr:13,name:"次元撕裂者·星界大君阿斯特拉",lv:"97",heal:!1,ran:2,mv:3,df:1,hp:32,atk:13,extra:"星屑坍缩",act:"井",tag:"裂"},104:{id:104,n:"草叶史莱姆",w:"拳",el:"森",b:"软泥冲撞",u:"叶芽分裂弹",fx:"爆",gr:14,name:"草叶史莱姆",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:32,atk:15,extra:"软泥分芽",act:"芽",tag:"蛊"},105:{id:105,n:"疾风角兔",w:"踢",el:"风",b:"角尖飞撞",u:"风驰三连蹬",fx:"连",gr:14,name:"疾风角兔",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:33,atk:13,extra:"蹬地急转",act:"影",tag:"猎"},106:{id:106,n:"哥布林",w:"锤",el:"森",b:"木棒敲击",u:"游荡乱打",fx:"连",gr:14,name:"哥布林",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:34,atk:14,extra:"哨笛呼伴",act:"援",tag:"挑"},107:{id:107,n:"毒鳞沼泽巨蜥",w:"爪",el:"毒",b:"毒鳞啃咬",u:"腐瘴甩尾",fx:"毒",gr:14,name:"毒鳞沼泽巨蜥",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:35,atk:15,extra:"沼泥潜游",act:"影",tag:"瘟"},108:{id:108,n:"嗜血水蛭",w:"爪",el:"血",b:"附着",u:"血潮寄生",fx:"吸",gr:14,name:"嗜血水蛭",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:32,atk:13,extra:"鲜血追踪",act:"猎",tag:"契"},109:{id:109,n:"泥沼妖婆",w:"杖",el:"毒",b:"泥浆弹",u:"迟暮诅咒",fx:"梦",gr:14,name:"泥沼妖婆",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:30,atk:13,extra:"湿泥拖拽",act:"拖",tag:"滞"},110:{id:110,n:"黑曜石像鬼",w:"爪",el:"岩",b:"石翼扑杀",u:"黑曜俯冲",fx:"震",gr:14,name:"黑曜石像鬼",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:34,atk:15,extra:"玄武岩壳",act:"镀",tag:"震"},111:{id:111,n:"青铜发条牛头人",w:"斧",el:"金",b:"齿轮斧",u:"战轴超载",fx:"旋",gr:14,name:"青铜发条牛头人",lv:"—",heal:!1,ran:1,mv:3,df:3,hp:38,atk:13,extra:"松脱发条",act:"律",tag:"拖"},112:{id:112,n:"贪婪拟态怪",w:"爪",el:"金",b:"箱盖噬咬",u:"贪欲吞食",fx:"夺",gr:14,name:"贪婪拟态怪",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:32,atk:14,extra:"吞金箱盖",act:"偷",tag:"默"},113:{id:113,n:"堕落鲜血骑士",w:"剑",el:"血",b:"血刃刺击",u:"逆血宣誓",fx:"吸",gr:14,name:"堕落鲜血骑士",lv:"—",heal:!1,ran:1,mv:3,df:3,hp:36,atk:15,extra:"血誓契约",act:"契",tag:"挑"},114:{id:114,n:"幽灵女仆长",w:"刃",el:"夜",b:"银餐刀",u:"夜宴切分",fx:"连",gr:14,name:"幽灵女仆长",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"餐盘反光",act:"镜",tag:"钉"},115:{id:115,n:"红月石像蝙蝠",w:"爪",el:"血",b:"俯冲刺咬",u:"红月回旋",fx:"吸",gr:14,name:"红月石像蝙蝠",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:35,atk:14,extra:"惊鸣呼群",act:"援",tag:"猎"},116:{id:116,n:"熔岩重锤巨灵",w:"锤",el:"火",b:"熔流锤击",u:"焚岩地裂",fx:"震",gr:14,name:"熔岩重锤巨灵",lv:"—",heal:!1,ran:1,mv:3,df:3,hp:35,atk:15,extra:"热甲迸裂",act:"炉",tag:"震"},117:{id:117,n:"灰烬火蜥蜴",w:"爪",el:"火",b:"炙热撕咬",u:"灰烬喷吐",fx:"爆",gr:14,name:"灰烬火蜥蜴",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:33,atk:13,extra:"舔食余烬",act:"芽",tag:"烬"},118:{id:118,n:"赤鳞双足飞龙",w:"爪",el:"火",b:"龙翼斩",u:"赤鳞俯冲",fx:"潮",gr:14,name:"赤鳞双足飞龙",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:34,atk:14,extra:"侧风拍翼",act:"翎",tag:"炉"},119:{id:119,n:"霜鬃雪原巨魔",w:"拳",el:"冰",b:"寒霜重拳",u:"冰川崩拳",fx:"冻",gr:14,name:"霜鬃雪原巨魔",lv:"—",heal:!1,ran:1,mv:3,df:3,hp:38,atk:15,extra:"冻原恢复",act:"芽",tag:"震"},120:{id:120,n:"冰晶游荡者",w:"环",el:"冰",b:"冰屑",u:"晶簇封锁",fx:"锁",gr:14,name:"冰晶游荡者",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:29,atk:12,extra:"冰镜障壁",act:"镀",tag:"锁"},121:{id:121,n:"极寒雪女",w:"琴",el:"冰",b:"霜音",u:"极寒悲歌",fx:"冻",gr:14,name:"极寒雪女",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:30,atk:13,extra:"冷雾",act:"锁",tag:"眠"},122:{id:122,n:"远古树人",w:"锤",el:"森",b:"木藤拍击",u:"巨根缠绕",fx:"锁",gr:14,name:"远古树人",lv:"—",heal:!1,ran:1,mv:3,df:3,hp:37,atk:15,extra:"老树盘根",act:"挑",tag:"林"},123:{id:123,n:"月光仙子蛾",w:"扇",el:"星",b:"鳞粉撒布",u:"月色迷梦",fx:"梦",gr:14,name:"月光仙子蛾",lv:"—",heal:!1,ran:2,mv:4,df:1,hp:32,atk:12,extra:"月粉诱眠",act:"眠",tag:"滞"},124:{id:124,n:"食人妖花",w:"鞭",el:"毒",b:"藤蔓抽打",u:"腐蚀花雨",fx:"毒",gr:14,name:"食人妖花",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:29,atk:13,extra:"花萼吞卷",act:"拖",tag:"蛊"},125:{id:125,n:"黄金狮身人面兽",w:"爪",el:"光",b:"狮爪斩",u:"斯芬克斯之谜",fx:"破",gr:14,name:"黄金狮身人面兽",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:33,atk:15,extra:"谜题缴械",act:"默",tag:"金"},126:{id:126,n:"太古发条圣骑士",w:"枪",el:"光",b:"齿轮穿刺",u:"黄金审判",fx:"穿",gr:14,name:"太古发条圣骑士",lv:"—",heal:!1,ran:2,mv:3,df:3,hp:37,atk:12,extra:"神罚校正",act:"钉",tag:"昼"},127:{id:127,n:"秘银奇美拉",w:"爪",el:"雷",b:"银角突击",u:"吞魔雷牙",fx:"夺",gr:14,name:"秘银奇美拉",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:35,atk:14,extra:"食魔硬壳",act:"偷",tag:"导"},128:{id:128,n:"虚空行者",w:"刃",el:"星",b:"裂界切断",u:"次元跃杀",fx:"穿",gr:14,name:"虚空行者",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:32,atk:15,extra:"侧翼裂隙",act:"移",tag:"猎"},129:{id:129,n:"星界巨鲲",w:"球",el:"星",b:"星尘吐息",u:"星河倾覆",fx:"潮",gr:14,name:"星界巨鲲",lv:"—",heal:!1,ran:2,mv:4,df:1,hp:30,atk:12,extra:"鲸吞星潮",act:"拖",tag:"潮"},130:{id:130,n:"暗影魔导灵",w:"书",el:"夜",b:"暗星射线",u:"空间陷阱",fx:"场",gr:14,name:"暗影魔导灵",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:31,atk:13,extra:"引力陷阱",act:"井",tag:"默"},131:{id:131,n:"水晶史莱姆",w:"拳",el:"水",b:"水滴扑击",u:"泡沫涌泉",fx:"潮",gr:14,name:"水晶史莱姆",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:35,atk:15,extra:"反射晶膜",act:"镜",tag:"泉"},132:{id:132,n:"熔岩史莱姆",w:"拳",el:"火",b:"熔泥飞溅",u:"炽热爆浆",fx:"爆",gr:14,name:"熔岩史莱姆",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:32,atk:13,extra:"熔体自燃",act:"炉",tag:"烬"},133:{id:133,n:"疾风魔狼",w:"爪",el:"风",b:"双尾扑击",u:"疾风裂牙",fx:"连",gr:14,name:"疾风魔狼",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:33,atk:14,extra:"气味追踪",act:"猎",tag:"援"},134:{id:134,n:"山贼",w:"斧",el:"岩",b:"斧背重劈",u:"山道伏击",fx:"破",gr:14,name:"山贼",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:34,atk:15,extra:"暗哨",act:"援",tag:"偷"},135:{id:135,n:"王城卫兵",w:"枪",el:"光",b:"制式突刺",u:"王城枪阵",fx:"穿",gr:14,name:"王城卫兵",lv:"—",heal:!1,ran:2,mv:3,df:3,hp:38,atk:12,extra:"盾列",act:"挑",tag:"列"},136:{id:136,n:"游侠",w:"弓",el:"风",b:"林间狙击",u:"追猎齐射",fx:"雨",gr:14,name:"游侠",lv:"—",heal:!1,ran:3,mv:3,df:1,hp:29,atk:13,extra:"哨箭",act:"钉",tag:"翎"},137:{id:137,n:"旅行牧师",w:"杖",el:"光",b:"疗伤术",u:"晨祷",fx:"圣",gr:14,name:"旅行牧师",lv:"—",heal:!0,ran:3,mv:3,df:1,hp:30,atk:14,extra:"野地包扎",act:"解",tag:"抚"},138:{id:138,n:"深渊法师",w:"杖",el:"夜",b:"黑雾弹",u:"深渊回响",fx:"场",gr:14,name:"深渊法师",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:31,atk:12,extra:"暗言",act:"默",tag:"渊"},139:{id:139,n:"流浪剑士",w:"剑",el:"风",b:"横斩",u:"风卷残云",fx:"斩",gr:14,name:"流浪剑士",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:35,atk:14,extra:"踏风",act:"影",tag:"震"},140:{id:140,n:"魔法学徒",w:"球",el:"星",b:"魔力弹",u:"星尘爆裂",fx:"爆",gr:14,name:"魔法学徒",lv:"—",heal:!1,ran:2,mv:3,df:1,hp:29,atk:14,extra:"乱序抄写",act:"镜",tag:"环"},141:{id:141,n:"赤鳞岩蛇",w:"爪",el:"火",b:"缠咬",u:"赤鳞绞杀",fx:"锁",gr:14,name:"赤鳞岩蛇",lv:"—",heal:!1,ran:1,mv:4,df:2,hp:33,atk:13,extra:"缠尾",act:"拖",tag:"锁"},142:{id:142,n:"元素精怪",w:"球",el:"森",b:"荧火闪光",u:"地脉回荡",fx:"场",gr:14,name:"元素精怪",lv:"—",heal:!1,ran:2,mv:4,df:1,hp:31,atk:13,extra:"调谐",act:"律",tag:"泉"},143:{id:143,n:"深渊魔兵",w:"刀",el:"夜",b:"断刃斜劈",u:"黯灭狂袭",fx:"连",gr:14,name:"深渊魔兵",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:38,atk:15,extra:"前线传令",act:"援",tag:"列"},144:{id:144,n:"双尾风狼",w:"爪",el:"风",b:"疾咬",u:"尾刃交叉",fx:"连",gr:14,name:"双尾风狼",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:24,atk:11,extra:"侧袭围猎",act:"援",tag:"猎"},145:{id:145,n:"风铃角兔",w:"踢",el:"风",b:"撞角",u:"乱流飞蹬",fx:"快",gr:14,name:"风铃角兔",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:25,atk:12,extra:"掠草闪避",act:"影",tag:"翎"},146:{id:146,n:"猪头人射手",w:"弓",el:"岩",b:"石镞",u:"碎甲齐射",fx:"雨",gr:14,name:"猪头人射手",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:26,atk:13,extra:"碎甲准星",act:"钉",tag:"列"},147:{id:147,n:"猪头人战士",w:"斧",el:"岩",b:"劈砍",u:"横冲直撞",fx:"震",gr:14,name:"猪头人战士",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:27,atk:11,extra:"猪突",act:"挑",tag:"震"},148:{id:148,n:"蓝晶史莱姆",w:"拳",el:"水",b:"水弹",u:"潮晶喷泉",fx:"潮",gr:14,name:"蓝晶史莱姆",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:28,atk:12,extra:"聚水护膜",act:"镀",tag:"潮"},149:{id:149,n:"雷矿史莱姆",w:"拳",el:"雷",b:"放电",u:"电离弹跳",fx:"锁",gr:14,name:"雷矿史莱姆",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:29,atk:13,extra:"蓄电",act:"导",tag:"震"},150:{id:150,n:"织网蛛",w:"爪",el:"毒",b:"吐丝",u:"紫网缚身",fx:"锁",gr:14,name:"织网蛛",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:24,atk:11,extra:"锚丝拉拽",act:"拖",tag:"锁"},151:{id:151,n:"翡翠毒蜂",w:"枪",el:"毒",b:"螫针",u:"蜂群旋雨",fx:"毒",gr:14,name:"翡翠毒蜂",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:25,atk:12,extra:"毒囊共鸣",act:"蛊",tag:"援"},152:{id:152,n:"沙铠蝎",w:"爪",el:"岩",b:"钳击",u:"尾针穿甲",fx:"穿",gr:14,name:"沙铠蝎",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:26,atk:13,extra:"钻沙",act:"影",tag:"钉"},153:{id:153,n:"掠货豺人",w:"刃",el:"风",b:"飞刀",u:"流沙疾袭",fx:"连",gr:14,name:"掠货豺人",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:27,atk:11,extra:"割袋",act:"偷",tag:"猎"},154:{id:154,n:"矿道发条犬",w:"爪",el:"金",b:"钢牙",u:"齿轮碎咬",fx:"破",gr:14,name:"矿道发条犬",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:28,atk:12,extra:"追踪齿轮",act:"猎",tag:"械"},155:{id:155,n:"萤石精灵",w:"球",el:"星",b:"荧弹",u:"棱光折射",fx:"场",gr:14,name:"萤石精灵",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:29,atk:13,extra:"折射镜面",act:"镜",tag:"环"},156:{id:156,n:"银羽鹰",w:"爪",el:"风",b:"翎羽",u:"风切俯冲",fx:"穿",gr:14,name:"银羽鹰",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:24,atk:11,extra:"升空折返",act:"翎",tag:"猎"},157:{id:157,n:"岩巢飞龙",w:"爪",el:"岩",b:"碎石吐息",u:"岩屑天降",fx:"雨",gr:14,name:"岩巢飞龙",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:25,atk:12,extra:"落石震荡",act:"震",tag:"钉"},158:{id:158,n:"食烛幽魂",w:"球",el:"夜",b:"冷焰",u:"烛影咒",fx:"梦",gr:14,name:"食烛幽魂",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:26,atk:13,extra:"残灯燃尽",act:"偷",tag:"眠"},159:{id:159,n:"腐锈链甲兵",w:"枪",el:"血",b:"腐枪",u:"穿心锈刺",fx:"吸",gr:14,name:"腐锈链甲兵",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:27,atk:11,extra:"锈蚀",act:"蛊",tag:"契"},160:{id:160,n:"赤心火精",w:"球",el:"火",b:"火花",u:"岩浆焰舞",fx:"爆",gr:14,name:"赤心火精",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:28,atk:12,extra:"焦土热浪",act:"炉",tag:"烬"},161:{id:161,n:"熔矿蟹",w:"爪",el:"火",b:"灼钳",u:"焦土蜕壳",fx:"震",gr:14,name:"熔矿蟹",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:29,atk:13,extra:"炉渣硬壳",act:"镀",tag:"炉"},162:{id:162,n:"雪脊白狼",w:"爪",el:"冰",b:"霜牙",u:"冻原狼嚎",fx:"冻",gr:14,name:"雪脊白狼",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:24,atk:11,extra:"雪线狼哨",act:"援",tag:"碎"},163:{id:163,n:"冰针蛛",w:"爪",el:"冰",b:"冰针",u:"霜茧陷阱",fx:"锁",gr:14,name:"冰针蛛",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:25,atk:12,extra:"冰丝绞索",act:"拖",tag:"锁"},164:{id:164,n:"孢子伞菇",w:"球",el:"毒",b:"孢弹",u:"昏睡烟幕",fx:"梦",gr:14,name:"孢子伞菇",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:26,atk:13,extra:"粉尘弥漫",act:"眠",tag:"瘟"},165:{id:165,n:"露珠花妖",w:"鞭",el:"森",b:"露刃",u:"花藤夺魂",fx:"吸",gr:14,name:"露珠花妖",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:27,atk:11,extra:"采露",act:"芽",tag:"契"},166:{id:166,n:"裂隙浮眼",w:"球",el:"星",b:"眸光",u:"虚空射线",fx:"穿",gr:14,name:"裂隙浮眼",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:28,atk:12,extra:"窥视弱点",act:"钉",tag:"裂"},167:{id:167,n:"星尘鳐",w:"球",el:"星",b:"流星屑",u:"浮空潮",fx:"场",gr:14,name:"星尘鳐",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:29,atk:13,extra:"漂流星尘",act:"移",tag:"潮"},168:{id:168,n:"撕风狼后",w:"爪",el:"风",b:"裂风爪",u:"兽群围猎",fx:"连",gr:15,name:"撕风狼后",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:24,atk:11,extra:"长嗥集群",act:"援",tag:"猎"},169:{id:169,n:"猪头人督军",w:"斧",el:"岩",b:"巨斧击",u:"山寨践踏",fx:"震",gr:15,name:"猪头人督军",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:25,atk:12,extra:"整军令",act:"列",tag:"援"},170:{id:170,n:"百年史莱姆王",w:"拳",el:"水",b:"水牢",u:"魔核潮汐",fx:"潮",gr:15,name:"百年史莱姆王",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:26,atk:13,extra:"胶质分裂",act:"援",tag:"潮"},171:{id:171,n:"蛛母·夜织",w:"爪",el:"毒",b:"蚀毒牙",u:"千丝筑茧",fx:"毒",gr:15,name:"蛛母·夜织",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:27,atk:11,extra:"蛛网卵囊",act:"援",tag:"蛊"},172:{id:172,n:"赤砂蝎王",w:"爪",el:"火",b:"炽晶钳",u:"沙海毒日",fx:"爆",gr:15,name:"赤砂蝎王",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:28,atk:12,extra:"沙海潜袭",act:"影",tag:"瘟"},173:{id:173,n:"黑铁监工",w:"锤",el:"金",b:"铆钉锤",u:"逆转发条",fx:"震",gr:15,name:"黑铁监工",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:29,atk:13,extra:"紧急维修",act:"镀",tag:"械"},174:{id:174,n:"断崖翼主",w:"爪",el:"风",b:"止空爪",u:"断云龙卷",fx:"潮",gr:15,name:"断崖翼主",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:24,atk:11,extra:"暴风眼",act:"井",tag:"翎"},175:{id:175,n:"无头巡夜爵",w:"剑",el:"夜",b:"斩魂",u:"守夜丧钟",fx:"吸",gr:15,name:"无头巡夜爵",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:25,atk:12,extra:"处刑印",act:"契",tag:"墓"},176:{id:176,n:"炉渣巨蟹",w:"爪",el:"火",b:"铁钳",u:"炉心熔爆",fx:"爆",gr:15,name:"炉渣巨蟹",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:26,atk:13,extra:"焦炭甲胄",act:"挑",tag:"炉"},177:{id:177,n:"白牙霜王",w:"爪",el:"冰",b:"白牙咬",u:"冰原追猎",fx:"冻",gr:15,name:"白牙霜王",lv:"—",heal:!1,ran:1,mv:2,df:1,hp:27,atk:11,extra:"凛冬长啸",act:"援",tag:"碎"},178:{id:178,n:"幻蕈长老",w:"球",el:"森",b:"孢云",u:"百年长眠",fx:"梦",gr:15,name:"幻蕈长老",lv:"—",heal:!1,ran:1,mv:3,df:2,hp:28,atk:12,extra:"休眠孢群",act:"眠",tag:"林"},179:{id:179,n:"观星之瞳",w:"球",el:"星",b:"眼棱",u:"裂隙折光",fx:"场",gr:15,name:"观星之瞳",lv:"—",heal:!1,ran:1,mv:4,df:3,hp:29,atk:13,extra:"观测锁定",act:"钉",tag:"裂"},180:{id:180,n:"白金圣盾卫",w:"盾",el:"光",b:"圣盾压制",u:"破晓列阵",fx:"守",gr:17,name:"白金圣盾卫",lv:"52",heal:!1,ran:1,mv:2,df:6,hp:38,atk:12,extra:"圣盾誓言",act:"挑",tag:"砦",race:"人族",mind:"守护"},181:{id:181,n:"橡木镇枪兵",w:"枪",el:"风",b:"迎面刺",u:"风车回枪",fx:"旋",gr:17,name:"橡木镇枪兵",lv:"7",heal:!1,ran:1,mv:4,df:3,hp:38,atk:12,extra:"交枪",act:"列",tag:"震",race:"人族"},182:{id:182,n:"黑炎重步兵",w:"剑",el:"火",b:"拖刃",u:"黑炎破城",fx:"爆",gr:17,name:"黑炎重步兵",lv:"49",heal:!1,ran:1,mv:4,df:3,hp:38,atk:12,extra:"铁盔",act:"镀",tag:"烬",race:"人族"},183:{id:183,n:"怒海叉手",w:"枪",el:"水",b:"掷叉",u:"退潮绞索",fx:"锁",gr:17,name:"怒海叉手",lv:"24",heal:!1,ran:1,mv:4,df:3,hp:38,atk:12,extra:"抛锚",act:"拖",tag:"锁",race:"蜥蜴人"},184:{id:184,n:"山岳壁卫",w:"盾",el:"岩",b:"铁肩撞",u:"山门不坠",fx:"守",gr:17,name:"山岳壁卫",lv:"39",heal:!1,ran:1,mv:2,df:6,hp:38,atk:12,extra:"山口喝阵",act:"挑",tag:"镀",race:"矮人"},185:{id:185,n:"灰烬矿兵",w:"斧",el:"火",b:"鹤嘴凿",u:"导火爆岩",fx:"破",gr:17,name:"灰烬矿兵",lv:"19",heal:!1,ran:1,mv:4,df:3,hp:38,atk:12,extra:"爆破钉",act:"钉",tag:"炉",race:"矮人"},186:{id:186,n:"翡翠哨弓",w:"弓",el:"风",b:"风引箭",u:"林海逐羽",fx:"雨",gr:17,name:"翡翠哨弓",lv:"31",heal:!1,ran:4,mv:4,df:3,hp:38,atk:12,extra:"风行",act:"翎",tag:"猎",race:"森林精灵"},187:{id:187,n:"弦月夜巡",w:"刃",el:"夜",b:"月下双切",u:"影月连舞",fx:"连",gr:17,name:"弦月夜巡",lv:"43",heal:!1,ran:1,mv:5,df:3,hp:38,atk:12,extra:"潜行",act:"影",tag:"默",race:"暗精灵"},188:{id:188,n:"金鬃戟卫",w:"斧",el:"金",b:"断阵钩",u:"金狮开道",fx:"震",gr:17,name:"金鬃戟卫",lv:"51",heal:!1,ran:1,mv:4,df:3,hp:38,atk:12,extra:"狮吼",act:"挑",tag:"列",race:"狮人"},189:{id:189,n:"影月游骑",w:"刃",el:"冰",b:"霜剪",u:"逐雪风牙",fx:"冻",gr:17,name:"影月游骑",lv:"34",heal:!1,ran:1,mv:5,df:3,hp:38,atk:12,extra:"逐猎",act:"猎",tag:"碎",race:"狼人"},190:{id:190,n:"金鹏哨骑",w:"枪",el:"风",b:"落羽刺",u:"裂空俯冲",fx:"穿",gr:17,name:"金鹏哨骑",lv:"30",heal:!1,ran:1,mv:4,df:3,hp:38,atk:12,extra:"折返",act:"翎",tag:"钉",race:"羽人"},191:{id:191,n:"赤岩斧兵",w:"斧",el:"岩",b:"断木劈",u:"怒岩重击",fx:"破",gr:17,name:"赤岩斧兵",lv:"21",heal:!1,ran:1,mv:4,df:3,hp:38,atk:12,extra:"裂土",act:"震",tag:"挑",race:"兽人"},192:{id:192,n:"苍银翼卫",w:"枪",el:"冰",b:"凝霜刺",u:"银翼冰封",fx:"冻",gr:17,name:"苍银翼卫",lv:"63",heal:!1,ran:1,mv:4,df:3,hp:38,atk:12,extra:"结霜",act:"锁",tag:"列",race:"银龙族"},193:{id:193,n:"红莲翼兵",w:"剑",el:"火",b:"灼鳞斩",u:"龙脊燎原",fx:"爆",gr:17,name:"红莲翼兵",lv:"60",heal:!1,ran:1,mv:4,df:3,hp:38,atk:12,extra:"火翼",act:"炉",tag:"翎",race:"红龙族",mind:"守护"},194:{id:194,n:"暮角弓卒",w:"弓",el:"夜",b:"蚀影箭",u:"昏星封锁",fx:"锁",gr:17,name:"暮角弓卒",lv:"35",heal:!1,ran:4,mv:4,df:3,hp:38,atk:12,extra:"夜哨",act:"援",tag:"默",race:"魔族"},195:{id:195,n:"朽甲门卫",w:"枪",el:"夜",b:"锈枪刺",u:"幽火贯心",fx:"吸",gr:17,name:"朽甲门卫",lv:"40",heal:!1,ran:1,mv:4,df:3,hp:38,atk:12,extra:"卫门",act:"挑",tag:"契",race:"亡灵"},196:{id:196,n:"雷姆",w:"链",el:"冰",b:"水系治愈",u:"冰锥·修玛",fx:"冻",gr:16,name:"鬼族侍从·雷姆",lv:18,heal:!0,ran:1,mv:3,df:5,hp:33,atk:13,extra:"寒链护主",act:"护",tag:"锁",job:"鬼族侍从",bfx:"heal",voice:"退到我身后，好吗？"},197:{id:197,n:"惠惠",w:"杖",el:"火",b:"确认风向",u:"爆裂魔法",fx:"爆",gr:16,name:"爆裂魔法使·惠惠",lv:18,heal:!1,ran:2,mv:3,df:2,hp:33,atk:13,extra:"大声报幕",act:"挑",tag:"烬",job:"爆裂魔法使",bfx:"boost",voice:"等等，角度还差一点！",mind:"守护"},198:{id:198,n:"阿库娅",w:"杖",el:"水",b:"治愈术",u:"神圣净化",fx:"圣",gr:16,name:"大祭司·阿库娅",lv:18,heal:!0,ran:2,mv:3,df:2,hp:33,atk:13,extra:"惹眼祷告",act:"挑",tag:"净",job:"大祭司",bfx:"heal",voice:"等回去以后，要请我喝一杯！"},199:{id:199,n:"达克妮斯",w:"剑",el:"光",b:"誓约壁垒",u:"挺身代受",fx:"守",gr:16,name:"十字骑士·达克妮斯",lv:18,heal:!1,ran:1,mv:3,df:2,hp:33,atk:13,extra:"骑士宣誓",act:"护",tag:"挑",job:"十字骑士",bfx:"shield",voice:"我还可以再挡一次！"},200:{id:200,n:"猫猫",w:"瓶",el:"毒",b:"试毒银针",u:"解毒药与应急处置",fx:"圣",gr:16,name:"采毒药师·猫猫",lv:18,heal:!1,ran:2,mv:3,df:2,hp:33,atk:13,extra:"采样调药",act:"解",tag:"解",job:"采毒药师",bfx:"poison",voice:"这毒液，留一滴给我。"},201:{id:201,n:"菲伦",w:"杖",el:"星",b:"一般攻击魔法",u:"远距离连续狙击",fx:"穿",gr:16,name:"连弹术师·菲伦",lv:18,heal:!1,ran:2,mv:3,df:2,hp:33,atk:13,extra:"魔力隐匿",act:"影",tag:"钉",job:"连弹术师",bfx:"chain",voice:"请把阵线稳住。"},202:{id:202,n:"芙莉莲",w:"杖",el:"光",b:"一般攻击魔法",u:"魔力分析·术式解除",fx:"破",gr:16,name:"精灵魔法使·芙莉莲",lv:18,heal:!1,ran:2,mv:3,df:2,hp:33,atk:13,extra:"魔力隐匿",act:"影",tag:"金",job:"精灵魔法使",bfx:"hit",voice:"我只看一下宝箱里面。"},203:{id:203,n:"雅儿贝德",w:"斧",el:"夜",b:"黑铠护卫",u:"黑翼重装·迎击",fx:"守",gr:16,name:"守护者总管·雅儿贝德",lv:18,heal:!1,ran:1,mv:3,df:5,hp:33,atk:13,extra:"守护者的誓言",act:"挑",tag:"砦",job:"守护者总管",bfx:"shield",voice:"请退后，这里由我守住。",mind:"守护"},204:{id:204,n:"戴尔塔",w:"爪",el:"夜",b:"嗅迹追猎",u:"兽爪·连续撕裂",fx:"连",gr:16,name:"兽族猎手·戴尔塔",lv:18,heal:!1,ran:1,mv:4,df:2,hp:33,atk:13,extra:"侧翼飞扑",act:"移",tag:"猎",job:"兽族猎手",bfx:"dash",voice:"那个最快的，交给我！"},205:{id:205,n:"卡塔莉娜",w:"剑",el:"岩",b:"土隆起",u:"田垄掩护",fx:"守",gr:16,name:"土系贵族学徒·卡塔莉娜",lv:18,heal:!1,ran:1,mv:3,df:2,hp:33,atk:13,extra:"临时包扎",act:"解",tag:"护",job:"土系贵族学徒",bfx:"slow",voice:"这个土质，很适合种菜呢。"},206:{id:206,n:"茅穗",w:"枪",el:"风",b:"挑浪刺",u:"逆风回马",fx:"旋",gr:18,name:"渡口巡枪·茅穗",lv:18,heal:!1,ran:1,mv:3,df:2,hp:33,atk:13,extra:"列枪",act:"挑",tag:"列",job:"渡口巡枪",bfx:"dash",voice:"我在，别让他们碰船！"},207:{id:207,n:"穆石",w:"盾",el:"岩",b:"盾沿猛击",u:"堡门不落",fx:"守",gr:18,name:"黑铁守门人·穆石",lv:18,heal:!1,ran:1,mv:3,df:5,hp:33,atk:13,extra:"引敌",act:"护",tag:"挑",job:"黑铁守门人",bfx:"stun",voice:"靠着盾走！"},208:{id:208,n:"莎缇",w:"刀",el:"水",b:"流浪刀",u:"海雾脱身",fx:"穿",gr:18,name:"逐潮走私客·莎缇",lv:18,heal:!1,ran:1,mv:3,df:2,hp:33,atk:13,extra:"趁雾",act:"影",tag:"偷",job:"逐潮走私客",bfx:"chain",voice:"货丢了能买，命呢？"},209:{id:209,n:"钴芽",w:"锤",el:"火",b:"敲击断层",u:"红炉鼓风",fx:"爆",gr:18,name:"矿脉技师·钴芽",lv:18,heal:!1,ran:1,mv:3,df:5,hp:33,atk:13,extra:"重铸",act:"镀",tag:"炉",job:"矿脉技师",bfx:"break",voice:"退开，岩层要开了！"},210:{id:210,n:"绒枝",w:"瓶",el:"森",b:"甘露药",u:"青苔续命",fx:"圣",gr:18,name:"苔庭花医·绒枝",lv:18,heal:!0,ran:2,mv:3,df:2,hp:33,atk:13,extra:"取露",act:"解",tag:"芽",job:"苔庭花医",bfx:"heal",voice:"还能站起来吗？"},211:{id:211,n:"朔牙",w:"爪",el:"冰",b:"伤口追猎",u:"裂霜双袭",fx:"连",gr:18,name:"兽庭猎手·朔牙",lv:18,heal:!1,ran:1,mv:4,df:2,hp:33,atk:13,extra:"雪爪",act:"影",tag:"猎",job:"兽庭猎手",bfx:"dash",voice:"风里有血味。"},212:{id:212,n:"绯翮",w:"弓",el:"风",b:"刺羽连射",u:"风眼散射",fx:"雨",gr:18,name:"龙庭信使·绯翮",lv:18,heal:!1,ran:2,mv:4,df:2,hp:33,atk:13,extra:"风向",act:"钉",tag:"翎",job:"龙庭信使",bfx:"chain",voice:"小心上方！"},213:{id:213,n:"纳赫",w:"刃",el:"夜",b:"隐身折返",u:"夜行封喉",fx:"毒",gr:18,name:"冻原斥候·纳赫",lv:18,heal:!1,ran:1,mv:4,df:2,hp:33,atk:13,extra:"束口",act:"猎",tag:"默",job:"冻原斥候",bfx:"tele",voice:"熄灯，跟紧我。"},214:{id:214,n:"星砚",w:"书",el:"星",b:"碎片投影",u:"古代咒环",fx:"场",gr:18,name:"遗迹抄录员·星砚",lv:18,heal:!1,ran:2,mv:3,df:2,hp:33,atk:13,extra:"誊写",act:"镜",tag:"井",job:"遗迹抄录员",bfx:"aoe",voice:"别踩到那行符文！"},215:{id:215,n:"白榆",w:"锅",el:"火",b:"恢复浓汤",u:"熔糖宴",fx:"宴",gr:18,name:"旅店厨娘·白榆",lv:18,heal:!0,ran:2,mv:3,df:2,hp:33,atk:13,extra:"热汤",act:"泉",tag:"抚",job:"旅店厨娘",bfx:"heal",voice:"先活下来，晚饭算我的。"},216:{id:216,n:"里塔",w:"琴",el:"音",b:"脉搏调律",u:"第三小节",fx:"奏",gr:18,name:"钟楼唱诗人·里塔",lv:18,heal:!1,ran:2,mv:3,df:2,hp:33,atk:13,extra:"合奏",act:"解",tag:"律",job:"钟楼唱诗人",bfx:"boost",voice:"跟上我的拍子！"},217:{id:217,n:"曜隼",w:"斧",el:"雷",b:"震裂斩",u:"黑云怒战",fx:"震",gr:18,name:"深渊叛将·曜隼",lv:18,heal:!1,ran:1,mv:3,df:5,hp:33,atk:13,extra:"破军",act:"列",tag:"震",job:"深渊叛将",bfx:"break",voice:"交叉掩护！"},218:{id:218,n:"爱蜜莉雅",w:"杖",el:"冰",b:"冰结花",u:"冰之造形·白花庭",fx:"冻",gr:16,name:"银霜术师·爱蜜莉雅",lv:18,heal:!1,ran:2,mv:3,df:2,hp:34,atk:13,extra:"冰晶屏障",act:"砦",tag:"锁",job:"银霜术师",bfx:"slow",voice:"我答应过，要把大家带回家。",base:"冰锥",title:"Re：从零开始的异世界生活",start:"别丢下走得慢的那个人。",weak:"我还听得见，别松手。"},219:{id:219,n:"拉姆",w:"杖",el:"风",b:"风切",u:"风魔法·风葬",fx:"雨",gr:16,name:"千里眼·拉姆",lv:18,heal:!1,ran:2,mv:3,df:2,hp:31,atk:13,extra:"千里眼",act:"钉",tag:"默",job:"千里眼",bfx:"chain",voice:"把风借来一小会儿，足够了。",base:"风刃",title:"Re：从零开始的异世界生活",start:"走反了，了不起的向导。",weak:"不许告诉雷姆。"},220:{id:220,n:"灶门炭治郎",w:"刀",el:"水",b:"水车",u:"火之神神乐·圆舞",fx:"斩",gr:16,name:"水之剑士·灶门炭治郎",lv:18,heal:!1,ran:1,mv:4,df:4,hp:34,atk:13,extra:"隙之线",act:"钉",tag:"猎",job:"水之剑士",bfx:"dash",voice:"把这一口气，送到刀尖！",base:"水面斩",title:"鬼灭之刃",start:"血的气味……还有人活着！",weak:"手还握得住刀。"},221:{id:221,n:"胡蝶忍",w:"刃",el:"毒",b:"蜂牙之舞",u:"蝶之舞·戏弄",fx:"连",gr:16,name:"虫柱·胡蝶忍",lv:18,heal:!1,ran:1,mv:4,df:2,hp:31,atk:13,extra:"藤花调剂",act:"蛊",tag:"蛊",job:"虫柱",bfx:"dash",voice:"您在看哪一只蝴蝶呢？",base:"刺突",title:"鬼灭之刃",start:"笑一笑，别让伤口裂开。",weak:"哎呀，手指有点不听话了。"},222:{id:222,n:"五条悟",w:"球",el:"星",b:"术式反转·赫",u:"虚式·茈",fx:"破",gr:16,name:"咒术教师·五条悟",lv:18,heal:!1,ran:2,mv:3,df:2,hp:34,atk:13,extra:"术式顺转·苍",act:"井",tag:"金",job:"咒术教师",bfx:"hit",voice:"两种颜色叠在一起，会怎样？",base:"咒力弹",title:"咒术回战",start:"站我背后，这堂课不点名。",weak:"不错嘛，居然碰到了。"},223:{id:223,n:"钉崎野蔷薇",w:"锤",el:"血",b:"咒钉齐射",u:"刍灵咒法·簪",fx:"震",gr:16,name:"刍灵术师·钉崎野蔷薇",lv:18,heal:!1,ran:2,mv:3,df:2,hp:34,atk:13,extra:"共鸣",act:"钉",tag:"裂",job:"刍灵术师",bfx:"chain",voice:"数数看，我一共钉了几枚？",base:"飞钉",title:"咒术回战",start:"那个最显眼的，留给我。",weak:"我自己挑的路，让开！"},224:{id:224,n:"雷电将军",w:"枪",el:"雷",b:"神变·恶曜开眼",u:"奥义·梦想真说",fx:"斩",gr:16,name:"鸣雷御前·雷电将军",lv:18,heal:!1,ran:1,mv:3,df:4,hp:34,atk:13,extra:"愿力凝聚",act:"律",tag:"导",job:"鸣雷御前",bfx:"hit",voice:"诸愿归于此刃。",base:"薙刀",title:"原神",start:"诸位，列阵。",weak:"这具身躯，尚能履行职责。"},225:{id:225,n:"胡桃",w:"枪",el:"火",b:"蝶引来生",u:"安神秘法",fx:"吸",gr:16,name:"往生堂堂主·胡桃",lv:18,heal:!1,ran:1,mv:3,df:2,hp:34,atk:13,extra:"血梅香",act:"烬",tag:"炉",job:"往生堂堂主",bfx:"dash",voice:"蝶儿引路，客人慢行！",base:"旗枪",title:"原神",start:"哎，谁往我口袋里塞了张平安符？",weak:"这单生意，自己可不做。"},226:{id:226,n:"芙宁娜",w:"剑",el:"水",b:"孤心沙龙",u:"万众狂欢",fx:"增",gr:16,name:"孤心独舞·芙宁娜",lv:18,heal:!1,ran:1,mv:3,df:2,hp:31,atk:13,extra:"众水的歌者",act:"芽",tag:"列",job:"孤心独舞",bfx:"chain",voice:"掌声，献给场上的每一个人！",base:"独舞之邀",title:"原神",start:"后排的观众也看得清吗？",weak:"幕布还没落下……我能演完。"},227:{id:227,n:"三月七",w:"弓",el:"冰",b:"可爱即是正义",u:"冰刻箭雨",fx:"冻",gr:16,name:"六相冰弓·三月七",lv:18,heal:!1,ran:2,mv:3,df:2,hp:34,atk:13,extra:"六相冰墙",act:"镜",tag:"碎",job:"六相冰弓",bfx:"shield",voice:"来，看镜头！三、二、一！",base:"极寒的弓矢",title:"崩坏：星穹铁道",start:"等等，合照里还少了你！",weak:"相机没摔坏吧？"},228:{id:228,n:"流萤",w:"剑",el:"火",b:"萤火突袭",u:"完全燃烧",fx:"破",gr:16,name:"格拉默铁骑·流萤",lv:18,heal:!1,ran:1,mv:4,df:4,hp:34,atk:13,extra:"铁骑防御",act:"砦",tag:"裂",job:"格拉默铁骑",bfx:"break",voice:"让我选一次，飞向哪里。",base:"骑剑",title:"崩坏：星穹铁道",start:"回程绕个路吧，我记得有家蛋糕店。",weak:"剩下的时间，还够。"},229:{id:229,n:"黄泉",w:"刀",el:"夜",b:"集真赤",u:"残梦尽染·一刀",fx:"连",gr:16,name:"巡海游侠·黄泉",lv:18,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"残梦",act:"默",tag:"默",job:"巡海游侠",bfx:"slow",voice:"念一遍你的名字，我会记住。",base:"鞘击",title:"崩坏：星穹铁道",start:"这座桥……刚才是不是走过？",weak:"别忘了回去的路。"},230:{id:230,n:"亚丝娜",w:"剑",el:"光",b:"步进突刺",u:"星屑穿刺",fx:"连",gr:16,name:"细剑指挥·亚丝娜",lv:18,heal:!1,ran:1,mv:4,df:4,hp:34,atk:13,extra:"前卫切换",act:"砦",tag:"钉",job:"细剑指挥",bfx:"dash",voice:"轮到我了，换位！",base:"闪刺",mind:"守护"},231:{id:231,n:"桐人",w:"刀",el:"夜",b:"突进斩",u:"星爆气流斩",fx:"连",gr:16,name:"逐影剑士·桐人",lv:18,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"两刃架势",act:"律",tag:"猎",job:"逐影剑士",bfx:"dash",voice:"退到我身后。",base:"快斩",mind:"强攻"},232:{id:232,n:"修塔尔克",w:"斧",el:"火",b:"向前一步",u:"闪天击",fx:"破",gr:16,name:"前锋战士·修塔尔克",lv:18,heal:!1,ran:1,mv:4,df:4,hp:34,atk:13,extra:"铁壁",act:"砦",tag:"裂",job:"前锋战士",bfx:"break",voice:"这一次，我不会跑了！",base:"战斧",mind:"守护"},233:{id:233,n:"佐藤和真",w:"弓",el:"风",b:"狙击",u:"绝处逆袭",fx:"穿",gr:16,name:"临机游侠·佐藤和真",lv:18,heal:!1,ran:2,mv:4,df:2,hp:34,atk:13,extra:"偷取",act:"钉",tag:"猎",job:"临机游侠",bfx:"slow",voice:"就赌这一回！",base:"放箭",mind:"谨慎"},234:{id:234,n:"钟离",w:"枪",el:"岩",b:"岩脊",u:"天星",fx:"震",gr:16,name:"岩盾客卿·钟离",lv:18,heal:!1,ran:1,mv:4,df:4,hp:34,atk:13,extra:"玉璋之护",act:"砦",tag:"锁",job:"岩盾客卿",bfx:"stun",voice:"岩为契，护此间。",base:"岩枪",mind:"守护"},235:{id:235,n:"甘雨",w:"弓",el:"冰",b:"冰莲",u:"降众天华",fx:"冻",gr:16,name:"冰弓守望·甘雨",lv:18,heal:!1,ran:2,mv:4,df:2,hp:34,atk:13,extra:"霜华",act:"钉",tag:"锁",job:"冰弓守望",bfx:"slow",voice:"霜落之处，请留神。",base:"霜箭",mind:"谨慎"},236:{id:236,n:"丹恒",w:"枪",el:"风",b:"风切",u:"洞天幻化",fx:"穿",gr:16,name:"云骑枪手·丹恒",lv:18,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"断流",act:"钉",tag:"猎",job:"云骑枪手",bfx:"dash",voice:"只有这一瞬。",base:"云刺",mind:"冷静"},237:{id:237,n:"银狼",w:"球",el:"星",b:"错误码",u:"系统崩溃",fx:"破",gr:16,name:"量子骇客·银狼",lv:18,heal:!1,ran:2,mv:4,df:2,hp:34,atk:13,extra:"弱点植入",act:"钉",tag:"默",job:"量子骇客",bfx:"slow",voice:"找到破绽了。",base:"脉冲",mind:"冷静"},238:{id:238,n:"棘背野猪",w:"爪",el:"岩",b:"冲撞",u:"大地震颤",fx:"震",gr:14,name:"林缘兽·棘背野猪",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"厚皮",act:"砦",tag:"裂",job:"林缘兽",bfx:"dash",voice:"獠牙掀起了碎石。",base:"拱击",mind:"强攻"},239:{id:239,n:"赤爪棕熊",w:"爪",el:"火",b:"拍落",u:"震岳重击",fx:"震",gr:14,name:"山谷兽·赤爪棕熊",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"怒吼",act:"挑",tag:"裂",job:"山谷兽",bfx:"break",voice:"巨爪落地。",base:"横爪",mind:"强攻"},240:{id:240,n:"暮林雄鹿",w:"爪",el:"森",b:"疾冲",u:"角林回响",fx:"穿",gr:14,name:"林间兽·暮林雄鹿",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"林息",act:"芽",tag:"猎",job:"林间兽",bfx:"dash",voice:"林叶簌簌作响。",base:"顶角",mind:"谨慎"},241:{id:241,n:"夜羽蝠",w:"爪",el:"夜",b:"掠影",u:"群翼夜袭",fx:"吸",gr:14,name:"洞窟兽·夜羽蝠",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"尖啸",act:"默",tag:"猎",job:"洞窟兽",bfx:"drain",voice:"翼声逼近。",base:"噬咬",mind:"游击"},242:{id:242,n:"黑巾强盗",w:"刃",el:"夜",b:"侧袭",u:"掠影夺刃",fx:"连",gr:14,name:"拦路贼·黑巾强盗",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"飞沙",act:"钉",tag:"猎",job:"拦路贼",bfx:"dash",voice:"留下钱袋！",base:"割击",mind:"游击"},243:{id:243,n:"山寨弩手",w:"弓",el:"毒",b:"毒矢",u:"连环弩雨",fx:"雨",gr:14,name:"伏兵·山寨弩手",lv:8,heal:!1,ran:2,mv:4,df:2,hp:34,atk:13,extra:"绊索",act:"钉",tag:"蛊",job:"伏兵",bfx:"poison",voice:"放箭！",base:"短弩",mind:"谨慎"},244:{id:244,n:"城防盾兵",w:"盾",el:"岩",b:"推盾",u:"城垒铁壁",fx:"守",gr:14,name:"守备军·城防盾兵",lv:8,heal:!1,ran:1,mv:4,df:4,hp:34,atk:13,extra:"结阵",act:"砦",tag:"砦",job:"守备军",bfx:"stun",voice:"靠紧盾墙！",base:"盾撞",mind:"守护"},245:{id:245,n:"王国枪兵",w:"枪",el:"金",b:"突阵",u:"钢铁枪林",fx:"穿",gr:14,name:"长枪步兵·王国枪兵",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"列枪",act:"钉",tag:"裂",job:"长枪步兵",bfx:"dash",voice:"压上去！",base:"直刺",mind:"冷静"},246:{id:246,n:"黑棘盾卫",w:"盾",el:"夜",b:"黑铁列阵",u:"黑棘壁垒",fx:"守",gr:14,name:"魔王军·黑棘盾卫",lv:8,heal:!1,ran:1,mv:4,df:4,hp:34,atk:13,extra:"代挡",act:"护",tag:"挑",job:"魔王军",bfx:"shield",voice:"立盾！",base:"盾击",mind:"守护"},247:{id:247,n:"灰烬枪卒",w:"枪",el:"火",b:"烬锋突进",u:"熔火冲阵",fx:"爆",gr:14,name:"魔王军·灰烬枪卒",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"断甲",act:"钉",tag:"烬",job:"魔王军",bfx:"dash",voice:"突进！",base:"突刺",mind:"强攻"},248:{id:248,n:"蚀月弩兵",w:"弓",el:"毒",b:"淬毒箭",u:"蚀月箭雨",fx:"雨",gr:14,name:"魔王军·蚀月弩兵",lv:8,heal:!1,ran:2,mv:4,df:2,hp:34,atk:13,extra:"裂甲矢",act:"蛊",tag:"瘟",job:"魔王军",bfx:"poison",voice:"找到你了。",base:"轻弩",mind:"冷静"},249:{id:249,n:"裂隙斥候",w:"刃",el:"星",b:"越隙",u:"虚空猎袭",fx:"连",gr:14,name:"魔王军·裂隙斥候",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"切喉",act:"默",tag:"猎",job:"魔王军",bfx:"dash",voice:"身后。",base:"刃闪",mind:"游击"},250:{id:250,n:"幽火祭司",w:"书",el:"血",b:"血契缝合",u:"血潮祷告",fx:"圣",gr:14,name:"魔王军·幽火祭司",lv:8,heal:!0,ran:1,mv:4,df:4,hp:34,atk:13,extra:"洗罪",act:"解",tag:"返",job:"魔王军",bfx:"heal",voice:"献上鲜血。",base:"血箭",mind:"守护"},251:{id:251,n:"魇铃咒兵",w:"琴",el:"夜",b:"滞音",u:"终夜乐章",fx:"梦",gr:14,name:"魔王军·魇铃咒兵",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"封咒",act:"魇",tag:"眠",job:"魔王军",bfx:"slow",voice:"睡吧。",base:"音刃",mind:"谨慎"},252:{id:252,n:"白桦哨卫",w:"弓",el:"风",b:"穿林箭",u:"穿云箭阵",fx:"雨",gr:14,name:"精灵·白桦哨卫",lv:8,heal:!1,ran:2,mv:4,df:2,hp:34,atk:13,extra:"风羽",act:"翎",tag:"钉",job:"精灵",bfx:"chain",voice:"风向变了。",base:"飞箭",mind:"游击"},253:{id:253,n:"星苔德鲁伊",w:"杖",el:"森",b:"萌芽术",u:"星苔之泉",fx:"圣",gr:14,name:"精灵·星苔德鲁伊",lv:8,heal:!0,ran:1,mv:4,df:4,hp:34,atk:13,extra:"荆棘",act:"林",tag:"泉",job:"精灵",bfx:"heal",voice:"生长吧。",base:"叶刃",mind:"守护"},254:{id:254,n:"赤牙斧手",w:"斧",el:"火",b:"裂甲劈",u:"断岩斩",fx:"震",gr:14,name:"兽人·赤牙斧手",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"狂吼",act:"援",tag:"怒",job:"兽人",bfx:"break",voice:"砍断它！",base:"劈砍",mind:"强攻"},255:{id:255,n:"霜耳猎手",w:"弓",el:"冰",b:"寒钉",u:"凛冬合围",fx:"冻",gr:14,name:"兽人·霜耳猎手",lv:8,heal:!1,ran:2,mv:4,df:2,hp:34,atk:13,extra:"狩印",act:"钉",tag:"碎",job:"兽人",bfx:"freeze",voice:"屏住气。",base:"霜矢",mind:"游击"},256:{id:256,n:"铜炉卫士",w:"锤",el:"岩",b:"震地",u:"地脉重击",fx:"场",gr:14,name:"矮人·铜炉卫士",lv:8,heal:!1,ran:1,mv:4,df:4,hp:34,atk:13,extra:"熔铸",act:"砦",tag:"震",job:"矮人",bfx:"stun",voice:"稳住！",base:"锤击",mind:"守护"},257:{id:257,n:"火硝铳手",w:"炮",el:"火",b:"散火弹",u:"熔炉齐射",fx:"爆",gr:14,name:"矮人·火硝铳手",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"雷管",act:"械",tag:"烬",job:"矮人",bfx:"burn",voice:"着火啦！",base:"铳击",mind:"冷静"},258:{id:258,n:"残甲骸兵",w:"剑",el:"冰",b:"汲魂斩",u:"寒冢剑舞",fx:"吸",gr:14,name:"亡灵·残甲骸兵",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"残响",act:"契",tag:"墓",job:"亡灵",bfx:"drain",voice:"归来。",base:"骨刃",mind:"强攻"},259:{id:259,n:"引魂灯使",w:"球",el:"夜",b:"魂灯弹",u:"迷途幽火",fx:"梦",gr:14,name:"亡灵·引魂灯使",lv:8,heal:!1,ran:2,mv:4,df:2,hp:34,atk:13,extra:"灯缚",act:"锁",tag:"魇",job:"亡灵",bfx:"slow",voice:"灯下有路。",base:"幽灯",mind:"谨慎"},260:{id:260,n:"赤鳞戟手",w:"枪",el:"火",b:"灼翼突袭",u:"赤焰断空",fx:"穿",gr:14,name:"龙裔·赤鳞戟手",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"龙焰",act:"烬",tag:"震",job:"龙裔",bfx:"dash",voice:"向前！",base:"刺击",mind:"强攻"},261:{id:261,n:"青鳞术士",w:"杖",el:"雷",b:"雷弧",u:"雷鳞风暴",fx:"震",gr:14,name:"龙裔·青鳞术士",lv:8,heal:!1,ran:1,mv:4,df:2,hp:34,atk:13,extra:"导雷",act:"导",tag:"裂",job:"龙裔",bfx:"chain",voice:"听雷！",base:"雷球",mind:"冷静"}},groups:["十二女神","格兰托亚","瓦尔哈拉","自由联邦","矮人王国","永歌森林","兽人部族","六芒议会","龙庭","深渊","七美德","七原罪","晨曦与旅人","迷宫领主","魔物与路人","野外首领","异世羁绊","诸族守军","旅途百业"],names:["橡木镇的风车","王城的破晓","星坠港晚潮","永歌林间曲","赤原的战鼓","炉心守望","云端圣环","帝都月蚀","微风与白垩遗迹","叹息荧光毒沼","千机黑铁回廊","永夜绯红古堡","地心红莲裂谷","极光永冬冰原","梦幻千蕈星海","失落黄金神代都","无垠星坠虚空","诸神倒影之塔","云端试炼场"],bgids:[0,1,2,3,4,5,6,7,12,13,14,9,10,11,15,16,8,17]},Vd=[["白垩遗迹","风从断柱间穿过。石阶下传来第二串脚步声。","晴","风蚀王冠","白塔落枪","lane","ring","横移避开枪路","在白石上，第一枚足印终于有了归途。","#79ecd3","砾尾幼狮 狼 风 冰 扑 沙尘牙","蒲公英灯灵 灯 森 火 愈 绒种回春","雾哨隼 翼 风 雷 射 回风翎","白石拱卫 像 岩 风 盾 古垣","噬钟角兽 角 岩 冰 撞 碎钟突 断柱横扫","逐风狮王 狼 风 冰 扑 裂帛爪 风王咆哮"],["荧光毒沼","荧藻亮起时，记得数清水里有几双眼睛。","小雨","千眼孵化","沼心毒莲","petals","scatter","花心危险，退到瓣隙","蛙声回来了。荷叶托着一盏不再发绿的灯。","#adf787","萤囊泽蛛 蛛 毒 火 毒 沼针","绿舌泥鲛 蛇 水 雷 吸 沥水牙","苔衣菌医 蕈 森 火 愈 抽芽","翳翅毒蛾 翼 毒 风 咒 黑粉","垂丝王蛛 蛛 毒 风 缚 丝阱 倒悬月","百瞳泽母 眼 毒 火 毒 苦雨 池底万眼"],["黑铁回廊","被停掉的四座机炉，正在同一刻点火。","晴","过载协议","断轨十字","cross","lane","往斜角移动","齿轮停转，铁门背后传来海潮的声音。","#f6b568","发条侦蜂 翼 雷 冰 射 点火矢","撞针卫兵 铠 金 雷 撞 飞铆钉","熔铁钳虫 甲 火 水 扑 断线钳","校时浮标 眼 雷 岩 盾 绝缘层","磁极重装 像 岩 雷 盾 折光装甲 磁暴涡流","零号炉卫 像 金 雷 撞 钢轨冲槌 锻星重压"],["绯红古堡","镜中的烛光先熄灭了。舞池中央只剩一对鞋印。","雾","月蚀假面","无灯圆舞","ring","split","贴近圆心或退到外圈","第一束晨光穿过了封死的窗。","#ff89aa","绯绸血蝠 翼 血 光 吸 猩红牙","无头侍卫 铠 夜 火 盾 空盔","烛泪伶人 灯 血 水 愈 苍白安魂","蛛网琴师 蛛 音 风 缚 断弦","缄默夫人 灵 夜 光 咒 赴宴请柬 失声华尔兹","棘冠夜侯 铠 血 光 吸 红蔷薇 谢幕之吻"],["红莲裂谷","火瀑往天上流，这里没有能落地的灰烬。","酷热","熔心开裂","逆流火瀑","scatter","cross","散开，离开脚下火印","火瀑落回深谷，石缝里露出一朵白花。","#ff9461","焰脊石蜥 龙 火 水 扑 灼齿","渣壳爆虫 甲 岩 冰 爆 岩浆弹","矿脉火鬼 灯 火 水 爆 喷火口","焦石守卫 像 岩 水 盾 岩栓","沸血猎犬 狼 血 冰 吸 炽痕 飞焰噬心","焚天赤螭 龙 火 水 爆 流火鳞 龙脉喷发"],["永冬冰原","风雪吹散了路标。冰下有一头巨兽随你同行。","大雪","极夜白化","碎冰回响","split","petals","双重落冰，连续变向","冰层裂开，沉睡的渡船露出半截桅杆。","#9ee8ff","针霜幼狼 狼 冰 火 扑 雪噬","镜湖冰蝶 翼 冰 雷 缚 冰羽","白桦雪精 灵 水 火 愈 化雪","流冰石偶 像 冰 岩 盾 封冻外壳","冻土鲸骨 蛇 水 雷 撞 冰川撞击 深水长鸣","冬至白鹿 角 冰 火 缚 霜角 月下冰棺"],["千蕈星海","踩到发光的菌丝时，整座森林都会醒来。","雾","千梦共生","孢子连星","spiral","ring","离开螺旋的下一落点","一颗星从菌盖滚落，原来是只萤火虫。","#ecabff","眠帽小妖 蕈 森 火 咒 梦话","飞絮灵狐 狼 风 雷 扑 扬尘","虹菇医师 蕈 森 火 愈 甘露","蓝毒灯笼 灯 毒 风 毒 苦孢","捕梦花妖 灵 音 夜 缚 千丝缠梦 尖叫花园","星菌大贤者 蕈 森 火 咒 枕下低语 梦海沉降"],["黄金神代都","金钟响了八次，第九次的钟声来自你的胸口。","晴","王权复燃","日轮裁决","fan","lane","退出扇面或绕后","钟锤停在半空。尘土里的钱币重新显出了人像。","#ffda75","镀金圣甲 甲 金 雷 盾 光面甲","晨祷人偶 铠 光 夜 愈 日冕祝祷","沙漏飞蛇 蛇 风 冰 射 沙砾雨","浮金雕像 眼 金 水 咒 逆税","禁卫狮鹫 翼 光 夜 撞 金翅冲锋 羽刃敕令","失冠裁决者 铠 光 夜 撞 天秤斩 黄金圣律"],["星坠虚空","没有地平线，只有越来越近的旧日星辰。","雷雨","引力反转","坠星列阵","grid","spiral","离开方格，远离交点","沉入黑暗的群星又一颗颗亮起来。","#ada4ff","陨尘窥伺者 眼 星 夜 射 光棱","裂隙蠕虫 蛇 夜 光 吸 真空咬","反重力蛛 蛛 星 岩 缚 锚线","游星灵体 灵 雷 水 爆 等离子","吞星甲兽 甲 夜 光 撞 引力钳 崩解奇点","天外观测者 眼 星 夜 咒 星轨切线 银河倒灌"],["诸神倒影之塔","塔顶没有王座。守门者记得每一个曾来过的名字。","晴","万相归一","镜天轮转","mirror","cross","避开镜像与本体两道光刃","最后一面镜子映出了入口。塔外，风正穿过白垩石柱。","#86e8fd","折光剑影 铠 光 夜 扑 破镜","哀鸣棱镜 眼 音 雷 咒 谐振","镜泉白灵 灵 水 雷 愈 净水","明暗双生 角 夜 光 盾 暮帷","苍穹守门龙 龙 星 夜 爆 流星尾 天门禁锁","无名镜皇 龙 星 光 射 倒影裁断 诸天返照"]].map(([en,Da,Lr,bn,Ii,Vt,Fe,ut,on,Xt,...$e],Bt)=>{const Ja={扑:["爪","dash","猎","翎","游击","突猎"],撞:["锤","break","震","裂","强攻","破军"],射:["弓","slow","导","钉","冷静","狙击"],毒:["球","poison","蛊","瘟","谨慎","毒蚀"],爆:["杖","burn","烬","震","冷静","爆破"],吸:["刃","drain","偷","契","强攻","汲血"],缚:["环","slow","锁","碎","冷静","束缚"],愈:["杖","heal","芽","返","谨慎","治疗"],咒:["书","slow","默","魇","冷静","封咒"],盾:["盾","shield","挑","砦","守护","守卫"]},Bl=$e.map((A,Ze)=>{const[Ma,Mn,Tn,tn,st,An,Ve]=A.split(" "),[le,re,ln,nn,ya,Me]=Ja[st],Ie=Ze===5?3:Ze===4?1:0,Xe=262+6*Bt+Ze,On="弓杖球环书".includes(le)?3:1,dn={id:Xe,n:Ma,name:en+"·"+Ma,w:le,el:Tn,b:An,u:Ve||Ma+"·觉醒",fx:"",gr:19,lv:5+Bt*3,heal:st==="愈",ran:On,mv:st==="扑"?6:st==="盾"?2:4,df:st==="盾"?4:2,hp:36,atk:14,extra:An+"·追式",act:ln,tag:nn,job:Me,base:On>1?"流弹":"爪击",bfx:re,mind:ya,voice:Ze===5?Da:"……",echo:{shape:Mn,weak:tn,role:st,rank:Ie,floor:Bt,slot:Ze,color:Xt,form:bn,special:Ii,pattern:Vt,second:Fe,tip:ut}};return So.U[Xe]=dn,dn});return{title:en,intro:Da,weather:Lr,form:bn,special:Ii,pattern:Vt,second:Fe,tip:ut,outro:on,color:Xt,units:Bl}});So.groups.push("回响迷宫");const Dd={DB:So,skins9:[[5,13,"bonnet",2],[1,15,"witch",1],[5,12,"flower",1],[3,16,"armor",1],[6,14,"leaf",2],[10,13,"moon",1],[11,11,"elf",2],[0,11,"horn",1],[0,18,"wolf",1],[7,12,"ribbon",1],[7,14,"scarf",0],[2,17,"beard",0],[3,12,"pirate",1],[4,16,"glass",2],[6,14,"elf",1],[17,21,"wolf",3],[11,15,"horn",2],[0,18,"mask",0],[8,23,"glass",1],[1,11,"chef",3],[9,11,"veil",1],[0,15,"horn",0],[11,10,"elf",1],[9,13,"bonnet",2],[1,14,"none",0],[0,13,"none",2],[11,13,"none",0],[7,13,"none",0],[18,23,"flower",1],[1,13,"none",1],[20,21,"none",2],[9,12,"flower",2],[2,14,"none",1],[21,13,"none",1],[7,3,"ribbon",1],[1,13,"scarf",0],[4,7,"band",0],[7,14,"cap",0],[1,15,"armor",0],[20,21,"ribbon",1],[1,14,"scarf",0],[20,13,"mask",1],[7,15,"band",0],[7,15,"band",0],[7,14,"band",0],[1,13,"band",0],[1,4,"mask",0],[8,14,"cap",0],[2,21,"armor",0],[1,15,"armor",0],[1,15,"horn",0],[4,13,"horn",0],[14,18,"mask",1],[20,13,"horn",1],[11,15,"hood",2],[18,8,"horn",2],[3,14,"elf",1],[6,10,"elf",2],[4,16,"wolf",0],[2,12,"cat",1],[7,15,"beard",0],[3,16,"beard",0],[11,17,"skull",0],[10,13,"veil",2],[15,16,"horn",0],[5,14,"horn",1]],URLS:{panorama:"https://i.imgant.com/v2/L2lssj6.jpeg",echoAtlas:"https://i.imgant.com/v2/qGD46yi.png",arena:"https://imgant.com/v2/xoaRNxk.jpeg",army0:"https://imgant.com/v2/pmTl44v.png",army1:"https://imgant.com/v2/0Eg8l8L.png",army2:"https://imgant.com/v2/ZtP34pk.png",army3:"https://imgant.com/v2/qVFvtHW.png",army4:"https://imgant.com/v2/e0dMlC5.png",army5:"https://imgant.com/v2/pgpBnNe.png",army6:"https://imgant.com/v2/PGCKtCa.png",lords:"https://imgant.com/v2/lRukli2.jpeg",main:"https://imgant.com/v2/sIUxMZ7.jpeg",maps0:"https://imgant.com/v2/ok1u15p.jpeg",maps1:"https://imgant.com/v2/CjkZd4p.jpeg",mob0:"https://imgant.com/v2/SnjMpRO.png",mob1:"https://imgant.com/v2/psa5fM0.png",mob2:"https://imgant.com/v2/26FsZyc.png",mob3:"https://imgant.com/v2/lDq9yW2.png",mob4:"https://imgant.com/v2/ukdkrw5.png",npc0:"https://imgant.com/v2/oDALs3Q.jpeg",npc1:"https://imgant.com/v2/byUcDwR.jpeg",npc2:"https://imgant.com/v2/eURmAfe.jpeg",npc3:"https://imgant.com/v2/ofTdBam.jpeg",npc4:"https://imgant.com/v2/2OVmGh5.jpeg",npc5:"https://imgant.com/v2/PAXzDRC.jpeg",party:"https://imgant.com/v2/196BbUp.png",guard0:"https://imgant.com/v2/x8PkdUR.jpeg",guard1:"https://imgant.com/v2/cGGq3F4.jpeg",guard2:"https://imgant.com/v2/n8xLvUU.jpeg",p0:"https://imgant.com/v2/4O0avUy.jpeg",p1:"https://imgant.com/v2/xh3ivkG.jpeg",p2:"https://imgant.com/v2/F23AmCV.jpeg",p3:"https://imgant.com/v2/nJ7wnoz.jpeg",p4:"https://imgant.com/v2/bohzJf2.jpeg",p5:"https://imgant.com/v2/C6b9Y2D.jpeg",p6:"https://imgant.com/v2/UpJtpfJ.jpeg",p7:"https://imgant.com/v2/S1Opv13.jpeg",p8:"https://imgant.com/v2/bgzhdNf.jpeg",p9:"https://imgant.com/v2/PeRzyc8.jpeg",p10:"https://imgant.com/v2/YbQRo3J.jpeg",p11:"https://imgant.com/v2/orgxAGC.jpeg",p12:"https://imgant.com/v2/hGMxYzT.jpeg",p13:"https://imgant.com/v2/lvOjSg8.jpeg",p14:"https://imgant.com/v2/zGXaw04.jpeg",p15:"https://imgant.com/v2/vO6iFIZ.jpeg",p16:"https://imgant.com/v2/vDwue6Y.jpeg",p17:"https://imgant.com/v2/HPJXR1f.jpeg",p18:"https://imgant.com/v2/y7sYasB.jpeg",p19:"https://imgant.com/v2/F6dhpRk.jpeg",p20:"https://imgant.com/v2/NSH6psa.jpeg",p21:"https://imgant.com/v2/WvGOQng.jpeg",p22:"https://imgant.com/v2/DVZUYCA.jpeg",p23:"https://imgant.com/v2/yHKPFJl.jpeg",p24:"https://imgant.com/v2/wJTFuYD.jpeg",p25:"https://imgant.com/v2/rL99UaK.jpeg",p26:"https://imgant.com/v2/wVH8sAA.jpeg",p27:"https://imgant.com/v2/uE8tITu.jpeg",p28:"https://imgant.com/v2/N0myi6q.jpeg",p29:"https://imgant.com/v2/QuW6IiO.jpeg",p30:"https://imgant.com/v2/0UfflFX.jpeg",p31:"https://imgant.com/v2/bZPzhlh.jpeg",p32:"https://imgant.com/v2/JgDdqIu.jpeg",p33:"https://imgant.com/v2/pfC0Ni4.jpeg",p34:"https://imgant.com/v2/fecrCrQ.jpeg",p35:"https://imgant.com/v2/So09Qbj.jpeg",p36:"https://imgant.com/v2/QmvNIXr.jpeg",p37:"https://imgant.com/v2/TJSdgnA.jpeg",p38:"https://imgant.com/v2/MQ6nz9V.jpeg",p40:"https://imgant.com/v2/eXVE5ax.jpeg",p41:"https://imgant.com/v2/LD3xqek.jpeg",p42:"https://imgant.com/v2/8f5R54B.jpeg",p442:"https://imgant.com/v2/nvBCUgv.jpeg",p44:"https://imgant.com/v2/q1APBrg.jpeg",p45:"https://imgant.com/v2/ouOX9tt.jpeg",p46:"https://imgant.com/v2/h4puDJr.jpeg",p47:"https://imgant.com/v2/68coHGX.jpeg",p48:"https://imgant.com/v2/AYFIIi6.jpeg",p49:"https://imgant.com/v2/mzBBgEN.jpeg",p50:"https://imgant.com/v2/JKjkRxR.jpeg",p51:"https://imgant.com/v2/nxpm2tt.jpeg",p53:"https://imgant.com/v2/Sy1GPLD.jpeg",p54:"https://imgant.com/v2/lFXzgs0.jpeg",p55:"https://imgant.com/v2/wuLokCf.jpeg",p56:"https://imgant.com/v2/KEZJU9B.jpeg",p57:"https://imgant.com/v2/5F6wFFU.jpeg",p58:"https://imgant.com/v2/8bUmdZs.jpeg",p59:"https://imgant.com/v2/3FJzm33.jpeg",p60:"https://imgant.com/v2/fUTlu7y.jpeg",p61:"https://imgant.com/v2/ksAwSYV.jpeg",p62:"https://imgant.com/v2/iCSGlVD.jpeg",p63:"https://imgant.com/v2/psO6XaX.jpeg",p64:"https://imgant.com/v2/cq8o1ju.jpeg",p65:"https://imgant.com/v2/VTEZ8UV.jpeg",p66:"https://imgant.com/v2/NBvUiq5.png",p67:"https://imgant.com/v2/3KPVqv5.jpeg",p68:"https://imgant.com/v2/Lz38xYJ.jpeg",p69:"https://imgant.com/v2/0603kHw.jpeg",p70:"https://imgant.com/v2/PbCAHTI.jpeg",p71:"https://imgant.com/v2/2tUyNkg.jpeg",p72:"https://imgant.com/v2/y16u5vn.png",p73:"https://imgant.com/v2/zXT5xPz.jpeg",p74:"https://imgant.com/v2/tptCSOI.png",p75:"https://imgant.com/v2/k8kzOot.jpeg",p76:"https://imgant.com/v2/7mpspuU.jpeg",p77:"https://imgant.com/v2/9UY9hac.jpeg",p78:"https://imgant.com/v2/iABp4Gt.jpeg",p79:"https://imgant.com/v2/S8UGgys.jpeg",p80:"https://imgant.com/v2/IKutIPP.jpeg",p81:"https://imgant.com/v2/VCzqdUD.jpeg",p82:"https://imgant.com/v2/RsuNEXp.jpeg",p83:"https://imgant.com/v2/IiBfbgV.jpeg",p84:"https://imgant.com/v2/IkvIg2U.jpeg",p85:"https://imgant.com/v2/4FBY1Uq.jpeg",p86:"https://imgant.com/v2/WMaVeaM.jpeg",p87:"https://imgant.com/v2/w3ru9Io.jpeg",p88:"https://imgant.com/v2/zZak26y.jpeg",p89:"https://imgant.com/v2/wVVCW4P.jpeg",p90:"https://imgant.com/v2/s3ko4we.jpeg",p91:"https://imgant.com/v2/sLBCj8C.jpeg",p92:"https://imgant.com/v2/tU1pNYR.jpeg",p93:"https://imgant.com/v2/RmW1dOE.jpeg",p94:"https://imgant.com/v2/PIHmY22.jpeg",crest:"https://imgant.com/v2/AGpCguH.jpeg",female:"https://imgant.com/v2/4W5T71O.jpeg",neutral:"https://imgant.com/v2/hAMbQna.jpeg",front:"https://imgant.com/v2/JRCha4u.png",atlas0:"https://imgant.com/v2/LfBpUvp.jpeg",atlas1:"https://imgant.com/v2/uwvXFt3.jpeg",atlas2:"https://imgant.com/v2/BnGfnMG.jpeg",atlas3:"https://imgant.com/v2/jUszld4.jpeg",atlas4:"https://imgant.com/v2/wsGlmdf.jpeg",atlas5:"https://imgant.com/v2/x9bOYWS.jpeg",atlas6:"https://imgant.com/v2/7nabInu.jpeg"}},Ha={196:{id:196,slot:0,name:"雷姆",job:"鬼族侍从",lv:18,el:"冰",w:"链",trait:"救护队友，寒链引敌",work:"Re：从零开始的异世界生活",alias:["雷姆","蕾姆","Rem"],arts:[["水系治愈","heal",1,!1,""],["寒链护主","taunt",1,!1,""],["冰锥·修玛","freeze",2,!0,""]],sheet:0,cell:0,jp:"ここは、レムにお任せください。",cn:"这里就交给雷姆吧。",male:!1},197:{id:197,slot:1,name:"惠惠",job:"爆裂魔法使",lv:18,el:"火",w:"杖",trait:"爆裂一次，随后脱力",work:"为美好的世界献上祝福！",alias:["惠惠","慧慧","めぐみん"],arts:[["确认风向","music",1,!1,""],["大声报幕","boost",1,!1,""],["爆裂魔法","hit",1,!0,""]],sheet:0,cell:1,jp:"この一撃に、すべてを！",cn:"把一切都押在这一击上！",male:!1},198:{id:198,slot:2,name:"阿库娅",job:"大祭司",lv:18,el:"水",w:"杖",trait:"吸引敌意，净化复苏",work:"为美好的世界献上祝福！",alias:["阿库娅","阿克娅","Aqua"],arts:[["治愈术","heal",1,!1,""],["惹眼祷告","taunt",1,!1,""],["神圣净化","revive",1,!0,""]],sheet:0,cell:2,jp:"みんな、顔を上げなさい！",cn:"大家都抬起头来！",male:!1},199:{id:199,slot:3,name:"达克妮斯",job:"十字骑士",lv:18,el:"光",w:"剑",trait:"引敌、全队护盾",work:"为美好的世界献上祝福！",alias:["达克妮斯","达克尼斯","拉拉蒂娜"],arts:[["誓约壁垒","shield",1,!1,""],["骑士宣誓","taunt",1,!1,""],["挺身代受","shield",1,!0,""]],sheet:0,cell:3,jp:"私が、盾になる！",cn:"由我来当盾！",male:!1},200:{id:200,slot:4,name:"猫猫",job:"采毒药师",lv:18,el:"毒",w:"瓶",trait:"毒针消耗，配药净化",work:"药屋少女的呢喃",alias:["猫猫","猫猫药师","猫猫姑娘"],arts:[["试毒银针","poison",1,!1,""],["采样调药","heal",1,!1,""],["解毒药与应急处置","heal",1,!0,""]],sheet:0,cell:4,jp:"毒なら、調べてみます。",cn:"如果是毒，我来查。",male:!1},201:{id:201,slot:5,name:"菲伦",job:"连弹术师",lv:18,el:"星",w:"杖",trait:"远距多段穿甲",work:"葬送的芙莉莲",alias:["菲伦","费伦","菲伦小姐","Fern"],arts:[["一般攻击魔法","hit",3,!1,""],["魔力隐匿","shield",1,!1,""],["远距离连续狙击","pierce",5,!1,""]],sheet:0,cell:5,jp:"そこ、隙があります。",cn:"那里有破绽。",male:!1},202:{id:202,slot:6,name:"芙莉莲",job:"精灵魔法使",lv:18,el:"光",w:"杖",trait:"解析术式，群体削盾",work:"葬送的芙莉莲",alias:["芙莉莲","芙丽莲","Frieren"],arts:[["一般攻击魔法","hit",2,!1,""],["魔力隐匿","shield",1,!1,""],["魔力分析·术式解除","scan",1,!0,""]],sheet:1,cell:0,jp:"もう、仕組みはわかったよ。",cn:"我已经看懂原理了。",male:!1},203:{id:203,slot:7,name:"雅儿贝德",job:"守护者总管",lv:18,el:"夜",w:"斧",trait:"重铠嘲讽，黑翼反击",work:"OVERLORD",alias:["雅儿贝德","雅尔贝德","Albedo"],arts:[["黑铠护卫","taunt",1,!1,""],["守护者的誓言","shield",1,!1,""],["黑翼重装·迎击","hit",2,!0,""]],sheet:1,cell:1,jp:"一歩も、通しません。",cn:"一步也别想过。",male:!1},204:{id:204,slot:8,name:"戴尔塔",job:"兽族猎手",lv:18,el:"夜",w:"爪",trait:"嗅迹削盾，连爪追击",work:"我想成为影之强者！",alias:["戴尔塔","德尔塔","Delta"],arts:[["嗅迹追猎","scan",1,!1,""],["侧翼飞扑","hit",3,!1,""],["兽爪·连续撕裂","hit",6,!1,""]],sheet:1,cell:2,jp:"獲物、見つけた！",cn:"发现猎物！",male:!1},205:{id:205,slot:9,name:"卡塔莉娜",job:"土系贵族学徒",lv:18,el:"岩",w:"剑",trait:"翻土破盾，田垄掩护",work:"转生成为了只有乙女游戏破灭Flag的邪恶大小姐",alias:["卡塔莉娜","卡塔莉娜·克拉艾斯","卡塔丽娜"],arts:[["土隆起","break",1,!1,""],["临时包扎","heal",1,!1,""],["田垄掩护","shield",1,!0,""]],sheet:1,cell:3,jp:"畑は、私が守るわ！",cn:"田地由我保护！",male:!1},218:{id:218,slot:10,name:"爱蜜莉雅",job:"银霜术师",lv:18,el:"冰",w:"杖",trait:"冰花冻结，结晶护盾",work:"Re：从零开始的异世界生活",alias:["爱蜜莉雅","艾米莉亚","Emilia"],arts:[["冰结花","freeze",1,!1,""],["冰晶屏障","shield",1,!1,""],["冰之造形·白花庭","freeze",2,!0,""]],sheet:2,cell:0,jp:"氷の花、咲いて！",cn:"冰花，绽放吧！",male:!1},219:{id:219,slot:11,name:"拉姆",job:"千里眼",lv:18,el:"风",w:"杖",trait:"侦察破绽，风压延迟",work:"Re：从零开始的异世界生活",alias:["拉姆","鬼族拉姆","Ram"],arts:[["风切","hit",2,!1,""],["千里眼","scan",1,!1,""],["风魔法·风葬","wind",3,!0,""]],sheet:2,cell:1,jp:"風よ、切り裂け。",cn:"风啊，撕开它。",male:!1},220:{id:220,slot:12,name:"灶门炭治郎",job:"水之剑士",lv:18,el:"水",w:"刀",trait:"水刃削盾，火舞灼烧",work:"鬼灭之刃",alias:["灶门炭治郎","炭治郎","竈門炭治郎"],arts:[["水车","hit",2,!1,""],["隙之线","scan",1,!1,""],["火之神神乐·圆舞","burn",3,!0,"火"]],sheet:2,cell:2,jp:"みんなで、生きて帰ろう！",cn:"大家一起活着回去！",male:!0},221:{id:221,slot:13,name:"胡蝶忍",job:"虫柱",lv:18,el:"毒",w:"刃",trait:"毒刃蚀伤，藤花解毒",work:"鬼灭之刃",alias:["胡蝶忍","蝴蝶忍","虫柱"],arts:[["蜂牙之舞","poison",1,!1,""],["藤花调剂","heal",1,!1,""],["蝶之舞·戏弄","poison",4,!1,""]],sheet:2,cell:3,jp:"薬が効くまで、少しだけ。",cn:"再等片刻，药就生效了。",male:!1},222:{id:222,slot:14,name:"五条悟",job:"咒术教师",lv:18,el:"星",w:"球",trait:"推拉调序，术式穿甲",work:"咒术回战",alias:["五条悟","五条老师","五条先生"],arts:[["术式反转·赫","break",1,!1,""],["术式顺转·苍","wind",1,!0,""],["虚式·茈","pierce",2,!0,""]],sheet:2,cell:4,jp:"さて、ここまでにしようか。",cn:"好了，就到这里吧。",male:!0},223:{id:223,slot:15,name:"钉崎野蔷薇",job:"刍灵术师",lv:18,el:"血",w:"锤",trait:"飞钉连击，共鸣裂甲",work:"咒术回战",alias:["钉崎野蔷薇","野蔷薇","釘崎野薔薇"],arts:[["咒钉齐射","hit",3,!1,""],["共鸣","break",1,!1,""],["刍灵咒法·簪","pierce",3,!0,""]],sheet:2,cell:5,jp:"狙いは、もう決まったわ。",cn:"目标早就定好了。",male:!1},224:{id:224,slot:16,name:"雷电将军",job:"鸣雷御前",lv:18,el:"雷",w:"枪",trait:"愿力蓄势，拔刀回魔",work:"原神",alias:["雷电将军","雷电影","雷神巴尔泽布"],arts:[["神变·恶曜开眼","hit",2,!1,""],["愿力凝聚","boost",1,!1,""],["奥义·梦想真说","hit",4,!0,""]],sheet:3,cell:0,jp:"この刃で、道を開く。",cn:"以此刃开路。",male:!1},225:{id:225,slot:17,name:"胡桃",job:"往生堂堂主",lv:18,el:"火",w:"枪",trait:"灼烧牵制，奥义汲取",work:"原神",alias:["胡桃","往生堂堂主","胡堂主"],arts:[["蝶引来生","burn",1,!1,""],["血梅香","poison",1,!1,""],["安神秘法","drain",2,!0,""]],sheet:3,cell:1,jp:"道に迷ったら、こっちだよ！",cn:"迷路了就往这边来！",male:!1},226:{id:226,slot:18,name:"芙宁娜",job:"孤心独舞",lv:18,el:"水",w:"剑",trait:"歌声治疗，全队增幅",work:"原神",alias:["芙宁娜","芙芙","芙寧娜"],arts:[["孤心沙龙","hit",2,!0,""],["众水的歌者","heal",1,!1,""],["万众狂欢","boost",1,!0,""]],sheet:3,cell:2,jp:"さあ、幕を上げよう！",cn:"来吧，拉开帷幕！",male:!1},227:{id:227,slot:19,name:"三月七",job:"六相冰弓",lv:18,el:"冰",w:"弓",trait:"冰盾受击反射，箭雨冻结",work:"崩坏：星穹铁道",alias:["三月七","小三月","March 7th"],arts:[["可爱即是正义","shield",1,!1,""],["六相冰墙","shield",1,!0,""],["冰刻箭雨","freeze",3,!0,""]],sheet:3,cell:3,jp:"この瞬間、逃さないよ！",cn:"这一刻，我可不会错过！",male:!1},228:{id:228,slot:20,name:"流萤",job:"格拉默铁骑",lv:18,el:"火",w:"剑",trait:"突袭耗血，燃烧穿甲",work:"崩坏：星穹铁道",alias:["流萤","萨姆","格拉默铁骑"],arts:[["萤火突袭","break",2,!1,""],["铁骑防御","shield",1,!1,""],["完全燃烧","pierce",4,!0,""]],sheet:3,cell:4,jp:"今度は、私が選ぶ。",cn:"这一次，由我选择。",male:!1},229:{id:229,slot:21,name:"黄泉",job:"巡海游侠",lv:18,el:"夜",w:"刀",trait:"两层残梦后方可拔刀",work:"崩坏：星穹铁道",alias:["黄泉","巡海游侠黄泉"],arts:[["集真赤","slow",2,!1,""],["残梦","scan",1,!1,""],["残梦尽染·一刀","pierce",5,!0,""]],sheet:3,cell:5,jp:"この一太刀を、忘れない。",cn:"这一刀，我会记住。",male:!1},230:{id:230,slot:22,name:"亚丝娜",job:"细剑指挥",lv:18,el:"光",w:"剑",trait:"切换前卫，细剑穿刺",work:"刀剑神域",alias:["亚丝娜","结城明日奈","Asuna"],arts:[["步进突刺","hit",2,!1,""],["前卫切换","boost",1,!1,""],["星屑穿刺","pierce",5,!1,""]],sheet:4,cell:0,jp:"次は、私の番だね。",cn:"接下来轮到我了。",male:!1},231:{id:231,slot:23,name:"桐人",job:"逐影剑士",lv:18,el:"夜",w:"刀",trait:"两刃蓄势，七段连击",work:"刀剑神域",alias:["桐人","桐谷和人","Kirito"],arts:[["突进斩","hit",2,!1,""],["两刃架势","boost",1,!1,""],["星爆气流斩","hit",7,!1,""]],sheet:4,cell:1,jp:"ここで、一気に行く！",cn:"现在，一鼓作气！",male:!0},232:{id:232,slot:24,name:"修塔尔克",job:"前锋战士",lv:18,el:"火",w:"斧",trait:"斧击碎甲，坚守前排",work:"葬送的芙莉莲",alias:["修塔尔克","休塔尔克","Stark"],arts:[["向前一步","taunt",1,!1,""],["铁壁","shield",1,!1,""],["闪天击","break",2,!1,""]],sheet:4,cell:2,jp:"怖いけど、逃げない！",cn:"虽然害怕，我也不会逃！",male:!0},233:{id:233,slot:25,name:"佐藤和真",job:"临机游侠",lv:18,el:"风",w:"弓",trait:"狙击穿甲，危急时汲取",work:"为美好的世界献上祝福！",alias:["佐藤和真","和真","佐藤和眞"],arts:[["狙击","pierce",1,!1,""],["偷取","drain",1,!1,""],["绝处逆袭","hit",3,!1,""]],sheet:4,cell:3,jp:"今だ、作戦どおりに！",cn:"就是现在，按计划来！",male:!0},234:{id:234,slot:26,name:"钟离",job:"岩盾客卿",lv:18,el:"岩",w:"枪",trait:"玉璋护队，天星震慑",work:"原神",alias:["钟离","岩王帝君","摩拉克斯"],arts:[["岩脊","hit",2,!1,""],["玉璋之护","shield",1,!0,""],["天星","stun",1,!0,""]],sheet:4,cell:4,jp:"約束は、必ず守る。",cn:"契约一定会履行。",male:!0},235:{id:235,slot:27,name:"甘雨",job:"冰弓守望",lv:18,el:"冰",w:"弓",trait:"冰莲引敌，霜箭冻结",work:"原神",alias:["甘雨","月海亭秘书"],arts:[["冰莲","taunt",1,!1,""],["霜华","hit",2,!1,""],["降众天华","freeze",3,!0,""]],sheet:4,cell:5,jp:"雪よ、静かに降りて。",cn:"雪啊，静静落下。",male:!1},236:{id:236,slot:28,name:"丹恒",job:"云骑枪手",lv:18,el:"风",w:"枪",trait:"迟缓目标承受额外枪伤",work:"崩坏：星穹铁道",alias:["丹恒","列车护卫丹恒"],arts:[["风切","slow",2,!1,""],["断流","break",1,!1,""],["洞天幻化","hit",4,!1,""]],sheet:4,cell:6,jp:"退路は、確保した。",cn:"退路已留好。",male:!0},237:{id:237,slot:29,name:"银狼",job:"量子骇客",lv:18,el:"星",w:"球",trait:"植入队友武器弱点",work:"崩坏：星穹铁道",alias:["银狼","星核猎手银狼"],arts:[["错误码","slow",1,!1,""],["弱点植入","implant",1,!1,""],["系统崩溃","break",3,!1,""]],sheet:4,cell:7,jp:"弱点、ひとつ追加。",cn:"追加一个弱点。",male:!1},400:{id:400,slot:30,name:"魈",job:"护法夜叉",lv:18,el:"风",w:"枪",trait:"奥义耗血，坠击穿甲",work:"原神",alias:["魈","降魔大圣","护法夜叉"],arts:[["风轮两立","hit",2,!1,""],["逐风踏空","wind",1,!1,""],["靖妖傩舞","pierce",3,!0,""]],sheet:8,cell:0,jp:"ここからは、俺が引き受ける。",cn:"接下来由我接手。",male:!0},401:{id:401,slot:31,name:"刻晴",job:"玉衡剑客",lv:18,el:"雷",w:"剑",trait:"雷楔破盾，巡游六斩",work:"原神",alias:["刻晴","玉衡星"],arts:[["星斗归位","hit",2,!1,""],["雷楔追击","break",1,!1,""],["天街巡游","hit",6,!0,""]],sheet:8,cell:1,jp:"迷ってる時間はないわ！",cn:"没时间犹豫了！",male:!1},402:{id:402,slot:32,name:"夜兰",job:"幽谷密探",lv:18,el:"水",w:"弓",trait:"牵丝控速，探查弱点",work:"原神",alias:["夜兰","幽谷蕙兰"],arts:[["萦络纵命","slow",2,!1,""],["破局矢","scan",1,!1,""],["渊图玲珑","hit",3,!0,""]],sheet:8,cell:2,jp:"糸は、もう張ってあるわ。",cn:"线已经布好了。",male:!1},403:{id:403,slot:33,name:"八重神子",job:"鸣神宫司",lv:18,el:"雷",w:"杖",trait:"布樱叠层，奥义引雷",work:"原神",alias:["八重神子","八重宫司","鸣神大社宫司"],arts:[["杀生樱","hit",2,!1,""],["狐影移行","boost",1,!1,""],["天狐霆雷","hit",3,!0,""]],sheet:8,cell:3,jp:"さて、どこまで耐えられるかのう。",cn:"且看你能撑到几时。",male:!1},404:{id:404,slot:34,name:"神里绫华",job:"白鹭剑姬",lv:18,el:"冰",w:"剑",trait:"冰华定身，霜风多段",work:"原神",alias:["神里绫华","白鹭公主","神里綾華"],arts:[["神里流·冰华","freeze",2,!1,""],["霰步","shield",1,!1,""],["神里流·霜灭","hit",5,!0,""]],sheet:8,cell:4,jp:"雪の舞を、ご覧ください。",cn:"请看这支雪之舞。",male:!1},405:{id:405,slot:35,name:"枫原万叶",job:"浪人武士",lv:18,el:"风",w:"刀",trait:"群体延迟，风场追斩",work:"原神",alias:["枫原万叶","万叶"],arts:[["千早振","wind",2,!0,""],["乱岚拨止","scan",1,!1,""],["万叶之一刀","hit",3,!0,""]],sheet:8,cell:5,jp:"風が、道を教えてくれる。",cn:"风会指明道路。",male:!0},406:{id:406,slot:36,name:"宵宫",job:"烟火弓手",lv:18,el:"火",w:"弓",trait:"烟火留印，队友引爆",work:"原神",alias:["宵宫","长野原宵宫"],arts:[["焰硝庭火","burn",1,!1,""],["连珠焰矢","hit",3,!1,""],["琉金云间草","burn",2,!0,""]],sheet:8,cell:6,jp:"今夜の花火、見逃さんといて！",cn:"今晚的烟花可别错过！",male:!1},407:{id:407,slot:37,name:"纳西妲",job:"草木贤者",lv:18,el:"森",w:"书",trait:"连接目标，集体增幅",work:"原神",alias:["纳西妲","小吉祥草王","布耶尔"],arts:[["所闻遍计","scan",1,!0,""],["灭净三业","hit",2,!0,""],["心景幻成","boost",1,!0,""]],sheet:8,cell:7,jp:"小さな芽にも、力があるの。",cn:"小小的嫩芽也有力量。",male:!1},408:{id:408,slot:38,name:"艾尔海森",job:"镜光书记",lv:18,el:"森",w:"剑",trait:"集镜追加奥义段数",work:"原神",alias:["艾尔海森","教令院书记官"],arts:[["共相·理式摹写","hit",2,!1,""],["琢光镜","pierce",1,!1,""],["殊境·显象缚结","hit",3,!0,""]],sheet:8,cell:8,jp:"検証は、これで十分だ。",cn:"验证到此就够了。",male:!0},409:{id:409,slot:39,name:"妮露",job:"莲光舞者",lv:18,el:"水",w:"剑",trait:"纯水森队奥义额外绽放",work:"原神",alias:["妮露","祖拜尔剧场舞者"],arts:[["七域舞步","hit",3,!1,""],["旋舞步","heal",1,!1,""],["浮莲舞步","hit",2,!0,""]],sheet:8,cell:9,jp:"みんな、一緒に踊ろう！",cn:"大家，一起跳舞吧！",male:!1},410:{id:410,slot:40,name:"那维莱特",job:"潮律审判官",lv:18,el:"水",w:"杖",trait:"回收水滴，重击耗血",work:"原神",alias:["那维莱特","最高审判官","那維萊特"],arts:[["泪水啊，我必偿还","hit",2,!0,""],["源水之滴","heal",1,!1,""],["衡平推裁","pierce",3,!0,""]],sheet:8,cell:10,jp:"静粛に。審理を始める。",cn:"肃静，开始审理。",male:!0},411:{id:411,slot:41,name:"娜维娅",job:"刺玫炮手",lv:18,el:"岩",w:"炮",trait:"裂晶装填，礼炮齐射",work:"原神",alias:["娜维娅","刺玫会会长"],arts:[["典仪式晶火","break",2,!1,""],["裂晶装填","shield",1,!1,""],["霰弹协同射击","hit",4,!0,""]],sheet:8,cell:11,jp:"全員、傘の後ろへ！",cn:"所有人，到伞后面来！",male:!1},412:{id:412,slot:42,name:"温迪",job:"风吟诗人",lv:18,el:"风",w:"弓",trait:"风场调序，琴声回魔",work:"原神",alias:["温迪","巴巴托斯","吟游诗人温迪"],arts:[["高天之歌","wind",2,!1,""],["风之弦","music",1,!1,""],["风神之诗","wind",3,!0,""]],sheet:8,cell:12,jp:"歌と一緒に、風に乗ろう！",cn:"乘着歌声和风出发吧！",male:!0},413:{id:413,slot:43,name:"可莉",job:"火花骑士",lv:18,el:"火",w:"瓶",trait:"弹跳灼烧，火花追击",work:"原神",alias:["可莉","火花骑士"],arts:[["蹦蹦炸弹","burn",2,!1,""],["诡雷","hit",3,!1,""],["轰轰火花","burn",3,!0,""]],sheet:8,cell:13,jp:"みんな、離れてね！",cn:"大家，离远一点哦！",male:!1},414:{id:414,slot:44,name:"迪卢克",job:"晨曦剑士",lv:18,el:"火",w:"剑",trait:"三段挥击，火鸟灼烧",work:"原神",alias:["迪卢克","晨曦酒庄主人"],arts:[["逆焰之刃","hit",3,!1,""],["灼热之锋","burn",1,!1,""],["黎明","burn",2,!0,""]],sheet:8,cell:14,jp:"夜明けは、もう近い。",cn:"黎明就要到来。",male:!0},415:{id:415,slot:45,name:"姬子",job:"列车领航员",lv:18,el:"火",w:"炮",trait:"敌人破防后追加火力",work:"崩坏：星穹铁道",alias:["姬子","列车领航员姬子"],arts:[["熔核爆裂","burn",2,!0,""],["乘胜追击","scan",1,!1,""],["天坠之火","hit",3,!0,""]],sheet:8,cell:15,jp:"軌道を合わせて。発射！",cn:"校准轨道，发射！",male:!1},416:{id:416,slot:46,name:"瓦尔特",job:"重力行者",lv:18,el:"星",w:"杖",trait:"重力减速，黑洞禁锢",work:"崩坏：星穹铁道",alias:["瓦尔特","瓦尔特·杨","瓦尔特杨"],arts:[["虚空断界","slow",3,!1,""],["重力屏障","shield",1,!1,""],["拟似黑洞","stun",2,!0,""]],sheet:8,cell:16,jp:"重力からは、逃げられない。",cn:"你逃不出重力的束缚。",male:!0},417:{id:417,slot:47,name:"卡芙卡",job:"夜幕猎手",lv:18,el:"雷",w:"刀",trait:"引爆持续伤害",work:"崩坏：星穹铁道",alias:["卡芙卡","星核猎手卡芙卡"],arts:[["月光摩挲","poison",2,!1,""],["连奏","hit",2,!1,""],["悲剧尽头的颤音","burn",2,!0,""]],sheet:8,cell:17,jp:"さあ、合図を聞いて。",cn:"来，听我的信号。",male:!1},418:{id:418,slot:48,name:"景元",job:"神策将军",lv:18,el:"雷",w:"枪",trait:"积累神君，轮末追击",work:"崩坏：星穹铁道",alias:["景元","神策将军"],arts:[["紫霄震曜","hit",2,!0,""],["神君蓄势","boost",1,!1,""],["身吾为阵","hit",3,!0,""]],sheet:8,cell:18,jp:"今こそ、勝機だ。",cn:"此刻便是胜机。",male:!0},419:{id:419,slot:49,name:"符玄",job:"太卜阵师",lv:18,el:"星",w:"书",trait:"分担队友伤害，低血自愈一次",work:"崩坏：星穹铁道",alias:["符玄","太卜符玄"],arts:[["太微行棋","shield",1,!0,""],["灵台示影","heal",1,!1,""],["天律大衍","hit",2,!0,""]],sheet:8,cell:19,jp:"この陣は、崩させぬ。",cn:"此阵绝不容破。",male:!1},420:{id:420,slot:50,name:"拉芙塔莉雅",job:"亚人剑士",lv:18,el:"光",w:"剑",trait:"守护队友，刺破重甲",work:"盾之勇者成名录",alias:["拉芙塔莉雅"],arts:[["幻光斩","hit",2,!1,""],["守望之剑","shield",1,!1,""],["光刃贯突","pierce",4,!1,""]],sheet:9,cell:0,jp:"私も、一緒に戦います。",cn:"我也会与你一起战斗。",male:!1},421:{id:421,slot:51,name:"朱菜",job:"鬼人巫女",lv:18,el:"光",w:"书",trait:"解析削盾，结界护队",work:"关于我转生变成史莱姆这档事",alias:["朱菜","修娜"],arts:[["术式解析","scan",1,!1,""],["清净祈祷","heal",1,!1,""],["织光结界","shield",1,!0,""]],sheet:9,cell:1,jp:"皆さん、私のそばへ。",cn:"大家，请到我身边来。",male:!1},422:{id:422,slot:52,name:"米莉姆",job:"破坏暴君",lv:18,el:"星",w:"拳",trait:"连拳蓄势，龙星碎甲",work:"关于我转生变成史莱姆这档事",alias:["米莉姆","蜜莉姆","米莉姆·纳瓦"],arts:[["龙拳连打","hit",3,!1,""],["蜂蜜补给","boost",1,!1,""],["龙星爆发","break",3,!0,""]],sheet:9,cell:2,jp:"よーし、本気で行くのだ！",cn:"好，要动真格啦！",male:!1},423:{id:423,slot:53,name:"休比",job:"机凯种",lv:18,el:"星",w:"炮",trait:"解析武装，贯穿单体",work:"游戏人生",alias:["休比"],arts:[["演算测距","scan",1,!1,""],["机装展开","shield",1,!1,""],["典开·贯星","pierce",4,!1,""]],sheet:9,cell:3,jp:"解析終了。次は、守る。",cn:"解析完毕。接下来，守护。",male:!1},424:{id:424,slot:54,name:"吉普莉尔",job:"天翼种",lv:18,el:"光",w:"书",trait:"术式识破，天击清场",work:"游戏人生",alias:["吉普莉尔"],arts:[["空间偏移","wind",1,!1,""],["未知解析","scan",1,!1,""],["天击","hit",3,!0,""]],sheet:9,cell:4,jp:"では、ひとつ試しましょう。",cn:"那么，就来试一试。",male:!1},425:{id:425,slot:55,name:"洛琪希",job:"水圣魔法师",lv:18,el:"水",w:"杖",trait:"水雾迟缓，骤雨凝冰",work:"无职转生",alias:["洛琪希","洛琪希老师"],arts:[["水炮","hit",2,!1,""],["泥沼","slow",1,!0,""],["豪雷积雨云","freeze",3,!0,""]],sheet:9,cell:5,jp:"詠唱を、よく聞いてください。",cn:"请仔细听好咏唱。",male:!1},426:{id:426,slot:56,name:"艾莉丝",job:"狂犬剑士",lv:18,el:"火",w:"剑",trait:"逼近引敌，快剑穿甲",work:"无职转生",alias:["艾莉丝"],arts:[["斜身连斩","hit",3,!1,""],["迎击架势","taunt",1,!1,""],["光之太刀","pierce",4,!1,""]],sheet:9,cell:6,jp:"ここは、あたしに任せて！",cn:"这里交给我！",male:!1},427:{id:427,slot:57,name:"蜘蛛子",job:"白织",lv:18,el:"夜",w:"刃",trait:"蛛毒拖延，空间切割",work:"转生成蜘蛛又怎样！",alias:["蜘蛛子"],arts:[["剧毒之牙","poison",1,!1,""],["黏丝结网","slow",1,!1,""],["空间切断","pierce",3,!1,""]],sheet:9,cell:7,jp:"よし、逃げ道はある。",cn:"好，还有退路。",male:!1},428:{id:428,slot:58,name:"阿尔法",job:"七影之首",lv:18,el:"夜",w:"剑",trait:"影剑掩护，横扫穿甲",work:"我想成为影之强者！",alias:["阿尔法"],arts:[["影步连斩","hit",2,!1,""],["暗影屏障","shield",1,!1,""],["漆黑剑阵","pierce",4,!0,""]],sheet:9,cell:8,jp:"全員、配置について。",cn:"全员就位。",male:!1},429:{id:429,slot:59,name:"莉丝妲黛",job:"治愈女神",lv:18,el:"光",w:"杖",trait:"治疗回魔，群体复苏",work:"慎重勇者",alias:["莉丝妲黛"],arts:[["愈合","heal",1,!1,""],["微光补给","music",1,!1,""],["紧急复苏","revive",1,!0,""]],sheet:9,cell:9,jp:"まだ、間に合うわ！",cn:"现在还来得及！",male:!1},430:{id:430,slot:60,name:"丽日御茶子",job:"无重力使",lv:18,el:"星",w:"拳",trait:"浮空延迟，掩护队友",work:"我的英雄学院",alias:["丽日御茶子"],arts:[["失重触碰","wind",1,!1,""],["落地救援","shield",1,!1,""],["浮空解放","slow",1,!0,""]],sheet:9,cell:10,jp:"大丈夫、受け止めるよ！",cn:"没事的，我会接住你！",male:!1},431:{id:431,slot:61,name:"夏提雅",job:"吸血鬼真祖",lv:18,el:"血",w:"枪",trait:"汲取回复，长枪突刺",work:"OVERLORD",alias:["夏提雅"],arts:[["血之狂乱","drain",1,!1,""],["骑士挑衅","taunt",1,!1,""],["滴管长枪","pierce",4,!1,""]],sheet:9,cell:11,jp:"さあ、お相手いたします。",cn:"来吧，由我迎战。",male:!1},432:{id:432,slot:62,name:"菲洛",job:"菲洛鸟女王",lv:18,el:"风",w:"爪",trait:"疾行支援，群体踢击",work:"盾之勇者成名录",alias:["菲洛"],arts:[["旋风踢","wind",2,!1,""],["疾风加护","boost",1,!1,""],["女王突进","hit",4,!0,""]],sheet:9,cell:12,jp:"もっと、速く走れるよ！",cn:"我还能跑得更快！",male:!1},433:{id:433,slot:63,name:"诗乃",job:"冰之狙击手",lv:18,el:"冰",w:"炮",trait:"远程测距，精准穿甲",work:"刀剑神域",alias:["诗乃"],arts:[["贯穿射击","pierce",1,!1,""],["弹道观测","scan",1,!1,""],["远距狙击","pierce",3,!1,""]],sheet:9,cell:13,jp:"風は読めた。撃つよ。",cn:"风向确认，开火。",male:!1},434:{id:434,slot:64,name:"希露菲叶特",job:"无咏唱术师",lv:18,el:"风",w:"杖",trait:"无咏唱救援，风压调序",work:"无职转生",alias:["希露菲叶特","希露菲"],arts:[["无声治愈","heal",1,!1,""],["风盾","shield",1,!1,""],["风之回廊","wind",3,!0,""]],sheet:9,cell:14,jp:"そばにいるよ。大丈夫。",cn:"我就在这里，别担心。",male:!1},435:{id:435,slot:65,name:"艾姬多娜",job:"强欲魔女",lv:18,el:"星",w:"书",trait:"解析回魔，迟滞全场",work:"Re：从零开始的异世界生活",alias:["艾姬多娜"],arts:[["术式拆解","scan",1,!1,""],["茶会邀约","music",1,!1,""],["求知之庭","slow",2,!0,""]],sheet:9,cell:15,jp:"その答え、実に興味深いね。",cn:"这个答案真有意思。",male:!1},436:{id:436,slot:66,name:"贝塔",job:"影之记录者",lv:18,el:"夜",w:"刃",trait:"侦察弱点，鼓舞全队",work:"我想成为影之强者！",alias:["贝塔"],arts:[["双影斩","hit",2,!1,""],["战场笔记","scan",1,!1,""],["七影纪行","boost",1,!0,""]],sheet:9,cell:16,jp:"この先も、書き留めます。",cn:"后面的故事我也会记下。",male:!1},437:{id:437,slot:67,name:"摩尔迦纳",job:"怪盗向导",lv:18,el:"风",w:"剑",trait:"风系调序，单体急救",work:"女神异闻录5",alias:["摩尔迦纳","摩尔加纳","Mona"],arts:[["加尔","wind",1,!1,""],["迪亚","heal",1,!1,""],["玛哈加尔","wind",3,!0,""]],sheet:9,cell:17,jp:"道案内は、ワガハイに任せろ！",cn:"带路就交给吾辈！",male:!0},438:{id:438,slot:68,name:"乔巴",job:"船医",lv:18,el:"森",w:"拳",trait:"诊疗解毒，防御强化",work:"航海王",alias:["乔巴","托尼托尼·乔巴"],arts:[["应急包扎","heal",1,!1,""],["腕力强化","taunt",1,!1,""],["毛皮强化","shield",1,!0,""]],sheet:9,cell:18,jp:"おれが、治してみせる！",cn:"我一定会治好你的！",male:!0},439:{id:439,slot:69,name:"猫咪老师",job:"妖怪保镖",lv:18,el:"光",w:"爪",trait:"引敌护卫，妖力横扫",work:"夏目友人帐",alias:["猫咪老师","猫先生","猫咪老师·斑"],arts:[["招财戏法","taunt",1,!1,""],["守夜","heal",1,!1,""],["斑之威压","hit",2,!0,""]],sheet:9,cell:19,jp:"まったく、世話が焼けるな。",cn:"真是让人操心啊。",male:!0}},Wd=[["https://imgant.com/v2/LfBpUvp.jpeg",3,2],["https://imgant.com/v2/uwvXFt3.jpeg",2,2],["https://imgant.com/v2/wsGlmdf.jpeg",3,2],["https://imgant.com/v2/x9bOYWS.jpeg",3,2],["https://imgant.com/v2/bmzogoM.jpeg",4,2],["https://imgant.com/v2/eURmAfe.jpeg",4,4],["https://imgant.com/v2/ofTdBam.jpeg",4,4],["https://imgant.com/v2/JRCha4u.png",4,4],["https://i.imgant.com/v2/byUQZQC.jpeg",5,4],["https://i.imgant.com/v2/Bkl6sI2.jpeg",5,4]];for(const en of Object.values(Ha)){const{id:Da,name:Lr,job:bn,w:Ii,el:Vt,lv:Fe,arts:ut,trait:on}=en,Xt=ut.some(Bt=>Bt[1]==="taunt"),$e=ut.some(Bt=>Bt[1]==="heal");So.U[Da]={fx:$e?"圣":"连",gr:16,mv:3,df:Xt?4:2,hp:Xt?40:$e?30:34,atk:13,ran:"弓杖炮书瓶".includes(Ii)?3:1,act:"连",tag:Vt,...So.U[Da],id:Da,n:Lr,job:bn,name:bn+"·"+Lr,el:Vt,w:Ii,lv:Fe,heal:$e,b:ut[0][0],extra:ut[1][0],u:ut[2][0],mind:on,bfx:ut[0][1]}}const Za=(()=>{const en=document.getElementById("turn"),Da=window.huohu,Lr=!1,bn=So.U,Ii={T0:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/T0.webp",T1:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/T1.webp",T2:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/T2.webp",T3:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/T3.webp",S0:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/S0.webp",G0:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/G0.webp",cedar:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/cedar.webp",snow:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/snow.webp",stars:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/stars.webp"},Vt=t=>en.querySelector(t),Fe=t=>[...en.querySelectorAll(t)],ut=t=>Array.isArray(t)?t:[],on=(t,r,p)=>Math.min(Math.max(+t||0,r),p),Xt=(t,r=0)=>t!=null&&t!==""&&Number.isFinite(+t)?+t:r,$e=Math.round,Bt=t=>String(t??"").replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[r]),Ja=t=>String(t??"").replace(/[\r\n【】]/g," ").slice(0,48),Bl=["微风与白垩遗迹","叹息荧光毒沼","千机黑铁回廊","永夜绯红古堡","地心红莲裂谷","极光永冬冰原","梦幻千蕈星海","失落黄金神代都","无垠星坠虚空","诸神倒影之塔"],A="一二三四五六七八九十",Ze=["S0","T0","T3","T1","T3","T2","T0","G0","T1","G0"],Ma=["先攻击座狼。座狼濒危，暴君会吞噬坐骑回血，改用狂暴双刃。","斩下一颗蛇首后，三次我方行动内用火封口。拖得太久，蛇首会再生。","生命降到三成时魔像熔炉过载。防御可规避地板陷阱。","血刺吸取生命。化蝠后，用光或火系群攻照出真身。","地脉每三轮大涨潮。看见预告时选择登高，避开熔岩。","护盾反射远程法术。火焰驱寒，十层寒意冻结。叹息时击碎浮冠。","倒下前会扎根续命。须在六次我方行动内斩断四根，一段攻击斩一根。","圣辉大崩解倒数六十息。只有 80 级以上的攻击能击穿贤者之石。","断层残影延迟三次行动爆发。被锁定时防御，坠入虚空无法回溯。","六位 95 级以上挑战者，九重无弱点的完美烙印。每阶洗礼恢复全队，最终迎战五位模仿自己招式的分身。"],Mn={0:{id:0,name:"露米娅",full:"光之女神·露米娅",job:"晨光巡礼",group:"十二女神",lv:"∞",el:"光",w:"杖",arts:[["晨星祝福","heal",1,!1,""],["黎明折光","shield",1,!0,""],["永恒圣辉之躯","heal",1,!0,""]],trait:"净化治疗 · 护盾 · 净化治疗",slot:0,male:!1,jp:"夜明けを、ここに。",cn:"把黎明借给你们。",role:"神性投影"},1:{id:1,name:"诺夜",full:"暗之女神·诺夜",job:"安眠月幕",group:"十二女神",lv:"∞",el:"夜",w:"伞",arts:[["催眠月尘","slow",1,!1,""],["月尘摇篮","music",1,!0,""],["夜幕庇护","shield",1,!0,""]],trait:"迟滞 · 回魔 · 护盾",slot:1,male:!1,jp:"今夜は、もう眠って。",cn:"今晚就安心睡吧。",role:"神性投影"},2:{id:2,name:"伊芙利雅",full:"龙神·伊芙利雅·乌洛波洛斯",job:"星环守护",group:"十二女神",lv:"∞",el:"星",w:"环",arts:[["逆鳞光轮","hit",3,!1,""],["鳞星回溯","revive",1,!1,""],["原初星环","shield",1,!0,""]],trait:"攻击 · 复苏治疗 · 护盾",slot:2,male:!1,jp:"私の子には触れさせない。",cn:"不许碰我的孩子。",role:"神性投影"},3:{id:3,name:"伊格妮丝",full:"火之女神·伊格妮丝",job:"熔炉拳师",group:"十二女神",lv:"∞",el:"火",w:"拳",arts:[["熔心重击","burn",2,!1,""],["烙印传火","boost",1,!0,""],["烈焰熔炉","burn",3,!0,""]],trait:"灼烧 · 提升 BP · 灼烧",slot:3,male:!1,jp:"炉の火よ、燃え上がれ！",cn:"炉火，烧起来！",role:"神性投影"},4:{id:4,name:"芙琉",full:"水之女神·芙琉",job:"潮汐引航",group:"十二女神",lv:"∞",el:"水",w:"杖",arts:[["母河清泉","heal",1,!1,""],["支流涌动","music",1,!0,""],["星坠潮汐","wind",3,!0,""]],trait:"净化治疗 · 回魔 · 推迟行动",slot:4,male:!1,jp:"潮が変わります。",cn:"潮向要变了。",role:"神性投影"},5:{id:5,name:"希尔芙",full:"风之女神·希尔芙",job:"逐风琴使",group:"十二女神",lv:"∞",el:"风",w:"琴",arts:[["风弦疾奏","music",1,!0,""],["拨风换弦","wind",2,!1,""],["逐风长歌","boost",1,!0,""]],trait:"回魔 · 推迟行动 · 提升 BP",slot:5,male:!1,jp:"風に乗って、先へ！",cn:"乘着风，往前去！",role:"神性投影"},6:{id:6,name:"泰拉",full:"土之女神·泰拉",job:"岩脊镇守",group:"十二女神",lv:"∞",el:"岩",w:"锤",arts:[["岩脊坠","break",2,!1,""],["大地隆起","shield",1,!1,""],["山岳重压","stun",2,!0,""]],trait:"碎甲 · 护盾 · 眩晕",slot:6,male:!1,jp:"大地よ、支えておくれ。",cn:"大地啊，托住他们。",role:"神性投影"},7:{id:7,name:"维尔蒂亚",full:"森之女神·维尔蒂亚",job:"森林祝祷",group:"十二女神",lv:"∞",el:"森",w:"书",arts:[["萌芽祷言","heal",1,!1,""],["种子契约","shield",1,!1,""],["千树春醒","revive",1,!0,""]],trait:"净化治疗 · 护盾 · 复苏治疗",slot:7,male:!1,jp:"芽吹く時が来ました。",cn:"到发芽的时候了。",role:"神性投影"},8:{id:8,name:"琉璃",full:"冰之女神·琉璃",job:"凝时冰冠",group:"十二女神",lv:"∞",el:"冰",w:"杖",arts:[["霜华晶刺","freeze",2,!1,""],["雪镜封息","shield",1,!1,""],["绝对零度之冠","freeze",3,!0,""]],trait:"冻结 · 护盾 · 冻结",slot:8,male:!1,jp:"この一瞬を、氷の中へ。",cn:"把这一瞬封进冰里。",role:"神性投影"},9:{id:9,name:"艾尔米娜",full:"炼金女神·艾尔米娜",job:"炼金圣匠",group:"十二女神",lv:"∞",el:"金",w:"书",arts:[["点金术","scan",1,!1,""],["转金镀甲","shield",1,!0,""],["贤者熔金阵","pierce",2,!0,""]],trait:"解析削盾 · 护盾 · 穿甲",slot:9,male:!1,jp:"材料はもう揃ったわ。",cn:"材料已经齐了。",role:"神性投影"},10:{id:10,name:"艾希亚",full:"空间女神·艾希亚",job:"星门使者",group:"十二女神",lv:"∞",el:"星",w:"环",arts:[["折叠次元","wind",2,!1,""],["折跃置换","boost",1,!1,""],["星门共振","pierce",4,!0,""]],trait:"推迟行动 · 提升 BP · 穿甲",slot:10,male:!1,jp:"出口なら、すぐそこよ。",cn:"出口就在那边。",role:"神性投影"},11:{id:11,name:"洛音",full:"音律女神·洛音·清初",job:"清音乐师",group:"十二女神",lv:"∞",el:"音",w:"琴",arts:[["弦上回音","music",1,!1,""],["重奏前拍","boost",1,!1,""],["天籁交响","music",1,!0,""]],trait:"回魔 · 提升 BP · 回魔",slot:11,male:!1,jp:"もう一度、最初の音から。",cn:"再来一次，从第一个音开始。",role:"神性投影"},12:{id:12,name:"奥古斯都",full:"奥古斯都·冯·格兰托亚",job:"圣辉仁王",group:"格兰托亚王国",lv:"97",el:"光",w:"剑",arts:[["王者剑","hit",2,!1,""],["王旗集结","boost",1,!0,""],["破晓天穹斩","break",3,!0,""]],trait:"攻击 · 提升 BP · 碎甲",slot:12,male:!0,jp:"王は最後に退くものだ。",cn:"王应当最后一个撤退。",role:"可出战"},13:{id:13,name:"莱昂纳多",full:"莱昂纳多·冯·格兰托亚",job:"银羽统帅",group:"格兰托亚王国",lv:"87",el:"星",w:"枪",arts:[["龙骑突刺","pierce",2,!1,""],["银枪钉翼","slow",2,!1,""],["苍穹流星群","hit",4,!0,""]],trait:"穿甲 · 迟滞 · 攻击",slot:13,male:!0,jp:"空はまだ空いてるぜ。",cn:"天上还有路呢。",role:"可出战"},14:{id:14,name:"尤里乌斯",full:"尤里乌斯·冯·格兰托亚",job:"金库监察",group:"格兰托亚王国",lv:"72",el:"金",w:"书",arts:[["绝对价值剖析","scan",1,!1,""],["价格冻结","slow",1,!1,""],["等价契约法则","boost",1,!0,""]],trait:"解析削盾 · 迟滞 · 提升 BP",slot:14,male:!0,jp:"その代価、計算済みです。",cn:"代价已经算清了。",role:"可出战"},15:{id:15,name:"阿波罗",full:"阿波罗·冯·格兰托亚",job:"炎阳皇子",group:"格兰托亚王国",lv:"65",el:"火",w:"球",arts:[["爆炎弹","burn",2,!1,""],["双日焚斑","break",2,!1,""],["炎阳落星","burn",3,!0,""]],trait:"灼烧 · 碎甲 · 灼烧 · 冰火双星",slot:15,male:!0,jp:"妹よ、合図を頼む！",cn:"妹妹，等你发信号！",role:"可出战"},16:{id:16,name:"狄安娜",full:"狄安娜·冯·格兰托亚",job:"冰星皇女",group:"格兰托亚王国",lv:"65",el:"冰",w:"杖",arts:[["冰锥咏唱","freeze",1,!1,""],["寒流封脉","slow",2,!1,""],["凛冬碎星","freeze",3,!0,""]],trait:"冻结 · 迟滞 · 冻结 · 冰火双星",slot:16,male:!1,jp:"兄様、今です。",cn:"哥哥，就是现在。",role:"可出战"},17:{id:17,name:"塞拉菲娜",full:"塞拉菲娜·冯·格兰托亚",job:"星辉王女",group:"格兰托亚王国",lv:"58",el:"光",w:"杖",arts:[["圣光礼赞","heal",1,!1,""],["圣坛赦令","shield",1,!1,""],["圣光天幕庇护","heal",1,!0,""]],trait:"净化治疗 · 护盾 · 净化治疗",slot:17,male:!1,jp:"この光が、届きますように。",cn:"愿这束光能照到你。",role:"可出战"},18:{id:18,name:"艾莉诺",full:"艾莉诺·冯·格兰托亚",job:"狮心剑姬",group:"格兰托亚王国",lv:"81",el:"光",w:"剑",arts:[["晨曦之棘","hit",2,!1,""],["狮心追猎","pierce",3,!1,""],["狮心百烈光牙","hit",6,!1,""]],trait:"攻击 · 穿甲 · 攻击 · 破防追击",slot:18,male:!1,jp:"私の後ろに、道ができる！",cn:"跟紧我，我来开路！",role:"可出战"},19:{id:19,name:"加兰德",full:"加兰德·铁壁·克劳利",job:"近卫统领",group:"格兰托亚王国",lv:"92",el:"岩",w:"盾",arts:[["塔盾冲撞","taunt",1,!1,""],["城门喝阵","stun",1,!1,""],["绝对王城防线","shield",1,!0,""]],trait:"引敌防御 · 眩晕 · 护盾",slot:19,male:!0,jp:"一歩も通さん。",cn:"一步也别想越过。",role:"可出战"},20:{id:20,name:"塞西莉亚",full:"塞西莉亚·冯·温蒂妮",job:"瞌睡魔女",group:"格兰托亚王国",lv:"95",el:"冰",w:"杖",arts:[["镜霜飞沫","freeze",2,!1,""],["湖光折镜","shield",1,!1,""],["永冬水镜天幕","freeze",2,!0,""]],trait:"冻结 · 护盾 · 冻结",slot:20,male:!1,jp:"あと五分、眠らせて。",cn:"再让我睡五分钟。",role:"可出战"},21:{id:21,name:"艾丽西娅",full:"艾丽西娅",job:"拂晓圣女",group:"格兰托亚王国",lv:"50",el:"光",w:"杖",arts:[["星命预言","scan",1,!1,""],["星辉续命","revive",1,!1,""],["无咏唱神圣大治愈","heal",1,!0,""]],trait:"解析削盾 · 复苏治疗 · 净化治疗",slot:21,male:!1,jp:"まだ、手を離さないで。",cn:"先别松开我的手。",role:"可出战"},22:{id:22,name:"缇娅拉",full:"缇娅拉·冯·瓦尔哈拉",job:"绯红帝姬",group:"瓦尔哈拉铁血帝国",lv:"84",el:"星",w:"伞",arts:[["皇权敕令","slow",1,!1,""],["敕令缄默","stun",1,!1,""],["绝对王权重力场","break",2,!0,""]],trait:"迟滞 · 眩晕 · 碎甲",slot:22,male:!1,jp:"膝をついていただける？",cn:"请跪下，好吗？",role:"可出战"},23:{id:23,name:"雷因哈特",full:"雷因哈特·冯·巴尔巴罗萨",job:"黑炎元帅",group:"瓦尔哈拉铁血帝国",lv:"96",el:"火",w:"剑",arts:[["黑炎重剑","burn",2,!1,""],["征服印","taunt",1,!1,""],["焚天黑炎霸王斩","burn",3,!0,""]],trait:"灼烧 · 引敌防御 · 灼烧",slot:23,male:!0,jp:"全軍、剣を抜け！",cn:"全军拔剑！",role:"可出战"},24:{id:24,name:"齐格飞",full:"齐格飞·龙牙·克劳狄乌斯",job:"苍穹龙骑",group:"瓦尔哈拉铁血帝国",lv:"88",el:"火",w:"枪",arts:[["龙骑贯枪","pierce",3,!1,""],["穿心引擎","boost",1,!1,""],["红莲龙牙贯穿","pierce",5,!1,""]],trait:"穿甲 · 提升 BP · 穿甲",slot:24,male:!0,jp:"竜の牙を受けてみろ！",cn:"接我这一记龙牙！",role:"可出战"},25:{id:25,name:"薇尔莉特",full:"薇尔莉特·夜语",job:"夜鸦首领",group:"瓦尔哈拉铁血帝国",lv:"83",el:"夜",w:"刃",arts:[["毒刃双切","poison",2,!1,""],["曼陀罗汁","poison",1,!0,""],["曼陀罗华尔兹","hit",4,!1,""]],trait:"施毒 · 施毒 · 攻击 · 奥义引爆毒素",slot:25,male:!1,jp:"花が開く時間ね。",cn:"到开花的时候了。",role:"可出战"},26:{id:26,name:"巴尔托洛梅奥",full:"巴尔托洛梅奥·铁砧",job:"魔导圣匠",group:"瓦尔哈拉铁血帝国",lv:"79",el:"火",w:"炮",arts:[["破甲弹","break",2,!1,""],["焦土弹坑","burn",1,!0,""],["攻城魔导火炮","break",3,!0,""]],trait:"碎甲 · 灼烧 · 碎甲",slot:26,male:!0,jp:"照準よし、撃て！",cn:"校准完毕，开火！",role:"可出战"},27:{id:27,name:"芙蕾雅",full:"芙蕾雅·冯·瓦尔基里",job:"断罪武神",group:"瓦尔哈拉铁血帝国",lv:"82",el:"雷",w:"鞭",arts:[["电弧锁链","slow",2,!1,""],["电枷","stun",1,!1,""],["雷鸣断罪之刑","pierce",3,!0,""]],trait:"迟滞 · 眩晕 · 穿甲",slot:27,male:!1,jp:"判決を執行する。",cn:"即刻执行判决。",role:"可出战"},28:{id:28,name:"米兰达",full:"米兰达·金叶",job:"黄金之狐",group:"黄金海湾自由联邦",lv:"76",el:"金",w:"扇",arts:[["幻境谈判桌","slow",1,!1,""],["黄金担保","shield",1,!1,""],["黄金万宝箱","music",1,!0,""]],trait:"迟滞 · 护盾 · 回魔",slot:28,male:!1,jp:"この風ごと買いましょう。",cn:"这阵风，我也买下了。",role:"可出战"},29:{id:29,name:"德雷克",full:"德雷克·黑潮",job:"怒海船长",group:"黄金海湾自由联邦",lv:"91",el:"水",w:"刀",arts:[["潮汐弯刀","hit",2,!1,""],["卷锚","wind",1,!1,""],["狂鲨破浪斩","break",4,!0,""]],trait:"攻击 · 推迟行动 · 碎甲",slot:29,male:!0,jp:"錨を上げろ、波を越すぞ！",cn:"起锚，冲过这道浪！",role:"可出战"},30:{id:30,name:"巴洛克",full:"巴洛克·碎星",job:"百战拳皇",group:"黄金海湾自由联邦",lv:"93",el:"岩",w:"拳",arts:[["修罗重拳","break",2,!1,""],["拳罡回振","shield",1,!1,""],["狮王碎星轰","hit",5,!1,""]],trait:"碎甲 · 护盾 · 攻击",slot:30,male:!0,jp:"拳で答えよう！",cn:"用拳头来回答吧！",role:"可出战"},31:{id:31,name:"露露",full:"露露·蜜糖",job:"蜂蜜厨娘",group:"黄金海湾自由联邦",lv:"68",el:"火",w:"锅",arts:[["黄金甜饼","heal",1,!1,""],["焦糖沾衣","slow",1,!1,""],["星辉蜜汁烤龙肉","heal",1,!0,""]],trait:"净化治疗 · 迟滞 · 净化治疗",slot:31,male:!1,jp:"冷めないうちにどうぞ！",cn:"趁热吃哦！",role:"可出战"},32:{id:32,name:"泽菲尔",full:"泽菲尔·追风",job:"苍穹信使",group:"黄金海湾自由联邦",lv:"78",el:"风",w:"枪",arts:[["掠空冲刺","hit",2,!1,""],["折翼回身","wind",2,!1,""],["超音速天翔","pierce",4,!1,""]],trait:"攻击 · 推迟行动 · 穿甲",slot:32,male:!0,jp:"速達、ただいま到着！",cn:"加急信件送到！",role:"可出战"},33:{id:33,name:"妮可",full:"妮可·星锤",job:"迷宫猎手",group:"黄金海湾自由联邦",lv:"70",el:"金",w:"炮",arts:[["校准射击","hit",2,!1,""],["瞄准弱点","scan",1,!1,""],["真理鉴定师","scan",1,!0,""]],trait:"攻击 · 解析削盾 · 解析削盾",slot:33,male:!1,jp:"お宝の場所、見つけた！",cn:"找到宝贝的位置了！",role:"可出战"},34:{id:34,name:"索林",full:"索林·炉心·铜须",job:"熔炉之王",group:"赤铁矮人王国",lv:"94",el:"火",w:"锤",arts:[["熔炉锤击","break",2,!1,""],["炉渣迸射","burn",2,!1,""],["地心火山大喷发","burn",3,!0,""]],trait:"碎甲 · 灼烧 · 灼烧",slot:34,male:!0,jp:"炉の底から叩き上げる！",cn:"从炉心把它锻出来！",role:"可出战"},35:{id:35,name:"蒂法",full:"蒂法·星锤",job:"秘银公主",group:"赤铁矮人王国",lv:"78",el:"星",w:"环",arts:[["星辰微雕符文术","hit",3,!1,""],["游星相位","boost",1,!1,""],["七彩符文浮游盾","shield",1,!0,""]],trait:"攻击 · 提升 BP · 护盾",slot:35,male:!1,jp:"七つの色よ、輪になって！",cn:"七彩符文，结成圆环！",role:"可出战"},36:{id:36,name:"莫格林",full:"莫格林·黑铁",job:"灰烬壁垒",group:"赤铁矮人王国",lv:"89",el:"岩",w:"盾",arts:[["大地脉动","scan",1,!1,""],["铸铁军令","taunt",1,!1,""],["黑铁不落城","shield",1,!0,""]],trait:"解析削盾 · 引敌防御 · 护盾",slot:36,male:!0,jp:"ここが最後の砦だ。",cn:"这里就是最后一道防线。",role:"可出战"},37:{id:37,name:"甘道尔",full:"甘道尔·白须",job:"寻脉长老",group:"赤铁矮人王国",lv:"74",el:"岩",w:"杖",arts:[["探矿震波","scan",2,!1,""],["矿脉共振","break",1,!1,""],["大地开山手","pierce",3,!0,""]],trait:"解析削盾 · 碎甲 · 穿甲",slot:37,male:!0,jp:"岩の声を聞くんじゃ。",cn:"听一听岩石的声音。",role:"可出战"},38:{id:38,name:"巴林",full:"巴林·破龙锤",job:"赤冠屠龙者",group:"赤铁矮人王国",lv:"86",el:"风",w:"斧",arts:[["破空掷斧","pierce",2,!1,""],["回旋刃","hit",3,!0,""],["弑神大风车","break",5,!0,""]],trait:"穿甲 · 攻击 · 碎甲",slot:38,male:!0,jp:"まだ斧は回るぞ！",cn:"斧头还能再转！",role:"可出战"},39:{id:39,name:"布伦希尔德",full:"布伦希尔德·麦酒桶",job:"熔炉酒娘",group:"赤铁矮人王国",lv:"82",el:"火",w:"拳",arts:[["烈火醉拳","burn",2,!1,""],["醉步反击","taunt",1,!1,""],["醉八仙·连环碎山击","break",5,!1,""]],trait:"灼烧 · 引敌防御 · 碎甲",slot:39,male:!1,jp:"次の一杯は私のおごり！",cn:"下一杯我请！",role:"可出战"},40:{id:40,name:"艾露恩",full:"艾露恩·叶语·希尔瓦娜",job:"永歌女王",group:"永歌精灵王庭",lv:"95",el:"森",w:"书",arts:[["藤蔓缠绕","slow",2,!1,""],["根脉复苏","heal",1,!0,""],["万木皆兵·森罗天谴","hit",4,!0,""]],trait:"迟滞 · 净化治疗 · 攻击",slot:40,male:!1,jp:"森よ、声を合わせて。",cn:"森林啊，与我同声。",role:"可出战"},41:{id:41,name:"诺克蒂丝",full:"诺克蒂丝·月影",job:"永夜祭司",group:"永歌精灵王庭",lv:"91",el:"夜",w:"弓",arts:[["暗影穿梭","wind",2,!1,""],["追命无声","pierce",3,!1,""],["无声月蚀箭","hit",5,!1,""]],trait:"推迟行动 · 穿甲 · 攻击",slot:41,male:!1,jp:"月が隠れる、その前に。",cn:"趁月亮还没隐去。",role:"可出战"},42:{id:42,name:"温蒂",full:"温蒂·追风者",job:"翡翠疾风",group:"永歌精灵王庭",lv:"85",el:"风",w:"弓",arts:[["追风双矢","hit",2,!1,""],["风向标","scan",1,!1,""],["千羽暴风箭雨","hit",5,!0,""]],trait:"攻击 · 解析削盾 · 攻击",slot:42,male:!1,jp:"風向きは読めたわ。",cn:"风向，我看清了。",role:"可出战"},44:{id:44,name:"芙萝拉",full:"芙萝拉·百花蜜",job:"圣森药师",group:"永歌精灵王庭",lv:"77",el:"森",w:"瓶",arts:[["百花蜜","heal",1,!1,""],["蒸馏净露","heal",1,!0,""],["世界树晨露灵药","revive",1,!0,""]],trait:"净化治疗 · 净化治疗 · 复苏治疗",slot:44,male:!1,jp:"一滴で十分よ。",cn:"一滴就够了。",role:"可出战"},45:{id:45,name:"莉莉丝·星纱",full:"莉莉丝·星纱",job:"睡莲梦织",group:"永歌精灵王庭",lv:"82",el:"星",w:"环",arts:[["星纱粉尘","slow",2,!1,""],["摘月","music",1,!1,""],["星夜迷梦回廊","stun",1,!0,""]],trait:"迟滞 · 回魔 · 眩晕",slot:45,male:!1,jp:"夢の続きを見せてあげる。",cn:"让我替你续上这个梦。",role:"可出战"},46:{id:46,name:"斐洛",full:"斐洛·银叶",job:"白昼剑圣",group:"永歌精灵王庭",lv:"88",el:"冰",w:"刃",arts:[["花舞双刀流","hit",3,!1,""],["凝华","freeze",2,!1,""],["银叶千重雪","freeze",5,!1,""]],trait:"攻击 · 冻结 · 冻结",slot:46,male:!0,jp:"雪の中でも花は舞う。",cn:"雪中亦有花舞。",role:"可出战"},47:{id:47,name:"雷欧奈",full:"雷欧奈·黄金鬃",job:"黄金狮皇",group:"万兽王庭",lv:"95",el:"光",w:"拳",arts:[["兽威破","stun",1,!1,""],["金鬃号令","boost",1,!0,""],["狮皇破晓拳","break",5,!1,""]],trait:"眩晕 · 提升 BP · 碎甲",slot:47,male:!1,jp:"荒野の声を聞け！",cn:"听荒原的吼声！",role:"可出战"},48:{id:48,name:"芬里厄",full:"芬里厄·霜牙",job:"银月孤狼",group:"万兽王庭",lv:"90",el:"冰",w:"刀",arts:[["霜牙拔刀","pierce",2,!1,""],["霜原标记","freeze",1,!1,""],["天狼九闪·残月","hit",9,!1,""]],trait:"穿甲 · 冻结 · 攻击",slot:48,male:!0,jp:"月が欠けるよりも速く。",cn:"比月缺更快。",role:"可出战"},49:{id:49,name:"乌尔萨",full:"乌尔萨·山崩",job:"赤岩守卫",group:"万兽王庭",lv:"88",el:"岩",w:"锤",arts:[["图腾震荡","taunt",1,!1,""],["祖灵咆哮","stun",1,!1,""],["大地母神之拥抱","shield",1,!0,""]],trait:"引敌防御 · 眩晕 · 护盾",slot:49,male:!0,jp:"背中は俺に任せろ。",cn:"背后交给我。",role:"可出战"},50:{id:50,name:"露娜莉亚",full:"露娜莉亚·星尾",job:"月华妖狐",group:"万兽王庭",lv:"83",el:"火",w:"球",arts:[["先祖英灵呼唤","music",1,!0,""],["狐火萦梦","burn",2,!1,""],["九尾惑心炎","slow",3,!0,""]],trait:"回魔 · 灼烧 · 迟滞",slot:50,male:!1,jp:"尻尾の数、数えてみる？",cn:"要数数我的尾巴吗？",role:"可出战"},51:{id:51,name:"迦楼罗",full:"迦楼罗·金羽",job:"金羽巡狩",group:"万兽王庭",lv:"84",el:"风",w:"枪",arts:[["鹰翼穿刺","pierce",2,!1,""],["鹰坠","wind",1,!1,""],["黄金羽刃风暴","hit",5,!0,""]],trait:"穿甲 · 推迟行动 · 攻击",slot:51,male:!0,jp:"空からなら、よく見える。",cn:"从天上看得一清二楚。",role:"可出战"},52:{id:52,name:"潘朵拉",full:"潘朵拉·赤炎",job:"赤砂闪光",group:"万兽王庭",lv:"79",el:"火",w:"爪",arts:[["豹步挠击","hit",3,!1,""],["掠影","wind",2,!1,""],["赤豹瞬狱杀","pierce",6,!1,""]],trait:"攻击 · 推迟行动 · 穿甲",slot:52,male:!1,jp:"足跡はもう消えたよ。",cn:"脚印已经消失了。",role:"可出战"},53:{id:53,name:"莱昂",full:"苍穹断剑·莱昂",job:"苍穹断剑",group:"迷宫都市·阿克夏",lv:"94",el:"岩",w:"剑",arts:[["锈铁斩","hit",2,!1,""],["剑断沉默","stun",1,!1,""],["苍穹一断","break",4,!1,""]],trait:"攻击 · 眩晕 · 碎甲",slot:53,male:!0,jp:"この錆びた剣で十分だ。",cn:"这把锈剑就够了。",role:"可出战"},54:{id:54,name:"玛蒙",full:"黄金算盘·玛蒙",job:"金鳞掌柜",group:"迷宫都市·阿克夏",lv:"52",el:"金",w:"书",arts:[["预支军费","boost",1,!1,""],["利息回收","drain",1,!1,""],["金鳞无限授信","music",1,!0,""]],trait:"提升 BP · 汲取 · 回魔",slot:54,male:!0,jp:"利息は後でいただこう。",cn:"利息回头再收。",role:"可出战"},55:{id:55,name:"奥恩",full:"熔火独眼·奥恩",job:"熔火工匠",group:"迷宫都市·阿克夏",lv:"89",el:"火",w:"锤",arts:[["秘银锻打","break",2,!1,""],["火钳淬甲","shield",1,!1,""],["熔火重铸","shield",1,!0,""]],trait:"碎甲 · 护盾 · 护盾",slot:55,male:!0,jp:"打ち直せば、まだ使える。",cn:"回炉重锻，还能再用。",role:"可出战"},56:{id:56,name:"艾尔莎",full:"青叶之叹·艾尔莎",job:"青叶使节",group:"迷宫都市·阿克夏",lv:"90",el:"森",w:"杖",arts:[["万森药露","heal",1,!1,""],["百草共鸣","music",1,!1,""],["生命净化结界","heal",1,!0,""]],trait:"净化治疗 · 回魔 · 净化治疗",slot:56,male:!1,jp:"深呼吸して、ゆっくりね。",cn:"慢慢地，深呼吸。",role:"可出战"},57:{id:57,name:"戈尔什",full:"雷霆咆哮·戈尔什",job:"战斧魁首",group:"迷宫都市·阿克夏",lv:"91",el:"雷",w:"斧",arts:[["战斧撕裂","hit",2,!1,""],["战吼","taunt",1,!1,""],["雷霆双斧咆哮","break",4,!0,""]],trait:"攻击 · 引敌防御 · 碎甲",slot:57,male:!0,jp:"仲間の分まで振るうぞ！",cn:"连同伴的那份一起挥出去！",role:"可出战"},58:{id:58,name:"影",full:"暮色千面·影",job:"暮色千面",group:"迷宫都市·阿克夏",lv:"86",el:"夜",w:"伞",arts:[["暮色暗针","poison",2,!1,""],["幻容折返","wind",1,!1,""],["千面枭影","stun",3,!1,""]],trait:"施毒 · 推迟行动 · 眩晕",slot:58,male:!1,jp:"幕を下ろしましょう。",cn:"该落幕了。",role:"可出战"},59:{id:59,name:"希尔薇娅",full:"希尔薇娅·冯·阿金托拉",job:"银龙女皇",group:"苍穹龙庭",lv:"96",el:"冰",w:"剑",arts:[["苍银刺剑","pierce",2,!1,""],["银龙展翼","shield",1,!1,""],["零度吐息","freeze",3,!0,""]],trait:"穿甲 · 护盾 · 冻结",slot:59,male:!1,jp:"空を、銀に染めよ。",cn:"让银色染遍天际。",role:"可出战"},60:{id:60,name:"塞巴斯蒂安",full:"塞巴斯蒂安·冯·法夫纳",job:"黑曜执事",group:"苍穹龙庭",lv:"94",el:"雷",w:"爪",arts:[["龙语空间折叠","wind",2,!1,""],["龙爪牵引","slow",1,!1,""],["黑曜破灭雷爪","pierce",4,!1,""]],trait:"推迟行动 · 迟滞 · 穿甲",slot:60,male:!0,jp:"お時間を取らせません。",cn:"不会耽搁您太久。",role:"可出战"},61:{id:61,name:"蕾欧娜",full:"蕾欧娜·冯·伊格尼尔",job:"赤龙战将",group:"苍穹龙庭",lv:"91",el:"火",w:"爪",arts:[["龙鳞爪","hit",3,!1,""],["赤龙火痕","burn",1,!1,""],["焚世红莲龙息","burn",3,!0,""]],trait:"攻击 · 灼烧 · 灼烧",slot:61,male:!1,jp:"一息で焼き払う！",cn:"一息之间，尽数焚去！",role:"可出战"},62:{id:62,name:"奥菲莉亚",full:"奥菲莉亚·冯·伊瑟拉",job:"翡翠梦龙",group:"苍穹龙庭",lv:"89",el:"森",w:"杖",arts:[["翡翠梦境行走","heal",1,!1,""],["梦境庇护","shield",1,!1,""],["万物复苏龙息","revive",1,!0,""]],trait:"净化治疗 · 护盾 · 复苏治疗",slot:62,male:!1,jp:"目を開けて、朝ですよ。",cn:"睁开眼，天亮了。",role:"可出战"},63:{id:63,name:"梅林",full:"梅林·冯·玛里苟斯",job:"星龙学者",group:"苍穹龙庭",lv:"87",el:"星",w:"书",arts:[["龙语魔弹","hit",3,!1,""],["禁典页签","scan",1,!1,""],["万卷星龙禁典","pierce",4,!0,""]],trait:"攻击 · 解析削盾 · 穿甲",slot:63,male:!0,jp:"その頁は禁書だよ。",cn:"这一页可是禁典。",role:"可出战"},64:{id:64,name:"巴尔",full:"虚空之眼·巴尔",job:"虚空主宰",group:"魔王与深渊十刃",lv:"99",el:"夜",w:"球",arts:[["万法吞噬","drain",2,!1,""],["噬法反流","slow",1,!0,""],["虚空大湮灭","break",4,!0,""]],trait:"汲取 · 迟滞 · 碎甲",slot:64,male:!0,jp:"結末は既に見えている。",cn:"结局早已看清。",role:"可出战"},65:{id:65,name:"德拉科",full:"第一刃：不朽黑鳞·德拉科",job:"不朽黑鳞",group:"魔王与深渊十刃",lv:"98",el:"火",w:"爪",arts:[["黑鳞撕咬","hit",3,!1,""],["黑鳞逆击","taunt",1,!1,""],["逆鳞暴走","burn",5,!1,""]],trait:"攻击 · 引敌防御 · 灼烧",slot:65,male:!0,jp:"鱗の傷は倍にして返す！",cn:"伤我一鳞，加倍奉还！",role:"可出战"},66:{id:66,name:"瑟琳娜",full:"第二刃：幻影之舞·瑟琳娜",job:"幻影之舞",group:"魔王与深渊十刃",lv:"97",el:"夜",w:"刃",arts:[["影舞步","hit",3,!1,""],["残影替身","shield",1,!1,""],["千影杀阵","hit",6,!0,""]],trait:"攻击 · 护盾 · 攻击",slot:66,male:!1,jp:"どの影が本物かしら。",cn:"哪道影子才是真的？",role:"可出战"},67:{id:67,name:"莫德雷德",full:"第三刃：骸骨大公·莫德雷德",job:"骸骨大公",group:"魔王与深渊十刃",lv:"97",el:"夜",w:"杖",arts:[["亡者大行军","hit",2,!0,""],["骸骨号角","boost",1,!0,""],["死灵王座","shield",1,!0,""]],trait:"攻击 · 提升 BP · 护盾",slot:67,male:!0,jp:"立て、名もなき兵たちよ。",cn:"起来吧，无名的士兵。",role:"可出战"},68:{id:68,name:"萨麦尔",full:"第四刃：瘟疫之源·萨麦尔",job:"瘴泽之源",group:"魔王与深渊十刃",lv:"96",el:"毒",w:"瓶",arts:[["瘴液飞溅","poison",1,!1,""],["腐蚀脓池","poison",1,!0,""],["溶解核爆","break",2,!0,""]],trait:"施毒 · 施毒 · 碎甲",slot:68,male:!0,jp:"もう足元まで来ている。",cn:"已经漫到脚边了。",role:"可出战"},69:{id:69,name:"乌尔格",full:"第五刃：裂地者·乌尔格",job:"裂地巨魔",group:"魔王与深渊十刃",lv:"96",el:"岩",w:"拳",arts:[["碎地重拳","break",2,!1,""],["蓄痛震拳","taunt",1,!1,""],["痛觉转化·碎界拳","stun",3,!0,""]],trait:"碎甲 · 引敌防御 · 眩晕",slot:69,male:!0,jp:"受けた痛みを返すぞ！",cn:"把吃过的苦头还给你！",role:"可出战"},70:{id:70,name:"莉莉丝·织梦",full:"第六刃：织梦者·莉莉丝",job:"深渊织梦",group:"魔王与深渊十刃",lv:"95",el:"夜",w:"鞭",arts:[["魇丝","slow",2,!1,""],["入梦线","stun",1,!1,""],["梦魇降临·颠倒视界","slow",3,!0,""]],trait:"迟滞 · 眩晕 · 迟滞",slot:70,male:!1,jp:"夢と現実を入れ替えよう。",cn:"把梦和现实对调吧。",role:"可出战"},71:{id:71,name:"泽拉图",full:"第七刃：虚空行者·泽拉图",job:"裂隙行者",group:"魔王与深渊十刃",lv:"96",el:"星",w:"刃",arts:[["深渊虫洞跳跃","wind",2,!1,""],["裂隙钩索","pierce",2,!1,""],["空间大碎裂","break",4,!0,""]],trait:"推迟行动 · 穿甲 · 碎甲",slot:71,male:!0,jp:"隙間はどこにでもある。",cn:"缝隙无处不在。",role:"可出战"},72:{id:72,name:"弗拉德",full:"第八刃：猩红男爵·弗拉德",job:"猩红男爵",group:"魔王与深渊十刃",lv:"95",el:"血",w:"刀",arts:[["沸血魔瞳","drain",1,!1,""],["血债印","poison",1,!1,""],["血神降临","drain",4,!0,""]],trait:"汲取 · 施毒 · 汲取",slot:72,male:!0,jp:"今宵の借りは返してもらおう。",cn:"今夜，该还债了。",role:"可出战"},73:{id:73,name:"齿轮",full:"第九刃：废墟工匠·齿轮",job:"废墟工匠",group:"魔王与深渊十刃",lv:"95",el:"毒",w:"炮",arts:[["自爆魔晶蜘蛛","burn",2,!1,""],["布雷引信","poison",1,!0,""],["终焉歼灭巨神兵","break",4,!0,""]],trait:"灼烧 · 施毒 · 碎甲",slot:73,male:!0,jp:"起動音が聞こえるか？",cn:"听到启动声了吗？",role:"可出战"},74:{id:74,name:"无名",full:"第十刃：千面人·无名",job:"千面人",group:"魔王与深渊十刃",lv:"95",el:"夜",w:"环",arts:[["镜像极意","scan",1,!1,""],["黑镜复写","shield",1,!1,""],["深渊投影","pierce",4,!1,""]],trait:"解析削盾 · 护盾 · 穿甲",slot:74,male:!0,jp:"次は君の番だ。",cn:"接下来轮到你了。",role:"可出战"},75:{id:75,name:"艾丝黛尔",full:"艾丝黛尔 Estelle",job:"谦逊修女",group:"七美德",lv:"—",el:"光",w:"书",arts:[["存在感抹除","slow",1,!1,""],["无声庇佑","shield",1,!1,""],["法则平息","heal",1,!0,""]],trait:"迟滞 · 护盾 · 净化治疗",slot:75,male:!1,jp:"私のことは気にせずに。",cn:"不用在意我。",role:"可出战"},76:{id:76,name:"加拉哈德",full:"加拉哈德 Galahad",job:"宽容铁匠",group:"七美德",lv:"—",el:"岩",w:"盾",arts:[["绝对承受","shield",1,!1,""],["替罪宣誓","taunt",1,!1,""],["因果宽恕","shield",1,!0,""]],trait:"护盾 · 引敌防御 · 护盾",slot:76,male:!0,jp:"もういい、俺が引き受ける。",cn:"够了，我来扛。",role:"可出战"},77:{id:77,name:"克洛伊",full:"克洛伊 Chloe",job:"勤奋学者",group:"七美德",lv:"—",el:"森",w:"瓶",arts:[["万物催化","boost",1,!1,""],["催化孢子","poison",2,!1,""],["法则刻印","music",1,!0,""]],trait:"提升 BP · 施毒 · 回魔",slot:77,male:!1,jp:"明日の分まで済ませよう。",cn:"连明天的份一起做完吧。",role:"可出战"},78:{id:78,name:"尤里安",full:"尤里安 Julian",job:"慷慨公子",group:"七美德",lv:"—",el:"金",w:"书",arts:[["等价赐予","music",1,!1,""],["赠予","boost",1,!1,""],["财富涌动","heal",1,!0,""]],trait:"回魔 · 提升 BP · 净化治疗",slot:78,male:!0,jp:"財布は空でも、まだ渡せる。",cn:"钱包空了，还有东西能给。",role:"可出战"},79:{id:79,name:"莉莉安娜",full:"莉莉安娜 Liliana",job:"纯洁使者",group:"七美德",lv:"—",el:"光",w:"杖",arts:[["绝对净化","heal",1,!1,""],["洁净圣水","heal",1,!0,""],["法则隔离","shield",1,!0,""]],trait:"净化治疗 · 净化治疗 · 护盾",slot:79,male:!1,jp:"汚れはここで落とします。",cn:"就在这里洗去污秽。",role:"可出战"},80:{id:80,name:"西蒙",full:"西蒙 Simon",job:"节制拳僧",group:"七美德",lv:"—",el:"岩",w:"拳",arts:[["欲望封印","stun",1,!1,""],["缴械禁制","slow",2,!1,""],["能量中和","break",3,!1,""]],trait:"眩晕 · 迟滞 · 碎甲",slot:80,male:!0,jp:"一息だけ、心を静めろ。",cn:"用一息的时间静下心。",role:"可出战"},81:{id:81,name:"奥莉薇亚",full:"奥莉薇亚 Olivia",job:"温和旅者",group:"七美德",lv:"—",el:"森",w:"书",arts:[["万物安抚","heal",1,!1,""],["慰藉花环","shield",1,!1,""],["空间亲和","music",1,!0,""]],trait:"净化治疗 · 护盾 · 回魔",slot:81,male:!1,jp:"迷っても、一緒なら大丈夫。",cn:"走错路也没事，我们在一起。",role:"可出战"},82:{id:82,name:"梅丽塔",full:"梅丽塔 Melita",job:"绯雾魔女",group:"七宗罪",lv:"—",el:"血",w:"球",arts:[["感官剥夺","slow",1,!1,""],["蒙眼","stun",1,!1,""],["欲望引爆","burn",3,!0,""]],trait:"迟滞 · 眩晕 · 灼烧",slot:82,male:!1,jp:"目を閉じてくださいね。",cn:"请把眼睛闭上。",role:"可出战"},83:{id:83,name:"艾丝瑟莉丝",full:"艾丝瑟莉丝 Seraphina",job:"饕餮贵族",group:"七宗罪",lv:"—",el:"夜",w:"扇",arts:[["无底之胃","drain",1,!1,""],["鲸吞","drain",2,!1,""],["概念吞噬","drain",3,!0,""]],trait:"汲取 · 汲取 · 汲取",slot:83,male:!1,jp:"まだ前菜でしょう？",cn:"这还只是前菜吧？",role:"可出战"},84:{id:84,name:"瓦妮娅",full:"瓦妮娅 Vania",job:"宝石收藏家",group:"七宗罪",lv:"—",el:"金",w:"环",arts:[["绝对占有","scan",1,!1,""],["宝石收税","drain",1,!1,""],["概念掠夺","pierce",3,!1,""]],trait:"解析削盾 · 汲取 · 穿甲",slot:84,male:!1,jp:"輝くものは見逃さない。",cn:"闪光的东西都逃不过我的眼睛。",role:"可出战"},85:{id:85,name:"埃拉拉",full:"埃拉拉 Elara",job:"静时机师",group:"七宗罪",lv:"—",el:"星",w:"炮",arts:[["动能归零","slow",1,!1,""],["时针倒拨","wind",2,!1,""],["时间停滞","stun",1,!0,""]],trait:"迟滞 · 推迟行动 · 眩晕",slot:85,male:!1,jp:"時計を止めて、おやすみ。",cn:"停下时钟，晚安。",role:"可出战"},86:{id:86,name:"凯莉娅",full:"凯莉娅 Kaelia",job:"烈怒魔女",group:"七宗罪",lv:"—",el:"火",w:"鞭",arts:[["情绪点燃","burn",2,!1,""],["烈怒烙痕","boost",1,!1,""],["毁灭倾泻","burn",4,!0,""]],trait:"灼烧 · 提升 BP · 灼烧",slot:86,male:!1,jp:"もう我慢しない！",cn:"我不会再忍耐了！",role:"可出战"},87:{id:87,name:"伊索尔德",full:"伊索尔德 Isolde",job:"靛蓝映镜",group:"七宗罪",lv:"—",el:"夜",w:"球",arts:[["属性复刻","scan",1,!1,""],["赝作","pierce",2,!1,""],["因果置换","wind",3,!0,""]],trait:"解析削盾 · 穿甲 · 推迟行动",slot:87,male:!1,jp:"鏡の向こうに立ってみて。",cn:"去镜子那头站一站吧。",role:"可出战"},88:{id:88,name:"罗莎琳德",full:"罗莎琳德 Rosalind",job:"高庭女仆",group:"七宗罪",lv:"—",el:"光",w:"杖",arts:[["绝对支配","stun",1,!1,""],["高庭裁断","boost",1,!0,""],["法则号令","break",3,!0,""]],trait:"眩晕 · 提升 BP · 碎甲",slot:88,male:!1,jp:"頭を上げる許可はまだよ。",cn:"还没准你抬头呢。",role:"可出战"},89:{id:89,name:"曦",full:"晨曦的引路人·曦",job:"晨曦引路人",group:"旅途中的相遇",lv:"42",el:"风",w:"杖",arts:[["测绘光弹","hit",2,!1,""],["等高线","scan",1,!1,""],["地脉波纹测绘术","scan",1,!0,""]],trait:"攻击 · 解析削盾 · 解析削盾",slot:89,male:!1,jp:"地図にない道を見つけたよ。",cn:"找到地图上没有的路了。",role:"可出战"},90:{id:90,name:"无忧",full:"寂静星海的独奏者·无忧",job:"星海独奏者",group:"旅途中的相遇",lv:"48",el:"星",w:"琴",arts:[["星屑独奏","music",1,!1,""],["月相复调","shield",1,!1,""],["寂静星海回响","music",1,!0,""]],trait:"回魔 · 护盾 · 回魔",slot:90,male:!1,jp:"この音を、遠い星まで。",cn:"把这一声送到远星。",role:"可出战"},91:{id:91,name:"秦王",full:"自封的万界造物主·秦王（唐王）",job:"奇想炼金师",group:"旅途中的相遇",lv:"40",el:"金",w:"炮",arts:[["怪奇机关弹","hit",2,!1,""],["磁悬机关","stun",1,!1,""],["万界造物大暴走","pierce",4,!0,""]],trait:"攻击 · 眩晕 · 穿甲",slot:91,male:!1,jp:"たぶん動く、押してみよう！",cn:"应该能动，按下去试试！",role:"可出战"},92:{id:92,name:"汐汐",full:"抱锅干饭的深海幼崽·汐汐",job:"营地炊事",group:"旅途中的相遇",lv:"15",el:"水",w:"锅",arts:[["甘泉感知","后勤",0,!1,""],["米香扑鼻","料理",0,!1,""],["大气浮游·开饭啦","浮游",0,!1,""]],trait:"探水 · 做饭 · 场外浮游",slot:92,male:!1,jp:"ごはんができたよ！",cn:"开饭啦！",role:"场外"},93:{id:93,name:"小风",full:"软萌皮囊下的小恶魔·小风",job:"逆风棋手",group:"旅途中的相遇",lv:"45",el:"风",w:"扇",arts:[["风刃诱导","wind",1,!1,""],["风阵调度","boost",1,!0,""],["逆风棋局","wind",3,!0,""]],trait:"推迟行动 · 提升 BP · 推迟行动 · 三次契机后奥义强化",slot:93,male:!1,jp:"伏せておいた一手だよ。",cn:"这一步，我早就藏好了。",role:"可出战"},94:{id:94,name:"阿奔",full:"疾风鸵鸟娘·阿奔",job:"疾风信使",group:"旅途中的相遇",lv:"55",el:"风",w:"踢",arts:[["疾风蹬","hit",2,!1,""],["扬蹄佯退","wind",1,!1,""],["金蝉脱壳·绝对风驰","shield",1,!1,""]],trait:"脱险时守住最后一点生命，随后离场",slot:94,male:!1,jp:"逃げるなら今だよ！",cn:"要跑就趁现在！",role:"可出战"}},Tn={},tn={18:"C9",42:"C8",46:"C11",17:"C10",19:"C6",25:"A2",23:"C7",44:"C1",45:"A10",59:"A9",28:"C0",89:"C2",90:"C3",91:"C4",93:"C5"},st={霜锋剑士:["霜甲",{shieldPct:22,resist:25}],赤焰重炮:["火药改良",{crit:22,atkPct:12}],潮汐祭司:["母河低语",{mana:4,regen:1.5}],逐风游侠:["风行者",{speedPct:26,haste:28}],星雷术师:["无咏唱",{instant:!0,mana:2}],暮影刺客:["绯夜汲取",{leech:24,dodge:12}],磐岩重卫:["不动如山",{ccImmune:1,defPct:25,reduction:12}],森语乐师:["古树回响",{regen:2,cdPct:18}],金羽枪骑:["骑士誓约",{speedPct:26,atkPct:15}],绯莲斗士:["淬体",{defPct:25,leech:16}],月影伞师:["影行",{dodge:22,cdPct:16}],裂山战斧:["铁骨",{atkPct:25,ccImmune:1}]},An=["剑火弓","刃火雷","炮冰风","剑光火","弓冰枪","剑火雷","斧火刃","剑风冰","弓光夜"],Ve={风:"#76efbc",光:"#ffe99a",冰:"#9eeeff",毒:"#cc88ff",森:"#c5fa85",火:"#ff834b",夜:"#cf98ff",岩:"#e2ad70",雷:"#a4b8ff",星:"#beb4ff",金:"#ffda6f",血:"#ff6666",水:"#69c5ff"};let le,re,ln,nn,ya,Me="",Ie="",Xe="",On=1,dn=!1,xt,Xn=!1,et=0,Cr=t=>t.kit.items,Lo=()=>"",an=t=>t.hp>0&&!t.fled;const Gn=()=>re==null?void 0:re.a[0],Kn=t=>t.filter(an),Pn=()=>re.b.find(t=>t.boss&&an(t))||Kn(re.b)[0],il=t=>Ve[t.el]||"#ffda85",mi=t=>t.hp/t.max,hi=()=>re==null?void 0:re.who,Oa=t=>Ii[t]||"",Di=(t,r="")=>/雪|极寒|冬/.test(r)?"T2":/毒沼|密林|森林|蕈/.test(r)?"T0":/火山|熔|岩浆/.test(r)?"T3":/古堡|王宫/.test(r)?"T1":Ze[t]||"S0";let za=null;function ui(){try{za&&za.speaking&&za.cancel()}catch{}za=null}function Rl(t,r=()=>{}){ui();try{const p=window.speechSynthesis;if(!t||!p||!window.SpeechSynthesisUtterance){r("设备不支持朗读，已显示字幕");return}const h=p.getVoices(),u=h.filter(v=>/^ja\b/i.test(v.lang));if(h.length&&!u.length)return r("设备未安装日语语音，已显示字幕");const x=new SpeechSynthesisUtterance(t.jp);x.lang="ja-JP",u.length&&(x.voice=u[t.slot%u.length]),x.rate=.98+t.slot%3*.045,x.pitch=t.male?.9:1.1,x.onerror=v=>{["canceled","interrupted"].includes(v.error)||r("日语朗读不可用，已显示字幕")},za=p,p.speak(x)}catch{r("日语朗读不可用，已显示字幕")}}window.addEventListener("pagehide",ui);const gi={光:"#ffe083",火:"#ff733c",冰:"#75eaff",风:"#6dffe3",森:"#acfe70",夜:"#be87ff",毒:"#c0f75d",水:"#54b8ff",星:"#a6afff",血:"#ff4572",金:"#ffbb48",雷:"#b394ff",音:"#f69aff",岩:"#ef9c60"};function Fl(t,r){let p=r.fx,h=r.el||t.el,u=t.w,x={heal:"bloom",revive:"wings",shield:"ward",guard:"ward",restore:"bloom",boost:"rise",music:"chime",taunt:"shock",burn:"flare",freeze:"ice",poison:"mist",drain:"drain",scan:"scope",implant:"scope",wind:"gust",slow:"clock",break:"crush",stun:"bolt"}[p];return x||(u==="弓"?"rain":p==="pierce"||u==="枪"||u==="炮"?"lance":/剑|爪|刃|刀|斧|鞭/.test(u)?"cut":/锤|盾|拳|踢/.test(u)?"crush":{冰:"ice",雷:"bolt",火:"flare",水:"tide",风:"gust",森:"vine",血:"drain",夜:"void",岩:"crush"}[h]||"nova")}function Gl(t){return t.role==="场外"?"rest":/弓|炮|枪/.test(t.w)?"aim":/书|球|琴|杖|环|扇|伞|瓶/.test(t.w)||t.role==="神性投影"?"float":/锤|盾|斧|拳/.test(t.w)?"heavy":"blade"}function Wa(t,r){return r.fx==="guard"?"guard":/heal|revive|shield|boost|music|restore|scan/.test(r.fx)?"cast":{aim:"shoot",float:"cast",heavy:"smash",blade:"dash",rest:"cast"}[Gl(t)]}const $a=new Map;function Sa(t){if($a.has(t))return $a.get(t);let r=parseInt(t.replace("#",""),16),p=[r>>16,r>>8&255,r&255],h=(x,v,S,D)=>"#"+[x,v,S].map((fe,Y)=>$e(fe*D+p[Y]*(1-D)).toString(16).padStart(2,"0")).join(""),u=[h(24,16,38,.73),h(51,23,56,.45),h(0,0,0,0),h(255,230,192,.46),h(255,252,226,.84)];return $a.set(t,u),u}const Ka="#150f23",rl=Sa("ecad41"),li=Sa("b9cfe7");function Is(t,r){const p=t.getContext("2d",{willReadFrequently:!0});p.imageSmoothingEnabled=!1,p.clearRect(0,0,r,r);const h=(fe,Y,z,ee=1,ne=1)=>{p.fillStyle=fe,p.fillRect($e(Y),$e(z),$e(ee),$e(ne))};function u(fe,Y,z,ee,ne,W=1){let ye=Math.floor(W/2),Ge=Math.max(1,Math.ceil(Math.max(Math.abs(ee-Y),Math.abs(ne-z))));for(let We=0;We<=Ge;We++)h(fe,Y-ye+(ee-Y)*We/Ge,z-ye+(ne-z)*We/Ge,W,W)}function x(fe,Y,z,ee,ne=ee){for(let W=-ne;W<=ne;W++){let ye=Math.round(ee*Math.sqrt(1-W*W/(ne*ne)));h(fe,Y-ye,z+W,ye*2+1)}}function v(fe,...Y){let z=r,ee=0;for(let ne=1;ne<Y.length;ne+=2)z=Math.min(z,Y[ne]),ee=Math.max(ee,Y[ne]);for(let ne=Math.ceil(z);ne<=ee;ne++){let W=[];for(let ye=0,Ge=Y.length-2;ye<Y.length;Ge=ye,ye+=2){let We=Y[ye+1],xe=Y[Ge+1];We>ne!=xe>ne&&W.push(Y[ye]+(ne-We)*(Y[Ge]-Y[ye])/(xe-We))}W.sort((ye,Ge)=>ye-Ge);for(let ye=0;ye+1<W.length;ye+=2)h(fe,W[ye],ne,Math.max(1,$e(W[ye+1])-$e(W[ye])))}}function S(fe,Y,z,ee,ne){v(fe,Y,z-ne,Y+ee,z,Y,z+ne,Y-ee,z)}function D(){const fe=p.getImageData(0,0,r,r),Y=fe.data,z=r*4;for(let ee=z+7;ee<Y.length-z-4;ee+=4)!Y[ee]&&(Y[ee+4]===255||Y[ee-4]===255||Y[ee-z]===255||Y[ee+z]===255)&&(Y[ee-3]=21,Y[ee-2]=15,Y[ee-1]=35,Y[ee]=254);p.putImageData(fe,0,0)}return{R:h,L:u,O:x,P:v,D:S,outline:D}}const Ar=Object.fromEntries(`
0 sun wing lift 12 ffd46c 日轮展翼
1 moon veil fold 9 b998ff 弯月落幕
2 scale gate orbit 7 c799ff 龙鳞开环
3 fire forge vault 4 ff6331 双拳锻火
4 tide rain rise 8 6dceff 潮头坠星
5 wing harp glide 6 80fed0 风羽和弦
6 crag quake drop 13 d99c53 岩脊挤压
7 seed tree rise 14 91e788 枝冠苏醒
8 snow crown fold 11 96ddff 雪冕冻结
9 coin forge spin 10 fecd56 金砂熔铸
10 gate star orbit 9 b680ff 双门汇星
11 harp tide swing 8 f69de1 弦音共振
12 crown sword sweep 12 fbd576 王冠破晓
13 lance rain vault 6 83bdff 飞枪化星
14 scale book fold 15 ffc677 契约天平
15 sun meteor drop 10 ff6438 双日陨落
16 moon snow rise 8 95daff 冷月碎晶
17 crown veil lift 14 ffd994 王女垂幕
18 claw sword rush 6 ffb546 狮爪六斩
19 wall crown brace 15 f2b866 塔盾筑城
20 snow mirror drift 10 88ceff 湖镜冰封
21 star wing rise 7 fff0a3 圣星复苏
22 crown void drop 12 e788cf 王权坠压
23 fire sword sweep 11 ff673c 黑炎横斩
24 flower lance rush 5 ff7750 红莲穿心
25 flower blade spin 4 c386ff 毒花双旋
26 gear meteor brace 14 ff8731 炮口轰城
27 chain bolt swing 11 b796ff 雷枷落刑
28 coin star spin 6 ffc658 宝匣散金
29 tide claw sweep 8 57c4ff 狂鲨破浪
30 claw quake vault 11 f2b771 狮拳震星
31 honey fire swing 10 ffa74a 蜂蜜炙焰
32 wing lance vault 4 7ce9ff 银翼折返
33 scope eye brace 8 f6d67b 真视校准
34 forge crag drop 16 ff6629 地火喷涌
35 star wall orbit 12 bc96ff 符盾轮转
36 wall crag brace 17 a1adc4 铁砦升起
37 scope quake rise 15 ffc376 矿脉开裂
38 blade wing spin 6 80efd1 巨斧风轮
39 honey quake swing 7 ff8f47 醉步崩山
40 tree rain rise 12 a0ed74 森罗落叶
41 moon lance drift 6 aa87ed 月蚀贯矢
42 wing rain brace 5 74f4c1 千羽齐落
44 seed tide lift 10 76eec2 百花凝露
45 moon gate orbit 12 ab94ff 梦廊回环
46 blade snow glide 4 95deff 双刃飞雪
47 claw sun vault 9 ffca53 狮皇朝阳
48 moon blade rush 3 87bcff 银狼残月
49 crag wing brace 13 d19d79 岩灵庇护
50 petal fire orbit 9 ff7898 九尾狐焰
51 wing blade vault 6 ffd274 鹰翼刃阵
52 claw blade blink 3 f46c47 赤豹瞬袭
53 sword quake sweep 15 ccb491 残剑破空
54 scale coin fold 10 ffc14b 金鳞授信
55 forge fire brace 16 ff8147 秘银回炉
56 seed veil drift 9 a6ed85 青叶净界
57 blade bolt spin 11 b6a1ff 双斧引雷
58 mirror wing blink 5 9481df 枭影千面
59 scale snow sweep 10 93dfff 银龙吐霜
60 claw bolt rush 5 a588ff 黑曜雷击
61 scale flower vault 7 ff633e 赤龙吐莲
62 scale tree rise 12 8de9ae 梦龙唤春
63 book star orbit 8 c691ed 星卷翻飞
64 eye void fold 18 9570ff 魔眼吞界
65 scale claw rush 5 e14d53 逆鳞暴走
66 mirror blade blink 3 e674cb 分身杀阵
67 crown wall rise 16 ad88f8 骸骨王座
68 tide void fold 13 a6d358 瘴池爆裂
69 crag star drop 15 f9a663 碎界重拳
70 web mirror swing 11 e68ac9 魇丝倒转
71 gate blade blink 5 a279ff 裂隙断层
72 moon bat glide 8 f1375c 血月蝠群
73 gear bolt brace 16 f1b365 机兵歼灭
74 mirror eye fold 14 cda9fe 黑镜映身
75 book veil drift 12 f2de9c 静默经页
76 wall chain brace 14 f6cf8b 替罪锁链
77 seed book spin 9 98dd95 孢子刻印
78 coin tide rise 7 fed265 财富潮涌
79 wing wall lift 13 99ddff 圣羽隔离
80 sun void brace 11 f0af51 能量中和
81 flower gate drift 12 80d883 花环开路
82 eye fire spin 8 ee718f 绯雾燃情
83 tide eye fold 15 b999f6 深渊鲸吞
84 coin claw blink 7 f9c062 宝石掠夺
85 gear clock fold 16 c0a5ff 时针逆行
86 chain meteor swing 5 f06a47 烈怒倾泻
87 mirror gate orbit 9 9381e8 因果置换
88 crown chain brace 11 f8d692 王庭敕令
89 scope tide rise 9 65efd5 地脉等高线
90 harp star orbit 13 c5a0fd 星海独奏
91 gear rain spin 4 ffba62 机关暴走
92 honey star lift 9 ffbc6d 营火开饭
93 board wing swing 6 72e8db 棋盘逆风
94 wing gate blink 2 fbdf72 疾风脱身
196 chain snow swing 8 89ccff 寒链冰锥
197 gate sun brace 19 ff501a 多重爆裂阵
198 tide wing lift 11 59c8ff 圣水净化
199 wall sword brace 16 ffc251 代受誓约
200 seed honey fold 8 b8ed88 药露祛毒
201 scope lance brace 5 c88dff 远距连射
202 book scope lift 14 9ff3fd 术式拆解
203 wing quake drop 12 c29bf0 黑翼重击
204 claw chain vault 4 c482ea 狩猎撕裂
205 seed crag rise 10 dbab67 田垄隆起
218 flower snow orbit 11 b6d6ff 冰花结庭
219 eye wing sweep 6 88e4da 千里风葬
220 tide fire spin 9 ff662e 水火圆舞
221 wing flower blink 4 d281ee 蝶影藤花
222 gate void fold 15 c17aff 双极相消
223 lance flower drop 6 f46784 咒钉共鸣
224 eye sword blink 9 a76eff 霆眼一线
225 petal bat swing 8 fa6e60 血梅幽蝶
226 tide crown spin 10 71c3ff 众水谢幕
227 mirror rain brace 7 ebabef 六相冰矢
228 fire wing vault 5 6bf3ce 铁骑全燃
229 moon sword glide 13 bc73ef 残梦归刃
230 star lance rush 4 ffbec8 星屑突刺
231 star blade blink 2 8ecefc 双刀星爆
232 bolt quake drop 12 feb166 闪天重斧
233 scope coin drift 9 a1d864 临阵夺势
234 crag meteor fold 17 f8b747 岩星天坠
235 flower rain lift 13 94e6ff 冰莲落霜
236 tide lance rush 8 6be7ce 洞天断流
237 board void blink 4 b8a3ff 错码崩解
400 eye lance vault 5 52dfba 傩面坠枪
401 star bolt blink 3 c695ff 霆光巡游
402 dice chain glide 7 719fff 玲珑牵丝
403 petal bolt orbit 10 e590f0 狐樱引雷
404 snow blade sweep 6 9edbff 霜扇旋舞
405 leaf sword vault 8 ef9866 枫叶回锋
406 lance fire brace 4 f99b3a 琉金烟花
407 seed crown rise 14 b1f776 叶冠梦庭
408 mirror book orbit 8 70eac7 光镜交叠
409 flower tide spin 10 66bfea 莲步涟漪
410 scale tide lift 16 62b8ff 衡平怒涛
411 flower meteor brace 14 ffd371 玫瑰霰弹
412 harp wing drift 9 8cebbd 风弦合奏
413 honey meteor vault 6 fe8d57 诡雷弹跳
414 fire bat sweep 12 ff6433 火翼破晓
415 scope meteor drop 17 ff8d5e 轨道天火
416 gear void fold 18 ba8add 重力奇点
417 web harp swing 9 dc6faa 颤弦收网
418 crown bolt brace 13 f7d576 神君列阵
419 board star orbit 15 e9a4f1 太微星轨
420 mirror lance rush 9 ebb072 幻光贯突
421 web veil lift 13 f8adca 织光守界
422 scale meteor vault 6 ef93df 龙星破空
423 gear lance brace 11 c29af5 机装贯星
424 wing meteor drop 15 f6c3ed 天翼俯冲
425 tide bolt rise 14 72baf9 雷雨积云
426 sun sword rush 3 ff9c68 光速拔刀
427 web blade blink 5 e79dc2 蛛丝裂空
428 moon rain glide 7 b297ff 暗月剑雨
429 wing sun rise 14 ffe095 天羽复苏
430 crag rain lift 12 f7a8c0 失重崩落
431 bat lance rush 6 ef5275 血翼穿刺
432 wing claw vault 3 95cefa 羽后疾冲
433 scope bolt brace 13 79def3 冰蓝弹道
434 wing gate glide 8 7de6c1 风之长廊
435 book tree orbit 14 ccb6eb 知识生长
436 book blade blink 7 c295ed 影页七闪
437 moon wing spin 4 88ebcb 夜风轮舞
438 honey wall brace 12 ecac74 毛皮护身
439 eye quake drop 11 ffbe79 妖瞳威压
`.trim().split(`
`).map(t=>{let[r,p,h,u,x,v,S]=t.split(" ");return[+r,{id:+r,call:p,land:h,path:u,beat:+x,hue:"#"+v,title:S}]}));function Hs(t,r,p){const h=r.id===43?si(r):Ar[r.id];if(!h||p.item||p.fx==="guard")return t;const u=p.ult?2:p.slot??(p.basic?-1:0),x=Mn[r.id]||Ha[r.id],v=r.id===197&&p.ult?1740:p.ult?640+h.beat*37:u===1?336+h.beat*13:u===0?267+h.beat*12:246+h.beat*8,S=u===2?h.call:u===1?h.land:h.call;if(t.signature=h,t.slot=u,t.art=S,fa.matches)return t;const D=t.cue.length,fe=p.ult&&r.id===197?1220:p.ult?650+h.beat*8:u===1?421:351,Y=h.path==="blink"?72:h.path==="drop"?173:h.path==="rush"?79:h.path==="spin"?92:107;let z=[v];for(let ee=1;ee<D;ee++)z.push(z[ee-1]+Y+h.beat*2+(ee===D-1&&p.ult?104:ee%2?2:29));return t.first=v,t.cue=z,t.last=z.slice(-1)[0],t.life=t.last+fe,p.ult&&(t.tint=h.hue,t.release=.58,t.seed+=h.beat),t}function Os(t,r,p,h){const u=t.signature;if(!u||fa.matches||!t.melee)return[0,0];let x=on(r/t.first,0,1),v=on((r-t.last)/(t.life-t.last),0,1);const S=Math.sin(Math.PI*x),D=Math.sin(Math.PI*v),fe=Math.sin(Math.PI*on((r-t.first)/Math.max(1,t.last-t.first),0,1));let Y=h*(t.ult?1:t.slot===1?.62:.37),z=Y*(.55+u.beat*.027),ee=0,ne=0;switch(u.path){case"vault":ee=-z*(S*.48+D*.16);break;case"drop":ee=-z*(Math.sin(Math.PI*x*x)*.67+D*.12);break;case"swing":ee=z*(S*.09-fe*.16),ne=-z*.19*D;break;case"spin":ee=-z*(S*.34+fe*.21),ne=z*.075*Math.sin(2*Math.PI*x);break;case"glide":ee=-z*(S*.12+D*.17),ne=z*.18*S;break;case"rush":ne=-z*.25*Math.sin(Math.PI*x*2)*S,ee=-z*S*.09;break;case"blink":ne=z*.25*S,ee=-z*.18*fe;break;case"brace":ne=-z*.16*S;break;case"sweep":ne=z*.12*S,ee=-z*.16*D;break;default:ee=-z*(S+D)*.12}return[p*ne,ee]}const Qr={剑:["snow","sword","glide",8,"a4efff","霜锋十字"],炮:["gear","fire","brace",15,"ffa34d","赤焰过载"],杖:["tide","wing","lift",11,"8afaff","潮音祈祷"],弓:["scope","rain","sweep",6,"93ffac","风之羽阵"],球:["star","bolt","orbit",13,"b39bff","星雷轮转"],刃:["mirror","blade","blink",2,"cd88ff","暮色残像"],盾:["wall","crag","brace",14,"ffd08a","磐岩铁垒"],琴:["harp","tree","rise",10,"93ffbd","森灵奏鸣"],枪:["wing","lance","vault",7,"ffdb70","金羽破军"],拳:["flower","fire","rush",5,"ff758d","红莲寸劲"],伞:["moon","petal","spin",8,"f3bcff","月影千瓣"],斧:["forge","quake","drop",16,"ffaf67","裂山坠击"]};function si(t){const[r,p,h,u,x,v]=Qr[t.w]||Qr[{雷:"球",夜:"刃",风:"弓",火:"炮",岩:"斧",水:"杖",森:"琴"}[t.el]||"剑"];return{id:43,call:r,land:p,path:h,beat:u,hue:"#"+x,title:v}}const ai=new Map([95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,206,207,208,209,210,211,212,213,214,215,216,217,238,239,240,241,242,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321].map((t,r)=>[t,r])),Ur=new Set([115,118,123,128,129,130,142,151,155,156,157,158,160,166,167,174,179,190,192,193,241,259,263,264,271,274,277,280,282,287,291,293,294,296,301,306,307,310,311,313,315,317,318,320,321]),Jl=new Set([104,105,108,115,123,131,132,145,148,149,151,155,158,160,164,166,241,263,274,280,292,293,298]);function Vl(t,r,p,h,u,x,v){var Qt,ke;const S=t.getContext("2d"),D=ai.get(r.id),fe=r.id===197,Y=fe||r.id===196||r.id===198;if(!Y&&D==null)return!1;const z=sr[Y?"stars11":"wild11"];if(!(z!=null&&z.naturalWidth))return!1;let ee=(Qt=t.parentElement)==null?void 0:Qt._pose92,ne=!!(ee!=null&&ee.ult),W=fe&&(r.spent||(v==null?void 0:v.dataset.spent)==="1"||((ke=t.parentElement)==null?void 0:ke.dataset.spent)==="1"),ye=h==="hurt",Ge=h==="guard",We=h==="win",xe=h&&!ye&&!Ge&&!We;const Ne=!x&&!fa.matches,wt=Ne&&h?Math.sin(u*Math.PI):0;Ne||(p=0);const $t=Ne&&!h&&Math.sin(p*2+r.id)>.16?1:0;if(S.clearRect(0,0,t.width,t.height),S.imageSmoothingEnabled=!1,S.save(),ye&&u<.32?S.filter="brightness(1.8) saturate(.45)":r.phase&&(S.filter="saturate(1.35) contrast(1.07)"),Y){let Z=0,he=0,we=0;if(fe)W&&!(xe&&ne)?Z=11:ye?Z=9:Ge?Z=8:We?Z=4:xe&&(ne?Z=u<.055?0:u<.115?1:u<.19?2:u<.29?3:u<.379?4:u<.425?5:u<.56?6:u<.67?7:u<.75?9:u<.87?10:11:Z=u<.13?1:u<.31?3:u<.4?4:u<.67?5:u<.8?2:0),he=[0,0,2,1,0,2,2,4,0,1,1,-1][Z],we=Z===7?-3:0;else{let Q=ye?5:Ge?4:We?2:xe?u<.075?0:u<.22?1:u<.39?2:u<.72?3:u<.84?1:0:0;Z=(r.id===196?12:18)+Q,we=Q===2?-2:0}Ul(S,"stars11",Z,he+(ye?$e(5*wt):0),we,96,Z===11?0:$t),Ge&&!W&&Oi(S,96,24,59,"#80defa"),t.dataset.frame="stars11-"+Z}else{let Z=t.width,he=Ur.has(r.id),we=Jl.has(r.id),Q=$e(Z*.925),Ye=Ne&&he?$e(3*Math.sin(p*1.9+D))-4:0,sn=xe?Math.sin(Math.PI*on((u-.19)/.64,0,1)):0;const Rt=xe?Math.sin(Math.PI*on(u/.27,0,1)):0,Oe=$e(Z*(.045*sn-.033*Rt-(ye?.061:0)*wt)),Ue=Ye-$e(Z*(xe?(he?.079:we?.115:.036)*sn:We?.067*wt:0));S.translate(Z/2+Oe,Q+Ue),r.enemy||S.scale(-1,1),h&&S.rotate(.09*sn-.073*Rt-(ye?.19:Ge?.1:0)*wt);let _e=D%12*120,ze=Math.floor(D/12)*120;if(!h&&!he&&$t){let Ke=$e(70*Z/120);S.drawImage(z,_e,ze,120,70,-Z/2,-Q+1,Z,Ke),S.drawImage(z,_e,ze+70,120,50,-Z/2,Ke-Q,Z,Z-Ke)}else S.drawImage(z,_e,ze,120,120,-Z/2,-Q,Z,Z);t.dataset.frame="wild11-"+D}if(S.restore(),Ne&&!h&&!W&&(v!=null&&v.classList.contains("charged")||r.phase)){let Z=ii[r.el]||"#ffc76a";for(let he=0;he<6;he++){let we=p*.75+Math.PI*he/3,Q=(p*.42+he/6)%1;S.fillStyle=he%2?Z:"#fff3cf",S.fillRect($e(t.width*(.5+.33*Math.cos(we))),$e(t.height*(.89-Q*.59)),2,he%2?3:2)}}return!0}const ol=[18,42,46,17,19,89,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,44,45,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,90,91,92,93,94,43,943,196,197,198,199,200,201,202,203,204,205,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,942,944],lr=new Map(ol.map((t,r)=>[t,r])),sr={},La={cast:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/cast11.png",strike:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/strike11.png",watch:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/watch.png",leads:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/leads.png",stars11:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/stars11.png",wild11:"https://qiyuan-folio-v11.muddytune32768.chatgpt.site/wild11.png"},Ca=[18,42,46,17],Zr="https://qiyuan-folio-v11.muddytune32768.chatgpt.site/",Co="https://cdn.jsdelivr.net/gh/nnnn119/qiyuan-floating@main/",Ts="https://raw.githubusercontent.com/nnnn119/qiyuan-floating/main/",Ns={"G0.webp":"m11-936f8b8fcf38c5-G0.webp","S0.webp":"m11-3931de287f7f34-S0.webp","T0.webp":"m11-f0b7587e3a46e8-T0.webp","T1.webp":"m11-b8d0b9e7b4530b-T1.webp","T2.webp":"m11-39036639372c39-T2.webp","T3.webp":"m11-5ae7ff0d21edd7-T3.webp","cast11.png":"m11-99ca50f77ca57f-cast11.png","cedar.webp":"m11-d460b82ff8981b-cedar.webp","hart0.webp":"m11-54390840ed4d6c-hart0.webp","hart1.webp":"m11-ff77fd5b838abf-hart1.webp","hart2.webp":"m11-7f412ef2a14150-hart2.webp","hart3.webp":"m11-7c61ee99ddaf07-hart3.webp","leads.png":"m11-d59a04c0206577-leads.png","portraits11.webp":"m11-627271369d52a0-portraits11.webp","snow.webp":"m11-de4e33d502087f-snow.webp","spirits.webp":"m11-8894db0843778b-spirits.webp","stars.webp":"m11-ffcb505343015a-stars.webp","stars11.png":"m11-abb51461389f58-stars11.png","strike11.png":"m11-6e206e6465eaa8-strike11.png","watch.png":"m11-015315a869e51b-watch.png","wild11.png":"m11-46945639c3c5b8-wild11.png"};function Hi(t,r,p){const h=r.slice(r.lastIndexOf("/")+1),u=Ns[h],x=u?[Co+u,Ts+u,Zr+h]:[r];let v=0,S=0;t.referrerPolicy="no-referrer",t.decoding="async";const D=()=>{if(clearTimeout(S),v>=x.length){t.onerror=null;return}t.src=x[v++],v<x.length&&(S=setTimeout(()=>{t.naturalWidth||D()},13e3))};t.onerror=D,t.onload=()=>{clearTimeout(S),p&&p(t)},D()}let Pr=!1,Es=!1,Dl=!1,Ao=0;const Jn=document.getElementById("tide");function $s(t){if(sr[t])return;const r=sr[t]=new Image;Hi(r,La[t],()=>{if(t==="cast"&&!Dl&&Jn.style.setProperty("--art10",'url("'+r.src+'")'),ba.clear(),!en.hidden)for(const p of en.querySelectorAll("canvas.doll92[data-paint]"))Yr(p,performance.now()*.00165)})}function Wl(){if($s("cast"),Pr)return;Pr=!0;const t=new Image;t.fetchPriority="low",Hi(t,Zr+"portraits11.webp",()=>{Dl=!0,Jn.style.setProperty("--art10",'url("'+t.src+'")')})}function Kl(){if(!Es){Es=!0,Oo();for(const t of Object.keys(La))$s(t);Hi(lo,Zr+"spirits.webp")}}function Ql(t){const r=++Ao,p=Oa(t);if(!p)return;const h=new Image;Hi(h,p,()=>{r===Ao&&en.style.setProperty("--land",'url("'+h.src+'")')})}const Kd=()=>(Kl(),Promise.all(Object.values(sr).map(t=>t.decode())));function Wi(t){return t.id===43?t.female?943:43:lr.has(t.id)?t.id:t.form==="hood"||[134,242].includes(t.id)?942:[135,244,245,143].includes(t.id)||t.w==="盾"?944:t.female?/杖|书|瓶/.test(t.w)?77:t.w==="弓"?41:943:/炮/.test(t.w)?26:/杖|书/.test(t.w)?63:/弓/.test(t.w)?233:43}function oa(t){return!t.enemy||t.mirror||ai.has(t.id)||lr.has(t.id)&&t.id!==72?-1:t.id===72?0:t.id===245||t.id===135||/枪兵|长矛/.test(t.n)?3:t.id===243||/弩手/.test(t.n)?4:t.id===244||/盾兵/.test(t.n)?5:-1}function Ul(t,r,p,h=0,u=0,x=96,v=0){const S=sr[r],D=r==="watch"?192:96,fe=r==="watch"?3:["leads","stars11"].includes(r)?6:12;if(!(S!=null&&S.naturalWidth)||!(p>=0))return!1;const Y=p%fe*D,z=Math.floor(p/fe)*D;if(t.imageSmoothingEnabled=!1,v&&x===D){let ee=Math.round(.57*D);t.drawImage(S,Y,z+ee,D,D-ee,h,u+ee,D,D-ee),t.drawImage(S,Y,z,D,ee,h,u+v,D,ee)}else t.drawImage(S,Y,z,D,D,h,u,x,x);return!0}function Oi(t,r,p,h,u){t.save(),t.translate(p,h),t.lineWidth=1.5;for(let x=0;x<2;x++)t.strokeStyle=x?"#fffbd4":u,t.fillStyle=x?"#eefaff21":"#6fc2ff42",t.beginPath(),t.moveTo(0,-22),t.lineTo(12,-16),t.quadraticCurveTo(13,11,0,22),t.quadraticCurveTo(-13,11,-12,-16),t.closePath(),t.fill(),t.stroke(),t.scale(.77,.8);t.restore()}function rd(t,r,p,h,u,x,v){var Rt,Oe;const S=oa(r),D=Wi(r),fe=lr.get(D),Y=t.width,z=Ca.indexOf(D),ee=t.getContext("2d"),ne=!!h,W=h==="hurt",ye=h==="guard",Ge=h==="win",We=r.id===43?si(r):Ar[r.id],xe=on(u,0,1),Ne=Math.sin(Math.PI*xe),wt=W&&u<.36,$t=r.enemy?1:-1,Qt=!x&&!fa.matches,ke=Qt&&!ne&&Math.sin(p*2.23+fe*1.56)>.23?1:0;let Z="cast",he=fe,we=0,Q=0;const Ye=ne&&!W&&!ye&&!Ge,sn=Ye&&u>(h==="shoot"?.21:h==="cast"?.26:.3)&&u<.79;if(S>=0)Z="watch",he=S,!S&&Ye&&(he=u<.35?1:u<.77?2:0),S&&Ye&&(we=$e((S===4?-5:8)*Ne));else if(z>=0&&Qt&&!r.custom){Z="leads";let Ue=0;W?Ue=5:ye?Ue=4:Ge?Ue=z===3?3:1:Ye&&(Ue=h==="shoot"?u<.1?0:u<.23?1:u<.36?2:u<.78?3:0:h==="cast"?u<.28?1:u<.43?3:u<.8?2:0:u<.08?0:u<.36?1:u<.58?2:u<.83?3:0,u>.42&&u<.57&&((Oe=(Rt=t.parentElement)==null?void 0:Rt._pose92)!=null&&Oe.ult)&&z!==1&&(Z="strike",he=fe)),Z==="leads"&&(he=z*6+Ue)}else sn&&(!r.custom||r.w==="剑")&&(Z="strike"),Ge&&(Q=-Math.round(Ne*6),u>.22&&u<.68&&!r.custom&&(Z="strike")),Ye&&u<=.3&&(we=$e(2*Math.sin(xe/.3*Math.PI))),ye&&r.w==="盾"&&(Z="strike");if(W&&(we=$e(4*Ne),Q=-$e(2*Ne)),ee.clearRect(0,0,Y,Y),ee.save(),r.phase&&r.enemy&&(ee.filter="contrast(1.12) saturate(1.45)"),wt&&(ee.filter="brightness(1.7)"),W&&z<0&&Qt&&S<0&&(ee.translate(Y*.5,Y*.91),ee.rotate(.125*Ne),ee.translate(-Y*.5,-Y*.91)),Ul(ee,Z,he,we,Q,Y,ke)||Ul(ee,"cast",fe,0,0,Y),ee.restore(),Y===96&&Z==="cast"&&Qt&&D<437&&h!=="hurt"&&h!=="win"&&(r.custom||r.w!=="拳"&&r.w!=="踢")&&Xr(ee,r,fe,h,u,ke),ye&&z<0&&Y===96&&Oi(ee,Y,27,60,"#96d4ff"),Qt&&We&&(v!=null&&v.classList.contains("charged"))&&!ne)for(let Ue=0;Ue<4;Ue++){let _e=(p*.6+.25*Ue)%1;ee.fillStyle=Ue%2?We.hue:"#fff0a9",ee.fillRect($e(47+Math.cos(p*1.2+Ue*1.57)*25),$e(86-_e*48),2,3)}t.dataset.frame=Z+"-"+he}function Xr(t,r,p,h,u,x){var Ge;const v=r.w,S=r.id===43,D=h?Math.sin(u*Math.PI):0,fe=r.id===19?-1:0;let Y=$e(32+fe-7*D),z=$e(62+x-13*D);const ee=((Ge=Ar[r.id])==null?void 0:Ge.hue)||ii[r.el]||"#6fdfff",ne=(We,xe="#e5eeff",Ne="#1b1228")=>{t.beginPath();for(let[wt,$t]of We)t.lineTo(wt,$t);t.closePath(),t.fillStyle=xe,t.fill(),t.lineWidth=1.2,t.strokeStyle=Ne,t.stroke()},W=(We,xe,Ne,wt,$t,Qt=1)=>{t.beginPath(),t.moveTo(We,xe),t.lineTo(Ne,wt),t.lineWidth=Qt,t.strokeStyle=$t,t.stroke()};t.save(),t.translate(Y,z),h&&S&&(W(10,ye(),0,0,"#2f2032",6),W(10,ye(),0,0,"#b7a583",3));function ye(){return 57-z}if(["枪","剑","刀","刃","锤","斧"].includes(v))if(t.rotate((v==="枪"?-1.13:-.39)+D*.67),W(5,0,-18,0,"#2e1923",4),W(5,0,-18,0,"#d5a04a",2),v==="锤"||v==="斧")ne([[-21,-8],[-13,-5],[-14,6],[-23,7],[-24,0]],"#8698ae");else{const We=v==="枪"?32:v==="刃"?20:28;ne([[-6,-3],[-We+5,-2],[-We,0],[-We+5,2],[-6,2]],"#9cbbd1"),W(-7,-1,-We+4,-1,"#fffeee",1.6),W(-5,-5,-5,5,"#ecb558",2)}else if(v==="盾")ne([[-11,-12],[0,-15],[9,-11],[8,6],[0,14],[-9,7]],"#25375a","#f6ce78"),ne([[0,-9],[5,0],[0,8],[-5,0]],"#f8c764");else if(v==="弓"){t.rotate(-.28+D*.28);for(let We of[-1,1])W(6,-17*We,-4*D+5,0,"#ebe3b6"),W(0,0,0,We*8,"#442337",4),W(0,We*8,6,We*17,"#442337",4),W(0,0,0,We*8,"#edbd6a",2),W(0,We*8,6,We*17,"#edbd6a",2)}else v==="炮"?(W(4,-2,-24,7,"#231d31",7),W(4,-3,-24,6,"#baa977",3)):v==="书"||v==="扇"||v==="琴"?(ne([[-10,-6],[0,-4],[7,-7],[7,3],[0,6],[-10,3]],"#71412f","#fdd890"),W(0,-4,0,6,"#fbc882")):v==="杖"||v==="伞"?(W(2,15,-5,-22,"#311d24",4),W(2,15,-5,-22,"#f9d276",2),ne([[-5,-30],[0,-23],[-5,-17],[-10,-23]],ee,"#ffe3a1"),W(-6,-26,-8,-23,"white",1.7)):v==="球"||v==="瓶"||v==="环"?ne([[-3,-15],[3,-10],[-1,-4],[-8,-10]],ee,"#ffde9b"):v==="爪"||v==="鞭"||v==="链"||v==="锅"?W(0,0,-11,5,"#fbd394",2):S&&Oi(t,96,0,0,"#96d4ff");t.restore()}function ll(t,r,p,h,u){let{P:x,L:v,O:S,R:D,D:fe}=t,Y=r.id,z=Y-95;(z<0||z>8)&&(z=/龙/.test(r.n)?5:/树|蕈/.test(r.n)?6:/兽|狼/.test(r.n)?0:Math.abs(Y)%9);const ee=r.hue||["6ca654","51b879","a06e52","ba214c","bd3924","58baff","6d994e","edac43","7659c7"][z],ne=["ff7642","daff4b","ff9826","ff5385","ffbd37","beffff","c5ff6b","40faff","f993ff"][z],W=Sa(ee),ye=Sa(ne),Ge=Sa(z===7?"e4edf8":z===6?"904933":z===5?"bfdfff":"49405b"),We=rl,xe=Ka,Ne="#fffde5",wt=li,$t=Math.sin(p*1.21+z),Qt=$e(2*$t),ke=$e(9*Math.sin(u*3.14)),Z=$e(Math.cos(p)*5+ke);let he=72+(h==="hurt"?-ke:h?ke:0),we=67+Qt+$e(ke*.4);const Q=(Oe,Ue,_e,ze=ye)=>{fe(xe,Oe,Ue,_e+2,_e*1.5+3),fe(We[2],Oe,Ue,_e+1,_e*1.5+1),fe(ze[1],Oe,Ue,_e,_e*1.5),fe(ze[2],Oe,Ue-1,_e-1,_e*1.1),fe(Ne,Oe-1,Ue-2,_e*.4,_e*.87)},Ye=(Oe,Ue,_e,ze,Ke,In)=>{let xn=(Oe+_e)*.5,lt=(Ue+ze)*.5;x(xe,Oe,Ue-Ke/2,xn,lt-Ke-2,_e,ze,xn,lt+Ke+2,Oe,Ue+Ke/2),x(In[1],Oe,Ue-Ke/2,xn,lt-Ke,_e,ze,xn,lt+Ke,Oe,Ue+Ke/2),x(In[2],Oe,Ue,xn,lt-Ke,_e,ze,xn,lt+Ke*.3),v(In[4],xn,lt-Ke,_e,ze,2),v(In[3],Oe,Ue,_e,ze)},sn=(Oe,Ue,_e,ze=W)=>{fe(xe,Oe,Ue,_e+2,_e+3),fe(ze[0],Oe,Ue,_e,_e+2),fe(ze[2],Oe,Ue-2,_e,_e),x(ze[1],Oe-_e,Ue-2,Oe,Ue-1,Oe,Ue+_e-2),v(ze[4],Oe-_e+1,Ue-2,Oe,Ue-_e-2,2),v(ze[3],Oe,Ue-_e-2,Oe+_e-1,Ue-2,2),fe(ze[0],Oe,Ue,_e*.4,_e*.65),fe(ze[3],Oe,Ue-1,_e*.3,_e*.45)};if([3,4,5,7,8].includes(z)){if(z===7||z===8){for(let Oe of[36,40,44])for(let Ue=0;Ue<180;Ue++){let _e=Ue*Math.PI/90+p*.2;(Oe!==44||Ue%5===0)&&D(Oe===36?ye[2]:We[3],he+Oe*Math.sin(_e),we-8+Oe*Math.cos(_e),Oe===44?2:1,2)}for(let Oe=0;Oe<8;Oe++)fe(ye[4],he+44*Math.sin(p*.24+Oe*.785),we-8+44*Math.cos(p*.24+Oe*.785),2,4)}for(let Oe of[-1,1])if(z===7)for(let Ue=2;Ue>=0;Ue--)for(let _e=4;_e>=0;_e--){let ze=he+Oe*(13+Ue*3),Ke=we-8+Ue*10;Ye(ze,Ke,he+Oe*(51+(Ue===1?12:2)-_e*3),we-59+Ue*40+_e*5+Z,6,_e%2?W:Ge)}else if(z===8)for(let Ue=0;Ue<6;Ue++){let _e=p*.65+Ue*.52,ze=he+Oe*(39+13*Math.sin(_e)),Ke=we+Math.cos(_e)*43;Q(ze,Ke,5,Ue%2?ye:W),v(W[2],ze,Ke+11,ze-Oe*6,Ke+17)}else{x(xe,he+Oe*9,we-15,he+Oe*39,we-54+Z,he+Oe*62,we-15+Z,he+Oe*64,we+15,he+Oe*46,we+4,he+Oe*30,we+15,he,we+24);for(let Ue=0;Ue<4;Ue++){let _e=he+Oe*(61-10*Ue);x(W[1],he+Oe*37,we-49+Z,_e,we+11-Ue*3,_e-Oe*14,we+6-Ue*3),v(W[2],he+Oe*37,we-49+Z,_e,we+11-Ue*3,2)}v(W[3],he+Oe*9,we-14,he+Oe*39,we-54+Z,4),v(W[2],he+Oe*40,we-53+Z,he+Oe*60,we-15+Z,4),Ye(he+Oe*27,we-19,he+Oe*41,we-61+Z,4,Ge)}}if(z===6){for(let Oe of[-1,1])for(let Ue=0;Ue<8;Ue++){let _e=he+Oe*(15+Ue*6),ze=we-20+$e(Math.sin(Ue*1.41)*19);v(Ge[0],he,we+25,_e,ze,9),v(Ge[2],he,we+22,_e,ze,4);for(let Ke=0;Ke<5;Ke++)S(W[Ke%3],_e+Math.cos(Ke*2)*9,ze-Ke*4+Qt,8,7),fe(W[4],_e+Math.cos(Ke*2)*9,ze-Ke*4+Qt-4,3,2)}for(let Oe of[-1,1])for(let Ue=0;Ue<6;Ue++)Ye(he,we+4,he+Oe*(16+8*Ue),125+Ue%3*3,11,Ge);S(Ge[0],he,we,28,30);for(let Oe of[-1,1])for(let Ue=0;Ue<3;Ue++)Ye(he+Oe*15,we+8,he+Oe*(28-Ue*9),we-30-Z,6,Ge);Q(he,we+17,9);for(let Oe of[-1,1])v(ye[3],he+Oe*6,we-2,he+Oe*18,we-6,3);return}if([1,4,5].includes(z)){for(let Oe=0;Oe<3;Oe++){S(W[0],he-Oe*7,119-Oe*7,36,10),S(W[2],he-Oe*7,116-Oe*7,34,8);for(let Ue=0;Ue<5;Ue++)sn(he-Oe*7+Ue*11-21,115-Oe*7,5)}for(let Oe of z===1?[-1,1]:[1]){let Ue=he+(z===1?Oe*32:20)+$e(Math.sin(p+Oe)*5),_e=we-26+Oe*10;for(let In=0;In<18;In++){let xn=In/17,lt=he+(Ue-he)*xn-20*Math.sin(Math.PI*xn)*(z===1?-Oe:1),Wt=110+(_e-110)*xn;S(W[0],lt,Wt,13,10),S(W[2],lt,Wt-2,11,9),fe(Ge[2],lt+6,Wt,5,8),In%2&&Ye(lt-6,Wt,lt-18,Wt-12,4,W)}let ze=_e,Ke=Ue;for(let In=0;In<4;In++)Ye(Ke,ze,Ke-31+In*5,ze-20+In*10,6,In%2?W:Ge);S(W[0],Ke,ze,17,14),x(W[2],Ke-14,ze-8,Ke+6,ze-12,Ke+28,ze,Ke+22,ze+9,Ke-3,ze+13),v(xe,Ke+4,ze+7,Ke+24,ze+5,4);for(let In=0;In<4;In++)fe(Ne,Ke+7+In*5,ze+6,2,3);v(xe,Ke-6,ze-5,Ke+10,ze,6),v(ye[3],Ke-5,ze-5,Ke+9,ze,3),D(Ne,Ke+4,ze-3,3,3),Q(Ke-8,ze-10,4)}return}for(let Oe of[-1,1]){let Ue=he+Oe*16;if([3,8].includes(z))for(let _e=0;_e<4;_e++)Ye(he,we-6,he+Oe*(18+6*_e),we+62-4*_e+Qt,12,_e%2?Ge:W);else v(xe,he+Oe*9,we+18,Ue,122,17),v(Ge[1],he+Oe*10,we+18,Ue,119,14),D(Ge[0],Ue-8,119,21,10),D(W[2],Ue-6,121,18,5),sn(Ue,109+Qt,9),sn(Ue,96+Qt,11,Ge)}if(z===7){let Oe=he+42,Ue=we+3-ke;v(xe,Oe-13,127,Oe+5,22,6),v(We[2],Oe-13,127,Oe+5,22,4),v(Ne,Oe-14,126,Oe+4,22),Ye(Oe+4,42,Oe+8,6,7,Ge),Q(Oe+4,33,4)}z===2&&(v(Ge[0],he+31,127,he+40,35,7),x(W[2],he+25,39,he+56,19,he+62,38,he+55,62,he+29,51),v(wt[3],he+56,22,he+60,43,4),v(wt[2],he+60,43,he+55,60,4)),S(xe,he,we+4,24,28),S(Ge[1],he,we+2,21,26);for(let Oe of[-1,1]){let Ue=he+34*Oe,_e=we+21-Oe*Z;v(xe,he+Oe*20,we-4,Ue,_e,16),v(Ge[2],he+Oe*20,we-4,Ue,_e,12);for(let ze=0;ze<3;ze++)sn(Ue-Oe*ze*2,_e-ze*6,8,ze===1?Ge:W);sn(he+24*Oe,we-9,14),Ye(he+17*Oe,we-6,he+37*Oe,we-24,5,Ge),Q(he+25*Oe,we-11,4),z===0&&(v(wt[1],Ue,_e,Ue+Oe*15,_e-25,7),v(Ne,Ue,_e,Ue+Oe*15,_e-25,2));for(let ze=0;ze<5;ze++)Ye(he,we+25-6*ze,he+Oe*(17+ze*2),we+15-ze*7,7,ze%2?W:Ge)}Q(he,we+4,10,z===7?ye:We);let Rt=we-29;S(W[0],he,Rt,14,15),sn(he,Rt,13,Ge),D(xe,he-9,Rt-2,19,8),v(ye[2],he-8,Rt,he+8,Rt+1,2),v(Ne,he+3,Rt+1,he+7,Rt+1,2);for(let Oe of[-1,1])if(Ye(he+Oe*7,Rt-1,he+Oe*25,Rt-22+Qt,5,W),Ye(he+Oe*10,Rt+12,he+Oe*17,Rt-11,5,W),(z===2||z===0)&&Ye(he+Oe*11,Rt,he+Oe*31,Rt-17,6,wt),z===3)for(let Ue=0;Ue<4;Ue++)Ye(he+Oe*6,Rt-8,he+Oe*(17+Ue*3),Rt+26+Ue*3,5,W);if(Q(he,Rt-9,5),fe(We[2],he,Rt+8,4,7),z===0||z===7)for(let Oe=-1;Oe<=1;Oe++)fe(We[3],he+9*Oe,Rt-16,3,7)}function Bs(t,r,p,h,u){const{P:x,L:v,O:S,R:D,D:fe}=t,Y=Sa(gi[r.el]||"80d69a"),z=Ka,ee=r.n||"",ne=55+$e(2*Math.sin(p*2)),W=40;if(/蝠|蛾|鲲|花|行者|魔导/.test(ee))for(let ye of[-1,1])for(let Ge=0;Ge<6;Ge++){let We=W+ye*(32-2*Ge),xe=ne-27+Ge*5+$e(7*Math.sin(p*2));x(Y[Ge%3],W,ne-3,We,xe,We,ne+2,Ge*2+W,ne+4),v(Y[3],W,ne-3,We,xe)}if(/兔|蜥|兽|蛭|怪|狼|虎|狮|犬/.test(ee)){for(let ye=0;ye<4;ye++)v(Y[1],W-16+ye*10,ne+3,W-17+ye*11,72,6);S(Y[0],W-6,ne+2,19,11),S(Y[2],W-6,ne,18,9),v(Y[2],W-18,ne,W-30,ne-13,4);for(let ye of[-1,1])fe(Y[2],W+12+ye*7,ne-18,5,/兔/.test(ee)?14:8);S(Y[1],W+12,ne-4,13,11),S(Y[3],W+13,ne-6,11,8),D(z,W+16,ne-8,4,5),D("#fff",W+18,ne-8,2,2),D(z,W+22,ne-4,5,3);return}S(Y[0],W,ne+3,19,14),S(Y[2],W,ne,18,13),S(Y[3],W+4,ne-5,10,7);for(let ye of[-1,1])S(z,W+5+ye*6,ne+1,2,3);/史莱姆/.test(ee)?(v(Y[1],W,ne-12,W-7,ne-21,2),S(Y[2],W-9,ne-21,6,3)):fe(Y[4],W,ne-13,5,10)}function Zl(t,r,p,h,u){let{id:x,phase:v,n:S}=r,{R:D,L:fe,D:Y,P:z,O:ee}=t,ne=rl,W=li,ye=Ka,Ge=$e(5*Math.sin(u*Math.PI)),We=$e(2*Math.sin(p*1.1)),xe=70+Ge,Ne=74+We,wt=v?"fc4063":"bb84ff",$t=Sa(wt);function Qt(Z,he){for(let Q=0;Q<7;Q++){let Ye=p*.6+Q*.9;ee(Q%2?$t[0]:ye,xe+$e(Math.cos(Ye)*31),Ne+$e(Math.sin(Ye)*27),15,17)}ee(ye,xe,Ne,44,29);for(let Q=0;Q<11;Q++){let Ye=Q*.571+p*.3;fe($t[1],xe+30*Math.sin(Ye),Ne+20*Math.cos(Ye),xe+53*Math.sin(Ye+.3),Ne+48*Math.cos(Ye+.3),3),Y(ne[2],xe+53*Math.sin(Ye+.3),Ne+48*Math.cos(Ye+.3),3,5)}let we=$e((p%8<.3?.22:1)*he);ee(ne[1],xe,Ne,Z+3,we+3),ee(ne[3],xe,Ne,Z,we),ee(ne[2],xe+3,Ne,Math.min(we,18),we),Y(ye,xe+4,Ne,6,we+1),Y("#fff",xe-6,Ne-3,3,6)}if(x===64&&!v||x===179||/浮眼|凝视者/.test(S))return Qt(32,16),!0;if(x===64&&v){for(let Z of[-1,1]){for(let he=0;he<5;he++)z(he%2?"#4a235c":"#2a1436",xe,Ne-32,xe+Z*(30+he*6),Ne+36+he*4+We,xe+Z*8,Ne+44),fe(ne[1],xe+Z*5,Ne-18,xe+Z*(30+he*5),Ne+36+he*4+We);fe(ye,xe+Z*9,Ne+6,xe+Z*13,126,13),fe(ne[1],xe+Z*9,Ne+5,xe+Z*13,125,6),Y(ne[3],xe+Z*12,108,6,8),D(ye,xe+Z*13-6,123,16,7)}for(let Z=0;Z<6;Z++)Y(Z%2?ne[1]:ye,xe,Ne+19-Z*6,15+Z,13);for(let Z of[-1,1]){Y(ne[2],xe+Z*20,Ne-15,14,12),Y(ye,xe+Z*20,Ne-14,12,9),fe(ne[1],xe+Z*20,Ne-10,xe+Z*24,Ne+6,9);for(let he=0;he<4;he++)z(W[1+he%3],xe+10*Z,Ne-48,xe+Z*(18+he*3),Ne-18,xe+Z*(26+he*4),Ne-7,xe+Z*6,Ne-20)}ee(W[3],xe,Ne-38,17,19),ee("#ffbd9d",xe+2,Ne-33,12,12);for(let Z of[-4,7])D(ye,xe+Z,Ne-34,6,4),D(ne[2],xe+Z+1,Ne-33,3,3);for(let Z=-2;Z<=2;Z++)z(W[Z%2?2:4],xe+Z*6-5,Ne-50,xe+Z*6+5,Ne-51,xe+Z*6-2,Ne-34-Z*Z);return fe(ye,xe+22,Ne+9,xe+58-Ge*3,18,10),fe($t[1],xe+21,Ne+9,xe+57-Ge*3,18,6),fe("#f879ff",xe+20,Ne+9,xe+56-Ge*3,18,2),fe(ne[2],xe+12,Ne-4,xe+36,Ne+10,5),Y(ne[4],xe+24,Ne+5,4,5),Y("#ff49de",xe,Ne-7,5,9),!0}if(x>=65&&x<=74){const Z=[4,3,2,6,0,3,8,3,7,8],he=["532778","ac367b","c6bdaf","6bc53e","8f3834","ac369e","497adc","d3173f","596282","9e9bbb"];if(x===68||x===65&&v)return x===65?ll(t,{id:99,hue:"634495"},p,h,u):(ke(!0),Y("#e75afa",xe,Ne+8,8,12)),!0;let we=Z[x-65];x===65&&(we=2);for(let Q=0;Q<12;Q++){let Ye=Q*.524+p*.28;Y(v?"#f6708d":"#a785ff",xe+55*Math.sin(Ye),Ne+49*Math.cos(Ye),v?4:2,v?8:4)}if(ll(t,{id:we+95,hue:he[x-65]},p,h,u),x===66||x===71)for(let Q of[-1,1])fe(x===71?"#7afbff":"#ff6484",xe+Q*30,Ne+10,xe+Q*56,Ne-34-We,3);if(x===67)for(let Q=-2;Q<=2;Q++){let Ye=xe+Q*25;ee(W[2],Ye,111,9,9),D(ye,Ye-6,109,5,4),D(ye,Ye+2,109,5,4),D(W[3],Ye-4,119,9,5)}if(x===69)for(let Q of[-1,1])for(let Ye=0;Ye<4;Ye++)ee(ne[Ye%3],xe+Q*(31+4*Ye),Ne+6-We,7,12);if(x===72)for(let Q=0;Q<7;Q++)Y("#ff3946",xe-45+Q*16,118+$e(7*Math.sin(p+Q)),3,8);if(x===73)for(let Q of[-1,1])D(ye,xe+Q*36-13,Ne-42,25,30),ee(W[1],xe+Q*36,Ne-42,12),ee(ye,xe+Q*36,Ne-42,9),ee($t[2],xe+Q*36,Ne-42,5);return!0}function ke(Z){let he=Sa(Z?"92c128":"65cfff");for(let we=0;we<5;we++)ee(he[we%2],xe-40+we*20,110,16,12);ee(he[0],xe,90,49,34),ee(he[2],xe,87,45,31),ee(he[3],xe+7,78,33,19),ee(he[4],xe-14,68,9,5);for(let we of[-1,1])ee(ye,xe+6+we*14,84,4,7);for(let we=-1;we<=1;we++)Y(ne[2],xe+12*we,51+We,10,12);D(ne[3],xe-18,55+We,36,5)}if(x===170||/史莱姆/.test(S))return ke(!1),!0;if(x===178||/蕈|蘑菇/.test(S)){ee(ne[1],xe,98,24,30),ee(ne[4],xe,96,22,30),ee($t[0],xe,Ne-8,53,24),ee($t[2],xe,Ne-14,51,21);for(let Z=-2;Z<=2;Z++)ee(W[4],xe+Z*17,Ne-18+8*(Z%2),6,5);for(let Z of[-1,1])D(ye,xe+Z*12,92,5,9);return!0}if([171,172,176].includes(x)||/蛛|蝎|蟹/.test(S)){$t=Sa(x===171?"964dc6":x===176?"da3720":"d88338");for(let Z of[-1,1])for(let he=0;he<4;he++){let we=xe+Z*(33+he*8),Q=Ne-7+he*11;fe($t[0],xe,Ne+12,we,Q,7),fe($t[2],we,Q,we+Z*5,122,5),Y($t[3],we,Q,6,8)}ee($t[0],xe,Ne+10,34,25),ee($t[2],xe,Ne+4,31,20);for(let Z of[-1,1])Y(W[3],xe+Z*8,Ne+27,5,11),fe(ye,xe+Z*4,Ne+16,xe+Z*20,Ne+10,5),Y(ne[4],xe+Z*12,Ne+13,3,4),x!==171&&(ee($t[1],xe+Z*43,Ne-4,14,14),Y($t[3],xe+Z*50,Ne-20,7,21),Y($t[2],xe+Z*34,Ne-14,6,14));if(x===172)for(let Z=0;Z<10;Z++)ee($t[Z%3],xe-23+$e(27*Math.sin(Z*.5+2.6)),Ne-6-Z*5,8);return!0}if([168,177].includes(x)||/狼|虎|兽王|狮|双头犬/.test(S)){let Z=Sa(x===177?"a9c4e8":"4cae98");for(let he=0;he<4;he++){let we=xe-36+he*21;fe(Z[0],we,Ne+20,we+(he>1?8:-8),126,10),D(Z[2],we+(he>1?2:-14),122,18,7)}ee(Z[0],xe-6,Ne+15,40,18),ee(Z[2],xe-4,Ne+10,40,17);for(let he=0;he<5;he++)z(Z[he%3],xe-25,Ne+14,xe-64,Ne-12-he*6+We,xe-48,Ne+14);for(let he=0;he<6;he++)Y(W[he%3],xe+4+he*6,Ne,12,30-he);return ee(Z[1],xe+26,Ne-9,21,16),z(Z[2],xe+14,Ne-32,xe+49,Ne-8,xe+59,Ne+3,xe+28,Ne+11,xe+5,Ne-6),Y(Z[2],xe+18,Ne-27,9,18),D(ye,xe+48,Ne-5,10,6),fe(ye,xe+18,Ne-16,xe+36,Ne-10,5),D(ne[4],xe+30,Ne-12,5,3),Y(W[4],xe+45,Ne+6,3,6),!0}return[169,173,174,175].includes(x)?(ll(t,{id:{169:97,173:95,174:100,175:98}[x],hue:{169:"c36539",173:"635581",174:"479c83",175:"524082"}[x]},p,h,u),!0):!1}const Rs=[297,72,292,245],Qd=["白鹿祭坛","雪落钟镇","星坠荒原","钟楼伏击"],Ti={hart:["https://qiyuan-folio-v11.muddytune32768.chatgpt.site/hart0.webp","https://qiyuan-folio-v11.muddytune32768.chatgpt.site/hart1.webp","https://qiyuan-folio-v11.muddytune32768.chatgpt.site/hart2.webp","https://qiyuan-folio-v11.muddytune32768.chatgpt.site/hart3.webp"]},Ir={};function Xl(t,r,p,h,u,x){if(r.id!==297&&r.n!=="冬至白鹿")return!1;const v=r.id===72,S=v?"duke":"hart";Ir[S]||(Ir[S]=Ti[S].map(Ge=>{const We=new Image;We.onload=()=>{var Ne;ba.clear();for(const wt of en.querySelectorAll(".doll92[data-paint]"))((Ne=wt._data)==null?void 0:Ne.id)===r.id&&!wt.hasAttribute("data-live")&&Yr(wt)};const xe=We.onload;return Hi(We,Ge,xe),We}));const D=h==="cast"||h==="win",fe=h==="hurt",Y=h==="guard",z=h&&!D&&!fe&&!Y;let ee=v?D?3:fe?5:z?u<.18?2:u<.77?4:1:x?1:[0,0,1,1,2,2,1,1][Math.floor(p*1.38)%8]:fe?1:D?2:z?u<.24?2:u<.78?3:0:x?0:Math.sin(p*1.51)>.53?1:0,ne=Ir[S][ee];if(!(ne!=null&&ne.naturalWidth))return!1;let W=t.getContext("2d",{willReadFrequently:!0});W.clearRect(0,0,t.width,t.height),W.imageSmoothingEnabled=!1;let ye=v?[5,4,1,7,1,7][ee]:[0,-3,1,0][ee];return r.phase&&v&&(W.filter="saturate(1.8) brightness(1.2)"),W.drawImage(ne,$e((t.width-ne.width)/2)+ye,0),W.filter="none",!0}function bi(t,r,p,h,u){const{P:x,L:v,O:S,R:D,D:fe}=t;let Y=h?Math.sin(Math.PI*u):0,z=$e(1.5*Math.sin(p*1.6+r.id)),ee=$e((h==="hurt"?-2:6)*Y),ne=48+z-ee,W=42+ee,[ye,Ge,We,xe,Ne,wt]=/火|焚|沸/.test(r.n)?["#1c1023","#582035","#99353d","#d26949","#ffd274","#fff1ce"]:["#10152d","#25325c","#375a88","#698fc1","#afe3ed","#f2fffa"],$t=/火|焚|沸/.test(r.n)?"#ffdf70":"#42fff8",Qt=$e(Math.sin(p*1.3)*3);x(Ge,W-11,ne,W-22,ne+2,W-34,ne-7+Qt,W-32,ne+2+Qt,W-39,ne-1+Qt,W-30,ne+10+Qt,W-19,ne+10,W-10,ne+5),x(xe,W-13,ne,W-22,ne+2,W-36,ne-7+Qt,W-30,ne+3+Qt,W-34,ne+1+Qt,W-26,ne+6,W-20,ne+7),v(Ne,W-32,ne-4+Qt,W-24,ne+1);for(let he=0;he<4;he++){let we=he%2,Q=he<2,Ye=W+(Q?-14:12)+we*3,sn=Q?Ye+(we?-9:6):Ye+(we?11:-6),Rt=72-(we?0:4)-ee-(Q?0:$e(Y*4)),Oe=Q?Ye+5:Ye-3,Ue=ne+10,_e=Q?sn-3:sn-2,ze=Rt-5;v(ye,Ye,ne,Oe,Ue,7),v(Ge,Ye,ne,Oe,Ue,5),v(ye,Oe,Ue,_e,ze,5),v(we?We:Ge,Oe,Ue,_e,ze,4),v(ye,_e,ze,sn,Rt,4),v(we?xe:We,_e,ze,sn,Rt,3),D(ye,sn-1,Rt-1,7,4),D(we?Ne:xe,sn,Rt-1,5,2),we&&v(Ne,Oe+1,Ue,_e+1,ze,1)}S(ye,W-4,ne,19,9),S(We,W-4,ne-1,19,8),S(xe,W-6,ne-3,17,6),x(Ne,W-22,ne-3,W-17,ne-9,W+3,ne-10,W-9,ne-6,W-7,ne-4,W-12,ne-5,W-18,ne),x(Ge,W-8,ne+1,W+12,ne-11,W+20,ne+1,W+16,ne+12,W+11,ne+8,W+7,ne+12,W+5,ne+7,W-4,ne+6);let ke=W+16,Z=ne-12+$e(Y*7);for(let he=0;he<6;he++){let we=ke-he%2*4,Q=Z+he*4;x([xe,We,We,xe,We,Ge][he],we+2,Q-3,we-5,Q-5,we-20+he*2,Q+1,we-13+he,Q+2,we-16+he,Q+6,we,Q+3),v(he<3?Ne:xe,we-12+he,Q,we-4,Q-4)}x(Ne,ke-8,Z+1,ke-18,Z+2,ke-8,Z-9,ke+5,Z-10,ke+10,Z-6,ke+12,Z+3,ke+5,Z+9,ke+3,Z+15,ke-2,Z+9,ke-6,Z+13,ke-5,Z+5,ke-12,Z+9),x(wt,ke-13,Z,ke-4,Z-9,ke+1,Z-8,ke-3,Z-3,ke-1,Z-3,ke-9,Z+2,ke-5,Z-2),x(xe,ke-5,Z-6,ke-12,Z-15,ke,Z-9,ke+4,Z-10,ke+2,Z-17,ke+8,Z-10,ke+9,Z-5,ke+17,Z-1,ke+16,Z+4,ke+5,Z+6,ke,Z+3),x(Ge,ke-3,Z-5,ke-9,Z-12,ke-2,Z-9,ke+2,Z-6),x(wt,ke-3,Z-4,ke+2,Z-9,ke+7,Z-7,ke+9,Z-3,ke+16,Z,ke+12,Z+1,ke+4,Z-2),v(ye,ke+1,Z-5,ke+7,Z-3,2),D($t,ke+4,Z-4,2),D(ye,ke+14,Z-2,4,3),x(ye,ke+4,Z+1,ke+16,Z+2,ke+13,Z+5,ke+8,Z+6),fe(wt,ke+12,Z+2,1,2),x(Ne,ke+5,Z+5,ke+15,Z+5,ke+12,Z+7,ke+4,Z+7),v(wt,ke+2,Z+7,ke-3,Z+11,2),fe($t,ke-4,Z+12,2,3)}const fa=window.matchMedia("(prefers-reduced-motion: reduce)"),ca=new Set,ba=new Map;function Po(t,r=!1){const p=t.raw||{},h=p.veiled||p.伪装,u=h?43:t.id,x=u===43?String((p.race||"")+(p.gender||"")):"";let v=u!==43&&/史莱姆|兔|蜥|蛭|蝠|蛾|狼|兽|狮身|奇美拉|巨鲲|妖花|行者|魔导灵/.test(t.n+x)&&!Mn[u]&&!Ha[u],S=t.boss&&!t.mirror?"lord":v?"creature":"hero";!h&&u!==72&&lr.has(u)&&!(u===64&&!t.phase||u===65&&t.phase)&&!v&&(S="hero"),h&&(S="hero");const D=/猫|狐|兽/.test(x)?"cat":/龙/.test(x)?"dragon":/精灵/.test(x)?"elf":/女/.test(x)?"tail":/男/.test(x)?"spike":"";let fe={id:u,spent:r&&!!t.spent,n:h?"旅人":t.n,phase:!!t.phase,w:t.w,el:t.el,male:/男/.test(x),female:/女|female/i.test(p.gender||p.性别||"")||[136,137,140].includes(u),form:D,custom:u===43,enemy:!!t.en,mirror:!!t.mirror};ai.has(u)&&!t.boss&&(S=u>=180&&u<=217||u>=242&&u<=261||[134,136,137,138,139,140,143].includes(u)?"hero":"creature");let Y=oa(fe),z=ai.has(u)?120:Y>=0?192:S==="lord"?144:S==="hero"?96:80;return(fl.includes(u)||u>=180&&u<=195||u>=242&&u<=261)&&(fe.form={134:"beard",135:"helm",136:"elf",137:"veil",138:"hood",139:"tail",140:"hat",143:"horn",242:"hood",243:"cap",244:"helm",257:"goggles"}[u]||(/弓/.test(fe.w)?"elf":"helm"),fe.male=/男/.test(p.gender)||!/女/.test(p.gender)&&![136,137,140].includes(u)),`<canvas class="doll92 ${S} ${t.en&&Y<0&&S==="hero"&&!ai.has(u)?"flip92":""}" width="${z}" height="${z}" data-doll="${Bt(JSON.stringify(fe))}" ${r?"data-live":""} aria-hidden="true"></canvas>`}function Yr(t,r=0){var We,xe,Ne;const p=t._data||(t._data=JSON.parse(t.dataset.doll)),h=t.parentElement,u=t.closest(".qfig"),x=t.hasAttribute("data-live"),v=t.classList.contains("lord")?"lord":t.classList.contains("creature")?"creature":"hero",S=h==null?void 0:h._pose92,D=(We=S==null?void 0:S.phase)==null?void 0:We.call(S),fe=(D==null?void 0:D.f)??(S?on((performance.now()-S.start)/S.ms,0,1):1),Y=(D==null?void 0:D.name)??(fe<1?S.kind:u!=null&&u.classList.contains("broken")?"hurt":(u==null?void 0:u.dataset.block)==="1"?"guard":""),z=!x&&!Y,ee=v+t.dataset.doll;if(z&&ba.has(ee)){t.getContext("2d").drawImage(ba.get(ee),0,0);return}if(Vl(t,p,r,Y,fe===1&&Y?.65:fe,z,u)){if(z&&ba.size<460){let wt=t.cloneNode(!1);wt.getContext("2d").drawImage(t,0,0),ba.set(ee,wt)}return}if(v==="hero"||oa(p)>=0){if(rd(t,p,fa.matches?0:r+((u==null?void 0:u.dataset.slot93)|0)*2.1,Y,fe===1&&Y?.65:fe,z,u),z&&ba.size<290&&((xe=sr.cast)!=null&&xe.naturalWidth)&&((Ne=sr.watch)!=null&&Ne.naturalWidth)){const wt=t.cloneNode(!1);wt.getContext("2d").drawImage(t,0,0),ba.set(ee,wt)}return}if((v!=="hero"||p.id===297)&&Xl(t,p,fa.matches?0:r,Y,fe,z))return;let W=Is(t,t.width),ye=fe===1&&Y?.65:fe;const Ge=fa.matches?0:r+((u==null?void 0:u.dataset.slot93)|0)*2.135;v==="lord"?Zl(W,p,Ge,Y,ye)||ll(W,p,Ge,Y,ye):v==="creature"&&/狼|犬/.test(p.n)?bi(W,p,Ge,Y,ye):v==="creature"&&Bs(W,p,Ge,Y,ye),W.outline(),z&&ba.size<260&&(ba.set(ee,t.cloneNode(!1)),ba.get(ee).getContext("2d").drawImage(t,0,0))}let Io=0,dr=0;function sl(t){var r;if(Io=0,!en.isConnected||en.hidden||document.hidden){ca.clear();return}if(t-dr>=30){dr=t;for(const p of ca){if(!p.isConnected){ca.delete(p);continue}Ie&&re&&!p.closest(".qoverlay")||!((r=p.parentElement)!=null&&r._pose92)&&p._last94&&t-p._last94<90||(p._last94=t,Yr(p,t*.00165))}}ca.size&&(Io=requestAnimationFrame(sl))}function _r(){if(!(en.hidden||document.hidden)){for(const t of en.querySelectorAll("canvas.doll92:not([data-paint])"))t.dataset.paint=1,Yr(t,performance.now()*.0023),t.hasAttribute("data-live")&&ca.add(t);if(!Io){for(const t of en.querySelectorAll("canvas[data-live]"))ca.add(t);ca.size&&(Io=requestAnimationFrame(sl))}}}new MutationObserver(t=>{t.some(r=>r.type==="attributes"||[...r.addedNodes].some(p=>p.nodeType===1))&&_r()}).observe(en,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["hidden"]}),document.addEventListener("visibilitychange",_r);function fr(t){return Po(t,!0)}function Ki(t){return' data-stance="'+Gl(t)+'"'}function Ni(t,r,p=1){if(!t||fa.matches)return;const h=t._pose92={kind:r,start:performance.now(),ms:(r==="win"?850:r==="hurt"?260:720)/p};setTimeout(()=>{t._pose92===h&&(t._pose92=null)},h.ms)}let Ho={},Qn=null;const eo={},xi=new Set;function Oo(){return Qn||(Qn=(async()=>{for(const t of[Co,Ts]){let r=window.AbortController?new AbortController:null,p=setTimeout(()=>r==null?void 0:r.abort(),17e3);try{let h=await fetch(t+"m11-df8f36f4e1f568-sounds.json",{credentials:"omit",referrerPolicy:"no-referrer",signal:r==null?void 0:r.signal});if(!h.ok)continue;const u=await h.json();if(u&&Object.keys(u).length===24&&Object.values(u).every(x=>typeof x=="string"&&x.length<3e5))return Ho=u,!0}catch{}finally{clearTimeout(p)}}return Qn=null,!1})(),Qn)}function Qi(){if(dn)try{let t=xt||(xt=new(window.AudioContext||window.webkitAudioContext));if(t.resume().catch(()=>{}),!Object.keys(Ho).length){Oo().then(r=>{r&&dn&&Qi()});return}for(const[r,p]of Object.entries(Ho))eo[r]||(eo[r]=t.decodeAudioData(Uint8Array.from(atob(p),h=>h.charCodeAt(0)).buffer).catch(()=>null))}catch{}}function Xa(t,r=.35,p=1,h=0){var x;if(!dn)return;(!xt||!Qn&&!eo[t])&&Qi();let u=et;(x=eo[t])==null||x.then(v=>{if(!v||!dn||u!==et||en.hidden||document.hidden)return;let S=xt.createBufferSource(),D=xt.createGain();S.buffer=v,D.gain.value=r,S.playbackRate.value=p,S.connect(D).connect(xt.destination),xi.add(S),S.onended=()=>xi.delete(S),S.start(xt.currentTime+h/On)}).catch(()=>{})}function cr(){ui();for(let t of xi)try{t.stop()}catch{}}function vi(t){t===165&&Xa("breaks",.5,.8),t===400&&Xa("select",.3),t===520&&Xa("cursor",.18)}const Yl={0:"hcp",1:"rms",2:"exc",3:"fcj",4:"cmp",5:"mar",6:"gsy",7:"hcs",8:"kse",9:"qsb",10:"rpn",11:"mpc",12:"bps",13:"bne",14:"qrp",15:"fgj",16:"kry",17:"chp",18:"nge",19:"gts",20:"ksr",21:"qch",22:"ryg",23:"ftj",24:"bpf",25:"vme",26:"gfb",27:"rye",28:"qsp",29:"arg",30:"gse",31:"hrp",32:"are",33:"nqb",34:"gfj",35:"nps",36:"qts",37:"qgb",38:"beg",39:"ftg",40:"rhc",41:"rbe",42:"anf",44:"hmc",45:"rky",46:"aky",47:"ypg",48:"bke",49:"tys",50:"mfr",51:"bra",52:"are",53:"gyb",54:"pdm",55:"gsc",56:"hmc",57:"ntg",58:"vry",59:"bsk",60:"rnb",61:"nfj",62:"hsx",63:"nqb",64:"drg",65:"ntf",66:"ase",67:"nsp",68:"vvg",69:"gty",70:"ryr",71:"rgb",72:"dvd",73:"fvg",74:"qse",75:"rsc",76:"stc",77:"pvm",78:"mph",79:"cxs",80:"yrg",81:"hsm",82:"ryf",83:"dmd",84:"qdm",85:"ray",86:"fpj",87:"qbr",88:"ypg",89:"qrg",90:"mpm",91:"bng",93:"rpe",94:"arb",196:"htk",197:"mp",198:"htx",199:"sts",200:"vhc",201:"nsb",202:"nsq",203:"tse",204:"qae",205:"ghs",218:"ksk",219:"nqr",220:"aqj",221:"vhv",222:"grb",223:"ngb",224:"npm",225:"fvd",226:"nhp",227:"sck",228:"gsb",229:"rqb",230:"apb",231:"ape",232:"tsg",233:"bde",234:"nsy",235:"tnk",236:"rge",237:"rqg",400:"arb",401:"age",402:"rqe",403:"npf",404:"ksy",405:"rqa",406:"fnj",407:"qnp",408:"nbe",409:"ahf",410:"nhb",411:"gse",412:"rmr",413:"fnf",414:"nfj",415:"fqe",416:"rsy",417:"vaj",418:"npb",419:"shn",420:"asb",421:"qcs",422:"ahg",423:"qsb",424:"rqb",425:"nrk",426:"atb",427:"vrb",428:"nse",429:"hmx",430:"rar",431:"dtd",432:"rpa",433:"bqb",434:"hsr",435:"qmr",436:"aqp",437:"rhr",438:"hts",439:"the"},_l={a:"疾行，下轮提前",b:"下次普攻多一段",c:"解除全队寒毒",d:"汲取，回复自身生命",e:"破防追击",f:"余烬，下次攻击强化",g:"下击额外削盾",h:"救护最虚弱的队友",j:"引爆持续伤害",k:"霜印，延后敌人",m:"全队回复魔力",n:"标记，队友命中追击",p:"接力，队友获得 BP",q:"揭示自身元素弱点",r:"疾风，队友提前行动",s:"最弱队友获得护盾",t:"守势，受击反击",v:"侵蚀延长一轮",x:"净化并给予护盾",y:"对失衡敌人追加震击"};function dl(t,r){var p;return(r==null?void 0:r.slot)==null?"":((p=Yl[t.id])==null?void 0:p[r.slot])||""}function wi(t,r){let p=dl(t,r);return p?" · "+_l[p]:""}function es(t,r,p){if(t.en||r.item||r.fx==="guard"||!an(t))return;let h=Kn(re.a),u=p.find(Y=>Y.en&&an(Y))||Pn(),x=h.slice().sort((Y,z)=>mi(Y)-mi(z))[0],v=re.queue.find(Y=>!Y.en&&an(Y)&&Y!==t)||h.find(Y=>Y!==t)||t;if(!aa(r)){for(let Y of p)if(Y.mark92&&Y.mark92!==t&&an(Y.mark92)&&an(Y)){let z=Y.mark92;Y.mark92=null,va(Y,$e(z.atk*.73),z,z.id===42?"风向标":"协击"),Xa("bow")}}let S=dl(t,r);if(!S)return;function D(Y,z,ee,ne){Y[z]=Math.min(Y[ne],Y[z]+$e(Y[ne]*ee))}function fe(Y,z){ja(Y,z,"#8cffe4")}if(S==="a"&&(t.fast92=1,fe(t,"疾行")),S==="b"&&(t.echo92=1,fe(t,"连击 +1")),S==="c"||S==="x"){for(let Y of h)Y.cold=0,Y.dot=0;fe(x,"净化")}if(S==="d"&&(D(t,"hp",.12,"max"),fe(t,"汲取")),S==="f"&&(t.ember92=1,fe(t,"蓄火")),S==="g"&&(t.crush92=1,fe(t,"碎甲")),S==="h"&&(D(x,"hp",.08,"max"),fe(x,"救护")),S==="m"){for(let Y of h)Y.spent||D(Y,"mp",.05,"mana");fe(v,"回魔")}if(S==="p"&&(v.bp=Math.min(5,v.bp+1),fe(v,"BP +1")),(S==="s"||S==="x")&&(D(x,"bar",.1,"max"),fe(x,"护盾")),S==="r"&&(v.fast92=1,fe(v,"疾风")),S==="t"&&(t.parry92=!0,fe(t,"反击架势")),!(!u||!an(u))){if(S==="n"&&(u.mark92=t,fe(u,t.id===42?"风向标":"标记")),S==="q"&&re.f!==9&&!u.weak.includes(t.el)&&(u.weak=(t.el+u.weak).slice(0,5),fe(u,t.el+" 弱点")),S==="k"&&!u.mods.ccImmune&&(u.slow=2,re.queue.includes(u)&&(re.queue=[...re.queue.filter(Y=>Y!==u),u])),S==="v"&&u.dot&&!u.mods.dotImmune&&u.dot++,S==="j"&&u.dot){let Y=u.dot;u.dot=0,va(u,$e(t.atk*.36*Y),t,"引爆")}S==="e"&&(u.shattered||u.recover)&&va(u,$e(t.atk*.9),t,t.id===18?"光牙追斩":"乘隙"),S==="y"&&(u.slow||u.stun||u.shattered||u.recover)&&va(u,$e(t.atk*.72),t,"震击")}}const di=[64,65,66,67,68,69,70,71,72,73,74],pr=[168,169,170,171,172,173,174,175,176,177,178,179],fl=[134,135,136,137,138,139,140,143,242,243,244,257],ts=["黑雾吞噬凡兵。半血凝为银发剑士，须以圣剑或神力攻击。破晓圣剑可打断湮灭。","解放后化为黑龙。以多段攻击击穿逆鳞。","暗影连斩加速。以光系攻击照破影幕。","白骨抵消单体斩击。群攻、光术或破防可拆解骨座。","酸雨消融魔盾，叠加侵蚀。","生命越低，碎界拳越强。注意防御。","梦境倒转行动次序。","高速行动会引发裂隙反伤，防御可避开。","血海吸收刀剑，先用冰系冻结。","八重装甲抵抗连续相同属性，轮换元素。","临摹对方攻击最高的凡俗战士。"],to=["狼群扑击使目标迟缓","督军蓄力后重击全体","受击后回复微量生命，火系可阻止","蛛网减速，奥义施毒","双钳夹击附带毒素","发条上紧获得护盾","俯冲时攻击两段","丧钟汲取生命","熔壳受击触发灼烧","寒牙延后行动","孢子侵蚀全体","凝视消耗魔力"],no=t=>({245:"先压制弩手或枪兵。男爵解放后需要冰系命中，才能解除刀剑抵抗。",297:"霜角使人迟缓，第三次行动施放月下冰棺。用火破盾。",292:"四头针霜幼狼交替扑击。点击狼群可逐一选定目标。"})[t]||ts[t-64]||to[t-168]||"普通遭遇。职业和武器决定战斗姿态。";function To(t){if(t.veiled||t.伪装)return-1;const r=[t.name,t.n,t.姓名,t.名称,t.job,t.职业,t.role,t.race,t.种族,t.weapon,t.武器].filter(Boolean).join(" ");if(!r)return-1;if(/洞穴蝙蝠|洞窟蝙蝠|夜蝠|蝙蝠/.test(r))return/石像/.test(r)?115:241;for(let[p,h]of[[238,/野猪/],[239,/棕熊|洞熊/],[240,/雄鹿/],[150,/蜘蛛/],[154,/机械犬/],[156,/猎鹰/],[133,/野狼|洞狼/],[106,/哥布林/],[146,/猪头.*弓/],[147,/猪头人/],[164,/蘑菇怪/],[151,/毒蜂/],[159,/骷髅兵/],[246,/黑棘/],[247,/灰烬枪/],[259,/引魂/]])if(h.test(r))return p;for(let p of di.concat(pr))if(r.includes(bn[p].n)&&(![70,74].includes(p)||/织梦|第六刃|第十刃|深渊投影|镜像极意/.test(r)))return p;if(/魔王巴尔|深渊主宰|虚空之眼/.test(r))return 64;if(t.boss||t.首领||/首领|领主|头目|魔王|巨兽|[bB][oO][sS][sS]/.test(r))return-1;for(let[p,h]of[[133,/疾风魔狼|霜牙狼/],[157,/飞龙/],[104,/史莱姆/],[257,/炮|铳/],[243,/弩/],[136,/弓|游侠|猎人/],[137,/修女|牧师|医师|神官|药师/],[138,/巫师|术士|咒术|黑袍/],[140,/学徒|法师|法杖|学者/],[244,/盾|重甲/],[143,/魔兵|魔族士兵/],[242,/盗贼|刺客|匕首|蒙面/],[134,/山贼|强盗|战斧|土匪/],[135,/卫兵|守卫|骑士|枪|巡逻|士兵/],[139,/路人|冒险者|佣兵|村民|旅人|剑|刀|商贩|汉子|少年|少女|男子|女子/]])if(h.test(r))return p;return-1}function ao(t){return t.id===64&&t.phase?t.doom92?"黑剑蓄力 · 圣剑击破剑脊":"深渊人形 · 圣剑或神力":t.id===64?re.real?"黑雾 · 神造武器或圣遗物":"黑雾 · 首位持破晓圣剑":di.includes(t.id)&&t.phase?"解放 · "+bn[t.id].u:""}function cl(t){var r,p,h;return!!t&&/破晓圣剑/.test(JSON.stringify([t.raw.weapon,t.raw.武器,t.raw.equipment,t.main&&((r=le==null?void 0:le.kit)==null?void 0:r.equipment),t.main&&((h=(p=le==null?void 0:le.kit)==null?void 0:p.items)==null?void 0:h.filter(u=>u.equipped))]))}function ns(t,r,p){if(!r.en||!r.boss)return 1;if(r.id===64){let h=cl(t),u=t.divine||t.id>=0&&t.id<12||/女神神力|神力直赐|神力赐福/.test(p.name+(p.info||"")+JSON.stringify(t.raw.blessing||"")),x=/圣遗物|神造/.test(JSON.stringify(t.raw.weapon||t.raw.武器||""));return h&&r.doom92&&(r.doom92=!1,r.stun=1,qi(r,"剑脊击破"),Un("破晓圣剑 · 打断湮灭")),h||u||!r.phase&&x?1:(ja(r,"法则豁免","#ffe7b0"),0)}if(r.id===170&&p.el!=="火"&&r.shield&&(r.hp=Math.min(r.max,r.hp+$e(r.max*.006))),!r.phase||r.shattered||r.recover)return 1;switch(r.id){case 65:return p.hits>1?1.4:.5;case 66:return p.el==="光"?1.7:.72;case 67:return!p.area&&/剑|刃|刀/.test(t.w)&&p.el!=="光"?0:1.12;case 71:return!t.guard&&t.sp>r.sp&&va(t,$e(t.max*.04),r,"次元断层"),1;case 72:return p.el==="冰"&&(r.iced92=!0),!r.iced92&&/剑|刃|刀/.test(t.w)?0:1;case 73:let h=r.last92;return r.last92=p.el,h===p.el?.32:1.24;default:return 1}}function io(t){var p;if(!di.includes(t.id))return;t.id===64?(t.atk*=3,t.sp*=3,t.def*=3,t.w="剑",t.doom92=!1):(t.atk=$e(t.atk*1.18),t.sp*=1.2),t.id===70&&re.queue.reverse(),t.id===66&&(t.sp*=1.6);const r=(p=Vt("#q"+t.key))==null?void 0:p.querySelector(".qbody");r&&(r.innerHTML=fr(t)),qi(t,t.id===64?"深渊人形":"魔核解放"),Un(t.n+" · "+no(t.id)),Xa("boom",.4,.6)}function ro(t,r){if(t.id===64&&t.phase)return{...r,name:t.doom92?"虚空大湮灭":"终焉之噬",area:!!t.doom92,fx:"hit",cost:0,power:t.doom92?50:.42,ult:!!t.doom92};if(t.id===74&&t.phase){let u=Kn(re.a).filter(v=>!v.divine).sort((v,S)=>S.atk-v.atk)[0],x=u==null?void 0:u.history.filter(v=>!aa(v)).slice(-1)[0];if(x)return{...x,name:"黑镜 · "+x.name,cost:0,power:1.12}}if(!di.includes(t.id)&&!pr.includes(t.id))return r;let p=t.id,h={64:"drain",68:"poison",70:"slow",72:"drain",168:"slow",171:r.ult?"poison":"slow",172:"poison",175:"drain",176:"burn",177:"slow",178:"poison"}[p]||"hit";return{...r,fx:h,area:r.ult||t.phase&&[65,68,69].includes(p)||p===178,power:(p===169&&r.ult?1.24:p===69&&t.phase?1.47-mi(t):1)*r.power,hits:[172,174].includes(p)||p===66&&t.phase?2:r.hits}}function as(t,r,p){var u;let h=Di(t.f,t.place);return t.b.some(x=>x.id===297)?"cedar":h==="T2"||/雪|霜|冰镇|严寒/.test(r+t.place)?"snow":t.f===8||t.f===9||/星|月|夜|夜色/.test(t.place+p)||/狼/.test((u=t.b[0])==null?void 0:u.n)?"stars":h==="S0"||h==="T0"&&t.f!==1||!t.real&&t.f===7?"cedar":h}function ha(t,r){return r?[[],[[25.5,74]],[[15,61],[32,78]],[[20,56],[34,73],[11,81]],[[12,56],[32,55],[20,77],[39,80]],[[10,54],[27,52],[39,65],[12,78],[28,83]]][t]:[[],[[63,72]],[[59,60],[68,78]],[[57,59],[70,68],[59,80]],[[56,62],[69,54],[59,81],[71,74]],[[56,52],[69,48],[58,69],[70,66],[62,83]],[[55,52],[68,48],[57,68],[70,65],[59,84],[72,81]]][t]}let ta=null;function No(){const t=Vt(".qstage"),r=Vt(".far93"),p=Vt(".floor93");let h=re;if(!t||!h)return;const u=[...h.b,...h.a].map(z=>[z,Vt("#q"+z.key)]);ta&&ta.stop();const x=window.ResizeObserver?new ResizeObserver(()=>fe()):{observe(){window.addEventListener("resize",fe)},disconnect(){window.removeEventListener("resize",fe)}};let v,S,D;function fe(){if(!t.isConnected||(v=t.clientWidth,S=t.clientHeight,D=en.clientWidth<=en.clientHeight*1.1,!v||!S))return;for(const[ee,ne]of u){const W=!ee.en,ye=W?h.a:h.b,Ge=ye.indexOf(ee),We=ye.length;let[xe,Ne]=ha(We,ee.en)[Ge];D&&(W?(xe=We===1?76:We===3?[[70,54],[82,67],[69,82]][Ge][0]:Ge%2?82:63,Ne=We===1?69:We===3?[54,67,82][Ge]:We===2?56+Ge*25:We>4?47+Math.floor(Ge/2)*18+Ge%2*3:56+Math.floor(Ge/2)*24+Ge%2*4):We===1?(xe=28.2,Ne=74):(xe=xe*.99+2.5,Ne=53+(Ne-52)*.97));const wt=ee.en&&ee.boss&&We===1,$t=ne.querySelector(".creature"),Qt=ee.en&&ee.boss&&ee.id===72;let ke=wt?D?Math.min(.522*v,.46*S):Math.min((Qt?.45:.401)*v,(Qt?.63:.58)*S):Math.min(v*(D?We>4?.233:.269:.138),S*(We>4?.221:.253))*(.89+(Ne-46)*.005);ee.en&&!wt&&(ke*=$t?D?.88:1.06:1.01),ee.en||(ke*=D?We>4?.93:1.04:We>4?.93:.95),!ee.en&&!D&&We===4&&([xe,Ne]=[[53,65],[64,57],[60,82],[70,74]][Ge],ee===hi()&&(xe-=1.65)),D&&W&&We===4&&([xe,Ne]=[[60,61],[81,57],[65,80],[83,77]][Ge]),h.b.length===3&&h.b[0].id===72&&ee.en&&([xe,Ne]=D?[[21,66],[34,82],[42,52]][Ge]:[[16.5,72],[32,82],[38,59]][Ge],ke=Ge===0?Math.min(v*(D?.45:.347),S*(D?.42:.554)):Math.min(v*(D?.231:.175),S*(D?.218:.269))),h.b.length===1&&ee.en&&ee.id===72&&(ke*=.98),D&&W&&We>4&&(Ne+=2),D&&ee.en&&We===1&&(Ne-=1),!ee.en&&en.dataset.scale94==="near"&&(ke*=D?1.12:1.27),ne._home=[xe/100,Ne/100,ke],ne.style.zIndex=ee===hi()?104:$e(Ne)}let z=D?1.135:1.068;for(const ee of[r,p])ee.style.transformOrigin="50% 59%",ee.style.transform="scale("+z+")";for(let[ee,ne]of u){const[W,ye,Ge]=ne._home;ne.style.left=$e(on(v*(.5+z*(W-.5)),Ge*.5+2,v-Ge*.5-2))+"px",ne.style.top=$e(S*(.59+z*(ye-.59)))+"px",ne.style.setProperty("--unit93",$e(Ge)+"px")}}function Y(){x.disconnect()}ta={repaint:fe,stop:Y},x.observe(t),fe()}function is(t,r){let p=t.recover||t.shattered,h=[...t.weak].slice(0,5);return`<span class="shield93 ${p?"lost":""}"><b>${p?"破":t.shield}</b></span><span class="slots93">${h.map(u=>!re.open10&&t.seen10&&!t.seen10.has(u)?'<i class="unknown10">?</i>':`<i class="${!r.en&&(r.el===u||r.w===u)?"match":""}" style="color:${Ve[u]||"#fff4d8"}">${br[u]?xr(u):Bt(u)}</i>`).join("")||"<i>封</i>"}</span>`}function rs(t,r){const p=[r,...t.queue.filter(u=>an(u)&&!u.spent)],h=(u,x)=>u.map(v=>mo(v,x)).join("");return`<div class="cycle93"><em>回合</em><b>${String(t.round).padStart(2,"0")}</b></div><div class="line93">${h(p.slice(0,7),!1)}</div><div class="line93 future93"><small>下回合</small>${h(Cl(!0).filter(u=>!u.spent).slice(0,6),!0)}</div>`}function Eo(t,r,p){let h=Array.from({length:5},(x,v)=>`<i class="${v<t.bp?"full":""} ${t===p&&v<re.bp?"use":""}"></i>`).join(""),u=[["HP",t.hp,t.max],["MP",t.mp,t.mana]].map(([x,v,S])=>`<div class="meter93"><span>${x}</span><b>${v}</b><small>/${S}</small><i style="--amt:${100*v/(S||1)}%"></i></div>`).join("");return $n("ally"+r,mo(t)+`<div class="sheet93"><div class="identity93"><strong>${Bt(t.n)}</strong><div class="pips93">BP ${h}</div></div>${u}</div>`,"member92 "+(t===p?"active ":"")+(t.spent?"spent11 ":an(t)?"":"down"),!1,t.n+" · "+t.title+" · "+t.trait)}function os(){return Bt(re.place)}const pl={0:"dawn7",1:"ward",2:"astral",3:"forge3",4:"surf6",5:"song2",6:"quake",7:"rise5",8:"frost",9:"rays",10:"nova",11:"song",12:"cross0",13:"comet",14:"pulse",15:"comet3",16:"frost",17:"dawn7",18:"fang0",19:"wall",20:"frost",21:"dawn",22:"void",23:"cross4",24:"thrust4",25:"dance",26:"shell",27:"bolt",28:"song",29:"surf6",30:"fist0",31:"feast",32:"thrust2",33:"scan",34:"forge",35:"astral",36:"wall",37:"quake",38:"wheel",39:"fist",40:"briar5",41:"volley",42:"rain2",44:"rise5",45:"void",46:"snow",47:"fist0",48:"moon1",49:"wall",50:"forge",51:"volley2",52:"claw",53:"cross",54:"song",55:"wall",56:"dawn5",57:"bolt",58:"dance",59:"frost4",60:"claw4",61:"forge4",62:"rise4",63:"rays4",64:"void",65:"claw4",66:"dance",67:"ward",68:"venom",69:"fist",70:"void",71:"cross",72:"blood",73:"shell",74:"nova",75:"dawn7",76:"wall",77:"song5",78:"dawn",79:"ward7",80:"quake",81:"song",82:"forge",83:"blood",84:"rays",85:"clock",86:"comet",87:"void",88:"rays7",89:"scan",90:"song6",91:"shell",93:"wind",94:"pulse2",196:"frost",197:"sun",198:"rise6",199:"wall",200:"dawn5",201:"rays",202:"scan",203:"wheel7",204:"claw1",205:"wall5",218:"frost",219:"wind",220:"wheel3",221:"dance",222:"void",223:"thrust",224:"bolt",225:"blood",226:"pulse6",227:"rain",228:"cross3",229:"moon",230:"thrust",231:"dance",232:"quake",233:"volley",234:"comet",235:"rain",236:"thrust4",237:"scan",400:"wind",401:"dance",402:"volley6",403:"bolt",404:"snow",405:"wheel",406:"rain3",407:"pulse5",408:"rays5",409:"surf",410:"surf4",411:"shell",412:"wind2",413:"forge",414:"cross3",415:"comet",416:"void",417:"bolt",418:"bolt0",419:"nova",420:"thrust",421:"ward",422:"comet4",423:"rays",424:"rays7",425:"frost",426:"cross",427:"dance",428:"moon",429:"rise7",430:"void",431:"blood",432:"claw2",433:"shell",434:"wind",435:"clock",436:"pulse",437:"wind",438:"ward",439:"rays1"},ii={...gi,光:"#ffcb58",夜:"#aa79ff",冰:"#64dcff",雷:"#b593ff",岩:"#f6ac69",火:"#ff682b",血:"#ff2754",水:"#40adff",风:"#42eccb",毒:"#a6eb4d",森:"#79e866",音:"#ff91d8",星:"#a79dff"},mr={0:["dawn","ward"],15:["ember","comet"],16:["frost","wind"],17:["dawn","ward"],18:["thrust","cross"],19:["fist","pulse"],25:["dance","venom"],42:["volley","scan"],46:["dance","frost"],48:["moon","scan"],89:["rays","scan"],90:["song","astral"],91:["shell","bolt"],92:["scan","feast","pulse"],196:["dawn","chain"],197:["wind","pulse"],201:["rays","ward"],222:["ember","void"],227:["ward","wall"],421:["scan","dawn"],422:["fist","feast"]},oo={heal:"dawn",revive:"rise",shield:"ward",guard:"guard",boost:"pulse",music:"song",restore:"song"};function Ei(t,r,p=0){var he,we;const h=r.el&&ii[r.el]?r.el:t.el,u=r.fx,x=t.w,v=t.id,S=!!r.ult,D=aa(r),fe=/杖|球|书|琴|瓶|扇|伞|锅|环/.test(x),Y=/剑|刀|刃|斧|锤|盾|爪|拳|踢|枪/.test(x);let z=S&&r.slot===2?pl[v]:(he=mr[v])==null?void 0:he[r.slot];!z&&!D&&!r.basic&&r.slot==null&&(z=(we=[[/落雷|雷击|雷鸣|闪电|雷霆/,"bolt"],[/箭雨|万箭/,"rain"],[/冰棺|冰锥|冰封|冰霜|霜刺/,"frost"],[/火球|火墙|烈焰/,"ember"],[/震地|地裂|山崩/,"quake"],[/流星|陨石/,"comet"],[/风暴|龙卷/,"wind"],[/荆棘|藤蔓/,"briar"],[/黑洞|虚空/,"void"],[/突刺|穿心/,"thrust"],[/十字斩|交叉斩/,"cross"]].find(([Ye])=>Ye.test(r.name)))==null?void 0:we[1]),z||(z=oo[u]||(u==="scan"||u==="implant"?"scan":x==="弓"?"volley":x==="炮"?"shell":/鞭|链/.test(x)?"chain":u==="poison"?"venom":u==="drain"?"blood":u==="freeze"?"frost":u==="burn"&&!Y?"ember":x==="枪"?"thrust":x==="爪"?"claw":/锤|斧/.test(x)?"quake":/踢|拳|盾/.test(x)?"fist":Y?r.slot===1?"cross":"cut":{冰:"frost",火:"ember",雷:"bolt",风:"wind",水:"surf",血:"blood",夜:"void",森:"briar",岩:"quake",毒:"venom"}[h]||"rays")),t.en&&t.boss&&!r.slot&&r.ult&&(z={297:"frost",72:"blood",64:"void",95:"claw1",102:"rays7"}[v]||z);let ee=z.replace(/[0-7]$/,""),ne=S&&/\d$/.test(z)?+z.slice(-1):-1;D&&!["dawn","rise","ward","guard","pulse","song","feast","wall","astral"].includes(ee)&&(ee=oo[u]);const W=D?1:on(Math.floor(t.en&&t.id===95&&t.phase?2:(r.hits||1)+(r.basic?p:0)),1,16),ye=!D&&!t.boss&&Y&&!["rays","comet","void","scan","forge","frost","wind","blood","clock","sun","nova","bolt","rain","ember","briar"].includes(ee),Ge=D||fe||!ye&&!/弓|炮|鞭|链/.test(x),We=u==="guard"?"guard":ye?/拳|锤|斧|盾|踢/.test(x)?"smash":"dash":Ge?"cast":"shoot",xe=S?.45:.32,Ne=fa.matches?92:u==="guard"?178:S?ye?740:860:r.basic?ye?296:355:ye?360:449,wt=[Ne],$t=/fang|moon|dance|claw|snow|thrust/.test(ee);for(let Q=1;Q<W;Q++){let Ye=$t?94:Q%2?118:142;(ee==="comet"||ee==="quake")&&(Ye=175),ee==="rain"&&(Ye=100),Q===W-1&&S&&(Ye+=$t?128:72),wt.push(wt[Q-1]+(fa.matches?36:Ye))}const Qt=wt[W-1],ke=Qt+(fa.matches?126:S?612:ye?365:335);let Z=ii[h]||"#ffda82";return v===222&&r.slot===0&&(Z="#ff3c50"),v===222&&r.slot===1&&(Z="#3498ff"),ee==="blood"&&(Z="#fb3365"),ee==="venom"&&(Z="#c379fe"),Hs({kind:ee,spirit:ne,release:xe,first:Ne,cue:wt,last:Qt,life:ke,total:W,tint:Z,ult:S,aid:D,melee:ye,action:We,bp:p,e:h,w:x,scale:1+p*.083,serial:et,seed:(v*13+(r.slot||0)*31+17)%107},t,r)}function ml(t,r){const{slot:p,fx:h,area:u,hits:x}=r,v=aa(r),S=/freeze|stun|revive/.test(h),D=/scan|boost|wind|slow/.test(h),fe=[.075,.125,.295][p]+(u?.022:0)+(S?.016:0)+(x>=5?.012:0)-(D?.012:0);return t.id===197&&r.ult?(r.ratio94=.5,r.cost=Math.max(1,Math.ceil(t.mana/2)),r):(r.ratio94=fe,r.cost=Math.max(1,$e(t.mana*fe)),!v&&t.id!==197&&(r.power=([1.47,1.87,3.58][p]-(S?.12:0)+(x>2?.08:0))*(u?.82:1)),p===1&&D&&(r.cd=0),r)}function Ui(t,r){var h,u;if(!r)return"";if(t.id===197&&r.ult)return"全体 · 半池起咏 · 耗尽魔力后脱力";if(r.fx==="guard")return"本轮减伤 73% · 回魔 10% · 下轮先手";const p=aa(r)?1:(r.hits||1)+(r.ult&&t.id===409&&((h=re==null?void 0:re.a)!=null&&h.every(x=>/[水森]/.test(x.el)))&&re.a.some(x=>x.el==="森")?2:0)+(r.ult&&[403,408,411].includes(t.id)?t.charge:0)+(r.ult&&(t.id===15||t.id===16)&&((u=re==null?void 0:re.a)!=null&&u.some(x=>x.id===31-t.id&&an(x)&&!x.stun))?1:0);return(r.area?"全体":"单体")+" · "+(p>1?p+" 段 · ":"")+(r.el||t.el)+" · "+(vr[r.fx]||"攻击")+(r.ult&&r.fx==="heal"?"并加盾":"")}function hl(t,r,p){const h=Ja(r.name),u=Mn[t.id]||Ha[t.id],x=t.id===92?-1:(u==null?void 0:u.arts.findIndex(fe=>fe[0]===h))??-1,v=x>=0?u.arts[x]:null,S=r.ult??(/^(大招|奥义|必杀技?)$/.test(r.type)||x===2);let D={name:h,el:r.element||r.el||(v==null?void 0:v[4])||t.el,fx:r.fx||(v==null?void 0:v[1])||"hit",power:S?3:1.6,cd:0,cost:$e(t.mana*(S?.32:.09)),hits:on(Math.floor(Xt(r.hits??r.段数,(v==null?void 0:v[2])||(r.fx==="chain"?3:1))),1,16),ult:S,area:!!(r.aoe??r.area??(r.fx==="aoe"||(v==null?void 0:v[3]))),info:r.effect,cast:Xt(r.cast)};return v&&(D.slot=x,D.cd=[0,1,2][x],t.id===197&&S&&(D.power=6),ml(t,D)),r.power!=null&&(D.power=Xt(r.power,D.power)),r.cd!=null&&(D.cd=Math.max(0,Math.ceil(Xt(r.cd)/6*(1-on(p.cdPct,0,95)/100)))),(r.mp??r.cost)!=null&&(D.cost=Math.max(0,$e(Xt(r.mp??r.cost,D.cost)))),D}const lo=new Image,so=new Map;function ul(t,r){if(!lo.naturalWidth||t<0)return null;let p=t+r;if(so.has(p))return so.get(p);const h=document.createElement("canvas");h.width=h.height=384;const u=h.getContext("2d"),x=lo.naturalWidth/4,v=lo.naturalHeight/2;u.drawImage(lo,x*(t%4)+2,v*(t>>2)+2,x-4,v-4,0,0,384,384),u.globalCompositeOperation="multiply";let S=u.createLinearGradient(40,20,300,360);return S.addColorStop(0,"#ffffec"),S.addColorStop(.5,r),S.addColorStop(1,r),u.fillStyle=S,u.fillRect(0,0,384,384),so.size>18&&so.clear(),so.set(p,h),h}function $o(t,r,p,h,u,x,v,S){const D=r.width,fe=r.height,Y=Math.min(devicePixelRatio||1,1600/D,1050/fe,S?2:1.55);t.width=Math.max(1,$e(D*Y)),t.height=Math.max(1,$e(fe*Y));const z=t.getContext("2d"),ee=Math.PI,ne=2*ee,{sin:W,cos:ye,abs:Ge,min:We,max:xe,pow:Ne}=Math,wt=rt=>We(1,xe(0,rt)),$t=rt=>1-(1-wt(rt))**3,Qt=rt=>wt(rt)*wt(rt)*(3-2*wt(rt)),{kind:ke,tint:Z,ult:he,melee:we,aid:Q,first:Ye,cue:sn,last:Rt,life:Oe,total:Ue,seed:_e}=p,ze="#fffbe7",Ke={光:"#fff9bc",冰:"#f3ffff",夜:"#f8caff",火:"#ffe47b",森:"#e0ff8c",雷:"#f8edff",水:"#85fcff"}[p.e]||"#edffff",In=h.en?1:-1;function xn(rt,Se,De,Pt,at,gt){if(gt<=0||De<=0||Pt<=0)return;z.save(),z.translate(rt,Se),z.scale(De,Pt),z.globalAlpha*=wt(gt);let ce=z.createRadialGradient(0,0,0,0,0,1);ce.addColorStop(0,at),ce.addColorStop(.38,at+"77"),ce.addColorStop(1,at+"00"),z.fillStyle=ce,z.fillRect(-1,-1,2,2),z.restore()}function lt(rt,Se,De,Pt,at,gt=1){gt<=0||(z.beginPath(),z.moveTo(rt,Se),z.lineTo(De,Pt),z.strokeStyle=at,z.lineWidth=gt,z.stroke())}function Wt(rt,Se,De=0){z.beginPath(),z.moveTo(...rt[0]);for(let Pt=1;Pt<rt.length;Pt++)z.lineTo(...rt[Pt]);z.closePath(),De?(z.lineWidth=De,z.strokeStyle=Se,z.stroke()):(z.fillStyle=Se,z.fill())}function Yt(rt,Se,De,Pt,at,gt,ce=0,Ee=0,dt=ne){gt<=0||De<.1||Pt<.1||(z.beginPath(),z.ellipse(rt,Se,De,Pt,ce,Ee,dt),z.strokeStyle=at,z.lineWidth=gt,z.stroke())}function fn(rt,Se,De,Pt,at){Wt([[rt-De,Se],[rt,Se-Pt],[rt+De,Se],[rt,Se+Pt]],at)}function oe(rt,Se,De,Pt,at,gt){const ce=Pt-Se,Ee=rt-De,dt=Math.hypot(ce,Ee)||1;Wt([[rt+ce*at/dt,Se+Ee*at/dt],[De,Pt],[rt-ce*at/dt,Se-Ee*at/dt]],gt)}function Jt(rt,Se,De){fn(rt,Se,De*.14,De*1.4,Ke),fn(rt,Se,De,De*.1,ze)}function jn(rt,Se,De,Pt,at=0,gt=1){return Array.from({length:Pt},(ce,Ee)=>[rt+ye(ne*Ee/Pt+at)*De,Se+W(ne*Ee/Pt+at)*De*gt])}function qn(rt,Se,De,Pt,at){Yt(rt,Se,De,De*at,Z,1.4),Yt(rt,Se,De*.91,De*at*.91,Ke,.8);for(let gt of[0,1])Wt(jn(rt,Se,De*.89,3,Pt+gt*ee,at),Z,1);for(let[gt,ce]of jn(rt,Se,De*.95,12,-Pt,at))fn(gt,ce,1.5,2.5,Ke)}function zn(rt,Se,De,Pt,at,gt){if(at<=0||at>=1)return;z.save(),z.translate(rt,Se),z.rotate(Pt),z.scale(1,.45),z.globalAlpha*=We(1,(1-at)*2.4);let ce=-1.35+3.55*$t(at),Ee=ce-We(3.12,at*10)*(1-.6*at);for(let[dt,be]of[[2.8,Z+"39"],[1.6,Z+"9e"],[.68,ze]]){let Pe=[];for(let bt=0;bt<=32;bt++){let vt=Ee+(ce-Ee)*bt/32;Pe.push([De*ye(vt),De*W(vt)])}for(let bt=32;bt>=0;bt--){let vt=Ee+(ce-Ee)*bt/32,Ut=De-gt*dt*Ne(W(ee*bt/32),.76);Pe.push([Ut*ye(vt),Ut*W(vt)])}Wt(Pe,be)}Jt(De*ye(ce),De*W(ce),De*.08),z.restore()}function ei(rt,Se,De,Pt,at){for(let gt=0;gt<7;gt++){let ce=gt*.897+at,Ee=ce+.25*ye(gt*3.72+_e),dt=rt+ye(ce)*De*Pt,be=Se+W(ce)*De*.32*Pt;const Pe=rt+ye(Ee)*De*.47*Pt,bt=Se+W(Ee)*De*.14*Pt;lt(rt,Se,Pe,bt,Z,2),lt(Pe,bt,dt,be,Ke,1),gt%2&&lt(Pe,bt,Pe+ye(ce+.6)*De*.34*Pt,bt+W(ce+.6)*De*.12*Pt,Z,1)}}function zi(rt,Se,De,Pt,at,gt){let ce=rt,Ee=Se;for(let dt=1;dt<=15;dt++){const be=dt/15,Pe=W(ee*be)*at,bt=rt+(De-rt)*be+W(gt+dt*7.17)*Pe,vt=Se+(Pt-Se)*be+ye(gt+dt*18)*Pe*.28;lt(ce,Ee,bt,vt,Z+"65",6),lt(ce,Ee,bt,vt,Z,3),lt(ce,Ee,bt,vt,ze,1.45),dt%4===1&&oe(bt,vt,bt+ye(dt+gt)*at*1.8,vt+at*1.4,1.1,Ke),ce=bt,Ee=vt}}function ka(rt,Se,De,Pt,at,gt,ce,Ee,dt=!1){if(gt<=0||gt>=1)return;const be=tt=>[rt+(De-rt)*tt,Se+(Pt-Se)*tt-Ee*4*tt*(1-tt)],Pe=be(gt);for(let tt=0;tt<9;tt++){let Ht=gt-tt*.021;if(Ht<0)break;const[Lt,Kt]=be(Ht),[kt,Te]=be(xe(0,Ht-.021));lt(kt,Te,Lt,Kt,Z+"ac",xe(.4,(9-tt)*ce*.009)),lt(kt,Te,Lt,Kt,ze,(9-tt)*ce*.002)}let[bt,vt]=Pe,Ut=Math.atan2(Pt-Se-4*Ee*(1-2*gt),De-rt);if(z.save(),z.translate(bt,vt),z.rotate(Ut),dt){const tt=ce*.29;lt(-tt,0,0,0,ze,1.4),Wt([[0,0],[-tt*.35,-tt*.19],[-tt*.23,0],[-tt*.35,tt*.19]],Ke);for(let Ht of[-1,1])lt(-tt*.79,0,-tt,Ht*tt*.16,Z,1.6)}else xn(0,0,ce*.23,ce*.14,Z,1),fn(0,0,ce*.1,ce*.04,ze);z.restore()}function Si(rt,Se,De,Pt,at,gt=0){const ce=ul(at,Z);if(!ce)return;const Ee=W(ee*wt(Pt))**.8;Ee<.03||(z.save(),z.translate(rt,Se),z.scale(h.en?-1:1,1),z.globalAlpha*=Ee*.89,xn(0,0,De*.68,De*.55,Z,.25),z.drawImage(ce,-De/2,-De/2,De,De),z.restore())}function qo(rt){let Se=wt(rt/(Ye-35)),De=W(Se*ee);if(De<=.01)return;let Pt=x.r*(he?.65:.41),at=x.x+In*x.r*.22,gt=x.y-x.r*(p.action==="cast"?.21:.02);if(p.action==="cast"){xn(at,gt,Pt*.7*De,Pt*.7*De,Z,.55),he&&(qn(at,gt,Pt*Qt(2*Se),Se*.57,.92),qn(x.x,x.foot,Pt*1.04*$t(Se),.7-Se,.23));for(let ce=0;ce<(he?15:6);ce++){let Ee=ce*2.4+Se,dt=Pt*(1-Se)*(1.4+ce%4*.16);oe(at+ye(Ee)*dt,gt+W(Ee)*dt,at+ye(Ee)*(dt+Pt*.2),gt+W(Ee)*(dt+Pt*.2),1.45*De,Ke)}}(he||p.bp)&&(xn(at,gt,Pt*.33,Pt*.14,Z,De),Jt(at,gt,De*Pt*.155))}function jo(rt,Se,De){const Pt=wt(De/(he?645:410)),at=$t(Pt*1.9),gt=rt.x,ce=rt.y,Ee=rt.foot;if(z.save(),z.globalAlpha*=We(1,(1-Pt)*3),["ward","wall","astral","guard"].includes(ke)){let dt=gt+In*Se*.21,be=ce,Pe=Se*(ke==="guard"?.52:.75)*at;for(let bt=-1;bt<=1;bt++){if(bt!==0&&ke!=="wall")continue;let vt=dt+bt*Se*.43,Ut=be+Ge(bt)*Se*.15,tt=bt===0?Pe:Pe*.75;const Ht=[[vt,Ut-tt],[vt+tt*.57,Ut-tt*.65],[vt+tt*.46,Ut+tt*.43],[vt,Ut+tt*.98],[vt-tt*.46,Ut+tt*.43],[vt-tt*.57,Ut-tt*.65]];Wt(Ht,Z+"50"),Wt(Ht,Ke,1.6),Wt(Ht.map(([Lt,Kt])=>[vt+(Lt-vt)*.77,Ut+(Kt-Ut)*.77]),Z,1.25),fn(vt,Ut,tt*.14,tt*.52,Ke),fn(vt,Ut-tt*.15,tt*.38,tt*.06,ze)}ke==="astral"&&Yt(gt,ce,Pe,Pe,Ke,1.6,0,.5,5.8)}else if(ke==="song"||ke==="pulse")for(let dt=0;dt<4;dt++){let be=wt(Pt*1.8-dt*.19);if(!(!be||be>=1)&&(Yt(gt,ce+Se*(.5-be),Se*(.56+be*.27),Se*.22,dt%2?Ke:Z,2*W(be*ee),-.28,be*ee,be*ee+4.6),ke==="song")){let Pe=gt+Se*ye(dt*4)*.49,bt=Ee-Se*be*1.45;Yt(Pe,bt,4,2.1,Ke,2,-.5),lt(Pe+3,bt,Pe+3,bt-12,Z,2)}}else{xn(gt,ce,.55*Se,Se,Z,.47);for(let dt=0;dt<9;dt++){let be=wt(Pt*1.55-dt%4*.14),Pe=gt+Se*.57*ye(dt*7.73+_e+be*.62),bt=Ee-Se*(1.5*be);if(ke==="feast"){fn(Pe,bt,Se*.025,Se*.08,Ke);continue}let vt=Se*.077*W(ee*be);lt(Pe-vt,bt,Pe+vt,bt,Ke,2.1),lt(Pe,bt-vt,Pe,bt+vt,ze,2.1)}if(he&&u.fx==="heal"&&Pt>.27){let dt=$t((Pt-.27)*2.8),be=Se*.52*dt,Pe=gt+In*Se*.25,bt=[[Pe,ce-be],[Pe+be*.57,ce-.63*be],[Pe+be*.46,ce+be*.41],[Pe,ce+be],[Pe-be*.46,ce+.41*be],[Pe-be*.57,ce-be*.63]];Wt(bt,Z+"40"),Wt(bt,Ke,1.35),Jt(Pe,ce,Se*.18*dt)}(ke==="rise"||ke==="dawn")&&(Yt(gt,Ee,Se*.68*at,Se*.17*at,Ke,2),he&&qn(gt,Ee,Se*.76*at,.2,.27))}z.restore()}function Mo(rt,Se,De,Pt){let at=De-sn[Se],gt=Se===Ue-1,ce=Pt*(gt&&he?1.18:1)*(Ue>2&&!gt?.73:1),Ee=In,dt=Se%2?1:-1,be=rt.x+(Se&&!gt?ye(Se*4.1+_e)*rt.r*.21:0),Pe=rt.y+(Se&&!gt?W(Se*1.1+_e)*rt.r*.22:0);const bt=wt(at/(gt&&he?480:268)),vt=$t(bt),Ut=dt*(.43+(Se*37+_e)%65*.012),tt=Ye*(1-p.release),Ht=wt((at+tt)/tt),Lt=x.x+Ee*x.r*.26,Kt=x.y-x.r*.08;if(at<0){if(!Ht)return;if(ke==="comet"||ke==="sun"){let Te=be-Ee*(1-Ht)*ce*1.12,Ft=Pe-(1-Ht*Ht)*xe(Pe,ce*1.37),cn=ce*(ke==="sun"?.43:.24);oe(Te,Ft,Te-Ee*ce*.95,Ft-ce*1.27,cn,Z+"99"),xn(Te,Ft,cn*2.1,cn*2.1,Z,.98),xn(Te,Ft,cn,cn,Ke,1),Yt(Te,Ft,cn*.85,cn*.85,ze,1.7)}else if(ke==="rain")Se===0&&ka(Lt,Kt,Lt+Ee*ce*.73,-ce*.1,Se,wt(Ht*1.55),ce,ce*.25,!0),Ht>.48&&ka(be-Ee*ce*.72,-ce*.15,be,Pe,Se,(Ht-.48)/.52,ce,0,!0);else if(ke==="bolt")Ht>.76&&(Yt(be,rt.foot,ce*.42,.12*ce,Z,1.3),Jt(be,Pe,ce*.15*(Ht-.76)*4));else if(ke==="chain"){const Te=(be-Lt)*Ht,Ft=(Pe-Kt)*Ht;for(let cn=0;cn<=15;cn++){let je=cn/15;Yt(Lt+Te*je,Kt+Ft*je+ce*(1-Ht)*W(je*ee)*.5,4,2,cn%2?Z:Ke,1.3,.33)}fn(Lt+Te,Kt+Ft,7,10,Ke)}else!we&&!["frost","briar","quake","scan","clock","void"].includes(ke)?ka(Lt,Kt,be,Pe,Se,Ht,ce,(ke==="volley"?.41:ke==="shell"?0:.15)*ce*dt,ke==="volley"):ke==="frost"||ke==="briar"||ke==="quake"?Yt(be,rt.foot,ce*.58*Ht,ce*.135*Ht,Z,1.45,0,-ee,Ht*ne-ee):(ke==="void"||ke==="scan"||ke==="clock")&&Yt(be,Pe,ce*.9*(1-.45*Ht),ce*.9*(1-.45*Ht),Z,1,0,Ht*ee,Ht*ee+5.28);return}if(bt>=1)return;z.save(),z.globalAlpha*=We(1,(1-bt)*2.3);const kt=Qt(1-bt*2);if(xn(be,Pe,ce*.53,ce*.41,Z,kt*.87),Jt(be,Pe,ce*(gt?.25:.14)*kt),gt&&he&&xn(be,Pe,ce*1.37,ce*.033,Ke,kt),["cut","dance","fang","moon","snow","claw","wheel","cross"].includes(ke)){const Te=ke==="wheel"?bt*ee-.86:ke==="fang"&&gt?.05:Ut;if(zn(be,Pe,ce*.91,Te,.13+.87*bt,ce*.075),ke==="claw"||ke==="fang"&&gt)for(let Ft of[-1,1])zn(be,Pe+Ft*ce*.14,ce*.79,Te,.09+.9*bt,ce*.043);(ke==="cross"||ke==="wheel"||ke==="snow"&&gt)&&zn(be,Pe,ce*.83,-Te-.11,bt*1.25-.08,ce*.054),ke==="moon"&&Yt(be,Pe,ce*vt,ce*vt*.42,Z,2,Ut,.13,4.92)}else if(["thrust","shell","rays","volley","rain","chain"].includes(ke)){const Te=ke==="rain"?1.18:ke==="thrust"?Ut*.28:.06;oe(be,Pe,be+Ee*ce*ye(Te)*.82,Pe+ce*W(Te),ce*.085*(1-bt),Z),oe(be,Pe,be-Ee*ce*ye(Te)*1.32,Pe-ce*W(Te),ce*.048*(1-bt),Ke),Yt(be,Pe,ce*.18*vt,ce*.56*vt,Ke,1.5,Te),ke==="shell"&&Yt(be,Pe,ce*.44*vt,ce*.44*vt,Z,3*(1-bt))}else if(ke==="bolt")bt<.51&&zi(be-Ee*ce*.39,-5,be,Pe,ce*.115,_e+Se*5+Math.floor(bt*10)),ei(be,rt.foot,ce*.7,vt,_e);else if(ke==="surf"||ke==="wind"||ke==="blood"){for(let Te=0;Te<3;Te++){let Ft=bt*3+Te*2.1;Yt(be,Pe+(Te-1)*ce*.23,ce*(.67+Te*.09)*vt,ce*.34*vt,Z,4*(1-bt),-.32,Ft,Ft+3.6),Yt(be,Pe+(Te-1)*ce*.23,ce*(.63+Te*.09)*vt,ce*.32*vt,Ke,1.2,-.32,Ft,Ft+2.3)}ke==="blood"&&ka(be,Pe,Lt,Kt,Se,vt,ce,.42*ce)}else if(["frost","briar","quake","forge","comet","sun","ember"].includes(ke)){const Te=ke==="frost",Ft=ke==="quake",cn=ke==="briar";let je=Te||Ft||cn?rt.foot:Pe+.17*ce;(Ft||ke==="comet"||ke==="sun")&&ei(be,rt.foot,ce,vt,_e+Se);for(let zt=-3;zt<=3;zt++){let Dt=wt(bt*4-Ge(zt)*.13),pn=be+.18*ce*zt,ua=je+ce*.032*W(zt*3),gn=ce*(1-Ge(zt)*.15)*(.85+.25*ye(zt*12.91+Se))*$t(Dt);if(Dt)if(Te||Ft||cn){const Hn=pn+zt*ce*.069,ti=ce*(Ft?.135:.085);Wt([[pn-ti,ua],[Hn,ua-gn],[pn+ti,ua-gn*.18],[pn,ua+3]],Z+"aa"),Wt([[pn,ua],[Hn,ua-gn],[pn+ti*.58,ua-gn*.22]],Ke+"d4"),cn&&fn(pn-ti,ua-gn*.45,ti*1.8,ti*.85,Z)}else xn(pn,ua-gn*.25,ce*.26,gn*.52,Z,.61),oe(pn,ua,pn+zt*ce*.063,ua-gn,ce*.12,Z+"a4"),oe(pn,ua,pn+zt*ce*.04,ua-gn*.55,ce*.054,Ke)}(ke==="sun"||ke==="comet"||ke==="ember")&&(Yt(be,Pe,ce*vt,ce*vt,Z,4*(1-bt)),xn(be,Pe,ce*.55,ce*.6,Ke,1-vt))}else if(ke==="scan"||ke==="clock"){for(let Te=0;Te<2;Te++)Yt(be,Pe,ce*(.59+Te*.11),ce*(.59+Te*.11),Te?Z:Ke,1.35);for(let Te=0;Te<12;Te++){let Ft=Te*ne/12;lt(be+ce*ye(Ft)*.47,Pe+ce*W(Ft)*.47,be+ce*ye(Ft)*.65,Pe+ce*W(Ft)*.65,Z,1)}ke==="scan"?lt(be-ce*.8,Pe+ce*(1.4*bt-.7),be+ce*.8,Pe+ce*(1.4*bt-.7),ze,1.7):lt(be,Pe,be+ce*.48*ye(vt*5),Pe+ce*.48*W(vt*5),Ke,2.6)}else if(ke==="void"||ke==="nova"){for(let Te=0;Te<4;Te++)Yt(be,Pe,ce*(.86-.36*vt),ce*(.26+.04*Te),Te%2?Z:Ke,2,2.4*Te+bt*1.2,bt*ne,bt*ne+4.9);ke==="void"&&(z.save(),z.globalCompositeOperation="source-over",z.fillStyle="#080514",z.beginPath(),z.arc(be,Pe,ce*.31*(1-bt),0,ne),z.fill(),z.restore())}else if(ke==="venom")for(let Te=0;Te<8;Te++){let Ft=ce*(.055+.023*W(Te));Yt(be+ye(_e+Te)*ce*.4,Pe+ce*(.24-bt*(1+.4*ye(Te))),Ft,Ft,Z,1.6)}else for(let Te=0;Te<3;Te++)Yt(be,Pe,ce*vt*(.65-.12*Te),ce*vt*(.62-.12*Te),Te===1?Ke:Z,2.4*(1-bt));if(ke==="snow"||p.e==="冰"&&ke!=="frost")for(let Te=0;Te<7;Te++){let Ft=be+ye(Te*4.2)*ce*.71*vt,cn=Pe+W(Te*4.2)*ce*.59*vt+ce*bt*bt*.41;fn(Ft,cn,ce*.018,ce*.085,Ke)}for(let Te=0;Te<(gt&&he?23:8);Te++){let Ft=_e+Se+Te*2.399+dt*.28,cn=ce*(.36+.53*Ge(W(7*Te+_e)))*vt,je=be+ye(Ft)*cn,zt=Pe+W(Ft)*cn*.79+ce*bt*bt*.36;oe(je,zt,je+ye(Ft)*ce*(1-bt)*.17,zt+W(Ft)*ce*(1-bt)*.17,We(2,ce*.028),Te%3?Z:Ke)}z.restore()}function Yn(rt,Se,De,Pt,at,gt=1){if(!(Pt>0)||at<=0||at>=1)return;const ce=p.signature,Ee=ce.hue,dt="#fff6d6",be=Z+"a8",Pe=$t(at*2.1),bt=6,vt=In;z.save(),z.translate(Se,De),z.scale(Pt,Pt),z.globalAlpha*=gt*We(1,at*6,(1-at)*4);const Ut=xe(.009,1.2/Pt),tt=ne*at,Ht=(je,zt,Dt=0)=>{for(let pn=0;pn<je;pn++)z.save(),z.rotate(pn*ne/je+Dt),zt(pn),z.restore()},Lt=(je,zt,Dt,pn,ua=dt,gn=1)=>lt(je,zt,Dt,pn,ua,gn*Ut),Kt=(je,zt=je,Dt=0,pn=0,ua=ne,gn=Ee,Hn=1)=>Yt(0,0,je,zt,gn,Ut*Hn,Dt,pn,ua),kt=(je,zt=be)=>{Wt(je,zt),Wt(je,dt,Ut)},Te=(je,zt,Dt)=>kt([[0,je],[-Dt,je-zt*.44],[0,je-zt],[Dt,je-zt*.63]]),Ft=(je,zt,Dt)=>Ht(je,pn=>{fn(0,-zt,.024,.059,dt)},Dt);let cn=(ce.beat%2?1:-1)*.54*tt;switch(rt){case"sun":Kt(.41*Pe),Kt(.35*Pe,.35*Pe,0,0,ne,dt),Ht(16,je=>oe(0,-.37*Pe,0,-Pe*(je%2?.58:.96),.04,Ee),cn),xn(0,0,.69,.69,Ee,.73);break;case"moon":for(let je=0;je<9;je++)Yt(.038*je,0,.74,.74,je*.04,je*.095+1.06,5.24-je*.082,je===0?dt:be,.039);Ft(7,.93,cn);break;case"wing":case"bat":for(let je of[-1,1]){z.save(),z.scale(je,1),z.rotate(.34*ye(tt));for(let zt=0;zt<6;zt++){let Dt=1.18*Pe-.104*zt,pn=-.88+.19*zt;kt([[.03,.23],[.43,-.12+.11*zt],[Dt,pn],[Dt-.19,pn+(rt==="bat"?.39:.19)],[.29,.33+zt*.045]],zt%2?Ee+"50":be)}z.restore()}break;case"scale":Kt(.84,.28,0,0,ne,Ee),Lt(0,.43,0,-.8),z.rotate(.28*W(tt)),Lt(-.88,-.43,.88,-.43);for(let je of[-1,1])Lt(je*.68,-.42,je*.42,.12),Lt(je*.68,-.42,je*.95,.12),kt([[je*.38,.12],[je*.99,.12],[je*.68,.34]]);break;case"wall":case"veil":for(let je=-2;je<3;je++){let zt=je*.34,Dt=.78-Pe*(1.6-Ge(je)*.2);kt([[zt-.16,Dt+.07],[zt,Dt],[zt+.16,Dt+.07],[zt+.13,.48],[zt,.6],[zt-.13,.48]],Ee+"36"),rt==="veil"&&Jt(zt,Dt+.22,.07)}break;case"gate":for(let je=0;je<4;je++)Kt(Pe*(1-.1*je),Pe*.41,cn+je*ee/2,0,ne,je%2?Ee:dt);Ft(8,Pe,cn);break;case"chain":for(let je of[-1,1])for(let zt=-5;zt<=5;zt++){let Dt=zt*.214+(at*1.9%1-.5)*.22;Yt(Dt,je*.53*Dt,.154,zt%2?.061:.027,dt,.018,je*.5)}break;case"book":for(let je of[-1,1])for(let zt=0;zt<3;zt++){let Dt=-.41-Pe*(zt*.14+.25);kt([[0,-.37],[.68*je,Dt],[.71*je,Dt+.89],[0,.56]],Ee+"69");for(let pn=0;pn<4;pn++)Lt(.1*je,-.24+.16*pn,.56*je,Dt+.2+.16*pn,dt,.7)}break;case"tide":case"harp":for(let je=0;je<5;je++){let zt;for(let Dt=-20;Dt<=20;Dt++){let pn=W(tt*1.4+Dt*.17+je*.38)*.25+je*.1-.25;zt&&Lt(...zt,Dt*.054,pn,je%2?dt:Ee),zt=[Dt*.054,pn]}}if(rt==="harp")for(let je=-2;je<=2;je++){let zt=.38*ye(tt+je);Yt(.34*je,zt,.075,.047,dt,.039,-.4),Lt(.34*je+.055,zt,.34*je+.055,zt-.39)}break;case"gear":case"clock":Kt(.83),Kt(.73),Ft(12,.78,-cn),rt==="gear"?Ht(12,je=>kt([[-.09,-.82],[-.06,-.99],[.06,-.99],[.09,-.82]]),cn):(Lt(0,0,.62*ye(-tt*2),.62*W(-tt*2)),Lt(0,0,.48*ye(-tt),.48*W(-tt),Ee,3));break;case"tree":case"seed":case"leaf":for(let je=-2;je<=2;je++){let zt=.72-Pe*(1.49-.17*Ge(je)),Dt=je*.31;Lt(0,.72,Dt,zt,Ee,2.6),Lt(Dt,zt,Dt+.21,zt-.16);for(let pn=0;pn<3;pn++)z.save(),z.translate(Dt,zt+pn*.2),z.rotate(pn%2?.85:-.83),Te(0,.32,.086),z.restore()}break;case"flower":case"petal":Ht(rt==="flower"?8:5,je=>Te(-.08,Pe*.82,.21),cn),Ft(8,.96,-cn);break;case"scope":case"eye":Kt(.63,.63,0,0,ne,Ee,1.7),rt==="eye"?(Kt(1,.39*Pe),xn(0,0,.24,.4,Ee,1),fn(0,0,.04,.37,dt)):(Ft(16,.64,cn),Ht(4,()=>Lt(0,-1,0,-.33)),Kt(.13));break;case"board":case"dice":z.scale(1,.66),z.rotate(rt==="dice"?cn:.25);for(let je=-3;je<=3;je++)Lt(-.9,je*.3,.9,je*.3),Lt(je*.3,-.9,je*.3,.9);for(let je=0;je<9*at;je++)fn((je*3%7-3)*.3,(je*5%7-3)*.3,.11,.12,je%2?dt:Ee);break;case"crown":kt([[-.6,.4],[-.85,-.58],[-.39,-.16],[0,-.83],[.39,-.16],[.85,-.58],[.6,.4]],Ee+"61"),Lt(-.58,.53,.58,.53);for(let je=-1;je<=1;je++)Jt(je*.84,-.87+.27*Ge(je),.12);break;case"forge":case"crag":for(let je=-3;je<=3;je++){let zt=je*.29,Dt=.73-Pe*(1.65-.27*Ge(je));kt([[zt-.14,.68],[zt-.13,Dt+.23],[zt+.04,Dt],[zt+.13,Dt+.21],[zt+.14,.65]],Ee+"70")}break;case"coin":case"honey":for(let je=0;je<7;je++){let zt=ne*je/7+cn,Dt=.64*ye(zt),pn=.64*W(zt);rt==="coin"?(Yt(Dt,pn,.19*Ge(ye(je+at*7)),.19,"#ffd875",.04),Jt(Dt,pn,.081)):Wt(jn(Dt,pn,.29,6,-cn),Ee,.028)}break;case"sword":case"lance":case"blade":Ht(rt==="sword"?1:rt==="lance"?3:6,je=>{kt([[-.055,.55],[0,1.08],[.055,.55],[.06,-.36],[-.06,-.36]]),Lt(-.23,-.36,.23,-.36,dt,2),Lt(0,-.36,0,-.7,Ee,3)},rt==="sword"?.76:cn);break;case"claw":for(let je=-1;je<=1;je++)oe(-.74+je*.22,-Pe,.44+je*.24,Pe,.072,dt);break;case"fire":for(let je=-3;je<=3;je++){let zt=je*.21;kt([[zt-.2,.48],[zt+.17*W(je+tt),-.88*Pe+.18*Ge(je)],[zt+.12,.21],[zt,.68]],je%2?Ee+"7e":"#ffb23983")}break;case"mirror":case"web":for(let je=0;je<4;je++)Wt(jn(0,0,Pe*(1-je*.19),rt==="web"?8:4,cn*.4),je%2?dt:Ee,Ut);Ht(8,()=>Lt(0,-.15,0,-1,Ee),cn*.4);break;case"bolt":for(let je=-2;je<=2;je++){let zt=je*.35;for(let Dt=0;Dt<8;Dt++){let pn=-1.15+Dt*.22,ua=zt+.145*W(je*7+Dt+$e(at*7));Lt(zt,pn,ua,pn+.22,dt,1.7),zt=ua}}break;case"snow":Ht(6,()=>{Lt(0,0,0,-Pe);for(let je of[-1,1])Lt(0,-Pe*.5,.19*je,-Pe*.74),Lt(0,-Pe*.72,.15*je,-Pe*.9)},cn);break;case"void":xn(0,0,.89,.89,Ee,.8);for(let je=0;je<5;je++)Kt(.92*Pe,.28*Pe,cn+je*.75,je,je+4.2);z.fillStyle="#04071c",z.beginPath(),z.arc(0,0,.37*Pe,0,ne),z.fill();break;case"star":for(let je=0;je<2;je++)Wt(jn(0,0,Pe*(1-je*.19),5,cn+je*ee).map((zt,Dt,pn)=>pn[Dt*2%5]),je?Ee:dt,Ut);break;case"quake":Ht(9,je=>{Lt(0,0,.13,-Pe*.46,dt,2),Lt(.13,-Pe*.46,0,-Pe),Lt(.13,-Pe*.46,.32,-Pe*.64,Ee)},.22);break;case"meteor":case"rain":for(let je=0;je<(rt==="rain"?13:4);je++){let zt=(at+je*.19)%1,Dt=-1.4+2.55*zt,pn=ye(je*4.4)*.76-.28*zt;oe(pn,Dt,pn+.19,Dt-.65,rt==="rain"?.025:.087,dt),rt==="meteor"&&xn(pn,Dt,.23,.23,Ee,.95)}break}z.restore()}function Xo(rt){const Se=p.signature;if(!Se||p.slot<0)return;const De=wt(rt/Ye),Pt=wt((rt-Ye)/(Oe-Ye)),at=wt((rt-Ye+145)/(Rt-Ye+716));let gt=v[0],ce=x.x,Ee=x.y,dt=In,be=We(x.r*.9,D*.145,fe*.204),Pe=Q&&v.length>1?v.reduce((Kt,kt)=>Kt+kt.x,0)/v.length:gt.x,bt=gt.y;if(!he){let Kt=p.slot===1;Yn(Kt?Se.land:Se.call,Kt?Pe:ce+dt*be*.34,Kt?bt:Ee-.16*be,be*(Kt?.64:.43),Kt?at:De,.66);return}const vt=Se.path,Ut=(Se.beat*.11+.45)*De*ne,tt=W(ee*De);let Ht=ce+dt*be*.42,Lt=Ee-.32*be;switch(vt){case"orbit":Ht=ce+be*.55*ye(Ut),Lt=Ee+be*.55*W(Ut);break;case"lift":case"rise":Lt=Ee-be*.97*De;break;case"drop":case"vault":Lt=Ee-be*tt,Ht+=dt*be*De;break;case"fold":Ht=ce+(Pe-ce)*De*.55,Lt-=be*tt*.58;break;case"swing":case"spin":Ht+=dt*be*.52*W(ee*De),Lt-=be*.66*ye(ee*De);break;case"blink":case"drift":Ht+=dt*be*De,Lt-=.44*be*tt;break;case"sweep":case"rush":Ht+=dt*be*De*De;break}if(Yn(Se.call,Ht,Lt,be*(.65+.23*tt),De,.86),rt<Ye&&De>.44){const Kt=(De-.44)/.56;for(let kt=0;kt<3;kt++){let Te=wt(Kt*1.28-.13*kt);if(Te>0&&Te<1){let Ft=Ht+(Pe-Ht)*Te,cn=Lt+(bt-Lt)*Te-be*(.38+.27*kt)*W(ee*Te);!we&&p.action!=="shoot"&&(Jt(Ft,cn,.046*be),xn(Ft,cn,.14*be,.11*be,Se.hue,.6))}}}if(at>0&&at<1){let Kt=be*(1.03+.29*W(ee*at)),kt=bt-(Se.land==="quake"?-.28:.13)*Kt;if(Yn(Se.land,Pe,kt,Kt,at,.89),Se.id===93)for(let Te=-2;Te<=2;Te++)zn(Pe+Te*be*.25,bt,be*.59,-.38,at-Te*.07,be*.047);if(Se.id===197){for(let Te=0;Te<4;Te++)Yt(Pe,bt,be*(.5+at*2.3+Te*.17),be*(.2+at*.48),Se.hue,2*(1-at),Te*.36);xn(Pe,bt,be*(1+at),be*1.45,"#ff5a15",W(ee*at)*.7)}if(Se.id===42)for(let Te=-4;Te<=4;Te++)ka(Pe+be*(.7+Te*.16),bt-be*1.65,Pe+be*Te*.15,bt,Te,(at*2.8+Te*.09+1)%1,be*.58,.06*be,!0);if(Se.id===46)for(let Te of[-1,1])zn(Pe,bt,be,Te*.68,at,.058*be);if(Se.id===17)for(let Te of v)Yn("wing",Te.x,Te.y-be*.25,be*.46,at,.72);if(Se.id===18)for(let Te=0;Te<sn.length;Te++)zn(Pe,bt,be*1.1,Te*.96,(rt-sn[Te]+60)/310,be*.058)}}const un=he&&h.id===197&&!Q;function ci(rt,Se,De,Pt=ze){fn(rt,Se,De*.09,De,Pt),fn(rt,Se,De*.72,De*.06,Pt)}function qr(rt,Se,De,Pt,at,gt,ce){if(De<2)return;z.save(),z.translate(rt,Se),z.scale(1,Pt),z.rotate(at);const Ee=xe(1,De*.012);for(let dt of[1,.936,.78,.75,.4])Yt(0,0,De*dt,De*dt,dt===.936?ze:gt,Ee*(dt===1?1.8:1));for(let dt=0;dt<3;dt++)Wt(jn(0,0,.75*De,3,dt*ne/9-at*2),dt===1?ze:gt,Ee);for(let dt=0;dt<48;dt++){let be=ne*dt/48,Pe=dt%4?.87:.77;lt(ye(be)*Pe*De,W(be)*Pe*De,ye(be)*De*.93,W(be)*De*.93,dt%3?gt:ze,Ee*1.3)}for(let dt=0;dt<8;dt++){let be=ne*dt/8,Pe=De*ye(be),bt=De*W(be);fn(Pe,bt,De*.046,De*.086,gt),fn(Pe,bt,De*.023,De*.046,ze)}if(ce)for(let dt=0;dt<5;dt++)Yt(0,0,1.09*De,1.09*De,gt,Ee*2,0,ne*dt/5-at*3,ne*dt/5+.82-at*3);z.restore()}function Cn(rt){let Se=wt(rt/Ye),De=wt((rt-Rt)/(Oe-Rt)),Pt=p.bp||0;if(!he&&!Pt)return;let at=x.x,gt=x.foot,ce=We(x.r*.65,fe*.164,D*.156),Ee=Pt===3?"#ff7042":Pt===2?"#ffc159":Z;const dt=Qt(Se*4)*(1-Qt(De*1.5));if(z.save(),z.globalAlpha=dt,he){const be=z.createRadialGradient(at,x.y,ce*.17,at,x.y,xe(D,fe)*.85);be.addColorStop(0,"#05051700"),be.addColorStop(.65,"#030722ab"),be.addColorStop(1,"#07071ba6"),z.globalCompositeOperation="source-over",z.fillStyle=be,z.fillRect(0,0,D,fe),z.globalCompositeOperation="lighter"}if(rt<Ye){if(z.globalAlpha=dt*(1-Qt((Se-.75)/.25)),xn(at,gt,ce*1.34,ce*.43,Ee,.46),he)qr(at,gt,ce*$t(Se*2),.28,rt*.0014,Ee,1);else for(let be=0;be<Pt;be++)Yt(at,gt-4*be,ce*(.6+be*.2),.18*ce,Ee,1.55);for(let be=0;be<(he?30:12);be++){let Pe=be*2.4+Se*2,bt=(rt*.0011+be*.61)%1,vt=ce*(1.05-.72*bt),Ut=at+ye(Pe)*vt,tt=gt+ce*.24*W(Pe)-bt*1.98*ce;oe(Ut,tt,Ut+.035*ce*ye(Pe),tt+ce*(be%2?.21:.08),ce*.017,be%3?Ee:ze)}}z.restore()}function Bn(rt){let Se=wt(rt/Ye),De=wt((rt-Ye)/(Oe-Ye)),Pt=v.length,at=v.reduce((tt,Ht)=>tt+Ht.x,0)/Pt,gt=v.reduce((tt,Ht)=>tt+Ht.y,0)/Pt,ce=v.reduce((tt,Ht)=>tt+Ht.foot,0)/Pt;const Ee=We(D*.208,fe*.32,xe(x.r*.96,v[0].r*.73))*(Pt>1?1.17:1),dt=x.x+In*x.r*(Se<.87?.31:.46),be=x.y-x.r*(Se<.87?.34:.085),Pe="#ff2a18",bt="#ffa529",vt="#fff4a3",Ut=(tt,Ht,Lt,Kt)=>{z.fillStyle=Kt,z.beginPath(),z.arc(tt,Ht,xe(.01,Lt),0,ne),z.fill()};if(z.save(),z.globalCompositeOperation="lighter",rt<Ye){let tt=$t(Se),Ht=1-.76*Qt((Se-.845)/.155);for(let Lt=0;Lt<3;Lt++){let Kt=wt((Se-.09-Lt*.136)*3.25);if(!Kt)continue;let kt=ce-(ce-gt)*Lt*.86-(Lt===2?.33:0)*Ee*Kt;z.globalAlpha=Kt*.84*Ht,qr(at,kt,Ee*(1.07-Lt*.18)*$t(Kt)*Ht,.286,(Lt%2?1:-1)*rt*.0018,Lt===1?bt:Pe,1),xn(at,kt,Ee*.86,Ee*.21,Pe,.39)}z.globalAlpha=1;for(let Lt=0;Lt<34;Lt++){let Kt=ne*Lt*.382+Se*3,kt=(Lt*.247+Se*1.7)%1,Te=(1-kt)*Ee*.83;oe(dt+ye(Kt)*Te,be+W(Kt)*Te,dt+ye(Kt+.28)*Te*1.35,be+W(Kt+.28)*Te*1.35,1.22*tt,Lt%3?bt:vt)}if(Se>.78){let Lt=wt((Se-.78)/.22),Kt=dt+(at-dt)*Lt,kt=be+(gt-be)*Lt-Ee*.51*W(Lt*ee);oe(Kt,kt,dt,be,Ee*.051,"#fa3d16"),oe(Kt,kt,dt,be,Ee*.019,vt),xn(Kt,kt,Ee*.38,Ee*.32,Pe,.84),ci(Kt,kt,Ee*.25)}xn(dt,be,Ee*.46*tt,Ee*.42*tt,Pe,.73),ci(dt,be,Ee*(.09+Se*.17)),xn(at,gt,Ee*.52*Se*Se,Ee*.49*Se*Se,Pe,.78)}else{let Kt=function(kt){return 1.6*kt+2*De},tt=$t(De*4),Ht=$t(De*1.52),Lt=1-Qt((De-.42)/.58);z.globalAlpha=Lt,xn(at,gt,Ee*1.72,Ee*1.84,Pe,.89*Lt);for(let kt=-4;kt<=4;kt++){let Te=at+kt*Ee*.116,Ft=Te+kt*.073*Ee,cn=Ee*(kt===0?.143:.034)*tt;oe(Te,ce,Ft,gt-1.92*Ee,cn*2,Pe),oe(Te,ce,Ft,gt-1.72*Ee,cn,vt)}for(let kt=0;kt<4;kt++){let Te=wt(De*2.25-kt*.13),Ft=Ee*$t(Te)*(1.62-kt*.14);Te&&(Yt(at,ce-.14*Ee*Te,Ft,Ft*.26,kt%2?vt:bt,xe(1,Ee*.039)*(1-Te),0),Yt(at,gt,Ft,Ft*.97,kt%2?bt:Pe,xe(1,Ee*.011)*(1-Te),-.3,Kt(kt),Kt(kt)+4.28))}z.globalCompositeOperation="source-over";for(let kt=0;kt<27;kt++){let Te=kt*2.4,Ft=wt(2.3*De-kt%4*.06),cn=(kt%3?.84:1.18)*Ee*$t(Ft),je=at+cn*ye(Te),zt=gt+cn*.62*W(Te)-Ht*Ee*.38,Dt=Ee*(.21+.095*ye(Te*3))*tt*(1-.35*De);if(Ft)for(let[pn,ua,gn]of[[0,1,"#611231"],[.12,.94,"#f0311a"],[.22,.85,"#ff8d17"],[.29,.62,"#ffde50"]])Ut(je,zt+pn*Dt,Dt*ua,gn)}z.globalCompositeOperation="lighter",xn(at,gt-.19*Ee,Ee*tt*1.1,Ee*tt,"#ffbd46",.96),xn(at,gt,Ee*.69,Ee*.62,ze,Lt),ci(at,gt,Ee*1.56*(1-De));for(const kt of v)ei(kt.x,kt.foot,Ee*.77,Ht,_e);z.globalAlpha=1-Qt((De-.71)/.29);for(let kt=0;kt<67;kt++){let Te=kt*2.4,Ft=Ee*(.52+Ge(ye(kt*27))*1.32)*Ht,cn=at+Ft*ye(Te),je=gt+Ft*.78*W(Te)+Ee*(.83*De*De-.46*De);oe(cn,je,cn+Ee*.15*ye(Te)*(1-De),je+Ee*.13*W(Te)*(1-De),xe(.72,Ee*.019),kt%3?bt:vt)}}z.restore()}function Vs(rt){if(!he)return;let Se=p.e==="冰"||h.id===196,De=p.e==="夜"||ke==="void",Pt=wt(rt/Ye),at=wt((rt-Rt)/(Oe-Rt));if(!(rt<Ye||rt>=Oe))for(let gt of v){let ce=gt.x,Ee=gt.y,dt=gt.foot,be=We(fe*.27,D*.165,xe(x.r*.85,gt.r*.56))*(v.length>2?.68:1);z.save(),z.globalAlpha*=We(1,(rt-Ye)/95,1-Qt((at-.47)/.53));let Pe=$t((rt-Ye)/(Oe-Ye)),bt=p.bp===3?"#ffd379":Z;if(Q){for(let vt=0;vt<12;vt++){let Ut=ne*vt/12+Pe*2,tt=be*(.58-.14*W(Pe*ee)),Ht=dt-be*((Pe+vt*.618)%1)*1.55,Lt=ce+tt*ye(Ut);h.id===198||p.e==="水"?(Yt(Lt,Ht,be*.053,be*.057,"#a2faff",1.2),ci(Lt-be*.025,Ht-be*.025,be*.026)):(ci(Lt,Ht,be*(vt%2?.058:.1)),oe(Lt,Ht,Lt,Ht+be*.22,be*.012,bt))}Yt(ce,dt,be*.75,be*.21,bt,1.7)}else if(Se)for(let vt=0;vt<9;vt++){let Ut=ne*vt/9-.23,tt=wt(Pe*1.8-vt%3*.11),Ht=be*(.47+.57*$t(tt)),Lt=ce+ye(Ut)*Ht,Kt=Ee+W(Ut)*Ht*.84+.32*be*at*at;z.save(),z.translate(Lt,Kt),z.rotate(Ut+.52*ee+.8*at);let kt=be*(.21+.1*W(vt*5))*tt;Wt([[0,-kt],[-kt*.26,0],[0,kt*.66],[kt*.27,0]],"#42afffba"),Wt([[0,-kt],[0,kt*.5],[kt*.27,0]],"#e7ffff"),ci(0,-kt,kt*.22),z.restore()}else if(we)for(let vt=0;vt<3;vt++){let Ut=(rt-Rt-vt*68+50)/508;if(Ut<=0||Ut>=1)continue;let tt=(vt-1)*.72-.48,Ht=ye(tt)*be,Lt=W(tt)*be;oe(ce,Ee,ce+Ht*$t(Ut*3),Ee+Lt*$t(Ut*3),be*.072*(1-Ut),bt),oe(ce,Ee,ce-Ht*$t(Ut*3),Ee-Lt*$t(Ut*3),be*.048*(1-Ut),ze),ci(ce+Ht*$t(Ut*3),Ee+Lt*$t(Ut*3),.12*be)}else if(De){let vt=be*(.19+.14*W(ee*Pe));z.globalCompositeOperation="source-over",z.fillStyle="#09051b",z.beginPath(),z.arc(ce,Ee,vt,0,ne),z.fill(),z.globalCompositeOperation="lighter",Yt(ce,Ee,vt,vt,"#efc3ff",2);for(let Ut=0;Ut<5;Ut++)Yt(ce,Ee,vt*(2.3+.24*Ut),vt*.36,bt,1.8,-.42,Ut+Pe*4,Ut+Pe*4+2.8)}else for(let vt=0;vt<14;vt++){let Ut=vt*2.4+_e,tt=(.62+.4*Ge(W(vt*7)))*be,Ht=ce+tt*ye(Ut)*Pe,Lt=Ee+tt*W(Ut)*Pe;if(p.e==="雷"){let Kt=Lt-be*.14;lt(Ht,Lt,Ht+4,Kt,bt,1.5),lt(Ht+4,Kt,Ht-3,Kt-6,ze,1)}else ke==="rain"||p.action==="shoot"?oe(Ht,Lt,Ht-In*be*.18,Lt-be*.46,be*.016,Ke):ci(Ht,Lt,be*.075)}z.restore()}}return function(Se){if(!t.isConnected||(z.setTransform(Y,0,0,Y,0,0),z.clearRect(0,0,D,fe),z.globalCompositeOperation="lighter",Se>=Oe))return;if(fa.matches){if(Se>=Ye)for(let Pt of v)Jt(Pt.x,Pt.y,9);return}if(Cn(Se),un){Bn(Se);return}Vs(Se);const De=wt((Se-Ye+420)/(Rt-Ye+870));if(he&&p.spirit>=0&&De>0&&De<1){const Pt=v[0],at=We(fe*.56,D*.38,x.r*2.35),gt=Q?x.x:x.x+(Pt.x-x.x)*(.28+.22*Qt(De));Si(gt,xe(at*.46,x.y-x.r*.62),at,De,p.spirit)}Xo(Se),Se<Ye&&(he||Q||p.bp)&&ke!=="guard"&&(z.save(),z.globalAlpha=wt((1-Se/Ye)*1.45),qo(Se),z.restore());for(let Pt of v){const at=We(1.34*x.r,xe(x.r*.72,Pt.r*.6),D*.21,fe*.38)*(he?1.24:.91)*p.scale*(v.length>2?.78:1);if(Q)Se>=Ye&&jo(Pt,at,Se-Ye);else for(let gt=0;gt<Ue;gt++)Se>=sn[gt]-Ye*.71&&Se<=sn[gt]+512&&Mo(Pt,gt,Se,at)}}}let Aa=null;function hr(t,r,p){let h=Mn[t.id]||Ha[t.id];dn&&h&&!t.en&&Rl(h),Xa("charge",.24,t.id===197?.68:.93)}function fo(t,r,p,h,u=null){var xn;const x=u||Vt(".stage93"),v=u?u.querySelector(".demoActor94"):Vt("#q"+t.key),S=u?v:v==null?void 0:v.querySelector(".qbody"),D=u?[h.aid?v:u.querySelector(".dummy92")]:r.map(lt=>Vt("#q"+lt.key));if(!x||!S||!D.length||D.some(lt=>!lt))return;const fe=x.getBoundingClientRect();if(!fe.width||!fe.height)return;const Y=lt=>{let Wt=lt.getBoundingClientRect();return{x:Wt.x+Wt.width*.5-fe.x,y:Wt.y+Wt.height*.54-fe.y,foot:Wt.y+Wt.height*.93-fe.y,r:z(Wt.width,Wt.height)}},z=Math.min,ee=Y(v),ne=D.map(Y),W=ne[0],ye=t.en?1:-1,Ge=h.melee&&!fa.matches,We=W.x<ee.x?-1:1;let xe=W.r*(W.r>ee.r*1.8?.22:.13)+ee.r*(t.w==="枪"?.44:/拳|爪/.test(t.w)?.26:.33);const Ne=Ge?We*Math.max(0,Math.abs(W.x-ee.x)-xe):0,wt=Ge?W.foot-ee.foot:0,$t=v.querySelector(".ground92"),Qt=v.style.zIndex,ke=document.createElement("canvas");ke.className="light94",ke.dataset.path=h.kind,ke.dataset.count=h.total,ke.dataset.hero=t.id,ke.dataset.art=((xn=h.signature)==null?void 0:xn.title)||h.kind,ke.setAttribute("aria-hidden","true"),x.appendChild(ke);const Z=$o(ke,fe,h,t,p,ee,ne,!!u);let he,we=0,Q=!1,Ye=!1,sn=performance.now(),Rt=u?Nr?.5:1:On;const Oe=()=>{let lt=0,Wt=0;const Yt=h.first*(h.ult?.54:.27);if(we<h.first){let fn=on((we-Yt)/(h.first-Yt),0,1);Wt=fn*fn*(3-2*fn),lt=Math.sin(Math.PI*on(we/Yt,0,1))}else{let fn=on((we-h.last-90)/(h.life-h.last-95),0,1);Wt=1-fn*fn*(3-2*fn)}return[Wt,lt]};function Ue(){if(fa.matches)return{name:"",f:1};if(h.action==="shoot"){let Yt=h.first*h.release,fn=we-Yt;return{name:"shoot",f:fn<0?.32*Math.min(1,we/(Yt*.84)):.36+.21*on(fn/94,0,1)+.43*on((we-h.last)/(h.life-h.last),0,1)}}const lt=h.action==="cast"?.43:.52;let Wt=0;if(we<h.first){let Yt=we/h.first;Wt=lt*(h.melee?Math.pow(Yt,1.72):Math.min(1,Yt*1.32))}else if(we<h.last){let Yt=h.cue.findIndex(jn=>jn>we),fn=h.cue[Yt-1],oe=h.cue[Yt],Jt=(we-fn)/(oe-fn);Wt=h.melee?.52+.21*Math.sin(Jt*2*Math.PI):.55}else Wt=(h.cue.length===1?lt:h.melee?.52:.48)+(1-(h.cue.length===1?lt:h.melee?.52:.48))*on((we-h.last)/(h.life-h.last),0,1);return{name:h.action,f:Wt}}const _e={ult:h.ult,phase:Ue,start:sn,ms:h.life/Rt};Ge&&(v.style.zIndex="160"),S._pose92=_e;function ze(){Q||(Q=!0,cancelAnimationFrame(he),ke.remove(),S._pose92===_e&&(S._pose92=null),!Ge&&h.signature&&S.style.removeProperty("translate"),Ge&&(S.style.removeProperty("translate"),$t==null||$t.style.removeProperty("translate"),v.style.zIndex=Qt),(Aa==null?void 0:Aa.canvas)===ke&&(Aa=null))}function Ke(lt){if(!ke.isConnected||h.serial!==et||en.hidden||Q||u&&Ba!==t||(we=Math.max(0,(lt-sn)*Rt),we>=h.life))return ze();if(!Ye&&we>=h.first*(h.melee?.66:h.action==="shoot"?h.release:.26)&&(Ye=!0,Xa(h.melee?"draw":h.w==="弓"?"bow":h.action==="guard"?"guard":"coat",.22)),Ge){let[Wt,Yt]=Oe(),[fn,oe]=Os(h,we,We,ee.r),Jt=$e(Ne*Wt-ye*Yt*z(7,ee.r*.07)+fn)+"px "+$e(wt*Wt+oe)+"px";S.style.translate=Jt,$t&&($t.style.translate=Jt)}if(!Ge&&!fa.matches&&h.signature&&h.action!=="guard"){const Wt=h.signature,Yt=on(we/h.first,0,1),fn=on((we-h.first)/(h.life-h.first),0,1),oe=ee.r*(h.ult?.095:.047)*(1+Wt.beat*.033),Jt=Math.sin(Math.PI*Yt),jn=Math.sin(Math.PI*fn),qn=Math.sin(Math.PI*we/h.life);let zn=0,ei=0;h.action==="shoot"?(zn=-We*oe*.48*Jt+We*jn*oe*.28,ei=oe*.12*Jt):/lift|orbit|rise|vault|drift|glide|spin/.test(Wt.path)?(ei=-oe*(Wt.path==="orbit"||Wt.path==="rise"?1.05:.62)*qn,zn=oe*.19*Math.sin(we/h.life*Math.PI*2)):Wt.path==="drop"||Wt.path==="swing"?(ei=-oe*.62*Jt+oe*.06*jn,zn=We*oe*.27*jn):(zn=oe*We*(.22*jn-.39*Jt),ei=oe*.16*Jt),S.style.translate=$e(zn)+"px "+$e(ei)+"px"}Z(we),he=requestAnimationFrame(Ke)}const In={cancel:ze,canvas:ke,stamp:sn,rate:Rt};return u&&(Aa=In),Ke(sn),In}function gl(t,r,p,h){const u=p===h.total-1;let x=aa(r)?r.fx==="shield"||r.fx==="guard"?"guard":"life":h.w==="弓"?"dash":h.kind==="bolt"?"beam":{冰:"ice",火:"boom",风:"air",岩:"earth",星:"beam",水:"water",光:"ring",雷:"beam",金:"steel",森:"wood",夜:"dash"}[h.e]||"heavy";h.melee&&!u&&(x=p%2?"blade":"slash"),Xa(x,u?.4:.18,u&&h.ult?.88:1.04+.065*(p%3))}function bl(t,r,p,h=!0){!aa(p)&&!fa.matches&&Ni(Vt("#q"+r.key+" .qbody"),"hurt",On*(h?1.18:2.65))}function yi(t,r,p,h,u){return!r.shield||re.f===9?0:p.fx==="scan"&&p.ult&&r.en?r.shield:p.shred92||u||["scan","pierce","break"].includes(p.fx)?Zi(r.shield,h+(p.shred92?1:0)+(["pierce","break"].includes(p.fx)?1:0)):0}const Zi=Math.min;function ls(t,r){var p;if(!(t.shield<=0||!r)&&(t.shield=Math.max(0,t.shield-r),!t.shield&&(t.seen10=new Set(t.weak),t.shattered=!0,re.broken++,Un(t.n+" · 破防"),qi(t,"破 防"),vi(165,2),Vt("#q"+t.key)&&!fa.matches)))for(let u=0;u<8;u++){const x=Qo('<div class="shard94" style="'+Fa(t)+'"></div>',480);let v=xl(u*2.4)*42,S=Math.sin(u*2.4)*32;(p=x.animate)==null||p.call(x,[{translate:"0 0",opacity:1},{translate:v+"px "+S+"px",opacity:.9,offset:.52},{translate:v*1.6+"px "+(S+44)+"px",rotate:u*53+"deg",opacity:0}],{duration:440/On,fill:"forwards"})}}const xl=Math.cos;function vl(t,r,p,h,u,x){if(!h.live||!an(r))return;let v=u===x.total-1,S=v?h.shave:Math.min(1,h.shave),D=r.shattered||r.recover;h.shave-=S,ls(r,S);let fe=v?h.total:$e(h.total*(u+1)/(x.total+(x.ult?.5:0))),Y=fe-h.done;h.done=fe,D&&!h.down&&(Y=$e(Y*1.18)),(Y>0||v)&&(r.allowed92=h.allowed,va(r,Y,t,(x.total>1?u+1+"/"+x.total+" ":"")+(v?h.tag:"")),r.allowed92=!1),(an(r)||v)&&bl(t,r,p,v),an(r)||(h.live=!1)}async function ss(t,r,p,h,u,x){const v=Ei(t,r,h),S=p.map(ne=>({target:ne,shield:ne.shield,bar:ne.bar,done:0})),D=On,fe=re;fe.verse11=r.ult?wl(t,r,u,v):"",r.ult&&hr(t,r,u),ri();let Y;try{Y=fo(t,p,r,v)}catch(ne){console.warn("演出降级",ne)}const z=(Y==null?void 0:Y.stamp)??performance.now(),ee=ne=>us(Math.max(0,ne/D-(performance.now()-z))*On);try{for(let ne=0;ne<v.cue.length;ne++){if(await ee(v.cue[ne]),x!==et||re!==fe)return!1;if(!ne){if(t.bp-=h,t.used=h,t.turns++,t.mp=on(t.mp-r.cost+(r.basic?Math.max(1,$e(t.mana*.1)):0),0,t.mana),r.cd&&(t.cd[r.name]=r.cd+1),t.id===197&&r.ult){t.mp=0,t.spent=!0;let W=Vt("#q"+t.key);W&&(W.dataset.spent="1"),Un(t.n+" · 爆裂已用，今日脱力")}r.item&&r.item.count--,!t.en&&!r.item&&(t.history.push(r),fe.acts++)}gl(t,r,ne,v);for(const W of S){const ye=W.target;ne||(Pl(t,ye,r,h,u,W),W.live&&!t.en&&ye.en&&po(t,ye,r),ye.allowed92=!1),vl(t,ye,r,W,ne,v)}Pn()&&ri()}for(const{target:ne,shield:W,bar:ye}of S)t.en&&ne.parry92&&an(ne)&&an(t)&&!aa(r)&&(ne.parry92=!1,va(t,$e(ne.atk*.66),ne,"架势反击")),go(t,ne,r,W,ye);es(t,r,p);for(let ne of[...fe.a,...fe.b])co(ne);if(t.en&&t.id===64&&t.phase&&(t.doom92=!t.doom92),Pn()&&ri(),t.en&&t.crown)for(let ne of Kn(fe.a))va(ne,$e(ne.max*.28),t,"叹息");return t.en&&t.crown&&(t.crown=0),t.en||xs(t),await ee(v.life),x===et&&re===fe}finally{fe.verse11="",Y==null||Y.cancel()}}function wl(t,r,p,h){var S;const u=h.bp?"　✦ "+h.bp:"",x=p?"奥义连携":t.en?"敌方奥义":"奥义",v=((S=h.signature)==null?void 0:S.title)||Ui(t,r);return'<section class="verse11" style="--flame:'+h.tint+";--beat:"+h.first/On+'ms"><small>'+x+"　"+Bt(t.n)+u+"</small><b>"+Bt(r.name)+"</b><i></i><span>"+Bt(v)+"</span></section>"}function yl(t,r){return!r.shield||r.shattered||r.recover||re.round>3?!1:re.queue.some(p=>!p.en&&!p.stun&&an(p)&&!p.spent&&[p.basic,...p.skills].some(h=>!aa(h)&&_i(p,h)&&fi(p,r,h)&&yi(p,r,h,(h.hits||1)+(h.basic?Math.min(p.bp,3):0),!0)>=r.shield))}function co(t){t.id===197&&t.spent&&(t.mp=0)}function po(t,r,p){if(r.seen10)for(let h of r.weak)(p.fx==="scan"||[p.el,...p.basic||Tn[t.id]?[t.w]:[]].includes(h))&&r.seen10.add(h)}function mo(t,r=!1){return`<span class="coin92 ${t.en?"enemy":""} ${t.shattered||t.stun?"out":""}" title="${Bt(t.n)}">${Po(t)}</span>`}function ds(){var x,v;let t=re,r=t.real?(x=le.journal)==null?void 0:x.时段:"",p=t.real&&(le.encounter.weather||((v=le.journal)==null?void 0:v.天象与节庆))||"",h=as(t,p,r);en.dataset.land=h,en.dataset.raid10=t.b.length===3&&t.b[0].id===72?"yes":"no",en.dataset.multi=t.b.length>1?"yes":"no",cd(h,!1),en.style.setProperty("--seam93",h==="snow"?"54%":h==="stars"?"56%":"48.5%"),en.dataset.mode="battle",en.dataset.light=r==="夜"||t.f===8?"night":"day",en.dataset.size=t.a.length,en.innerHTML=`<div class="stage93"><div class="plane93 far93"></div><div class="plane93 floor93"></div><div class="haze93"></div><div class="lighting92"></div><div class="qstage"></div><div class="tint93"></div></div><div class="qair ${/雨/.test(p)?"rain":/雪/.test(p)||h==="snow"?"snow":""}">${Array.from({length:44},(S,D)=>`<i style="left:${D*67%100}%;top:${D*37%100}%;animation-delay:-${D%8}s;animation-duration:${3+D%5}s"></i>`).join("")}</div>
<div class="hud92"><div class="place92"></div><div class="timeline92"></div><div class="tools92"></div></div>
<section class="target92"></section>
<div class="deck92"><div class="console92"></div><div class="party92"></div></div><div class="footer92"></div>
<div class="qfx"></div><div class="qoverlay" hidden></div>`;let u="";for(let S of[t.b,t.a])S.forEach((D,fe)=>{let Y=D.en,z=S.length,ee=Y&&z===1&&D.boss;u+=`<button class="qfig ${Y?"foe":"good"} ${ee?"large":""}" id="q${D.key}" data-c="${Y?"enemy":"ally"}${fe}" data-slot93="${fe}" style="--accent:${il(D)}" aria-label="${Bt(D.n)}">
<i class="ground92"></i><div class="qbody ${D.mirror?"mirror":""}"${Ki(D)}>${fr(D)}</div><span class="state92"></span><span class="weak93"></span></button>`});Vt(".qstage").innerHTML=u,No()}function ri(){let t=re,r=hi(),p=nn||Pn();if(!r||!p||!Vt(".hud92"))return;en.dataset.phase93=t.busy||r.en||Xn?"play":"choose",Vt(".place92").innerHTML=$n("help","<i></i>"+os()+(t.waves.length||t.step>1?"　·　第 "+t.step+" 波":""),"where93"),Vt(".timeline92").innerHTML=rs(t,r),Vt(".tools92").innerHTML=$n("auto",xr(Xn?"pause":"auto")+(Xn?"手动":"自动"),Xn?"on":"")+$n("speed",On+"×")+$n("audio",xr(dn?"sound":"mute"),dn?"on":"",!1,dn?"关闭音效与日语朗读":"开启音效与日语朗读")+$n("lens",en.dataset.scale94==="near"?"全景":"近景","",t.busy,"切换人物景别")+$n("help",xr("help"),"",!1,"战斗说明")+$n("back",xr("exit"),"",!1,"暂停并收起");for(let x of[...t.a,...t.b]){let v=Vt("#q"+x.key);v.dataset.spent=x.spent?"1":"0",v.classList.toggle("fallen",!an(x)),v.classList.toggle("now",x===r),v.classList.toggle("chosenQ",x===p),v.classList.toggle("broken",!!(x.shattered||x.recover)),v.classList.toggle("charged",x===r&&t.bp>0),v.dataset.block=x.guard?"1":"0",x.en&&(v.querySelector(".weak93").innerHTML=t.b.length>1?'<b class="foeName10">'+Bt(x.n)+"</b>"+is(x,r)+'<em style="--amt:'+mi(x)*100+'%"></em>':""),v.querySelector(".state92").innerHTML=Bt([x.spent?"脱力":"",x.bar?"盾 "+x.bar:"",x.guard?"防御":"",x.dot?"侵蚀":"",x.mark92?"标记":"",x.cold?"寒 "+x.cold:"",x.stun?"冻结":"",x.shattered?"破防":"",x.crush92?"碎甲":"",x.fast92?"疾行":"",x.ember92?"蓄火":"",x.echo92?"连击":"",x.parry92?"反击":""].filter(Boolean).join(" "))}let h=p.shattered?"破防 · 行动中断":ao(p)||Ko(p),u=Kn(t.b).length;Vt(".target92").innerHTML=`<div class="enemy93"><small>Lv. ${p.divine?"∞":p.lv}</small><b>${Bt(p.n)}</b>${u>1?$n("target","切换 ›"):""}<span>${p.divine?"神性庇护":p.hp.toLocaleString()+" <small>/ "+p.max.toLocaleString()+"</small>"}</span></div>
<div class="life93"><i style="width:${100*mi(p)}%"></i></div>
<div class="enemyLine93">${is(p,r)}${$n("eyes",t.open10?"隐藏":"洞察","eyes10",!1,"切换弱点明示")}${$n("help","<span>预兆</span> "+Bt(h),"intent93")}</div>`,Vt(".party92").innerHTML=t.a.map((x,v)=>Eo(x,v,r)).join(""),ta&&t._last93!==r&&(t._last93=r,ta.repaint()),ho(),Vt(".footer92").innerHTML=$n("log",xr("log")+" 战历")+`<span>${Bt(t.logs[0])}</span>`+$n("leave","全队撤退")}function ho(){let t=hi(),r=re,p=nn;if(!t)return;if(en.style.setProperty("--bp11",["#ffd891","#ffe695","#ffad43","#ff6433"][r.bp]||"#fc9"),r.busy&&r.verse11){Vt(".console92").dataset.verse!==r.verse11&&(Vt(".console92").innerHTML=r.verse11,Vt(".console92").dataset.verse=r.verse11);return}if(Vt(".console92").dataset.verse="",r.busy||t.en||Xn){Vt(".console92").innerHTML=`<div class="cast92">${mo(t)}<b>${Bt(t.n)}</b>　${Bt(r.busy?r.logs[0]:t.en?Ko(t):"自动战斗")}</div>`;return}let h=[],u="";const x=S=>!S||aa(S)||!p.shield||r.f===9?"":bo(t,p,S).includes("击破防")?'<i class="cut94">破</i>':"",v=(S,D)=>[Me==="bag"?"bag"+D:"arts"+D,S.name,S.item?"×"+S.item.count:t.id===197&&S.ult?t.mp<Math.ceil(t.mana/2)?"需半池":"耗尽 MP":t.id===229&&S.ult&&t.charge<2?"残梦 "+t.charge+"/2":t.cd[S.name]>0?"待 "+t.cd[S.name]+" 轮":S.cost+" MP",!_i(t,S),S.ult?"ult":"art",S];if(Me==="aim")h=Ll(t).filter(S=>yo(S,ya)).map(S=>["aid"+r.a.indexOf(S),S.n,S.hp+" / "+S.max]),u=ya.name+" · 选择队友";else if(Me){let S=Me==="arts"?t.skills:_a();Me==="arts"&&S.length===3&&S[2].ult&&(S=S.slice(0,2)),h=S.map(v),u=S.length?bo(t,p,S[0])+wi(t,S[0]):Me==="arts"?"尚未掌握可施放的战技":"没有可用的战斗物品"}else h=[["basic",t.basic.name,t.w+" × "+(r.bp+1+(t.echo92||0)),!1,"atk",t.basic]],t.skills.length===3&&t.skills[2].ult?h.push(["arts","战技",t.skills.slice(0,2).length+" 式　›",!1,"art"],v(t.skills[2],2)):t.skills.length<=3?h.push(...t.skills.map(v)):h.push(["arts","战技",t.skills.length+" 式",!1,"art"]),h.push(["bag","道具",_a().length+" 种",!1,"bag"],["guard",Gr().name,"下轮先手",!1,"guard"]),u=bo(t,p,t.basic)+"　·　"+(t.echo92?"连击就绪":r.bp?"本次增幅 ×"+r.bp:"普攻回魔 10%");Me&&h.push(["cancel","返回","",!1,"back"]),Vt(".console92").innerHTML=`<div class="active92"><b>${Bt(t.n)}</b><small>${Bt(t.title)}</small></div>
<div class="orders92"><div class="bar92"><b>${Me==="aim"?"目标":Bt(t.n)}</b>${$n("skills","详解")}<div></div>${$n("less","−","",!r.bp)}<strong>增幅</strong>${[1,2,3].map(S=>`<i class="${S<=r.bp?"use":S<=t.bp?"full":""}"></i>`).join("")}${$n("more","＋","",r.bp>=Math.min(3,t.bp))}</div>
<div class="list92">${h.map(([S,D,fe,Y,z,ee],ne)=>$n(S,(z?xr(z==="ult"?"art":z):"")+`<strong>${Bt(D)}</strong><small>${x(ee)}${Bt(fe)}</small>`,"qaction "+(z==="art"?"ability92":z||"")+(ne===0?" prime":""),Y,ee?bo(t,p,ee)+wi(t,ee):S==="guard"?"减伤、回魔，下轮先手":S==="arts"?t.trait:"")).join("")}</div>
<div class="qnote">${Bt(u)}</div></div>`}function kl(t){const r=[t.basic,...t.skills].map((p,h)=>`<h4>${Bt(p.name)}　${p.ult?"奥义":p.basic?"普通攻击":"战技"}</h4><p>${Bt(Ui(t,p))}　${p.cost} MP　${p.cd?"冷却 "+p.cd+" 轮":"无冷却"}<br>${Bt(bo(t,nn,p)+wi(t,p))}</p>`).join("");yr(t.n+" · "+t.title,`<p>${Bt(t.trait)}</p>${r}<p>增幅最多消耗 3 BP。普攻增加段数，战技增强威力。击穿护盾后敌人跳过一次行动，破防期间伤害提升至 1.8 倍。不同队友接连施放奥义可触发连携。</p>`)}function uo(t){var h;const r=bn[t];if(!ai.has(t))return Mn[t]||Ha[t];let p=t>=206&&t<=217?"行旅佣兵":t>=180&&t<=195||t>=242&&t<=261?"各族兵团":t<=103||t>=168&&t<=179||((h=r.echo)==null?void 0:h.rank)===3?"首领":"原野图鉴";return{id:t,name:r.n,job:r.job||r.name,lv:r.lv,el:r.el,w:r.w,group:p,cn:r.voice||r.name,trait:r.mind||r.job||p,arts:[[r.base||"攻击"],[r.b],[r.u]],wild:!0}}const Xi=()=>[...Fs(),...[...ai.keys()].map(uo)];function fs(t){var p,h;const r=uo(t);return((p=Ar[t])==null?void 0:p.title)||((h=bn[t])==null?void 0:h.u)||(r==null?void 0:r.name)||"奥义"}function Hr(t){return fr(t)}const Bo=Object.values(Mn).filter(t=>t.id!==92),od=Bo.map(t=>t.id),Ro=Object.values(Ha).sort((t,r)=>t.slot-r.slot),cs=({id:t,work:r})=>[421,422].includes(t)?0:t>=420?1:r==="原神"?4:t>=400?2:3,ld=Ro.slice().sort((t,r)=>cs(t)-cs(r));let sd="native",dd="",fd="-1";function Or(t){var u;let r=ki(t),p=r.portraitId??r.unitId??r.编号??r.templateId??r.module??r.id;if(Ha[p])return+p;let h=typeof t=="string"?t:r.name||r.n||r.名字||r.姓名||r.名称;return(u=Ro.find(x=>x.alias.includes(h)||h===x.job+"·"+x.name))==null?void 0:u.id}function Fo(t,r){var D;const p=new Set,h=new Set,u=new Set(ut(r.pledged).map(Or)),x=ut((D=r.journal)==null?void 0:D.同伴),v=ut(r.bondIds).map(Or).filter(Boolean);for(let fe of[...v,...x.map(Or),...u])fe&&h.size<3&&h.add(fe);const S=[];for(const fe of[...ut(t.allies),...ut(t.troops)]){let Y=ki(fe),z=Or(fe)||xa(Y);if(!(z===92||Y.present===!1||Y.combatant===!1||Y.agreed===!1||Y.pledged===!0||Y.status==="相遇"||Y.状态==="希望相遇"))if(Ha[z]){if(u.has(z)||p.has(z)||!h.has(z)&&h.size>=3||v.length&&!v.includes(z))continue;let ee=x.find(ne=>Or(ne)===z);if((ee==null?void 0:ee.present)===!1||(ee==null?void 0:ee.agreed)===!1||(ee==null?void 0:ee.combatant)===!1)continue;h.add(z),p.add(z),S.push({...ki(ee),...Y,portraitId:z,name:Ha[z].name})}else if(Mn[z]){if(p.has(z))continue;p.add(z),S.push(fe)}else S.push(fe)}return S.slice(0,5)}function ql(t){const r=Ha[t.id]||Mn[t.id];return t.charge=0,t.once=!1,r.arts.map(([p,h,u,x,v],S)=>ml(t,{name:p,fx:h,hits:u,area:x,el:v||r.el,power:S===2?t.id===197?6:x?2.7:3.4:S===1?1.45:1.55,ult:S===2,slot:S,cost:Math.max(1,$e(t.mana*[.09,.14,.34][S])),cd:[0,1,2][S],info:r.trait}))}function ps(t,r){if(Mn[t.id]&&!t.en&&!r.basic&&!r.item&&r.fx!=="guard")return(t.id===15||t.id===16)&&r.ult&&re.a.some(p=>p.id===31-t.id&&an(p)&&!p.stun)?(Un("冰火双星 · 交错咏唱"),{...r,power:r.power*1.2,hits:r.hits+1}):(t.id===19&&r.slot===1&&(t.taunt=1,t.guard=1),t.id===39&&r.slot===1&&(t.counter39=!0),t.id===94&&r.ult&&(t.guard=1),r);if(!Ha[t.id]||t.en||r.item||r.fx==="guard")return r;if(r={...r},r.ult){if([400,410].includes(t.id)&&(t.hp=Math.max(1,t.hp-$e(t.max*(t.id===400?.12:.15)))),[403,408,411].includes(t.id)&&(r.hits+=t.charge,r.power+=.55*t.charge,t.charge=0),t.id===409&&re.a.every(p=>/[水森]/.test(p.el))&&re.a.some(p=>p.el==="森")&&(r.power+=1.8,r.hits+=2,Un("丰穰之核 · 绽放")),t.id===224)for(let p of Kn(re.a))p!==t&&!p.spent&&(p.mp=Math.min(p.mana,p.mp+$e(p.mana*.13)));t.id===229&&(t.charge=0)}else[403,408,411].includes(t.id)&&!r.basic&&(t.charge=Math.min(3,t.charge+1));return t.id===228&&r.slot===0&&(t.hp=Math.max(1,t.hp-$e(t.max*.1))),t.id===418&&!r.basic&&(t.charge=Math.min(8,t.charge+(r.ult?4:2))),t.id===419&&r.slot===0&&(t.wall=3),r}function go(t,r,p,h,u){var x;if(t.en){if(r.id===39&&r.counter39&&an(r)&&an(t)&&!aa(p)&&(r.counter39=!1,va(t,$e(r.atk*.85),r,"醉步反击")),u&&an(r)&&r.reflect&&an(t)){let v=re.a.find(S=>S.id===227&&an(S));v&&(va(t,$e(.65*v.atk),v,"冰盾反击"),r.bar||(r.reflect=!1))}return}if(t.id===227&&p.fx==="shield"&&(r.reflect=!0),!(!r.en||!an(r))){if(t.id===237&&p.fx==="implant"&&re.f!==9){const v=((x=re.a.find(S=>!r.weak.includes(S.w)))==null?void 0:x.w)||t.w;r.weak=(v+r.weak.replace(v,"")).slice(0,5),ja(r,"植入 "+v,"#d8adff")}if(r.spark&&r.spark!==t&&an(r.spark)&&(va(r,$e(r.spark.atk*.82),r.spark,"琉金"),r.spark=null),t.id===406&&p.ult&&(r.spark=t),an(r)&&t.id===417&&r.dot&&p.slot>0&&va(r,$e(r.max*.035*r.dot),t,"引爆"),h&&!r.shield&&re.f!==9){let v=re.a.find(S=>S.id===415&&an(S)&&!S.stun);v&&an(r)&&va(r,$e(v.atk*.9),v,"乘胜追击")}if(["poison","slow","wind","freeze","burn","stun","implant","break","scan"].includes(p.fx)||h&&!r.shield)for(let v of re.a)v.id===229&&an(v)&&(v.charge=Math.min(2,v.charge+1))}}function ms(t){for(let r of Kn(t.a)){if(r.wall&&r.wall--,r.id!==418||r.stun||!r.charge)continue;let p=Pn();if(!p)continue;let h=r.charge;r.charge=0,Un("神君 · "+h+" 段追击"),Pl(r,p,{name:"神君",fx:"hit",power:h*.38,hits:h,el:"雷"},0,!1)}}function bo(t,r,p){if(!p||!r)return t.trait;if(p.ult&&t.id===229&&t.charge<2)return"残梦 "+t.charge+" / 2 · 施加负面状态";if(p.ult&&t.id===197||aa(p))return Ui(t,p);let h=(p.hits||1)+(p.basic?re.bp+(t.echo92||0):0)+(p.ult&&[403,408,411].includes(t.id)?t.charge:0);if(p.ult&&[15,16].includes(t.id)&&re.a.some(v=>v.id===31-t.id&&an(v)&&!v.stun)&&h++,p.ult&&t.id===409&&re.a.every(v=>/[水森]/.test(v.el))&&re.a.some(v=>v.el==="森")&&(h+=2),r.shattered||r.recover)return"破防追击　× 1.8";if(re.f===9||!r.shield)return Ui(t,p);let u=yi(t,r,{...p,shred92:t.crush92},h,fi(t,r,p)),x=Math.min(r.shield,h);return u?(u>=r.shield?"第 "+x+" 击破防":"削盾 "+u)+"　◆ "+r.shield+" → "+(r.shield-u):Ui(t,p)+" · 不削盾"}function Tr(t,r){document.getElementById("atlas15").hidden||Wl();let p=lr.get(t===43&&r==="女"?943:+t);if(p==null)return"";const h=Mn[t]||Ha[t];return'<span class="artbox pageDoll94" role="img" aria-label="'+Bt((h==null?void 0:h.name)||"旅人")+'"><span class="art10" style="--ix:'+p%12+";--iy:"+Math.floor(p/12)+'"></span></span>'}let Nr=!1,jl=!1,Ba=null,ur=!1,Er="",na="",$r=197,Ml=[];const Fs=()=>[...Object.values(Mn),...Object.values(Ha)];function Go(){Rr(),Aa==null||Aa.cancel();for(const r of Ml)clearTimeout(r);Ml=[];const t=Vt(".demoActor94");t&&(t._pose92=null),ui()}function xo(){Go(),Ba=null,ur=!1}function Jo(t){const r=uo(t),p=t===92,h=Ba=gr(t);if(r.wild){let x=h.skills;h.skills=[{...h.basic,slot:0,name:bn[t].base||"普通攻击"},{...x[0]||h.basic,slot:1},{...x[1]||x[0]||h.basic,name:bn[t].u||"强袭",ult:!0,slot:2}]}p&&(h.skills=r.arts.map((x,v)=>({name:x[0],fx:["restore","heal","boost"][v],el:"水",hits:1,slot:v,ult:v===2,cost:0})));let u=p?["待机","开饭"]:["待机","出手","受击","防御","胜利"];return'<div class="panel94"><div class="who94"><div><small>'+Bt(r.group||r.work)+"　 /　"+Bt(r.job)+"</small><h2>"+Bt(r.name)+"</h2></div><div><b>"+Bt(r.el)+"　·　"+Bt(r.w)+"</b><small>"+(p?"营地后勤":r.role==="神性投影"?"神性投影":"Lv. "+Bt(r.lv))+'</small></div></div><div class="replayHost94"><div class="yard9 yard94" style="background-image:linear-gradient(0deg,#040d20b5,transparent 36%,#09152466),url('+Oa(t===46||r.el==="冰"?"snow":r.el==="夜"?"stars":"cedar")+')"><div class="dummy92" '+(p?"hidden":"")+">"+Po(gr(104,!0),!0)+'</div><span class="demoActor94" '+Ki(h)+">"+fr(h)+'</span><b class="demoLabel94">待机</b></div><div class="replay94">'+(ur?$n("chain","奥义连播","chain10"):"")+$n("listen",dn?"音效 开":"音效 关")+$n("tempo",Nr?"慢放 ½×":"正常 1×")+'</div></div><div class="moves94">'+u.map((x,v)=>$n("pose"+v,x)).join("")+(r.jp?$n("line","▷ 日语"):"")+'</div><div class="quote94">'+Bt(r.cn)+'</div><div class="strip94">'+h.skills.map((x,v)=>$n("sample"+v,"<span><small>"+(p?"后勤":(r.wild?["普通","战技","奥义"]:["战技","特技","奥义"])[v])+"</small><b>"+Bt(x.name)+"</b></span><span>"+Bt(p?["甘泉感知","营地料理","大气浮游"][v]:Ui(h,x))+"</span><small>"+(p?"场外":h.id===197&&x.ult?"全部 MP":x.cost+" MP")+"</small>",v===2?"ultimate94":"")).join("")+'</div><p class="guideText94">'+Bt(p?"汐汐留在营地，能力仅作展示。":r.trait+"　 /　奥义演出 · "+fs(t))+"</p></div>"}function vo(t){if(uo(t))if(Go(),ur){$r=t,Vt(".reader94").innerHTML=Jo(t);for(const p of Fe(".list94 button"))p.classList.toggle("active94",p.dataset.c==="preview"+t)}else yr("",Jo(t)),Vt(".qwindow").classList.add("window94")}function Vo(t,r){const p=Ba,h=Vt(".yard94");if(!p||!h)return;const u=uo(p.id),x=Vt(".demoActor94"),v=Vt(".demoLabel94");if(t==="line"&&!u.jp){Vt(".quote94").textContent=u.cn;return}if(t==="line"){Rl(u,Y=>{Ba===p&&Vt(".quote94")&&(Vt(".quote94").textContent=Y+"　"+u.cn)});return}Go(),x.dataset.spent="0",Vt(".quote94").textContent=u.cn;for(const Y of Fe(".strip94 button,.moves94 button"))Y.classList.toggle("play94",Y.dataset.c===t+r);if(t==="pose"&&(r===0||r===2||r===4||p.id===92)){const Y=p.id===92&&r?"win":["","","hurt","","win"][r];Y&&Ni(x,Y,1),v.textContent=p.id===92&&r?"开饭":["待机","","受击","","胜利"][r],Vt(".guideText94").textContent=u.trait;return}let S=t==="sample"?p.skills[r]:r===3?Gr():p.basic,D=Ei(p,S,0);v.textContent=S.name,Vt(".guideText94").textContent=p.id===92?"营地能力演示，不参与战斗。":(S.ult?fs(p.id)+"　·　":"")+Ui(p,S)+wi(p,S)+"　·　"+(S.cd?"冷却 "+S.cd+" 轮":"无冷却");const fe=fo(p,[],S,D,h);fe&&D.cue.forEach((Y,z)=>Ml.push(setTimeout(()=>{Ba!==p||!h.isConnected||(v.textContent=S.name+(D.total>1?"　"+(z+1)+" / "+D.total:""),D.aid||Ni(h.querySelector(".dummy92"),"hurt",1.4),S.ult&&p.id===197&&(x.dataset.spent="1"),gl(p,S,z,D))},Y/fe.rate)))}function Br(){Rr();let t=Er.trim().toLowerCase();const r=Xi().filter(p=>(!na||(na==="local"?!!Mn[p.id]:na==="guest"?!!Ha[p.id]:na==="wild"?!!p.wild:[p.group,p.work].includes(na)))&&[p.name,p.job,p.el,p.w,p.group,p.work,p.trait,...p.alias||[],...p.arts.map(h=>h[0])].join(" ").toLowerCase().includes(t));Vt(".count94").textContent=r.length+" / "+Xi().length,Vt(".list94").innerHTML=r.map(p=>$n("preview"+p.id,Po(gr(p.id))+"<b>"+Bt(p.name)+"</b>",p.id===$r?"active94":"")).join("")||"<p>没有匹配的人物</p>",r.length&&!r.some(p=>p.id===$r)&&vo(r[0].id)}function Ra(t=!1){if(Kl(),Wl(),re)return;xo(),ur=!0,en.hidden=!1,en.dataset.mode="book",Er=na="",en.innerHTML='<section class="comp94"><div class="cHead94"><div><small>起 源 大 陆　 /　 旅 人 手 札</small><h1>人物与招式</h1></div><div class="count94"></div>'+(document.body.dataset.gallery?"":$n("dismiss","‹　返回手札"))+'</div><div class="shelf94"><div class="search94"><input id="q94" type="search" aria-label="搜索人物或招式" placeholder="姓名、武器、招式"><select id="zone94" aria-label="选择阵营"><option value="">全部阵营</option><option value="local">本土人物</option><option value="guest">异世羁绊</option><option value="wild">新增图鉴</option>'+[...new Set(Xi().map(h=>h.group||h.work))].map(h=>"<option>"+Bt(h)+"</option>").join("")+'</select></div><div class="list94"></div></div><div class="reader94"></div></section>',Vt("#q94").oninput=h=>{Er=h.target.value,Br()},Vt("#zone94").onchange=h=>{na=h.target.value,Br()},Br(),vo($r);const r=Vt(".list94"),p=r.querySelector(".active94");if(p&&getComputedStyle(r).display==="grid"){const h=p.offsetHeight+parseFloat(getComputedStyle(r).rowGap);r.scrollTop=Math.max(0,p.offsetTop-r.firstElementChild.offsetTop-h*2)}else p&&(r.scrollLeft=p.offsetLeft-r.firstElementChild.offsetLeft-(r.clientWidth-p.offsetWidth)*.5)}let Yi=null;function Rr(){clearTimeout(Yi),Yi=null;const t=Vt(".chain10");t&&(t.textContent="奥义连播")}function Do(t){const r=Fe(".list94 button"),p=r.findIndex(v=>v.classList.contains("active94"));if(!ur||!r.length||!t&&(p<0||p+1>=r.length))return Rr();const h=r[t?Math.max(0,p):p+1],u=+h.dataset.c.substring(7);vo(u),h.scrollIntoView({block:"nearest",inline:"nearest"}),Vo("sample",2),Vt(".chain10").textContent="停止连播";const x=Ei(Ba,Ba.skills[2],0);Yi=setTimeout(()=>Do(!1),x.life*(Nr?2:1)+650)}for(const t of Bo)Tn[t.id]=[t.job,t.trait,tn[t.id]||"H0",t.arts[0][2],t.arts[2][2],t.arts[0][1]];for(const t of Ro)Tn[t.id]=[t.job,t.trait,"H0",t.arts[0][2],t.arts[2][2],t.arts[0][1]];const zl=(t,r)=>r.find(p=>String(t||"").includes(p)),ki=t=>typeof t=="number"?{portraitId:t}:typeof t=="string"?{name:t}:t||{};function xa(t){var u;let r=Or(t);if(r)return r;if(t.veiled||t.伪装)return-1;let p=t.portraitId??t.unitId??t.编号??t.templateId??t.module??(typeof t.id=="number"?t.id:void 0),h=t.name||t.n||t.名称||t.姓名;return p!=null&&Number.isInteger(+p)&&bn[+p]?+p:h&&/^温蒂·追风者/.test(h)?42:h==="奔奔"?94:h==="慧慧"?197:((u=Object.values(bn).find(x=>{var v;return x.name===h||x.n===h||((v=Mn[x.id])==null?void 0:v.full)===h}))==null?void 0:u.id)??To(t)}function wo(t,r,p,h,u,x){var fe,Y,z;let v=(fe=Tn[t])==null?void 0:fe[2];if(v)return v;if(t>=104&&t<=118)return"X"+(t-104);if(t>=119&&t<=130)return"Y"+(t-119);if(t>=95&&t<=103)return"L"+(t-95);if(((z=(Y=bn[t])==null?void 0:Y.echo)==null?void 0:z.rank)===3)return t===321?"D0":"K"+bn[t].echo.floor;if(x&&h)return/龙/.test(u)?"K4":/兽|狼|狮/.test(u)?"K0":"D0";if(h&&!(t>=0&&t<95||t>=196&&t<246))return/史莱姆|黏液|软泥/.test(u)?"X0":/兔/.test(u)?"X1":/蛇|娜迦/.test(u)?"M1":/龙|翼|隼/.test(u)?"M0":/狼|兽|犬|狮|虎/.test(u)?"M2":/树|菇|蕈/.test(u)?"K6":/魔像|机|卫/.test(u)?"K2":/蛛/.test(u)?"K1":"M3";if(/史莱姆/.test(r.race||""))return"X0";let S=(r.race||"")+(r.job||"")+(r.weapon||p||""),D=/女/.test(r.gender||"");return/猫|狐|兽/.test(S)?"H6":/精灵|弓/.test(S)?"H2":/龙/.test(S)?D?"A9":"M0":/琴|乐/.test(S)?"H7":/祈|牧|祭/.test(S)?"H3":/盾|矮人/.test(S)?"H5":/炮|瓶|药/.test(S)?"H9":/杖|法|咒|术|巫|书/.test(S)?D?"H1":"H10":/伞|扇|舞/.test(S)?"H11":/刃|刺客|忍/.test(S)?"H8":D?"H4":"H0"}function gr(t,r=!1,p,h=!1){var In,xn,lt,Wt,Yt,fn;let u=ki(t),x=h&&u.portraitId==null?43:xa(u),v=bn[x]||{},S=h&&x===43,D=Tn[x],fe=Ja(u.name||u.n||u.名称||u.姓名||v.n||"旅人"),Y=h?le.kit:u,z=x>=0&&x<12&&!S,ee=on(Xt(p,Xt(u.level??u.lv,Xt(S?1:v.lv,z?99:1))),1,99),ne=zl(u.weapon||u.武器,[..."剑刀刃弓枪杖炮扇环盾斧琴瓶爪书伞踢拳鞭锤球链锅"])||!S&&v.w||"剑",W=String(u.element||u.el||!S&&v.el||"无")[0],ye=st[u.job],Ge={},We=[...ut(Y==null?void 0:Y.passives),...ut(Y==null?void 0:Y.gifts)];ye&&!We.some(oe=>(oe.name||oe)===ye[0])&&We.push({name:ye[0],mods:ye[1]});for(let oe of We)if(oe&&!oe.sealed)for(let[Jt,jn]of Object.entries(oe.mods||{}))Ge[Jt]=(Ge[Jt]||0)+Xt(jn);const xe=oe=>1+on(Ge[oe],-90,400)/100;let Ne=h?JSON.stringify([(In=le.journal)==null?void 0:In.契约,(xn=le.hero)==null?void 0:xn.contract,(lt=le.journal)==null?void 0:lt.特殊契约,le.contract]):"",wt=/战五渣/.test(Ne)?5:Xt(u.str,5),$t=!!(u.boss||u.首领||u.elite||u.精英||r&&(di.includes(x)||pr.includes(x)||/领主|头目|首领|小王|世界王|魔王|精英|boss/i.test(fe))||x>=95&&x<=103||((Wt=v.echo)==null?void 0:Wt.rank)===3),Qt=Xt(u.int,5);const ke=Math.max(1,Xt(u.maxHp,Xt(u.hp,100+ee*25+wt*12))),Z=Math.max(0,Xt(u.maxMp,Xt(u.mp,50+ee*15+Qt*10+Xt(u.per,5)*5)));let he=/魂系/.test(Ne)?1:Math.max(1,$e(ke*xe("hpPct"))),we=$e(Z*xe("mpPct")),Q=on(Xt(u.hp,he),0,he),Ye=on(Xt(u.mp,we)+(Ge.startMp||0),0,we),sn=!!D||$t,Rt={id:x,n:fe,lv:ee,w:ne,el:W,divine:z,main:h,raw:u,art:wo(x,u,ne,r,fe,$t),title:(D==null?void 0:D[0])||u.job||v.job||u.race||"旅人",trait:(D==null?void 0:D[1])||We.filter(oe=>oe&&!oe.sealed).map(oe=>oe.name||oe).join(" · ")||u.weapon||"普通攻击回复魔力",en:r,boss:$t,max:he,mana:we,hp:Q,mp:Ye,h0:Q,m0:Ye,kh:u.hp!=null,km:u.mp!=null,mods:Ge,sp:(Xt(u.agi,5)+ee*.05+(D?{18:6,42:5,46:4,25:8,17:0,89:3}[x]??2:r?1:h?5:2))*xe("speedPct")*xe("haste"),atk:Math.max(1,$e(Xt(u.atk,15+ee*3.45+Math.max(wt,Qt)*1.4)*xe("atkPct"))),def:Math.max(0,$e(Xt(u.def,ee*.55+wt*.8)*xe("defPct"))),bar:Math.max(0,$e(he*(Ge.shieldPct||0)/100+(Ge.shield||0))),bp:r?0:1,used:0,cd:{},turns:0,focus:0,contrib:0,cast:{},cold:0,phase:0,history:[],spent:!!u.spent,shield:0},Oe=ut(Y==null?void 0:Y.skills),Ue=Oe.filter(oe=>oe&&!oe.sealed).map(oe=>typeof oe=="string"?{name:oe}:oe),_e=Ue.find(oe=>oe.type==="普攻"),ze=(D==null?void 0:D[5])||v.bfx||(v.heal?"heal":"hit");if(Rt.basic={name:(_e==null?void 0:_e.name)||"攻击",el:(_e==null?void 0:_e.element)||u.element||ne,fx:(_e==null?void 0:_e.fx)||"hit",hits:1,power:Xt(_e==null?void 0:_e.power,1),area:!!(_e!=null&&_e.aoe),cost:0,basic:!0},Rt.skills=Ue.filter(oe=>oe.type!=="普攻"&&oe.name).map(oe=>hl(Rt,oe,Ge)),(Ha[x]||Mn[x]&&x!==92)&&!h&&!Oe.length)Rt.skills=ql(Rt);else if(!Oe.length&&!S&&v.b){let oe=Jt=>({name:Jt?v.u:v.b,el:W,fx:!Jt&&[19,28,89,91,93].includes(x)?{19:"taunt",28:"break",89:"scan",91:"pierce",93:"slow"}[x]:!Jt&&x===44?"heal":!Jt&&x===46?"hit":ze,hits:Jt?(D==null?void 0:D[4])||1:(D==null?void 0:D[3])||1,power:Jt?x===197?6:3.15:1.55,ult:Jt,area:Jt&&![18,46,25].includes(x)||!Jt&&x===17,cost:$e(we*(Jt?.34:.09)),cd:Jt?2:0});Rt.skills=[oe(!1),oe(!0)].filter(Jt=>Jt.name)}Rt.skills=Rt.skills.filter((oe,Jt,jn)=>Jt===jn.findIndex(qn=>qn.name===oe.name)),x===197&&Rt.spent&&(Rt.mp=0);let Ke=x-95;return Rt.weak=(u.weak||An[Ke]||((Yt=v.echo)==null?void 0:Yt.weak)||{火:"冰弓",冰:"火剑",风:"雷刃",光:"夜枪",毒:"火弓",星:"光剑"}[W]||"剑风").toString().replace(/[ ,、]/g,""),!h&&fl.includes(x)&&!u.job&&(Rt.title=v.n),r&&$t&&di.includes(x)&&!Oe.length&&(Rt.skills=Rt.skills.map(oe=>({...oe,cost:0,cd:0}))),r&&x===297&&!Oe.length&&(Rt.weak="火剑雷",Rt.skills=Rt.skills.map(oe=>({...oe,cost:0,cd:0,fx:oe.ult?"freeze":"slow"}))),r&&$t&&x===64&&(Rt.weak="光剑星"),r&&$t&&!Rt.skills.length&&(Rt.skills=[{name:"蓄力重击",fx:"hit",power:1.1,el:Rt.el,cost:0,hits:1,area:!0,ult:!0}]),Rt.shield=Rt.cap=r?$t?6:(fn=v.echo)!=null&&fn.rank?4:2:0,Rt}function Fr(t){var p,h,u,x,v,S,D,fe,Y;const r=le;le=t,oi&&(!((p=t.encounter)!=null&&p.active)||(h=t.encounter)!=null&&h.settled||ut(t.settledIds).includes((u=t.encounter)==null?void 0:u.id)||((x=t.encounter)==null?void 0:x.id)!==Vr)&&(oi=Ie=Vr="",en.hidden=!0,en.textContent=""),re&&(re.real?!Ya()||((v=r==null?void 0:r.hero)==null?void 0:v.name)!==((S=t.hero)==null?void 0:S.name)||JSON.stringify([r==null?void 0:r.hero,r==null?void 0:r.kit,r==null?void 0:r.encounter,r==null?void 0:r.bondIds,r==null?void 0:r.pledged])!==JSON.stringify([t.hero,t.kit,t.encounter,t.bondIds,t.pledged]):(D=t.encounter)!=null&&D.active&&!((fe=t.encounter)!=null&&fe.settled)||!((Y=t.hero)!=null&&Y.name))&&(et++,re=null,Ie=oi=Vr="",Xn=!1,en.hidden=!0,en.textContent="")}function Ya(){let t=le==null?void 0:le.encounter;return(t==null?void 0:t.active)&&!t.settled&&t.id===(re==null?void 0:re.id)&&!ut(le.settledIds).includes(t.id)}function Wo(t,r,p,h,u,x){et++,oi=Vr=Ie=Me=Xe="",ln=!0,Xn=!1,nn=null,ya=null,re={a:t,b:[],waves:r,real:!!p,id:p,f:h,place:u,step:0,round:0,seq:0,logs:[],queue:[],bag:ut(x).filter(v=>v&&v.name&&!v.equipped&&!v.locked&&Xt(v.count??v.qty)>0).map(v=>({...v,count:Xt(v.count??v.qty),start:Xt(v.count??v.qty)})),coins:[],dead:[],acts:0,spent:[],threats:[],broken:0},t.forEach((v,S)=>v.key="a"+S),en.hidden=!1,en.removeAttribute("data-mode"),hs()}function Sl(t){var S;if(re!=null&&re.real&&Ya()){en.hidden=!1,re.end?kr():Qa(!1);return}xo(),le=t;let r=t.encounter,p=String(r.place||((S=t.journal)==null?void 0:S.地点)||"旷野"),h=Bl.findIndex(D=>p.includes(D)),u=[],x=Fo(r,t);for(let D of[[...ut(r.enemies),...ut(r.enemyTroops)],...ut(r.waves).slice(0,5)]){let fe=ut(D).filter(Y=>xa(ki(Y))!==92);for(;fe.length;)u.push(fe.splice(0,5))}if(!u.length||xa(t.hero)===92)return wa("当前没有可出战的角色。汐汐按设定留在场外。");let v=xa(ki(u[0][0]))-95;if(h<0&&v>=0&&v<=8&&(h=v),h===9&&(x.length!==5||[t.hero,...x].some(D=>{var fe;return Xt(ki(D).level??ki(D).lv,Xt((fe=bn[xa(ki(D))])==null?void 0:fe.lv))<95})))return wa("诸神倒影之塔要求六位达到 95 级的队员。请先在剧情中集结。");Wo([gr(t.hero,!1,null,!0),...x.map(D=>gr(D))],u,r.id,h,p,Cr(t))}function hs(){let t=re,r=t.waves.shift();t.step++,t.queue=[],t.who=null,t.threats=[],t.chain=null,nn=null,t.b=r.map((p,h)=>{let u=gr(p,!0);return u.boss&&u.raw.hp==null&&u.raw.maxHp==null&&(u.max=u.hp=$e(u.max*(1.25+t.a.length*1.5))),u}),t.b.forEach((p,h)=>{p.key="b"+t.step+"_"+h,t.f===9&&(p.weak=""),p.seen10=new Set([...String(p.raw.knownWeaknesses||"")].filter(u=>p.weak.includes(u)))}),Un(t.step===1?"踏入 "+t.place:t.f===9?"圣光洗礼 · 全队恢复":"增援抵达 · 第 "+t.step+" 波"),ds(),Qa()}function Un(t){re.logs.unshift(t),re.logs.length=Math.min(re.logs.length,70)}function us(t){return new Promise(r=>setTimeout(r,t/On))}const Ll=t=>t.en?re.b:re.a,gs=t=>t.en?re.a:re.b,yo=(t,r)=>!!t&&!t.fled&&(t.hp>0||(r==null?void 0:r.fx)==="revive"),aa=t=>["heal","shield","music","boost","revive","restore","guard"].includes(t==null?void 0:t.fx),_i=(t,r)=>!(t.id===229&&!t.en&&r.ult&&t.charge<2)&&t.mp>=r.cost&&!(t.cd[r.name]>0)&&!(r.ult&&t.id===197&&(t.spent||t.mana<1||t.mp<Math.ceil(t.mana/2))),fi=(t,r,p)=>[p.el,...p.basic||Tn[t.id]&&!aa(p)?[t.w]:[]].some(h=>h&&r.weak.includes(h));function Cl(t=!1){let r=re.real&&re.round===1&&!t?le.encounter.mode:"",p=h=>(h.fast92?12:0)+(h.guard?100:0)+h.sp+(h.mods.instant?4:0)+(r===(h.en?"敌军伏击":"我方伏击")?400:0)-(h.slow?7:0);return Kn([...re.a,...re.b]).sort((h,u)=>p(u)-p(h))}function Ko(t){var p;if(!t)return"";if(t.shattered)return"破防 · 行动中断";if(t.stun)return"无法行动";if(t.core)return"圣辉大崩解 · "+t.core*10+" 息";if(t.bats)return"蝠群 · 需光或火系群攻";if(t.crown)return"永冬叹息 · 浮冠 "+t.crown;if(t.head)return"断首 · "+t.head+" 步内用火";if(t.roots)return"根系 "+t.roots+" · 余 "+t.window+" 步";if(t.id===99&&(t.turns+1)%3===0)return"地脉大涨潮 · 立即登高";if(re.threats.length)return"断层 → "+re.threats[0].v.n+" · "+re.threats[0].n+" 步";let r=Al(t);return(t.phase?"狂暴 · ":"")+r.name+(r.area?" · 全体":" → "+(((p=bs(t))==null?void 0:p.n)||""))}function bs(t){let r=Kn(re.a);return r.find(p=>p.taunt)||r[(t.turns+re.b.indexOf(t))%r.length]}function Al(t){return ro(t,$i(t))}function $i(t){var u,x;if((u=t.mirror)!=null&&u.length){let v=t.mirror[t.turns%t.mirror.length];return _i(t,v)?v:t.basic}let r=(t.turns+1)%(t.phase?2:3)===0,p=t.skills.find(v=>!!v.ult===r&&_i(t,v));if(t.id===99&&(t.turns+1)%3===0)return{name:"地脉大涨潮",fx:"tide",hits:1,power:1.65,area:!0,ult:!0,cost:0,el:"火"};if(t.id===102&&t.core)return{...t.basic,name:"核心脉冲",power:.48};let h=p||{...t.basic,name:((x=bn[t.id])==null?void 0:x.base)||"攻击"};return t.boss&&(h={...h,area:!!(h.area||r),power:r?.97:.89,ult:r}),h}function Bi(){return!re||re.busy||re.end||en.hidden||!!Ie}function Qa(t=!0){let r=re;if(!r||en.hidden||r.end||r.busy)return;if(!Kn(r.a).length)return wr("败北");if(!Kn(r.b).length)return r.waves.length?hs():wr(r.dead.some(x=>x.fled)?"敌方撤离":"胜利");if(t||!hi()){if(!r.queue.some(an)){if(r.round&&ms(r),!Kn(r.b).length)return Qa();r.round++,r.queue=Cl(),Un("第 "+r.round+" 回合")}let x=r.who=r.queue.shift();if(!an(x))return Qa();x.en||(x.fast92=0,x.guard=0,x.taunt=0,x.turns&&!x.used&&(x.bp=Math.min(5,x.bp+1)),x.used=0);for(let v of Object.keys(x.cd))x.cd[v]--;if(x.slow&&x.slow--,x.mods.regen&&(x.hp=on(x.hp+$e(x.max*x.mods.regen/100),0,x.max)),x.mp=x.spent?0:on(x.mp+$e((x.mods.mana||0)*6),0,x.mana),x.dot>0&&(x.dot--,va(x,$e(x.max*.035),null,"持续"),!an(x)))return Qa();if(x.id===197&&x.spent)return x.en?Kn(r.b).some(v=>!v.spent)?Qa():wr("敌方脱力"):Kn(r.a).some(v=>v.id!==197||!v.spent)?(Un("惠惠 · 爆裂后脱力"),Qa()):wr("全队脱力");if(x.stun||x.shattered)return x.stun&&x.stun--,x.shattered&&(x.shattered=!1,x.recover=!0),Un(x.n+" · 行动中断"),ja(x,"中断","#c8efff"),Qa();x.recover&&(x.shield=x.cap,x.recover=!1),r.bp=0,Me=Xe="",nn=an(nn||{})?nn:Pn(),ya=null}ri();let p=et,h=hi(),u=++r.seq;!Ie&&(h.en||Xn)&&setTimeout(()=>{p!==et||u!==r.seq||Bi()||hi()!==h||(h.en?Ta(Al(h),bs(h)):Xn&&qa(h))},(h.en?780:460)/On)}function qa(t){let r=nn=an(nn||{})?nn:Pn(),p=Kn(re.a),h=p.slice().sort((z,ee)=>mi(z)-mi(ee))[0],u=t.skills.filter(z=>_i(t,z)),x=u.filter(z=>!aa(z)),v=u.find(z=>["heal","revive"].includes(z.fx));if(t.id===197&&yl(t,r)&&!fi(t,r,t.basic)||r.id===99&&(r.turns+1)%3===0&&!r.shattered||re.threats.some(z=>z.v===t)&&!t.guard)return Ta(Gr(),t);const S=re.a.find(z=>!z.fled&&z.hp<=0),D=u.find(z=>z.fx==="revive");if(D&&S)return Ta(D,S);if(v&&mi(h)<.42)return Ta(v,h);let fe=_a().find(z=>z.el==="火");if(fe&&(r.bats||r.head))return Ta(fe,r);let Y=x.find(z=>z.ult&&!r.shield)||x.find(z=>fi(t,r,z)&&!z.ult)||x.find(z=>z.ult)||x[0]||t.basic;(!r.shield||r.core||r.roots||t.bp>=3)&&(re.bp=Math.min(3,t.bp)),r.roots&&t.bp>=2&&(Y=t.basic),r.shield&&re.f!==9&&t.bp&&!t.crush92&&fi(t,r,t.basic)&&r.shield<=1+(t.echo92||0)+Math.min(t.bp,3)&&!Y.ult&&(Y=t.basic,re.bp=Math.max(0,r.shield-1-(t.echo92||0))),Ta(Y,r)}function va(t,r,p,h="",u=!1){if(t.en&&t.id===64&&t.boss&&(!p||!cl(p)&&!p.divine&&!(p.id>=0&&p.id<12)&&!t.allowed92))return;if(t.divine){ja(t,"神性 · 免疫","#ffe4a7");return}if(!t.en&&(p!=null&&p.en)&&r>0&&!u){let S=re.a.find(D=>D.id===419&&D!==t&&D.wall&&an(D));if(S){let D=$e(r*.3);r-=D,va(S,D,null,"分担")}}let x=Math.min(t.bar,r);t.bar-=x,r=Math.max(0,$e(r-x));let v=t.hp;if(t.en||(t.contrib+=Math.min(v,r)*.62),t.en&&t.boss&&!t.mirror){let S=(t.hp-r)/t.max,D=t.id;t.bats&&(r=0),D===101&&!t.severed&&S<.18&&(t.roots||(t.roots=4,t.window=7,Un("妖树扎根 · 六步内多段攻击")),r=Math.min(r,Math.max(0,t.hp-1))),D===102&&t.core&&(!p||p.lv<80)&&(r=0),!t.phase&&S<=({64:.5,65:.3,66:.3,67:.3,68:.3,69:.3,70:.3,71:.3,72:.3,73:.3,74:.3,95:.48,96:.55,97:.3,98:.34,99:.45,100:.3,101:.48,102:.14,103:.5}[D]??.4)&&(t.phase=1,di.includes(D)&&(r=Math.min(r,Math.max(0,t.hp-1)),io(t)),D===95&&(t.hp=Math.min(t.max,t.hp+$e(t.max*.24)),t.atk=$e(t.atk*1.4),Un("吞噬座狼 · 双刃狂暴")),D===96&&(t.head=4,Un("斩断一首 · 以火封口")),D===97&&(t.atk=$e(t.atk*1.38),Un("熔炉过载 · 注意地板")),D===98&&(t.bats=!0),D===100&&(t.crown=3),D===102&&(t.core=7,t.shield=0,Un("圣辉大崩解 · 攻击胸口贤者之石")),[95,96,98,100,102].includes(D)&&(r=Math.min(r,Math.max(0,t.hp-Math.max(1,$e(t.max*(D===102?.12:.18)))))),ja(t,Ko(t).split(" · ")[0],"#ffe096")),(t.head||t.crown||t.bats)&&(r=Math.min(r,Math.max(0,t.hp-1)))}if(t.hp=Math.max(0,t.hp-r),t.id===419&&!t.once&&t.hp>0&&t.hp<t.max*.4&&(t.once=!0,t.hp=Math.min(t.max,t.hp+$e(t.max*.4)),ja(t,"回转","#acffed")),p&&(p.contrib+=Math.min(v,r),p.mods.leech&&(p.hp=Math.min(p.max,p.hp+$e(r*p.mods.leech/100)))),ja(t,h+" "+(r||"抵挡"),h?"#ffe49b":"#fff"),t.hp<=0){if(t.id===94)t.hp=1,t.fled=!0,Un(t.n+"化为疾风鸵鸟撤离");else if(!t.en&&!u&&re.f>=0&&!t.revived){let S=t.main?re.bag:ut(t.raw.items),D=S.find(fe=>/晨曦回溯铜币/.test(fe.name)&&Xt(fe.count??fe.qty)>0&&!fe.locked);D&&(t.main&&D.count--,t.revived=!0,t.hp=Math.max(1,$e(t.max*.3)),t.mp=$e(t.mana*.3),re.coins.push(t.n),Un(t.n+" · 晨曦回溯"),ja(t,"回溯","#adffce"))}an(t)||(re.dead.push(t),Un(t.n+(t.fled?"撤离":"倒下")))}}function Pl(t,r,p,h,u,x=null){var Ne;let v=re,S=p.fx,D=1+h*.49,fe=p.hits+(p.basic?h:0),Y=fi(t,r,p);if(!aa(p)&&r.en){let wt=ns(t,r,p);if(!wt){r.id!==64&&ja(r,"抵消","#d9bbff");return}p={...p,power:p.power*wt},r.id===64&&(r.allowed92=!0)}if(t.en&&t.id===68&&t.phase&&(r.bar=0),t.en&&t.id===179&&(r.mp=Math.max(0,r.mp-$e(r.mana*.07))),t.en&&t.id===173&&(t.bar=$e(t.max*.034)),t.en&&t.id===64&&t.phase&&p.ult){va(r,r.hp+r.bar+1,t,"湮灭",!0);return}if(S==="guard"){t.guard=1,t.mp=Math.min(t.mana,t.mp+$e(t.mana*.1)),ja(t,"防御","#97cff7");return}if(aa(p)){let wt=0,$t=0,Qt=0,ke=0;["heal","revive"].includes(S)&&(wt=Math.min(r.max-r.hp,$e(r.max*(p.ult?.48:.32)*D)),r.hp+=wt,r.dot=r.cold=r.stun=0),!r.spent&&["restore","music"].includes(S)&&($t=Math.min(r.mana-r.mp,$e(r.mana*.27*D)),r.mp+=$t),(S==="boost"||S==="music"&&p.ult)&&(ke=Math.min(5-r.bp,1+h),r.bp+=ke),(S==="shield"||p.ult&&S==="heal")&&(Qt=Math.max(0,Math.min(r.max-r.bar,$e(r.max*.3*D))),r.bar+=Qt),t.contrib+=wt+$t+Qt;const Z=[wt?"+"+wt:"",$t?"MP +"+$t:"",ke?"BP +"+ke:"",Qt?"盾 +"+Qt:""].filter(Boolean).join(" ");ja(r,Z||(["heal","revive"].includes(S)?"净化":"已满"),Qt?"#a6f5ff":"#9ffed4");return}if(r.mods.dodge&&Math.random()*100<r.mods.dodge){ja(r,"闪避","#a6e6ff");return}if(r.head&&p.el==="火"&&(r.head=0,Un("断首已封")),r.bats&&p.area&&/[光火]/.test(p.el)&&(r.bats=!1,Un("蝠群消散")),r.crown&&(r.crown=Math.max(0,r.crown-fe),r.crown||Un("浮冠破碎")),r.roots&&(r.roots=Math.max(0,r.roots-fe),r.roots||(r.severed=!0,Un("根系尽断"))),p.el==="火"&&v.a.forEach(wt=>wt.cold=0),r.id===100&&r.en&&r.shield&&!p.basic&&/杖|环|书|琴/.test(t.w)){va(t,$e(t.max*.13),r,"反射");return}let z=Math.random()*100<(t.mods.crit||0)+Xt(t.raw.luk,5),ee=(p.basic?fe:1)*p.power*(p.basic?1:D)*(z?1.43:1)*(u?1.25:1);t.en&&t.id===95&&t.phase&&(fe=2),t.id===93&&(v.real?ut(t.raw.opportunities).length:v.acts)>=3&&p.ult&&(ee*=1.8),t.id===25&&p.ult&&r.dot&&(r.dot=0,ee*=1.65),t.id===236&&r.slow&&p.ult&&(ee*=1.45),t.id===18&&!r.shield&&(ee*=1.24),S==="taunt"&&(t.taunt=1,t.guard=1);let ne=r.shattered||r.recover;const W=yi(t,r,p,fe,Y),ye=Math.max(0,r.shield-W);if(x||ls(r,W),v.real&&!t.divine&&!r.divine){let wt=t.lv-r.lv;ee*=1+.025*on(wt,-15,15),wt>=15&&((Ne=le.journal)==null?void 0:Ne.难度)!=="简单"&&(ee=Math.max(ee,2*r.max/Math.max(.4*t.atk,1)))}let Ge=r.def*(S==="pierce"?0:1),We=Math.max(1,$e(Math.max(t.atk*.42,t.atk-.65*Ge)*ee*(ne?1.8:ye>0?.8:1)*(Y?1.18:1)*(r.guard?S==="tide"?0:.27:1)*(1-on(r.mods.reduction,0,85)/100)));S==="tide"&&r.guard&&(We=0),!r.mods.ccImmune&&["stun","freeze","slow","wind"].includes(S)&&Math.random()*100>=Xt(r.mods.resist)&&((S==="slow"||S==="wind")&&(r.slow=2,v.queue.includes(r)&&(v.queue=[...v.queue.filter(wt=>wt!==r),r])),(S==="freeze"||S==="stun"||p.ult&&S==="slow")&&(!r.boss||!ye)&&(r.stun=1)),(["burn","poison"].includes(S)||t.en&&[96,98].includes(t.id))&&!r.mods.dotImmune&&!(t.id===96&&v.bag.some(wt=>wt.name.includes("薄荷香囊")))&&(r.dot=3),t.en&&t.id===100&&(r.cold+=3)>=10&&(r.mods.ccImmune||(r.stun=1),r.cold=0),(t.id===98||S==="drain")&&(t.hp=Math.min(t.max,t.hp+$e(We*.4))),t.en&&t.id===103&&v.threats.push({v:r,n:3});const xe=u?"连携":z?"暴击":ne?"追击":Y?"弱点":"";if(x){Object.assign(x,{live:!0,total:We,shave:W,down:ne,tag:xe,allowed:r.allowed92});return}va(r,We,t,xe),r.allowed92=!1}function xs(t){let r=re;for(let p of Kn(r.b)){if(p.head&&!--p.head&&(p.hp=Math.min(p.max,p.hp+$e(p.max*.25)),p.atk=$e(p.atk*1.2),p.phase=0,Un("蛇首再生")),p.roots&&!--p.window&&(p.roots=0,p.hp=$e(p.max*.42),Un("妖树再生")),p.core&&!--p.core){for(let h of Kn(r.a))va(h,h.max+h.bar,null,"崩解");Un("圣辉大崩解")}p.id===97&&p.phase&&!t.guard&&an(t)&&va(t,$e(t.max*.08),p,"熔炉")}for(let p of r.threats)!--p.n&&an(p.v)&&!p.v.guard&&va(p.v,$e(p.v.max*.48),null,"断层",!0);r.threats=r.threats.filter(p=>p.n>0)}async function Ta(t,r){if(Bi()||!t)return;let p=hi(),h=re,u=et,x=p.en||t.item||t.fx==="guard"?0:h.bp;if(!_i(p,t)||t.item&&t.item.count<=0)return;let v=aa(t)?Ll(p):gs(p),S=t.area?v.filter(fe=>yo(fe,t)):[v.includes(r)&&yo(r,t)?r:Kn(v)[0]];if(!S[0])return;t=ps(p,t),!p.en&&!aa(t)&&!t.item&&(t={...t,power:t.power*(p.ember92?1.22:1),shred92:p.crush92,hits:(t.hits||1)+(t.basic&&p.echo92||0)},t.basic&&(p.echo92=0),p.ember92=p.crush92=0),h.busy=!0,Me="",ri();let D=!p.en&&t.ult&&h.chain&&h.chain!==p.key;if(p.en||(h.chain=t.ult?p.key:null),!!await ss(p,t,S,x,D,u)){if(h.busy=!1,h.who=null,an(nn||{})||(nn=Pn()),h.real&&Kn(h.b).length&&Kn(h.b).every(fe=>fe.divine)&&h.round>=5)return wr("神性试炼存活");Qa()}}const Gr=()=>{var t;return{name:re&&((t=Pn())==null?void 0:t.id)===99?"登高防御":"防御",fx:"guard",cost:0,hits:0,power:0}};function _a(){return re.bag.filter(t=>t.count>0&&!/毒药|炸药|原料|图纸|配方|草药|解毒|材料|药粉|种子/.test(t.name)&&/药水|药剂|生命药|魔力药|伤药|蓝药|红药|百花蜜|火焰瓶|面包|干粮|绷带/.test(t.name)).map(t=>({name:t.name,fx:/火焰瓶/.test(t.name)?"burn":/魔力|回魔|蓝药/.test(t.name)?"restore":"heal",item:t,cost:0,hits:1,el:/火焰瓶/.test(t.name)?"火":"森",power:.75,area:/火焰瓶/.test(t.name)}))}const br={atk:"M4 4l5 1 10 11-3 3L5 9z M12 19l7-7 M18 18l4 4 M5 20L20 5M15 5l5-1-1 5M5 14l5 5",art:"M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM18 2v4m-2-2h4M4 18v4m-2-2h4",bag:"M9 3h6M10 3v6l-5 7q-2 5 3 5h8q5 0 3-5l-5-7V3 M8 13h8",guard:"M12 2l8 3v6q0 6-8 11-8-5-8-11V5z M12 6v11",crown:"M3 6l5 5 4-8 4 8 5-5-2 12H5zM6 21h12",log:"M3 4h13l4 3v13H3z M7 9h8M7 13h9M7 17h5",back:"M20 12H4m7 7-7-7 7-7",sound:"M3 10h4l5-4v12l-5-4H3zM16 8q5 4 0 8M19 4q8 8 0 16",mute:"M3 10h4l5-4v12l-5-4H3zM16 9l6 6m0-6-6 6",auto:"M7 4l13 8-13 8z",pause:"M8 4v16M16 4v16",exit:"M5 5l14 14M5 19L19 5",help:"M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M9 9a3 3 0 1 1 4 3l-1 2M12 17v.1",剑:"M4 20L19 5m-9 14-5-5M20 4l-2 7-7 5-3-3 5-7z",弓:"M5 5Q22 2 19 19Z M4 20L20 4m-6 0h6v6",刃:"M3 19Q14 14 19 3L20 9Q16 17 5 21Z",冰:"M12 2v20M3 7l18 10M3 17L21 7 M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M20 14l-4 1 1 4",风:"M2 9h13q4-1 2-4t-5 0M3 13h16q4 0 2-4M5 17h9q4 2 1 4t-4-1",火:"M12 2q1 5-4 8L6 8Q-1 19 12 22Q26 20 17 8l-2 4zM12 15l-2 5h4z",光:"M12 2v20M2 12h20M6 6l12 12M18 6L6 18 M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0",雷:"M14 2L4 14h7l-1 8 10-12h-7z"},xr=t=>br[t]?`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" d="${br[t]}"/></svg>`:Bt(t),$n=(t,r,p="",h=!1,u="")=>`<button type="button" class="${p}" data-c="${t}" ${h?"disabled":""} ${u?'title="'+Bt(u)+'" aria-label="'+Bt(u)+'"':""}>${r}</button>`;function cd(t,r=!1){Kl(),Ql(t),en.style.setProperty("--tint",r?"hue-rotate(30deg) brightness(.57) saturate(.9)":"none")}const vr={implant:"植入弱点",hit:"斩击",aoe:"横扫",heal:"治疗并净化",revive:"复苏并治疗",shield:"护盾",poison:"施毒",burn:"灼烧",freeze:"冻结",slow:"延迟行动",taunt:"引敌并防御",pierce:"穿甲",music:"回魔",scan:"削盾",boost:"提升 BP",wind:"调序",drain:"汲取",stun:"眩晕",break:"削盾"};function vs(t){return(t.area?"全体":"单体")+" · "+(t.el==="无"?"":t.el+" ")+(vr[t.fx]||"攻击")+(t.hits>1?" "+t.hits+" 段":"")+(t.ult&&t.fx==="heal"?" + 护盾":"")}function Qo(t,r){var u;let p=document.createElement("div");p.innerHTML=t;let h=p.firstElementChild;return(u=Vt(".qfx"))==null||u.append(h),setTimeout(()=>h.remove(),r/On),h}function Fa(t){var h;let r=(h=Vt("#q"+t.key))==null?void 0:h.getBoundingClientRect(),p=en.getBoundingClientRect();return r?"left:"+(r.x-p.x+r.width/2)+"px;top:"+(r.y-p.y+r.height*.46)+"px;":""}function ja(t,r,p){if(/^[0-9]+[/][0-9]+ /.test(r))for(const x of Fe(".combo94"))x.dataset.forUnit===String(t.key)&&x.remove();const h=Fe(".qfloat").filter(x=>x.dataset.forUnit===String(t.key)).length,u=Qo(`<div class="qfloat" style="${Fa(t)}color:${p}">${Bt(r)}</div>`,1250);u.dataset.forUnit=t.key,h&&(u.style.marginTop=h*1.15+"em",u.dataset.hit="true",u.style.animationDelay=h*.075/On+"s"),/^[0-9]+[/][0-9]+ /.test(r)&&u.classList.add("combo94"),r.includes("盾 +")&&u.classList.add("grant94")}function qi(t,r){Qo(`<div class="qbreak" style="${Fa(t)}">${Bt(r)}</div>`,1e3)}function Gs(){}let Jr=()=>{},Uo=()=>{},Zo=()=>{},Js=()=>{},oi="",Vr="",ji=!1;function er(){if(!(re!=null&&re.real)||!Ya())return"";let t=re,r=h=>[h.n,h.fled?"已撤离":an(h)?"":"倒下",...["hp","mp"].map(u=>{let x=$e(h[u]),v=x-h[u[0]+"0"];return h["k"+u[0]]?u.toUpperCase()+" "+Math.max(0,Xt(h.raw[u])+v):v<0?u.toUpperCase()+" 净减 "+-v:""}),h.revived?"已回溯":"",h.id===197&&h.spent?"爆裂已用，脱力":""].filter(Boolean).join(" "),p=t.bag.filter(h=>h.start!==h.count).map(h=>Ja(h.name)+" "+(h.id!=null?"#"+Ja(h.id)+" ":"")+"×"+(h.start-h.count));return[t.place+" · "+t.round+" 回合 · 第 "+t.step+" 波","我方　"+t.a.map(r).join("，"),"敌方　"+[...new Set([...t.dead.filter(h=>h.en),...t.b])].map(r).join("，"),t.waves.length?"未到场 "+t.waves.length+" 批":"",p.length?"战耗　"+p.join("，"):"",t.coins.length?"回溯铜币持有者各耗一枚（与战耗清单为同一笔）　"+t.coins.join("、"):"","近况　"+t.logs.slice(0,5).reverse().map(Ja).join("。")].filter(Boolean).join(`
`)}function pd(t){return t>3?Math.min(2,1+t*.15):t>=-3?1:t<=-15?0:t<=-10?.01:t<=-7?.15:.5}function ws(){if(!Ya()||!re.end)return"";let t=re,r=t.end==="胜利",p="未确认胜利，不计经验与掉落。";if(r){let h=t.dead.filter(v=>v.en&&!v.fled&&!v.divine&&(v.raw.monster||v.id>=95&&v.id<180||v.id>=262&&!Ha[v.id]||v.raw.baseExp!=null)),u=t.a.filter(v=>!v.divine&&v.contrib>0),x=u.reduce((v,S)=>v+Math.sqrt(S.contrib),0);p="个人经验待按已知资料核定。未知不补零。",h.length&&x&&h.every(v=>Xt(v.raw.baseExp??v.raw.exp,-1)>=0)&&(p="个人经验（已计协同）　"+u.map(v=>{let S=h.reduce((D,fe)=>D+(v.lv>=99?0:Xt(fe.raw.baseExp??fe.raw.exp)*pd(fe.lv-v.lv)),0);return v.n+" EXP +"+Math.floor(S*(u.length>=2&&u.length<=5?1.2:1)*Math.sqrt(v.contrib)/x)}).join("，"))}return"【异界战果 · "+t.id+"】战斗结束 · "+(r?"战斗胜利":t.end)+`
`+er()+`
`+p+`
仅核销同编号未结算遭遇，保留实耗与撤离，倒下不等于死亡。`+(r?"只记录可见残骸，等待剥取。":"")}function wr(t){let r=re;if(!r.end&&(r.end=t,Xn=!1,r.real&&Ya()&&(r.report=ws(),Jr(r.id,r.report)),t==="胜利"&&Xa("win",.35),kr(),t==="胜利")){const p=Vt(".qwindow h2");p&&p.insertAdjacentHTML("afterend",'<div class="victors9">'+Kn(r.a).map(h=>"<span "+Ki(h)+">"+fr(h)+"</span>").join("")+"</div>"),Fe(".victors9 [data-stance]").forEach(h=>Ni(h,"win"))}}function yr(t,r,p=!0){let h=Vt(".qoverlay");h||(en.insertAdjacentHTML("beforeend",'<div class="qoverlay"></div>'),h=Vt(".qoverlay")),en.hidden=h.hidden=!1,Ie="dialog",h.innerHTML=`<div class="qwindow">${p?$n("resume",xr("exit"),"qclose",!1,"关闭"):""}<small>起 源 大 陆　 ◆　 剧 情 遭 遇</small><h2>${Bt(t)}</h2>${r}</div>`}function wa(t){yr("暂时无法出战","<p>"+Bt(t)+"</p>"+$n("dismiss","返回手札","qprimary"),!1)}function kr(){let t=re,r=!!oi||t.real,p=oi||t.report||"";yr(oi?"上次战果":"战斗结束 · "+t.end,(oi?"":`<p>${Bt(t.place)}　 ·　 ${t.round} 回合　 ·　 ${t.broken} 次破防</p>`+t.a.map(h=>`<div class="qrow">${mo(h)}<b>${Bt(h.n)}</b><span>${h.fled?"撤离":an(h)?"HP "+h.hp:"倒下"}</span><span>贡献　${$e(h.contrib)}</span></div>`).join(""))+`<textarea readonly>${Bt(p)}</textarea><p class="qmsg">写入后请核对并手动发送，同一编号只结算一次。</p><div class="qbuttons">${$n("dismiss","收起")}${$n("copy","复制")}${$n("write","写入聊天","qprimary")}</div>`,!1)}async function Dr(t){if(ji)return;if(oi){let u=le==null?void 0:le.encounter;if(!(u!=null&&u.active)||u.settled||Vr!==u.id||ut(le==null?void 0:le.settledIds).includes(u.id))return}else if(!Ya())return;let r=oi||re.report,p=Vt(".qmsg"),h=Vt("textarea");if(r){ji=!0;try{if(t)await navigator.clipboard.writeText(r);else if(!(Da!=null&&Da.insertInput)||await Promise.race([Da.insertInput(r),new Promise((u,x)=>setTimeout(x,3e3))])===!1)throw 0;p.textContent=t?"已复制，请粘贴到对话框。":"已写入，请在聊天框核对并发送。"}catch{h.focus(),h.select(),p.textContent="已选中战报，请复制后粘贴到聊天框。"}finally{ji=!1}}}function Mi(){xo(),ta==null||ta.repaint(),cr(),jl=!1,Xn=!1,en.hidden=!0,Ie=Me=oi="",re!=null&&re.real||(et++,re=null),Uo(),Zo()}function Ga(t){yr(t.n,`<div class="qdetail">${Hr(t)}<div><small>Lv.${t.lv}　${Bt(t.title)}</small><p>${Bt(t.trait)}</p>${t.skills.map(r=>`<h4>${Bt(r.name)} · ${r.cost} MP</h4><p>${Bt(vs(r)+wi(t,r))}</p>`).join("")}</div></div>`)}function ko(t){var x;let r=re,p=hi(),h=+((x=t.match(/\d+$/))==null?void 0:x[0]),u=t.replace(/\d+$/,"");if(vi(520),u==="eyes"&&r&&!r.busy&&!Ie)return r.open10=!r.open10,ri();if(Ba&&!r&&u==="chain")return Yi?Rr():Do(!0);if(Ba&&!r&&u==="listen"){dn=!dn,dn?(Qi(),Xa("cursor",.32)):cr(),Vt(".replay94 [data-c=listen]").textContent=dn?"音效 开":"音效 关";return}if(Ba&&!r&&u==="tempo"){Nr=!Nr,Vt(".replay94 [data-c=tempo]").textContent=Nr?"慢放 ½×":"正常 1×";const v=Vt(".strip94 .play94");v&&Vo("sample",+v.dataset.c.slice(-1));return}if(u==="codex"&&!r)return Ra();if(u==="lens"&&r&&!r.busy)return en.dataset.scale94=en.dataset.scale94==="near"?"wide":"near",ta==null||ta.repaint(),ri();if(u==="skills"&&p&&!r.busy&&!Ie)return kl(p);if(u==="more"&&Xa("charge",.24,1.3),["arts","bag","log","browse","help"].includes(u)&&Xa("turn",.28),!re&&u==="preview")return vo(h);if(!re&&Ba&&["sample","pose","line"].includes(u))return Vo(u,h);if(u==="dismiss")return Mi();if(u==="write"||u==="copy")return Dr(u==="copy");if(u==="resume")return xo(),Ie="",Vt(".qoverlay").hidden=!0,Vt(".qoverlay").textContent="",Qa(!1);if(!(!r||r.end)){if(u==="speed")return On=On===1?2:On===2?3:1,en.style.setProperty("--rate",1/On),ri();if(u==="audio")return dn=!dn,dn?Qi():cr(),vi(400,2),ri();if(u==="auto"){Xn=!Xn,r.busy||Qa(!1);return}if(!(r.busy||Ie&&u!=="retreat")){if(u==="back"||u==="leave")return r.real&&u==="back"?Mi():yr("确认全队撤退？",`<p>撤退保留伤势和消耗，不获得经验。</p><div class="qbuttons">${$n("resume","继续战斗")}${$n("retreat","确认撤退","qprimary")}</div>`);if(u==="retreat")return wr("全队撤退");if(u==="log")return yr("交锋记录",r.logs.map(v=>"<p>"+Bt(v)+"</p>").join(""));if(u==="help")return yr("战斗指南",`<h4>${Bt(r.place)}</h4><p>${Bt(r.f>=0?Ma[r.f]:di.includes(nn==null?void 0:nn.id)||pr.includes(nn==null?void 0:nn.id)?no(nn.id):"点击敌人切换目标。每轮按速度行动，防御能减伤并在下一轮优先行动。")}</p><h4>洞察与破防</h4><p>命中后揭示对应弱点，侦察和破防会揭示全部。点弱点旁的眼睛可切换明示。方向键上下选招、左右选敌，回车确认，＋或－调增幅。防御不消耗增幅。</p><h4>招式与标记</h4><p>点「招式详解」查看额外效果。标记由另一名队友命中触发。疾行会调整下一轮顺序。碎甲使下次攻击额外削盾，蓄火使下次伤害提高 22%。</p><h4>击中弱点　◆　打断招式</h4><p>敌方血条下的盾牌标出剩余盾值。用对应武器或元素多段攻击削盾。破防取消一次行动，并使目标在恢复前承受 1.8 倍伤害。</p><h4>增幅与连携</h4><p>点 ＋ 消耗至多 3 BP，增加普攻段数或强化战技。上次没增幅时，轮到你就获得 1 BP。普攻回魔。不同队员连续释放奥义可获得连携加成。</p><h4>战术</h4><p>点击队员查看立绘和招式。金色「破」表示本次可破防。击破后同招剩余各段伤害提高 18%。防御可减伤并抢下轮先手。按 1 至 5 选择指令，＋ 或 − 调节增幅，Esc 返回。</p>`);if(u==="ally")return Me==="aim"&&yo(r.a[h],ya)?Ta(ya,r.a[h]):Ga(r.a[h]);if(!(p.en||Xn)){if(u==="enemy"&&an(r.b[h])&&(nn=r.b[h]),u==="target"){let v=Kn(r.b);nn=v[(v.indexOf(nn)+1)%v.length]}if((u==="less"||u==="more")&&(r.bp=on(r.bp+(u==="less"?-1:1),0,Math.min(3,p.bp))),u==="cancel"&&(Me=""),u==="basic")return Ta(p.basic,nn);if(u==="guard")return Ta(Gr(),p);if(u==="aid")return Ta(ya,r.a[h]);if(u==="arts"||u==="bag")if(Number.isNaN(h))Me=u;else{let v=u==="arts"?p.skills[h]:_a()[h];if(!v||!_i(p,v))return;if(aa(v)&&!v.area&&r.a.filter(S=>yo(S,v)).length>1)ya=v,Me="aim";else return Ta(v,aa(v)?p:nn)}ri()}}}}return en.addEventListener("click",t=>{let r=t.target.closest("button[data-c]");r&&!r.disabled&&(t.preventDefault(),t.stopPropagation(),ko(r.dataset.c))}),en.addEventListener("pointerover",t=>{let r=t.target.closest(".qaction");if(r&&Vt(".qnote")){Vt(".qnote").textContent=r.title||r.innerText;for(let p of Fe(".qaction"))p.classList.toggle("prime",p===r)}}),en.addEventListener("error",t=>{var r,p;(p=(r=t.target).closest)!=null&&p.call(r,".qface,.still9")&&(t.target.hidden=!0)},!0),window.addEventListener("keydown",t=>{var r,p,h;if(!en.hidden&&(t.stopImmediatePropagation(),!/TEXTAREA|INPUT|SELECT/.test(t.target.tagName))){if(t.key==="Escape"){if(t.preventDefault(),Ie){(r=Vt(".qclose"))==null||r.click();return}!re||re.end?Mi():ko(Me?"cancel":"back");return}if(!(Ie||!re)){if(!re.busy&&!Xn&&!((p=hi())!=null&&p.en)&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter"].includes(t.key)){const u=Fe(".qaction:not([disabled])");let x=u.findIndex(S=>S.matches(".prime"));if(!u.length)return;if(t.preventDefault(),t.key==="Enter"){t.repeat||(u[x]||u[0]).click();return}if(["ArrowLeft","ArrowRight"].includes(t.key)){let S=Kn(re.b);nn=S[(S.indexOf(nn)+(t.key==="ArrowLeft"?-1:1)+S.length)%S.length],ri();return}const v=u[(x+(t.key==="ArrowUp"?-1:1)+u.length)%u.length];v.dispatchEvent(new Event("pointerover",{bubbles:!0})),v.scrollIntoView({block:"nearest"});return}/^[1-6]$/.test(t.key)&&((h=Fe(".qaction")[+t.key-1])==null||h.click()),(t.key==="+"||t.key==="=")&&ko("more"),t.key==="-"&&ko("less")}}},!0),{sync:Fr,story:Sl,paper111:Wl,album(){(!re||re.end)&&(re=null,Ie="",Ra(!0))},local:Lr,snapshot:er,plate94:Tr,reader(t){return re||!Tr(t)?!1:($r=+t,Ra(!0),!0)},ready(t,r,p,h,u){Cr=t,Lo=r,Jr=p,Uo=h,Zo=u},prior(t){Vr=le.encounter.id,oi=t,en.hidden=!1,kr()},pending(){return!!(re!=null&&re.real)&&!re.end&&Ya()},pause(){en.hidden||Mi()}}})();(()=>{"use strict";var As,Ed;let{DB:en,URLS:Da,skins9:Lr}=Dd;const{U:bn,groups:Ii,names:Vt}=en,Fe=e=>document.getElementById(e),ut=window.huohu,on=Fe("field"),Xt=Fe("shell"),$e=Fe("entry"),Bt=Fe("modal"),Ja=Fe("inside"),Bl=Fe("scroll");let A=on.getContext("2d");const Ze=e=>String(e??"").replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n]),Ma=(e,n=40)=>String(e??"").trim().slice(0,n),Mn=(e,n)=>Fe(e).innerHTML=n,Tn=(e,n)=>Fe(e).textContent=n,tn=(e,n)=>Fe(e).onclick=n,st=(e,n=0,o=1)=>Math.max(n,Math.min(o,e)),An=(e,n,o=0,a=1e6)=>e!=null&&e!==""&&isFinite(+e)?st(+e,o,a):n,Ve=Math.round,{sin:le,cos:re,PI:ln,hypot:nn,atan2:ya,abs:Me,min:Ie,max:Xe}=Math,On=2*ln,dn=(e,n,o)=>e+(n-e)*o,xt=(e,n)=>nn(e.x-n.x,e.y-n.y),Xn=(e,n)=>e.reduce((o,a)=>!o||n(a)<n(o)?a:o,null),et=e=>e&&e.hp>0&&!e.fled,Cr=e=>String(Math.floor(e/60)).padStart(2,"0")+":"+String(Math.floor(e%60)).padStart(2,"0"),Lo={chest82:"M3 11V8a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1ZM3 11h7m4 0h7M7 5v6m10-6v6m-7-1h4v5h-4zM7 15v5m10-5v5",book:"M12 6Q7 2 2 5V20Q7 17 12 21Q17 17 22 20V5Q17 2 12 6V21M6 9L9 10M15 10L18 9",map:"M3 5L9 2L15 5L21 2V19L15 22L9 19L3 22ZM9 2V19M15 5V22",log:"M6 3H20Q23 3 22 8H18M18 18Q18 22 14 22H5Q2 22 2 17H13Q12 22 16 21M5 17V6Q5 3 8 3H20Q18 3 18 6V18M8 8H15M8 12H14",help:"M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9C9 4 18 6 14 11L12 13V14M12 17V17.5",sync:"M4 10A8 8 0 0 1 18 6L21 9M21 4V9H16M20 14A8 8 0 0 1 6 18L3 15M3 20V15H8",mute:"M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9",sound:"M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19",x:"M5 5L19 19M5 19L19 5",plus:"M12 4V20M4 12H20",flag:"M5 22V3M5 4C13 -1 13 10 21 4V14C12 20 14 8 5 14",down:"M6 9L12 15L18 9",sword:"M5 19L10 14M6 11L13 18M8 12L17 3L22 2L21 7L12 16M3 18L6 21",cross:"M7 10L2 4V2L6 3L20 19M4 19L19 3L22 2L21 6L16 11M3 13L11 21M13 21L21 13",fire:"M12 22C2 22 1 13 8 8L9 12Q13 7 10 2Q18 6 17 12L20 9Q24 20 12 22ZM12 22Q7 19 13 14Q17 20 12 22Z",ice:"M12 2V22M4 7L20 17M4 17L20 7M9 4L12 7L15 4M9 20L12 17L15 20M4 11L8 10L7 6M17 6L16 10L20 11M4 13L8 14L7 18M17 18L16 14L20 13",bolt:"M14 2L4 14H11L9 22L20 9H13Z",star:"M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9ZM4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4",wind:"M2 9H13C19 9 16 1 12 5M3 13H18C23 13 23 7 20 7M6 17H13C17 17 17 22 13 21",shield:"M12 2Q15 5 21 5Q21 18 12 22Q3 18 3 5Q9 5 12 2ZM12 7V17M8 11H16",heal:"M9 3H15V9H21V15H15V21H9V15H3V9H9Z",aim:"M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M2 12H8M16 12H22M12 2V8M12 16V22",auto:"M10 4H4V10M4 5Q13 -2 20 8M14 20H20V14M20 19Q11 26 4 16M9 16L12 8L15 16M10 14H14",pause:"M8 5V19M16 5V19",play:"M6 3L21 12L6 21Z",fast:"M3 5L11 12L3 19ZM13 5L21 12L13 19Z",expand:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",grid:"M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z",team:"M8 12A4 4 0 1 0 8 4A4 4 0 1 0 8 12ZM1 21V19Q1 14 8 14Q15 14 15 19V21M15 5Q22 8 15 12M17 15Q22 15 22 21"},an=e=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+Lo[e]+'"/></svg>',Gn=(e,n,o=!1)=>'<button class="ghost '+(o?"chosen":"")+'" data-do="'+e+'">'+n+"</button>",Kn=(e,n)=>'<i class="track"><i style="--bar:'+n+";width:"+100*st(e||0)+'%"></i></i>';for(let[e,n]of Object.entries({atlas:"book",log:"log",sync:"sync",help:"help",sound:"mute",hide:"x",close:"x"}))Mn(e,an(n)+({atlas:'<span class="text">图鉴</span>',log:'<span class="text">战报</span>'}[e]||""));const Pn={风:"#74f8ce",星:"#bf9cff",夜:"#bf87ff",光:"#fff0a2",火:"#ff8051",水:"#79d9ff",森:"#89ee91",音:"#ffabe4",金:"#fbd16c",雷:"#b4baff",冰:"#9aeeff",毒:"#c4ec67",岩:"#f4ab6d",血:"#ff7296"},il={},mi=[135,143,136,137,139,140],hi=Object.keys(bn).map(Number).sort((e,n)=>e-n).filter(e=>e>=95&&e<180&&!mi.includes(e));function Oa(e){return Da[e]||""}function Di(e){if(!il[e]){let n=il[e]=new Image;n.decoding="async",n.referrerPolicy="no-referrer",n.onerror=()=>{n.bad=!0},Oa(e)&&(n.src=Oa(e))}return il[e]}let za="";function ui(e){var o,a;const n=[e.hero,e.player,e.玩家,(o=e.opening)==null?void 0:o.player,e.opening,(a=e.开局选项)==null?void 0:a.主角,e.开局选项,e.开局,e.主角,e].flatMap(i=>[i==null?void 0:i.gender,i==null?void 0:i.sex,i==null?void 0:i.性别,typeof i=="string"?i:""]).map(i=>Ma(i).toLowerCase().replace(/^(?:选择|主角性别|玩家性别|性别)[：: ]*/,""));for(let i of n){if(/^(女|女性|女主角?|女主|女角色|女旅人|female|f)$/.test(i))return"女";if(/^(男|男性|男主角?|男主|男角色|男旅人|male|m)$/.test(i))return"男"}return""}function Rl(e){if(e!==za)return za=e,!0}function gi(e,n=!1){if(!n&&e===43&&za!=="男")return[za?"female":"neutral",0,1,1];if(!n&&Da["p"+e])return["p"+e,0,1,1];if(!n&&(e===102||e===103))return["lords",e-102,2,1];let o=[43,89,90,91,92,93].indexOf(e);if(o>=0)return[n?"party":"main",o,3,2];if(e>=196)return rl(e);if(e>=180)return n?["army6",e-180,4,4]:["guard"+Math.floor((e-180)/8),(e-180)%8,4,2];if(o=mi.indexOf(e),o>=0)return n?["army5",9+[0,5,1,2,3,4][o],4,4]:["guard2",o+2,4,2];if(e>=95&&(n||e>=102)){let i=hi.indexOf(e);return["mob"+(i>>4),i%16,4,4]}let a=e===94?43:e>=95?e-6:e;return[(n?"army":"npc")+(a>>4),a%16,4,4]}function Fl(e,n=!1){var l;const o=Za.plate94(e,za);if(o)return o;if((l=bn[e])!=null&&l.echo)return $l.face(bn[e]);if(e>=246)return bn[e]?$l.classic(e):"";if(!n&&e===43&&za!=="男")return'<span class="artbox"><img class="portraitArt" alt="" referrerpolicy="no-referrer" src="'+Oa(gi(43)[0])+'"></span>';if(e>=196)return(function(d){let[f,m,b,w]=rl(d),k=b===2;return d>=230?'<span class="artbox f34"><span class="art" style="background-image:url('+Oa(f)+");background-position:"+m%4*100/3+"% "+100*Math.floor(m/4)/3+'%;background-size:400% 400%"></span></span>':'<span class="artbox crop'+(k?" squareFace":"")+'"><img alt="'+Ze(bn[d].n)+'" referrerpolicy="no-referrer" loading="lazy" style="--div:'+b+";--cx:"+m%b+";--cy:"+Math.floor(m/b)+'" src="'+Oa(f)+'"></span>'})(e);if(!n&&Da["p"+e])return'<span class="artbox"><img class="portraitArt" referrerpolicy="no-referrer" loading="lazy" src="'+Oa("p"+e)+'" alt="'+Ze(bn[e].n)+'"></span>';const[a,i,c,s]=gi(e,n);return'<span class="artbox"><span class="art"  style="background-image:url('+Oa(a)+");background-size:"+100*c+"% "+100*s+"%;background-position:"+i%c*100/(c-1)+"% "+100*Math.floor(i/c)/Math.max(1,s-1)+"%;transform:"+(a.startsWith("guard")?"scale(1.04,1.38) translateY(10%)":n||a.startsWith("mob")?"scale(.98)":"scale(1.06)")+'"></span></span>'}function Gl(e,n,o,a,i,c=0){const[s,l,d,f]=e,m=Di(s);if(!m.naturalWidth)return!1;let b=m.naturalWidth/d,w=m.naturalHeight/f;return A.drawImage(m,b*(l%d+c),w*(Math.floor(l/d)+c),b*(1-2*c),w*(1-2*c),n,o,a,i),!0}const Wa=e=>{Tn("toast",e),Fe("toast").hidden=!1,clearTimeout(Wa.t),Wa.t=setTimeout(()=>Fe("toast").hidden=!0,2100)};let $a,Sa=!1;function Ka(e){if(Sa)try{$a??($a=new(window.AudioContext||window.webkitAudioContext)),$a.state==="suspended"&&$a.resume();let n=$a.currentTime;({link:[740,988,1175],go:[330,494,660],win:[392,494,587,784],lose:[277,220,139],ult:[220,440,554,659,880,1108],hit:[100],pick:[632],cast:[440,660],break:[135,70]}[e]||[390]).forEach((o,a)=>{let i=$a.createOscillator(),c=$a.createGain(),s=n+.074*a;i.type=e==="hit"?"triangle":"sine",i.frequency.setValueAtTime(o,s),i.frequency.exponentialRampToValueAtTime(e==="hit"?36:1.01*o,s+.09),c.gain.setValueAtTime(.001,s),c.gain.linearRampToValueAtTime(.064,s+.012),c.gain.exponentialRampToValueAtTime(1e-4,s+(e==="hit"?.105:.46)),i.connect(c),c.connect($a.destination),i.start(s),i.stop(s+.5)})}catch{}}function rl(e){if(Ha[e]){let o=Ha[e],[a,i,c]=Wd[o.sheet];return n["bond9_"+o.sheet]=a,["bond9_"+o.sheet,o.cell,i,c]}if(e>=246)return["races36",e-246,4,4];if(e>=230)return["front",e-230,4,4];if(e>=218)return["atlas"+(e<224?4:5),(e-218)%6,3,2];let n=e<202?0:e<206?1:e<212?2:3;return["atlas"+n,e-[196,202,206,212][n],n===1?2:3,2]}Fe("tide").addEventListener("error",e=>{var o,a;let n=e.target;if((o=n.dataset)!=null&&o.fb){let i=n.dataset.fb;delete n.dataset.fb;let c=n.parentElement;if(!c)return;let[s,l,d,f]=wl(i);if(n.getAttribute("src")!==Oa(s)){c.style.cssText="--x:0;--y:0;--c:"+d+";--r:"+f,n.src=Oa(s);return}}n.tagName==="IMG"&&(n.hidden=!0,(a=n.parentElement)==null||a.classList.add("noImage"))},!0);const li={净:"shield 清除异常，短时减伤",昼:"hit 晨光照亮弱点并治疗全队",滞:"slow 延长目标剩余冷却",眠:"stun 昏睡并削减魔力",返:"heal 拽回濒危伙伴并施加屏障",环:"aoe 星环二次收拢",炉:"burn 热量回流为生命",烬:"burn 在落点留下两次延迟爆燃",泉:"heal 额外恢复魔力",潮:"slow 潮汐将敌人推出",翎:"chain 羽刃后跃并加速",律:"boost 缩短友军招式冷却",砦:"shield 附加稳固防御",震:"stun 击退并震晕",芽:"heal 持续生长回复",林:"slow 须根定身，治疗友军",默:"hit 封锁小技能和奥义",碎:"freeze 冰碎追加破势",镀:"shield 金属层反击下一次攻击",金:"break 熔解现有护盾",移:"dash 绕到背后并短暂闪避",井:"slow 引力向中心收束",颂:"heal 回响使全队增加魔力",列:"boost 提高攻势并恢复架势",钉:"break 穿刺标记提高要害率",偷:"drain 窃取魔力",猎:"dash 追击并撕开低血目标的防御",解:"heal 净化异常，恢复架势",挑:"shield 向周围敌人发出嘲讽",锁:"slow 束缚脚步，打断蓄力",蛊:"poison 附毒并降低治疗",导:"hit 电流向附近目标跳弧",拖:"hit 拉向施术者",影:"tele 留影撤步并重置普攻",抚:"heal 额外照顾生命最低者",援:"boost 鼓舞当前队员，恢复自身架势",契:"drain 汲血并压制治疗",镜:"shield 复制来袭者的一部分伤害",护:"shield 为低血队友提供代挡",渊:"drain 抹消护盾并转化为自身屏障",墓:"drain 以失去战力的同伴数强化死灵冲击",瘟:"poison 瘴气扩散至附近目标",怒:"stun 损失的生命转化为重击",魇:"slow 封印技能并消耗魔力",裂:"break 裂隙牵扯并在原地爆开",血:"drain 汲取鲜血治疗最虚弱的友军",械:"aoe 布置两枚错时炸弹",像:"hit 复写对方最近的攻击属性与倍率"},Is={圣:"heal",宴:"heal",奏:"heal",护:"shield",守:"shield",增:"boost",冻:"freeze",锁:"stun",震:"stun",梦:"slow",破:"break",连:"chain",吸:"drain",毒:"poison",退:"tele",穿:"dash",潮:"slow",夺:"drain",场:"aoe",爆:"burn",快:"dash",旋:"aoe",雨:"aoe",斩:"break"};function Ar(e){var n;return!!((n=bn[e])!=null&&n.echo)||e>=238&&e<=241||e>=95&&e<180&&!(e>=134&&e<=140||e===143)}function Hs(e){e.phase=2,e.mp=Ie(e.mpMax,e.mp+Ve(.24*e.mpMax)),e.guard=1.4,e.stun=e.ice=e.root=0;let n=e.form;n==="鬼化"&&(e.speed*=1.18,e.crit+=.18,e.guard=1),n==="龙化"&&(e.shield+=Ve(.16*e.hpMax),e.reach+=58),n==="魔王化"&&(e.shield+=Ve(.13*e.hpMax),e.leech=Xe(e.leech,.24)),n==="兽人化"&&(e.speed*=1.25,e.crit+=.16),e.id===95&&ti(e,e,.19*e.hpMax),e.id===96&&(e.regen=Xe(e.regen,.013)),e.id===98&&(e.leech=.35),e.id===100&&(e.guard=5),(function(a){if(We(a))return a.poise=100,a.guard=1.1,void oa("血战");if(Ge(a)){Hn(a,$t[a.id-64],"#ffc785",!0),Wa(a.n+" · "+wt[a.id-64]),a.poise=100,a.break=a.mute=0,a.charge=oe-4,a.id===69&&(a.regen=0,a.buff=5),a.id!==64&&a.id!==65&&si(a,a,.1*a.hpMax);for(let i of zn)We(i)&&et(i)&&(i.buff=3.5,i.poise=100);oa("深渊解放"),tt(a.n+" · 深渊解放，军令加速")}})(e),echoBattle.phase(e);let o=Os(e);e.kit.push(o),e.wind=e.plan=null,(Ge(e)||We(e))&&(e.plan=o,e.gcd=.45),gn("crest",e,Pn[o.el],1.65,{sig:300+["龙化","兽人化","魔王化"].indexOf(n),r:177,tag:o.tag}),Hn(e,n,"#ffe599",!0),tt(e.n+" · "+n+"，解锁「"+o.n+"」"),Wi(e,"shift"),Pa(!0)}function Os(e){if(e.echo&&e.boss)return echoBattle.phaseArt(e);if(Ge(e)||We(e))return(function(i){if(We(i)){let s=i.id-246,l="砦震蛊默返魇"[s],d=li[l].split(" ")[0];return vt({name:["黑铁壁垒","破阵重枪","腐蚀箭幕","缄默双刃","残火救援","沉梦挽歌"][s],tag:l,fx:d,element:i.el,type:"小技能",power:1.48,cast:.87,cd:12,range:440,aoe:!0,radius:140,mp:16,effect:li[l].split(" ")[1]},i)}let c=i.id===64?vt({name:"灭世黑剑·湮灭",type:"大招",tag:"渊",element:"夜",fx:"drain",power:3.96,mp:52,range:620,aoe:!0,radius:187,cast:1.85,cd:19},i):Qo(i);return c.ground=c.fx!=="dash",c.cd=15,c.desc=wt[i.id-64]+"。"+(c.desc||"抹消护盾"),c})(e);if(vs[e.id])return Qo(e);let[n,o,a]={鬼化:["鬼角·流星锤","冰","震"],魔王化:["王座·黯日坠临","夜","渊"],兽人化:["兽魂·破阵长啸","雷","震"],龙化:["龙焰·裂地长息","火","烬"]}[e.form]||[e.n+"·逆境",e.el,e.tag||"震"];return vt({name:n,type:"必杀",element:o,tag:a,fx:li[a].split(" ")[0],power:3.86,mp:st(Ve(.14*e.mpMax),20,90),range:635,aoe:!0,radius:215,cast:2.5,cd:23,effect:li[a].split(" ")[1]},e)}function Qr(){return 1-.78*st((oe-75)/65)}function si(e,n,o){o*=Qr();let a=Xe(0,Ie(Ve(o),Ve(.6*n.hpMax)-n.shield));return n.shield+=a,e.help+=.55*a,a}const ai=e=>Xn(kt(e).filter(et),n=>n.hp/n.hpMax);function Ur(e,n,o){if(e.immortal||e.ccImmune)return;let a=ya(n.y-e.y,n.x-e.x);e.x+=re(a)*o,e.y+=le(a)*o,Dt(e)}function Jl(e,n,o,a){if(!o.tag||!et(n)||n.ostrich)return;let i=o.tag,c=o.aid;if(c||!n.immortal){if(c){if("净解昼林".includes(i)&&(n.burn=n.stun=n.ice=n.slow=n.root=n.mute=n.sick=0,n.guard=2.3,n.poise=100),i==="泉"&&(n.mp=Ie(n.mpMax,n.mp+36)),i==="律")for(let s of n.kit)s.left>0&&(s.left=Xe(.15,s.left-1.8));return i==="颂"&&(n.mp=Ie(n.mpMax,n.mp+24)),i==="列"&&(n.buff=4.3,n.poise=100),i==="砦"&&(n.guard=4.4),i==="芽"&&(n.sprout=5),i!=="镀"&&i!=="镜"||(n.mirror=i==="镀"?.26:.45),i==="护"&&e!==n&&(n.cover=e,n.coverTime=4),void(i==="返"&&e!==n&&n.hp/n.hpMax<.58&&(Object.assign(n,{x:e.x-63*e.face,y:e.y}),Dt(n),si(e,n,e.at)))}if(!n.ccImmune){if(i==="滞")for(let s of n.kit)s.left>0&&(s.left=Ie(s.cd,s.left+1.6));"眠魇".includes(i)&&(n.mp=Xe(0,n.mp-25)),"锁林".includes(i)&&(n.root=1.8*(1-n.tenacity),i==="锁"&&n.wind&&Ra(n,"禁锢",1)),"默魇".includes(i)&&(n.mute=2.5),"蛊契".includes(i)&&(n.sick=4),"昼钉猎".includes(i)&&(n.exposed=i==="猎"?2:5),i==="碎"&&(n.break=2.6)}if("金渊".includes(i)&&(i==="渊"&&si(e,e,.65*n.shield),n.shield=n.leftOpening=0),"井裂".includes(i)&&Ur(n,a,Ie(xt(n,a),140)),"震潮".includes(i)&&Ur(n,e,-115),i==="拖"&&Ur(n,e,st(xt(n,e)-52,0,155)),i==="偷"){let s=Ie(24,n.mp);n.mp-=s,e.mp=Ie(e.mpMax,e.mp+s)}if(i==="炉"&&ti(e,e,.65*e.at),i==="血"&&ai(e)&&ti(e,ai(e),e.at),i==="导"||i==="瘟"){let s=Xn(Te(e).filter(l=>l!==n&&et(l)),l=>xt(l,n));s&&xt(s,n)<268&&(gn("trail",n,Pn[o.el],.33,{to:s}),Yo(e,s,{el:o.el,k:1,fx:i==="导"?"hit":"poison",power:.65}))}}}function Vl(e,n,o,a){let i=n.tag;if(i){if(i==="援"&&(function(c){c.buff=4,c.poise=100})(e),i==="挑"){e.threat=3.6,e.guard=2.3;for(let c of Te(e))et(c)&&!c.immortal&&!c.ccImmune&&xt(e,c)<430&&(c.taunt=e,c.lure=2.9,Hn(c,"受嘲讽","#ffad81"),e.help+=.25*e.at);Wi(e,"taunt")}if(i==="影"&&(e.kit[0].left=0,e.dodge=1.5),i==="移"&&(e.x=a.x+60*e.face,Dt(e),e.dodge=.5),i==="翎"&&(e.buff=2.4,e.x-=74*e.face,Dt(e)),"昼林抚".includes(i)){let c=i==="抚"?[ai(e)]:kt(e);for(let s of c)et(s)&&ti(e,s,e.at*(i==="抚"?.95:.45))}if("裂烬环械".includes(i))for(let c=0;c<(i==="裂"?1:2);c++){let s=.63+.61*c;ka.push({x:o.x+(i==="械"?c?86:-86:0),y:o.y,r:Ie(188,n.r*(1-.33*c)),a:e,d:s,delay:s,el:n.el,power:.6})}e.id===198&&(e.threat=3)}}const ol=["遭遇战","被包围","我方合围","敌军伏击","我方伏击","兵团战","魔物潮"],lr=["晴朗","大雨","雷暴","风雪","浓雾","烈日","强风","沙暴","极夜"],sr=["无额外修正","水与雷增强 22%，火减弱 22%","雷伤增强 35%，火伤减弱 15%","冰伤增强 25%，非冰单位减速 16%","远射偏差增大，伏击持续更久","火伤增强 25%，冰伤减弱 20%","风伤增强 25%，飞弹受侧风影响","远射偏差增大，岩伤增强 25%","暗伤增强 25%，光伤减弱 15%"];let La=0,Ca=0,Zr=1,Co=[],Ts=[],Ns=[],Hi=0,Pr="",Es=0,Dl=0,Ao={},Jn=0,$s=0,Wl=-5;function Kl(e){let n=Ma((e==null?void 0:e.weather)??(e==null?void 0:e.天气)??e,80);return Xe(0,[null,/雨|潮湿/,/雷|闪电/,/雪|寒潮|冰雹/,/雾|霾/,/热浪|烈日|酷热|高温/,/风|台风/,/沙|尘/,/夜|黑暗/].findIndex((o,a)=>a&&o.test(n)&&!(a===1&&/雷|闪电/.test(n))&&!(a===6&&/沙|尘/.test(n))))}function Ql(e,n){let o=e%26-3,a=Math.floor(e/26)-2,i=nn(o-9.5,1.23*(a-5));return!(!Va(e)||a<1||a>9||o<1||o>18)&&(La===1||La===2?n===(La===1)?i>=4.6&&i<=8.8:i<=3.6:La===3||La===4?n===(La===3)?o<=4||o>=14:o>=7&&o<=11:n?o>=11&&o<=17:o>=2&&o<=8)}function Kd(e,n,o=!1){var c;let a=n?zn:qn;if(ze&&typeof e=="number"&&(e={portraitId:e,level:Q.lv,name:(c=bn[e])==null?void 0:c.n}),e==null||typeof e=="number"&&!bn[e])return;let i=Ut(e,a.length,n);if(i.aux=!0,a.push(i),jn.push(i),!o){let s=ir((n?22:3)+26*(3+3*a.length%9),l=>Va(l)&&jn.every(d=>d===i||!et(d)||xt(d,we(l))>99));s==null&&(s=ir(110)),Object.assign(i,we(s)),i.cell=s,Hn(i,"援军","#ffdc90"),gn("halo",i,"#a7eaff",.8,{r:85}),i.alert=!0}return i}function Wi(e,n,o){if(!e||!et(e)||e===Q||oe<Hi&&n!=="weak"||Ar(e.id)&&!e.boss&&e.id!==106)return;let a=(o==null?void 0:o.n)||"你",i={shift:["到此为止了！","这副身躯，终于醒了。","再来！"],taunt:["往哪儿看？我在这！","有本事冲我来！","别碰我身后的人。"],call:["都听见了？围住他们！","侧翼，上！"],wave:["脚步声……还有一批！","先收拢，再迎击！"],flank:["绕过去，先断了"+a+"的咏唱。","我盯住"+a+"，正面交给你们！"],cover:[a+"，低头！","退一步，我来挡。",a+"，看着侧面！"],heal:["别乱跑，伤口又裂了。",a+"，撑着点。","我可没让你倒下。"],weak:["给我一点时间……","我这边快守不住了！"],ult:[e.voice||e.u+"，起！",e.voice||"准备好了吗？"],start:[e.voice||"看好两翼。",e.voice||"跟上，别落单。"]}[n];if(!i)return;let c=i[Math.floor(Math.random()*i.length)];n==="shift"&&(c={龙化:"让天空再低一些！",魔王化:"深渊，听我号令。",兽人化:"听见战鼓了吗？"}[e.form]||c),n==="heal"&&e.id===92&&(c=a+"，喝一口，别烫着！"),n==="cover"&&e.id===196&&(c=a+"，我和你约好了要一起回去。"),n==="call"&&e.id===95&&(c="堵住那条路！一个也别放跑！"),e.id===200&&n==="heal"&&(c="先告诉我，你碰过哪一种草？"),e.id===202&&n==="ult"&&(c="这个术式……以前见过。"),e.id===201&&n==="ult"&&(c="请别站在射线上。"),e.id===197&&n==="ult"&&(c="正好，这片空地归我了！"),c===e.lastSaid&&i.length>1&&(c=i[(i.indexOf(c)+1)%i.length]),n==="start"&&e.start&&(c=e.start),n==="weak"&&e.weak&&(c=e.weak),n==="start"&&e.id===219&&kt(e).some(s=>s.id===196)&&(c="雷姆，左边交给姐姐。你先把伤包好。"),n==="cover"&&e.id===227&&(c="画面右边那位！别动，冰墙这就到。"),n==="heal"&&e.id===226&&(c="这一幕，你得留下来和我一起谢幕。"),n==="start"&&e.id===220&&kt(e).some(s=>s.id===221)&&(c="胡蝶小姐，我闻到风里的藤花香了。"),n==="weak"&&e.id===196&&kt(e).some(s=>s.id===219)&&(c="姐姐，这次换雷姆来保护你。"),c!==e.lastSaid&&(Hi=oe+2.65,e.lastSaid=c,Pr=e.n+"　「"+c+"」",tt(Pr))}function oa(e){Ao[e]=(Ao[e]||0)+1}function Ul(e,n){if(!(e.step36||e.stun||e.powerLock||e.spent||e===Q&&!fn)&&(e.hp/e.hpMax<.24&&!e.cried&&(e.cried=!0,Wi(e,"weak")),!e.wind&&e.gcd<=0&&!e.plan)){if(!e.enemy&&!e.plan){const c=ai(e),s=e.kit.find(d=>d.fx==="shield"&&Ft(e,d));c&&c.hp<.42*c.hpMax&&s&&c.shield<.12*c.hpMax&&(e.plan=s);const l=je(e,{fx:"hit"});if(l!=null&&l.echo&&!e.plan&&(!c||c.hp>.58*c.hpMax)){const d=e.kit.find(f=>f.k&&!f.aid&&f.el===l.echo.weak&&Ft(e,f));d&&!e.kit.some(f=>f.k===2&&Ft(e,f))&&(e.plan=d)}}let o=e.kit.find(c=>c.asc);if(Ft(e,o))return void(e.plan=o);let a=ai(e),i=e.kit.find(c=>c.fx==="heal"&&Ft(e,c));if(i&&a&&a.hp/a.hpMax<.52&&(e.plan=i),!e.plan&&e.phase===2&&Ft(e,e.kit.slice(-1)[0])&&(e.plan=e.kit.slice(-1)[0]),!e.plan&&e.id===196&&a!==e&&(a==null?void 0:a.hp)/(a==null?void 0:a.hpMax)<.68&&Ft(e,e.kit[2])&&(e.plan=e.kit[2]),e.id===197){let c=e.kit.find(s=>s.k===2);Ft(e,c)&&(e.plan=c)}}}const Oi=[["驿道风标","道路加速，风标内另加 20% 移速","风"],["港湾潮眼","潮眼内强化水系伤害 30%","水"],["林心花圃","花圃每秒恢复 1.2% 生命","森"],["先祖战鼓","鼓阵内每秒额外获得 4 魔力","金"],["炉心裂隙","热流每秒损失 1.6% 生命，火系免疫","火"],["升空回廊","云环内缩短吟唱时间 24%","星"],["铁城壁垒","壁垒内受到伤害降低 18%","岩"],["深渊裂口","裂口内每秒流失 3 点魔力，夜系免疫","夜"],["迷宫谐振","法阵内每秒恢复 6 点魔力","雷"],["孢子沼泽","毒沼每秒损失 1.2% 生命，毒系免疫","毒"],["冻土风眼","风眼内降低移速 25%，冰系免疫","冰"],["石碑阵","碑阵内每秒恢复 8 点架势","光"]];function rd(e){let n=Ol[e];return n.m===4?4:n.m===9?9:n.m===5?10:{格兰托亚:0,黄金海湾:1,永歌森林:2,万兽王庭:3,赤铁王国:6,苍穹龙庭:5,瓦尔哈拉:6,极北与深渊:7,白垩遗迹:8}[n.group]??11}function Xr(e){var a;if(Jn===4||Jn===9)return!!((a=Ia[Ci(e)])!=null&&a.wet);let n=e.x-500,o=e.y-535;return nn(n,o)<156||nn(Me(n)-470,Me(o)-268)<86}function ll(e,n){if(e.sprout>0&&(e.hp=Ie(e.hpMax,e.hp+.017*e.hpMax*n*Qr())),e.spent&&(e.mp=0),!e.immortal&&Xr(e)&&(Jn===2&&(e.hp=Ie(e.hpMax,e.hp+.012*e.hpMax*n*Qr())),Jn===3&&(e.mp=Ie(e.mpMax,e.mp+4*n)),Jn===7&&e.el!=="夜"&&(e.mp=Xe(0,e.mp-3*n)),Jn!==8||e.spent||(e.mp=Ie(e.mpMax,e.mp+6*n)),Jn===11&&(e.poise=Ie(100,e.poise+8*n)),(Jn===4&&e.el!=="火"||Jn===9&&e.el!=="毒")&&!e.dotImmune&&(e.scorch=(e.scorch||0)+n,e.scorch>=1))){e.scorch--;let o=Ve(e.hpMax*(Jn===4?.016:.012));e.hp=Xe(1,e.hp-o),Hn(e,"地形 −"+o,"#ffac88")}}function Bs(e){let n=1-e.delay/e.d,o=dn(e.from.x,e.x,n),a=dn(e.from.y,e.y-19,n)-le(n*ln)*(e.el==="火"?42:13),i=Pn[e.el];if(e.pos&&!un){A.save(),A.translate(o,a),A.rotate(ya(e.y-e.from.y,e.x-e.from.x));let s=e.w.s.k===2?112:67;for(let l of[-1,1])for(let d=0;d<6;d++){let f=s*d/6;A.globalAlpha=.78-.105*d,Je([-f,8*l*re(.09*f+11*Jt),-f-12,9*l*re(.09*(f+12)+11*Jt)],i,4-.53*d)}A.globalAlpha=.68,ma(0,0,i,e.w.s.k===2?64:34,.6),A.restore()}A.save(),A.translate(o,a),A.rotate(ya(e.y-e.from.y,e.x-e.from.x));let c=e.w.s.k?1:.72;if(A.scale(c,c),e.a.w==="弓")Je([-40,0,8,0],qt,3),Je([15,0,0,-6,3,0,0,6],i,1,!0),Je([-28,0,-36,-6,-44,-6,-39,0,-44,6,-36,6],i,1,!0);else if(e.el==="雷")Je([-72,4,-52,-5,-25,7,-32,-3,0,0],i,7),Je([-72,4,-52,-5,-25,7,-32,-3,0,0],qt,2);else if(e.el==="冰"||e.el==="岩")Je([-43,0,-3,-10,18,0,-3,10],i,2,!0),Je([-41,0,0,-6,13,0],qt,1,!0);else{ma(0,0,i,38,.8);for(let s=0;s<6;s++)ft(9*-s,5*le(24*Jt+s),12-1.7*s,null,0,.82,i+(s>2?"86":"de"));if(ft(0,0,9,qt,2,1,e.el==="火"?"#ffe781":qt),e.el==="火")for(let s=1;s<=5;s++)Zt(-13*s,12*le(8*Jt+5*s),4,"#ffb337")}A.restore()}function Zl(e,n){let{sig:o,tag:a,r:i,color:c}=e,s=le(ln*n),l=1-n,d=4+o%5,f=2*ln/d,m="#fffce4",b="#230e42";if(A.save(),A.translate(e.x,e.y-24),A.scale(i/149,i/149),A.globalAlpha=st(2.15*s),A.lineCap="round",e.big&&(e.asc||o>=218&&o<=229)&&((function(w,k,T,X){let F=le(ln*k),N=1-k,E="#fff7d3",U="#ff4159",M="#6bdcff",te="#60ffde",J="#cf95ff",Ce="#190f38",ie=On,B=(L,R,ge=0)=>{for(let se=0;se<L;se++)A.save(),A.rotate(se*ie/L+ge),R(se),A.restore()},pe=(L,R,ge,se)=>{Je([L-12,R-12,L-4,R-ge,L+14,R-9,L,R+32],se,0,!0),Je([L-3,R-ge,L,R+25],E,2)},ue=(L,R,ge=147)=>{A.save(),A.rotate(L),Je([-ge,0,8,-10*F,ge,0,-6,18*F],R,0,!0),Je([-ge,0,ge,0],E,2),A.restore()},y=(L,R,ge,se)=>{A.save(),A.translate(L,R),A.scale(ge*(.6+.35*re(32*k+L)),ge);for(let me of[-1,1])ft(9*me,-6,9,E,1,1.13,se),ft(6*me,7,6,E,1,.91,se),Je([0,2,11*me,-10],Ce,1);A.restore()};if(A.save(),A.lineJoin="round",X)A.scale(.62+.47*F,.62+.47*F),ft(0,0,128,jt,3,1,"#15193299"),ft(0,0,139,E,1),B(12,L=>{Zt(0,126,L===w?16:6,E),Je([-3,95,0,116,3,95],T,0,!0)},k),B(3,()=>Je([-100,46,0,-112,100,46,-100,46],jt,1),.7*-k),B(6,()=>ft(0,52,54,T,2,.92),1.6*k);else if(w===218||w===227){if(w===227)for(let L=0;L<9;L++)pe(33*L-145,(.39*L+k)%1*240-110,89,M);B(8,L=>{let R=136*F;pe(0,2,R,L%2?M:"#a9afff");for(let ge of[-1,1])Je([0,.6*-R,23*ge*F,.82*-R],E,4)},.87*k),ft(0,0,113*F,E,2)}else if(w===219)for(let L=0;L<8;L++){let R=2*L+9*k,ge=99+29*le(5*k+L);ft(0,69-23*L,ge,L%2?E:te,6,.32,null,R,R+4.8),Zt(re(R)*ge,69-23*L+le(R)*ge*.32,8,E)}else if(w===220){for(let L=0;L<22;L++){let R=8*k-.14*L;ft(0,0,119,L>11?M:"#ff7431",32-L,.82,null,R,R+.21),Zt(130*re(R),100*le(R),14-.4*L,E)}ue(2*-k,U)}else if(w===221||w===225){for(let L=0;L<10;L++){let R=2.4*L+2*k,ge=(32+11*L)*F;y(ge*re(R),ge*le(R)-39*k,.8+.47*F,w===221?J:"#ff7f35")}if(w===225){A.translate(39*le(6*k),-21*F),ft(0,0,38,jt,2,1,E),Je([-34,14,-41,52,-13,35,1,49,25,32,34,12],E,0,!0);for(let L of[-1,1])ft(14*L,-7,4,null,0,1,U);ft(0,5,12,U,4,.64,null,0,ln)}else for(let L=0;L<4;L++)ue(.9*L+k,J,98*F)}else if(w===222){let L=155*Xe(0,1-2.4*k);for(let R of[-1,1]){let ge=R===1?U:"#51a1ff";ma(R*L,R*L*.4,ge,96,.94),ft(R*L,R*L*.4,39,E,3,1,ge)}k>.4&&(ma(0,0,"#ac28ff",218*F,.97),ft(0,0,72*F,E,4,1,"#bf61ff"),B(9,R=>Je([0,0,12,87,-8,77,3,165*F],R%2?E:J,4),k),ue(-.28,E,207*F))}else if(w===223)B(7,()=>{let L=-169*N;Je([-4,L,-10,L-49,10,L-49,4,L,0,L+35],Ce,0,!0),Je([-14,L-46,14,L-46],E,5),Zt(0,L+24,12,U)},.35),k>.48&&B(9,L=>pe(0,0,162*F,L%2?U:E),.7);else if(w===224||w===229){let L=w===229?U:J;if(ft(0,0,105*F,L,2,1,Ce+"d1"),w===224)ft(0,0,120*F,J,4,.45),ft(0,0,42*F,E,2),B(3,()=>ft(0,22,15,null,0,.95,L),6*k);else{ft(-7,-38,62*F,null,0,1,U);for(let R=-4;R<=4;R++)Je([31*R,-155,31*R-9,106],E+"55",1.5)}for(let R=0;R<6;R++)k>.06*R&&ue(.96*R-.4,L,166*F);k>.55&&ue(-.25,E,208)}else if(w===226){for(let L=-2;L<=2;L++){let R=62*L;Je([90*L,-201,R-34,55,R+36,55],L%2?"#62cdff57":"#efeac654",0,!0),ft(R,55,32,E,2,.24),ft(R,24-129*F+.54*Me(R),22,M,4,1,"#2474ef99"),Zt(R-7,18-129*F+.54*Me(R),9,E)}ft(0,55,147*F,E,3,.3)}else if(w===228){for(let L of[-1,1]){A.save(),A.scale(L,1);for(let R=0;R<5;R++){let ge=(169-14*R)*F;Je([0,29,ge,47*R-163,.63*ge,37*R-71,41,39],R%2?E:te,0,!0)}A.restore()}ue(-.84,te,196),ue(.84,te,196)}A.restore()})(o,n,c,e.asc),!e.asc))A.restore();else if(o>=299){for(let w=0;w<16;w++)A.rotate(On/16),Je([0,36,-9,109*n,0,190*n,10,99*n],w%2?c:m,1,!0);A.restore()}else{if(!(e.big&&o<=11||e.big&&o>=64&&o<=74)){A.save(),A.rotate((n-.5)*(o%2?2:-2)+o);for(let w=0;w<d;w++){A.rotate(f);let k=14+(o%3==0?136*l:127*n);"护砦镀净镜列挑".includes(a)?Je([-33,k,0,k+31,33,k,29,k-25,-29,k-25,-33,k],c,4):"林芽抚解律颂返泉".includes(a)?Je([0,36,21*s,k-19,0,k+20,-16*s,k-15],c,1,!0):"导钉械金震".includes(a)?Je([0,30,18,.7*k,-2,.63*k,0,k+29],c,5):"蛊瘟默魇井眠契偷".includes(a)?ft(0,k,18*s,c,3,1,b+"87"):Je([-12,k,0,k+52,9,k,0,k-52],c,1,!0),Zt(0,k,8*s,m)}A.restore()}if(e.big){let w=(k,T,X)=>{Je([k,T-X,k+8,T-48,k,T,k-8,T-48],c,1,!0),Je([k,T-X,k,T-4],m,2)};if(o===0){for(let k=-3;k<=3;k++){let T=18*Me(k);Je([30*k,-236,30*k+10,-14-T,30*k+24,-236],"#fff5a363",0,!0),Zt(30*k,-T-26,22*s,m)}ft(0,-80,77*s,m,4,.44)}else if(o===1){ft(0,-63,79,c,4,1,b+"ce"),ft(24,-85,58,null,0,1,m),ft(37,-97,55,null,0,1,b);for(let k=0;k<7;k++)Zt(123*le(4*k),23*k-104,9*s,c)}else if(o===2)for(let k=0;k<3;k++)A.rotate(On/3),ft(0,0,132*s,c,5,.44),Zt(126*s,0,17,m);else if(o===3||o===197){ma(0,-20,"#ff5100",190*s,.87),ft(0,0,161*n,"#ffdb77",13*l,.68);for(let k=0;k<10;k++)A.rotate(.628),Je([0,15,-17,64,0,188*s,9,71],"#ff9726",1,!0),Zt(0,103*s,15,m)}else if(o===4)for(let k=0;k<6;k++)ft(0,0,(n+k/6)%1*166,k%2?c:m,3,.54,null,k+5*n,k+3+5*n);else if(o===5||o===11)for(let k=-2;k<=2;k++){let T=[];for(let X=-150;X<=150;X+=5)T.push(X,30*le(.025*X+6*n+.28*k)+18*k);Je(T,k?c:m,3),o===11&&Zt(85*le(k+n),26*k,14,m)}else if(o===6||o===8)for(let k=-3;k<=3;k++){let T=35*k,X=40-17*Me(k);w(T,X,s*(o===6?123:190)-14*Me(k)),o===6&&Ct("#e69760",T-13,X-80*s,26,80*s)}else if(o===7)for(let k=0;k<9;k++)A.rotate(.698),Je([0,0,48,60,0,144*s,-38,61],k%2?c:"#dcffa8",1,!0),Zt(0,85*s,12,m);else if(o===9){A.rotate(2*n);for(let k=0;k<6;k++)A.rotate(ln/3),Je([0,-129,112,64,-112,64,0,-129],c,2),ft(0,-129,20,m,3)}else if(o===10||o===71)for(let k of[-1,1]){let T=98*k*l;ft(T,-25,120*s,c,6,.99,b+"cd"),ft(T,-25,99*s,m,2),Zt(T,-25,25,m)}else if(o===64||o===70){ft(0,-32,126*s,c,5,1,"#130923e8");for(let k=0;k<4;k++)ft(0,-32,(k/4+l)%1*125,c,3,.86);o===70&&(Je([-93,-32,0,-69,93,-32,0,5],m,1,!0),ft(0,-32,27,null,0,1,b))}else if(o===65||o===66||o===196)for(let k=-2;k<=2;k++)A.rotate(o===65?.11:.75),w(31*k,111,210*s),o===196&&ft(31*k,111,13,m,3);else if(o===67)for(let k=-2;k<=2;k++){let T=60*k,X=-156*s+30*Me(k);Ct(b,T-9,X,18,135*s),Ct(c,T-28,X+34,56,9),Zt(T,X,12,m)}else if(o===68||o===72)for(let k=0;k<24;k++){let T=2.4*k+4*n,X=140*(o===72?l:n);ft(X*re(T),X*le(T)*.74-30,17*s,c,2,1,c+"79")}else if(o===69)for(let k=0;k<9;k++)A.rotate(.698),Je([0,0,-16,71*n,11,95*n,-9,165*n],b,14),Je([0,0,-16,71*n,11,95*n,-9,165*n],c,5);else if(o===73)for(let k=-1;k<2;k++){let T=91*k;ft(T,-54,45,c,4),Je([T,0,T,-107,T,-54,T-53,-54,T+53,-54],m,3),Zt(T,-52,34*s,"#ffac49")}else if(o===74)for(let k=-1;k<=1;k++){let T=76*k;Je([T,30,T+35,-64,T,-168,T-35,-64,T,30],c,4),Zt(T,-62,24*s,m)}}A.restore()}}let Rs="",Qd="",Ti=!1;const Ir=new Set;function Xl(e){return typeof e=="number"?Number.isInteger(e)&&!!bn[e]:typeof e=="string"?!!e.trim():e&&typeof e=="object"&&bn[e.portraitId??e.unitId??e.编号??e.templateId]?!0:!(!e||typeof e!="object"||typeof Bn(e)!="string"||!Bn(e).trim()||typeof(e.name??e.n??e.姓名??e.名称??e.名字)!="string")}function bi(e){const n=e==null?void 0:e.encounter;return!!(n&&n.active===!0&&typeof n.id=="string"&&n.id.trim()&&n.id.length<=90&&!e.practice&&!n.practice&&!n.sparring&&!/切磋|模拟|演练|训练|回忆|假想/.test(n.mode||"")&&!n.settled&&!Cn(e.settledIds).includes(n.id)&&Cn(n.enemies).length>0&&n.enemies.length<=12&&n.enemies.every(Xl)&&Cn(n.allies).length<=5&&Cn(n.allies).every(Xl))}let fa=Fe("paper"),ca=Fe("dock"),ba=0;function Po(){var e;if(xa.remove(),Ga="",ze){Fa="",qi=null,hs(),nl=null,Ua(),(e=Yn==null?void 0:Yn.el)==null||e.remove(),Q=ze=xn=Ye=Rt=Yn=Si=sn=null,jn=[],Ns=[],qn=[],zn=[],Co=[],zi=[],ka=[],fn=Wt=!1,lt="idle",ei=[],oe=0,qo=Rs=jo="",on.getContext("2d").clearRect(0,0,on.width,on.height);for(let n of["team","vitals","skills","portrait","passives","msg","blue","red","state","timer","sceneNote","config","map","footer"])Tn(n,"");Xt.hidden||(ut?dr():na(ba))}}function Yr(e){if(ns=e,e===void 0&&!Ke)return;let n=(function(c){let s={...c},l=s.hero??s.player??s.玩家??s.主角??{},d=s.kit??s.技能组??{},f=s.encounter??s.遭遇??{};function m(b){if(typeof b!="object"||!b)return b;let w={...b},k=b.stats??b.五维??b.属性??b.六维??{};for(let[T,X]of["str","agi","int","per","luk","cha"].entries()){let F=["力量","敏捷","智力","感知","幸运","魅力"][T];w[X]??(w[X]=w[X.toUpperCase()]??w[F]??k[X]??k[X.toUpperCase()]??k[F])}for(let T of["hp","mp","sp","maxHp","maxMp"])w[T]??(w[T]=b[T.toUpperCase()]??b[T.replace("Hp","HP").replace("Mp","MP")]);w.atk??(w.atk=b.攻击),w.def??(w.def=b.防御);for(let[T,X]of Object.entries({模组:"module",经验:"exp",升级经验:"nextExp",形态:"form",姓名:"name",名字:"name",等级:"level",职业:"job",武器:"weapon",生命:"hp",魔力:"mp",精力:"sp",生命上限:"maxHp",魔力上限:"maxMp",技能:"skills",被动:"passives",赐福:"gifts"}))w[X]==null&&w[T]!=null&&(w[X]=w[T]);for(let T of["hp","mp","sp"]){let X=w[T],F=T==="hp"?"maxHp":T==="mp"?"maxMp":"",N=typeof X=="string"&&X.match(/^\s*(\d+(?:\.\d+)?)\s*[/／]\s*(\d+)\s*$/);(N||X&&typeof X=="object")&&(w[T]=N?+N[1]:X.current??X.now??X.当前,F&&(w[F]??(w[F]=N?+N[2]:X.max??X.上限)))}return w}return l=m({...l,stats:l.stats??l.五维??l.属性??l.六维??s.stats??s.五维??s.属性}),s.journal={...s.journal||s.手札||{}},s.hero=vl({...l,race:fs(l,s.journal),gender:ui(s)||(/无相|史莱姆/.test(l.gender)?l.gender:"")},s.journal),s.journal.同伴=Cn(s.journal.同伴).map(b=>b&&typeof b=="object"&&!b.veiled&&!b.伪装?vl(m(b),{}):b),s.kit={...d,skills:Cn(d.skills).length?d.skills:d.技能??l.skills??s.skills??s.技能??d.skills,passives:[d.passives,d.被动,s.passives,s.被动].flatMap(Br),gifts:[d.gifts,d.赐福,s.gifts,s.赐福,s.blessings].flatMap(Br)},s.encounter={...f,weather:f.weather??f.天气,mode:f.mode??f.战斗形式??f.类型??f.阵型,waves:Cn(f.waves??f.波次).map(b=>Cn((b==null?void 0:b.enemies)||b).map(m)),troops:Cn(f.troops??f.我方兵团).map(m),enemyTroops:Cn(f.enemyTroops??f.敌方兵团).map(m),enemies:Cn(f.enemies??f.敌人).map(m),allies:Cn(f.allies??f.队友??[]).map(m),place:f.place??f.地点,active:f.active??f.进行中,id:f.id??f.编号},s})(e&&typeof e=="object"?e:{}),o=JSON.stringify(n);if(o===In)return;ps.set(n.journal,ms(n.journal)),In=o;const a=Ke,i=bi(n)?n.encounter.id:"";if(Xa!==i&&(Fe("act37").value="",Xa=i,vi=""),a&&dl(a)!==dl(n)&&(vi=""),["画面","文字"].includes(n.battleMode)){let c=n.battleMode==="画面",s=Qi!==null&&Qi!==c;Qi=eo=c,xi&&c===Qn?(xi=!1,vi="",es()):(!xi||s)&&(Qn=c,xi=!1)}Ke=n,v(n),Za.sync(n),Er(n),wi()}function Io(e){return Qn?(z(),Ga="",ha.hidden=!0,Xt.hidden=!1,ca.hidden=!0,Ua(),Fe("tide").classList.toggle("idle",!ze),!ze||e?ut?(Fe("mods").hidden=!0,void(fa.hidden=!0)):void na(ba):(fa.hidden=!0,qs(),Pa(!0),void Xs())):ao()}function dr(){Sr.journal(Ke),Ua(),ut?(Xt.hidden=!0,ca.hidden=!1,fa.hidden=!0):na(ba)}function sl(){ut&&Fo(),ze?_r():na(ba)}function _r(){ze&&Fi("遭遇情报",`<div class="vhead"><b>${Ze(Ht())}</b>${ol[La]}　·　${lr[Ca]}　${sr[Ca]}</div>${Gn("fort","战场工事 · 筑墙与破城")}<h3>${Oi[Jn][0]}</h3><p>${Oi[Jn][1]}</p><h3>已接敌</h3><p>${zn.filter(et).map(e=>Ze(e.n)).join("、")||"无"}</p>`+Gn("bonds","小队连携")+" "+Gn("all","全员状态")+" "+(ut?"":Gn("book","冒险手札"))+(Yi()?Gn("escape","撤退"):"")+" "+Gn("mesh",el?"隐藏格线":"显示格线")+" "+Gn("zone",tr?"隐藏范围":"显示范围")+" "+Gn("cancel","返回战场",!0))}function fr(){Fi("骑士手册","<h3>全自动观战</h3><p>开战后队员会自行选招、绕行、闪步和支援。追镜跟随当前交锋，跟拍锁定主控。手动缩放可固定倍率。红色预警是首领危险区域。点星辉条查看调律、折咏、月守和追刃。</p><h3>奥义演出</h3><p>自动时优先使用右侧立绘栏。窄屏或选用两侧时，我方在左，敌方在右。演出期间仍可操作。</p>"+Gn("flank",wo?"位置 · 战场两侧":"位置 · 自动",wo)+" "+Gn("reduce",un?"恢复演出":"简化演出",!0)+"<h3>正文遭遇</h3><p>战局只跟随会话，地点、天象、出战者和援军均由正文决定。开战前可拖动队员换位。布阵、交战或暂停时可按 R 或点撤退。点地面移动，点敌人锁定，点队员指定支援。红圈为敌方落点。数字键施放技能，空格开战或暂停。默认全自动。点「全自动」切换手动，点「撤退」确认后脱离，本场不计经验。</p><h3>闪步与破势</h3><p>右下角闪步或按 D，向安全侧移，冷却 4.5 秒。先点地可引导方向。会中止普通施法，受控、脱力及奥义施放中不可用。起步 0.26 秒内避开直接命中可回 8 MP，接下来 2.4 秒内首次命中的直接攻击增伤 25%。全场爆裂、定风、反伤和持续伤害不能用闪步抵消。敌方血条下是架势，击破后可乘隙追击。点左下角目标可查看等级差。按 I 可打开背包，期间战场停表。</p><h3>工事与弹道</h3><p>按 B 或点工事，可选筑墙或攻城震波。点地图选位置。法术弹道会被城墙或沿途敌人拦截。队友会按性格侧移、找掩体或替后排挡下弹道。地面法阵可越墙。</p><h3>神性解放</h3><p>十二位本尊在消耗 80 魔力后可解放一次。神域持续 8 秒，祝福持有者不能代行。试炼需击退其他敌人并存活至第 30 秒。</p><p>点击「写入聊天」后在输入框发送战果，由下一轮正文按编号结算。</p>")}tn("config",_r),tn("entry",()=>{}),tn("seal",()=>na(0)),tn("mods",()=>ut?Do():na(ba));const Ki=Fe("switch37"),Ni=Fe("draft37"),Ho="tide37.mode";let Qn=!0,eo=!0,xi=!1,Oo=!1,Qi=null,Xa="",cr=!1,vi="",Yl=Promise.resolve(),_l=!1;function dl(e){var n,o,a;return JSON.stringify([e==null?void 0:e.encounter,e==null?void 0:e.hero,(n=e==null?void 0:e.kit)==null?void 0:n.skills,(o=e==null?void 0:e.kit)==null?void 0:o.gifts,(a=e==null?void 0:e.kit)==null?void 0:a.passives])}function wi(){Nd();const e=bi(Ke),n=!!qa(),o=Qn?"画面开":"画面关",a=Fe("toggle37");a.setAttribute("aria-checked",Qn),a.innerHTML="<i></i>"+o,a.title=Qn?"关闭画面，转文字":"开启战斗画面",Tn("pref37",Qn?"画面战斗":"文字战斗"),$e.classList.toggle("story37",!Qn),Qn?e?($e.hidden=!1,$e.textContent=n?"战果 · 写入聊天":Za.pending()?"返回战场":"遭遇战"):$e.hidden=!0:($e.hidden=!e,$e.textContent=n?"待确认战果":"文字续战"),Fe("a15fight").hidden=$e.hidden||!!Ga||!ut,Tn("a15fight",$e.textContent),Ki.hidden?Xt.hidden&&ha.hidden&&(ca.hidden=!1):(ca.hidden=!0,no())}function es(){let e={on:Qn,pending:xi};Yl=Yl.then(async()=>{var n;try{if(ut){if(!((n=ut.storage)!=null&&n.set)||await ut.storage.set(Ho,e)===!1)throw 0}else throw 0}catch{_l=!0,Ki.hidden||Tn("state37","设置暂存于本页。请写入聊天并发送。")}})}function di(e,n=!0){Oo=Oo||n,Qn=e,xi=e!==eo||!!vi,n&&es(),e||Xt.hidden||(Xt.hidden=!0,Ua()),e&&Ke&&bi(Ke)&&!ze&&!qa()&&(In="",Yr(ns||Ke)),wi()}function pr(e){return String(e??"").replace(/[\r\n【】]/g," ").slice(0,56)}function fl(e,n){let o=e.init37;if(!o)return"";let a=n==="hp"?Math.ceil(e.hp):Math.floor(e.mp),i=a-o[n],c=n==="hp"?"生命":"魔力";return o[n+"OK"]?" "+n.toUpperCase()+" "+a:i<0?" "+c+"净减"+-i:""}function ts(e){var n;return((n=e.init37)!=null&&n.hide?"未识明者":pr(e.n))+(e.fled?" 已撤离":e.hp<=0?" 倒下":fl(e,"hp")+fl(e,"mp"))+(e.revived?" 已回溯":"")+(e.spent?" 脱力":"")+(e.released?" 已解放":"")+(e.wind?" 正在施法":"")}function to(){let e="【战斗方式】"+(Qn?"画面":"文字");if(qa()&&Ti)return e;if(qa())return $i+`
`+e;if(!Qn&&bi(Ke)){let n=Ke.encounter;e+=`
【文字接续 · `+n.id+"】",ze&&ze.encounter.id===n.id&&lt==="fight"&&(e+=`
已交锋 `+oe.toFixed(1)+` 秒。当前战场快照，仅作续接，勿当成基础上限。
我方 `+qn.map(ts).join("，")+`
敌方 `+zn.map(ts).join("，"),Ta.length&&!jn.some(a=>{var i;return(i=a.init37)==null?void 0:i.hide})&&(e+=`
近况 `+Ta.slice(-3).map(pr).join("。"))),Za.pending()&&(e+=`
`+Za.snapshot());const o=Fe("act37").value.trim();e+=o?`
本轮行动　`+o:`
仅切换方式。保留伤势与消耗，等我决定下一步。`}return e}function no(){let e=!!qa(),n=bi(Ke),o=Ke==null?void 0:Ke.encounter;Fe("board37").setAttribute("aria-pressed",Qn),Fe("story37").setAttribute("aria-pressed",!Qn),Tn("hint37",e?Ti?"战果已写入，请先核对原稿。此处仅写入切换指令。":"有待确认战果。下方包含战果与方式，请核对后发送。":Qn?"有真实交锋时，点「遭遇战」进入。收起画面会暂停本场。":"画面已关闭。可在聊天中直接描述行动，由正文推进。切换不计撤退或胜负。"),Fe("act37").hidden=Qn||!n||e,Tn("now37",n?[e?"战果待确认":ze&&lt==="fight"?"交锋暂停":"当前遭遇",pr(o.place),pr(o.id)].filter(Boolean).join(" · "):"当前没有交战");let a=to();Ni.value!==a&&(Ni.value=a,Ni.scrollTop=0),Ni.rows=Math.min(8,a.split(`
`).length+1);let i=vi===a;Tn("state37",cr?"正在写入…":i?"已写入，请核对聊天框后发送。":xi?"已预选。请写入并发送，通知正文。":_l?"本页生效，离开前请发送设置。":"只写入草稿，由你发送。"),Fe("post37").disabled=cr||i,Tn("post37",i?"已写入":e&&!Ti?"写入战果":"写入聊天"),Fe("go37").hidden=!Qn||!bi(Ke)&&!e,Tn("go37",e?"查看战果":lt==="fight"?"返回战场":"进入战斗")}function To(){Ki.hidden=!0,ca.hidden=!Xt.hidden||!ha.hidden}function ao(e=!1){z(),Ga="",Ua(),ha.hidden=!0,Xt.hidden=!0,ca.hidden=!0,Ki.hidden=!1,e?di(!Qn):no(),Ki.scrollTop=0}async function cl(e){if(cr)return;let n,o=to();if(e||vi!==o){cr=!0,no();try{let a=await Promise.race([e?navigator.clipboard.writeText(o):ut.insertInput(o),new Promise((i,c)=>n=setTimeout(c,4400))]);if(a===!1||(a==null?void 0:a.success)===!1)throw 0;e||(vi=o,qa()&&o.startsWith($i)&&(Ti=!0)),o===to()||Ti&&qa()&&o.startsWith($i)?e?Tn("state37","文字已复制，请粘贴到聊天框。"):(!Qn&&Fe("act37").value&&(Fe("act37").value=""),To()):Tn("state37","局势已变，请核对旧稿。")}catch{o===to()&&(Ni.focus(),Ni.select(),Tn("state37","未确认写入，请检查输入框。可手动复制上方文字。"))}finally{clearTimeout(n),cr=!1,Fe("post37").disabled=vi===to(),Tn("post37",Fe("post37").disabled?"已写入":qa()&&!Ti?"写入战果":"写入聊天")}}}tn("toggle37",()=>ao(!0)),tn("pref37",()=>ao()),tn("toText37",()=>ao(!0)),tn("story37",()=>di(!1)),tn("board37",()=>di(!0)),tn("out37",To),tn("go37",()=>{To(),$e.click()}),tn("copy37",()=>cl(!0)),tn("post37",()=>cl(!1)),document.addEventListener("keydown",e=>{e.key!=="Escape"||Ki.hidden||(e.preventDefault(),To())}),Fe("act37").oninput=no;let ns=null,io=matchMedia("(prefers-reduced-motion: reduce)").matches,ro="",as="";const ha=Fe("atlas15"),ta=Fe("a15page"),No=Fe("a15toast"),is=["人物","背包","战技","同伴","札记","地图","搜获"];let rs,Eo="",os=!1,pl=!1;function ii(e){clearTimeout(rs),No.textContent=e,No.hidden=!1,rs=setTimeout(()=>No.hidden=!0,2700)}function mr(){var e;if(Bt.parentElement===Fe("tide")&&Ua(),kr)z();else{if(Ga&&((e=ze==null?void 0:ze.encounter)==null?void 0:e.id)===Ga)return Ga="",void Io(!1);Ga="",ha.hidden=!0,ca.hidden=!Xt.hidden,No.hidden=!0,Fe("seal").focus({preventScroll:!0})}}const oo=new Map;ta.addEventListener("click",e=>{var a;const n=e.target.closest("[data-step]");if(!n||n.disabled)return;const o=n.closest("[data-book]");(a=oo.get(o.dataset.book))==null||a.change(n.dataset.step,+n.dataset.row,o)});let Ei=0;const ml=e=>String(ul.slice(0,e).filter(Boolean).length).padStart(2,"0");function Ui(e){const n=e.portraitId??e.立绘编号??e.头像编号;if(/^\d+$/.test(String(n??"").trim())&&bn[+n]&&+n!=43)return+n;let o=Bn(e).replace(/\s+/g,"");if(o==="慧慧"&&(o="惠惠"),o==="奔奔"&&(o="阿奔"),!o)return-1;const a=Object.keys(bn).filter(i=>+i!=43&&bn[i]&&[bn[i].n,bn[i].name].some(c=>c&&c.replace(/\s+/g,"")===o));return a.length===1?+a[0]:-1}function hl(e){const n=Za.plate94(e.id,za);if(n)return'<span class="pf83" aria-hidden="true">'+n+"</span>";let o="";if(e.id>=0){const[a,i,c,s]=gi(e.id);Oa(a)&&i>=0&&i<c*s&&(o='<span class="cell83" style="--c:'+c+";--r:"+s+";--x:"+i%c+";--y:"+Math.floor(i/c)+'"><img loading="eager" alt="" referrerpolicy="no-referrer" src="'+Ze(Oa(a))+'"></span>')}return'<span class="pf83" aria-hidden="true"><i>'+Ze(Array.from(e.name)[0])+"</i>"+o+"</span>"}function lo(e){const n=e.parentElement;if(!(n!=null&&n.classList.contains("cell83"))||!e.naturalWidth||!e.naturalHeight)return;const o=e.naturalWidth*Number(n.style.getPropertyValue("--r"))/(e.naturalHeight*Number(n.style.getPropertyValue("--c")));if(!Number.isFinite(o)||!(o>0))return;const a=Math.max(1,o)*100,i=Math.max(1,1/o)*100;Object.assign(n.style,{width:a+"%",height:i+"%",left:(100-a)*.5+"%",top:(100-i)*.16+"%"}),n.classList.add("ready83"),e.style.visibility="visible"}Fe("tide").addEventListener("load",e=>lo(e.target),!0);function so(e,n,o,a,i,c){if(!e.length)return c("同行席位空着。与旅途中结识的人约好同行后，就能在这里查看近况。");const s=e.map(F=>{const N=!!(F.veiled||F.伪装||F.hidden),E=F.present===!1||F.在场===!1||!!F.离队;return{name:String(F.公开称呼||F.alias||!N&&Bn(F)||"同行者"),mask:N,away:E,id:N?-1:Ui(F),e:N?F:vl(typeof F=="string"?{name:F}:F,{})}});s[Ei]||(Ei=0);let l=s[Ei],{name:d,mask:f,away:m,e:b}=l,w=s.length>1?'<div class="roster83" role="group" aria-label="切换同伴">'+s.map((F,N)=>'<button type="button" data-buddy="'+N+'" aria-pressed="'+(N===Ei)+'">'+hl(F)+"<span>"+Ze(F.name)+"</span></button>").join("")+"</div>":"";const k=F=>F!=null&&typeof F!="object"&&String(F).trim()!==""&&F!=="未知"&&F!=="待记录",T=f?"":[b.种族||b.race,b.job||b.职业,b.称号].filter(k).filter((F,N,E)=>E.indexOf(F)===N).map(Ze).join(" · "),X=m?"暂离":f?"同行中":b.关系||"同行中";if(w+='<section class="unit83"><div class="lead83">'+(l.id>=0&&Oa(gi(l.id)[0])?'<button aria-label="放大或还原同伴肖像" aria-pressed="false" class="zoom83" data-zoom83>'+hl(l)+'<em aria-hidden="true">⤢</em></button>':hl(l))+'<div class="who83"><small>'+Ze(X)+"</small><div><strong>"+Ze(d)+"</strong>"+(!f&&k(b.level)?"<b>Lv. "+Ze(b.level)+"</b>":"")+"</div>"+(T?"<span>"+T+"</span>":"")+"</div></div>",!f){let F="",N="";for(let[E,U,M,te]of[["hp","maxHp","生命","#69d5b5"],["mp","maxMp","魔力","#76b5fc"],["exp","nextExp","经验","#ddbe81"]]){let J=E==="exp"&&+b.level>=99;(k(b[E])||J)&&(F+=n(M,b[E],b[U],te,J))}for(let[E,U]of[["好感","#e99ab2"],["信任","#79cee2"]]){if(!k(b[E]))continue;let M=String(b[E]).trim().match(/^\d+(?:\.\d+)?/);M&&(N+=n(E,Math.min(100,+M[0]),100,U))}F&&(w+='<div class="vitals83">'+F+"</div>"),N&&(w+='<div class="bond83">'+N+"</div>")}if(w+="</section>",!f&&!m){const F=b.心声||b.内心OS||b.内心os;typeof F=="string"&&F.trim()&&!/^(无|暂无|未知)$|\$\{/.test(F.trim())&&(w+='<details class="mind83" open><summary>内心 OS</summary><div>'+Ze(F.trim()).replace(/&lt;br *\/?&gt;|\n/gi,"<br>")+"</div></details>")}if(w+=o(b,"神态 小动作"),!f){const F=o(b,"默契 能力 羁绊 性格 状态 契约 体感 发型 发型特征 衣甲鞋袜 随身细节");F&&(w+=a("旅伴档案",F));const N=!m&&o(b,"暗地情绪 私房钱与珍藏");N&&(w+=a("私页 · 仅自己可见",N))}return w+(m?"":i("搭句话","我想和"+d+"说两句话，问问眼下有什么打算。"))}const ul=["","旅人属性与状态","","","","","行囊与储物袋","战技与元素咏唱","赐福、被动与代价","委托与行程","行旅地图","同行小队与羁绊"];Mn("skindex",ul.map((e,n)=>e?'<button type="button" data-sky="'+(n+1)+'">'+ml(n+1)+"　"+e+"</button>":"").join("")),tn("skdir",()=>{Fe("skindex").hidden=!Fe("skindex").hidden}),tn("skindex",e=>{const n=+e.target.dataset.sky;if(!n)return;na([0,0,0,4,1,1,1,2,2,4,5,3][n-1]);let o=Fe("f"+n);o&&(o.open=!0,ta.scrollTop+=o.getBoundingClientRect().top-ta.getBoundingClientRect().top-6)});const $o="头部 颈部 躯干 腿部 足部 背部 主手 副手 手部 饰品".split(" ");let Aa=-1,hr=null,fo=!1,gl="",bl=!1;const yi=e=>e!=null&&String(e).trim()!=="";function Zi(e,n){let o=e.race||e.种族血脉||e.种族||n.种族血脉||n.种族||"";return typeof o=="object"&&(o=o.名称||o.name||o.种族||o.血脉||""),String(o).split(/[：:（(]/)[0].trim().slice(0,24)}function ls(e,n){const o=String(e.gender||e.性别||"").trim(),a=/^(女|女性|女主|女主角|女旅人|female|f)$/i.test(o),i=Zi(e,n);if(!a&&!/^(男|男性|男主|男主角|男旅人|male|m)$/i.test(o))return/史莱姆|slime/i.test(i+o)?104:"neutral";let c=[[/龙鳞亚人/,63,61],[/暗夜精灵|夜精灵|暗精灵|黑暗精灵|黑精灵/,46,41],[/精灵|elf/i,46,42],[/矮人|侏儒|dwarf/i,38,35],[/绒耳|猫|豹|虎/,30,52],[/狐/,211,50],[/翼人|羽族|鸟人|风羽|哈比/,51,212],[/兽族|兽人|狼人|犬耳|狼族|狮族|兔耳|亚人|\borc\b/i,48,47],[/汐鳞|人鱼|鱼人|海族|鲛人/,29,20],[/坚甲|龟族/,36,39],[/幼龙|龙族幼体|龙裔|龙人|亚龙|蜥蜴/,63,61],[/龙|dragon/i,60,59],[/血族|吸血|vampire/i,72,98],[/亡灵|不死|骷髅|幽灵/,67,114],[/幻妖|无面/,71,66],[/魔族|恶魔|魔人|魅魔|深渊|demon/i,65,70],[/妖精|皮克西|fairy/i,155,44],[/半身|霍比特/,15,31],[/史莱姆|slime/i,148,131],[/哥布林|地精|goblin/i,73,209],[/智慧魔物|魔物/,128,121]].find(s=>s[0].test(i));return c?c[a?2:1]:a?"female":"main"}function xl(e){if(!Number.isInteger(+e)||e<1||e>=99)return null;if(e<20)return 100+250*(e-1);if(e>=80)return 1e7+(e-80)*1e6;const[n,o]=[[5e3,3e4],[5e4,25e4],[5e5,3e6]][Math.floor(e/20)-1];return Math.round((n+(o-n)*(e%20)/19)/100)*100}function vl(e,n){const o={...e},a={level:["lv","等级","当前等级","Level","LV"],exp:["经验","当前经验","经验值","xp","EXP"],nextExp:["升级经验","所需经验","经验上限","下级经验","maxExp","expMax","next_exp","XPMax"],hp:["生命","HP","生命值"],mp:["MP","魔力","魔力值"],maxHp:["maxHP","hpMax","生命上限","最大生命"],maxMp:["maxMP","mpMax","魔力上限","最大魔力"],sp:["精力","体力","stamina"]},i=[e,e.stats,e.状态,n.状态栏,n.角色,n].filter(Boolean);for(let[c,s]of Object.entries(a)){const d=i.flatMap(k=>[c,...s].map(T=>k[T])).filter(k=>k!=null&&k!==""&&typeof k!="boolean")[0];if(d==null)continue;const f=typeof d=="object",m=String(d).replace(/[,，](?=\d{3}\b)/g,"").match(/-?\d+/g);let b=f?d.current??d.当前??d.now??d.value:m==null?void 0:m[0],w=f?d.max??d.上限??d.next:/[/／]/.test(d)?m==null?void 0:m[1]:null;if(b!=null&&Number.isFinite(+b)&&b>=0?o[c]=+b:o[c]=null,w>0&&isFinite(+w)){const k={exp:"nextExp",hp:"maxHp",mp:"maxMp"}[c];k&&!o[k]&&(o[k]=+w)}}return o.race=Zi(o,n),o.level>=99?o.nextExp=null:(!(o.nextExp>0)||o.level>1&&o.nextExp===100)&&(o.nextExp=xl(o.level)),o}function ss(e,n){return yi(e.portraitId)&&+e.portraitId!=43&&bn[+e.portraitId]&&+e.portraitId<246?+e.portraitId:ls(e,n)}function wl(e){return e==="main"?["main",0,3,2]:typeof e=="string"?[e,0,1,1]:gi(e)}function yl(e,n){const o=ss(e,n),[a,i,c,s]=wl(o),l=i%c,d=Math.floor(i/c),f=ui({hero:e})==="女"?"female":ui({hero:e})==="男"?"main":"neutral";return'<span class="artbox face82" data-face="'+o+'" data-cell="'+a+"-"+i+'" style="--x:'+l+";--y:"+d+";--c:"+c+";--r:"+s+'"><img alt="" referrerpolicy="no-referrer" data-fb="'+f+'" src="'+Oa(a)+'"><i>'+$l.face({id:43,w:/弓|箭/.test(e.weapon||e.job)?"弓":/法|术|杖|师/.test(e.weapon||e.job)?"杖":/盾/.test(e.weapon)?"盾":/刃/.test(e.weapon)?"刃":"剑",echoRace:Zi(e,n)})+"</i></span>"}function co(){return Ke!=null&&Ke.hero?Ke:ze||{}}function po(e){if(e.echo||e.echoLook!=null)return $l.face(e);const n=co();return e===Q&&n.hero?yl(n.hero,n.journal||{}):Fl(e.id)}function mo(e){if(e!==Q)return"";let n=co(),o=n.journal||{},a=n.hero||{};return Ze(Zi(a,o))}function ds(e){if(!ze||ze.practice||e!==Q)return"";let n=co().hero||ze.hero,o=+e.lv>=99,a=n.nextExp||xl(e.lv),i=n.exp;return'<div class="stat xp82"><b>经验</b>'+Kn(o?1:a&&i!=null?st(i/a):0,"#dfbb77")+"<span>"+(o?"已满级":Ze(i??"—")+" / "+Ze(a||"—"))+"</span></div>"}function ri(e,n,o=!1){const a=ui({hero:e}),i=!yi(e.portraitId)||+e.portraitId==43,c=e.level,s=+c>=99,l=e.nextExp||xl(c),f=[Zi(e,n),e.job||n.表面身份,n.阶位].filter((N,E,U)=>N&&U.indexOf(N)===E);function m(N,E,U,M,te=!1,J=!1){const Ce=s&&N==="经验",ie=yi(E)&&!isNaN(parseFloat(E)),B=ie?parseFloat(E):0,pe=Ce?100:ie&&U>0?Math.min(100,100*st(B/U)):0,ue=Ce?"已满级":(ie?B:"—")+(te?ie?"%":"":" / "+(J?"≈":"")+(U??"—"));return'<div class="skmeter" style="--tone:'+M+'"><div><b>'+N+"</b><span>"+Ze(ue)+'</span></div><div class="skrail" role="meter" aria-label="'+N+'" aria-valuetext="'+Ze(ue)+'" '+(Ce||ie&&U>0?'aria-valuenow="'+Math.round(pe)+'"':"")+'><i style="width:'+pe+'%"></i></div></div>'}let b=e.maxHp??(c&&e.str!=null?100+c*25+e.str*12:null),w=e.maxMp??(c&&e.int!=null&&e.per!=null?50+c*15+e.int*10+e.per*5:null);const k=yi(c),T=o?"建档预览 · 初值试算":e.maxHp==null&&b!=null||e.maxMp==null&&w!=null?"≈ 按人族基准估算":"",X=i&&a,F=X?jl(e,n,!0):'<button type="button" id="model7" aria-label="放大或还原肖像"></button>';return'<div class="skhero bars4 hero82'+(X?"":" faceOnly82")+'"><div class="id82"><strong>'+Ze(e.name||"旅人")+"</strong><span>Lv. "+Ze(k?c:"—")+"</span>"+(n.潜能点!=null?"<small>潜能 "+Ze(n.潜能点)+"</small>":"")+'</div><div class="vista7">'+F.replace("</button>",yl(e,n)+'<em aria-hidden="true">⤢</em></button>')+(X?'<button type="button" id="swap82">战斗肖像</button>':"")+'</div><div class="ink7"><div class="bio82">'+Ze(f.join(" · ")||"身份待登记")+"</div>"+m("生命",e.hp,b,"#74c7a4",!1,e.maxHp==null&&b!=null)+m("魔力",e.mp,w,"#75b7e9",!1,e.maxMp==null&&w!=null)+m("经验",e.exp,l,"#dcb875")+'<div class="rem82">'+(s?"凡尘极意":e.exp!=null&&l>0?"距升级还需 "+Math.max(0,l-e.exp)+" 经验":k?"本级经验待登记":"等级待登记")+'</div><div class="inj7">'+Ze(n.伤势)+'</div></div><div class="travel7">'+m("精力",e.sp,100,"#88c7a8",!0)+m("饱腹",n.饱腹度,100,"#dda574",!0)+m("水分",n.水分,100,"#7fc5d6",!0)+"</div>"+(T?'<div class="note82">'+T+"</div>":"")+"</div>"}let ho=!1;function kl(e){const n=e.closest(".hero82"),o=n==null?void 0:n.querySelector("#swap82");if(!n)return;function a(){n.classList.toggle("faceMode82",!!o&&(ho||Hr.bad)),n.classList.toggle("sheetOff82",!!Hr.bad),o&&(o.textContent=ho?"职业全身":"战斗肖像",o.setAttribute("aria-pressed",String(ho))),e.setAttribute("aria-label",Ba?"还原立绘":"放大立绘")}o&&(o.onclick=()=>{ho=!ho,a()}),a()}function uo(e){const n=String(e||"").split(/[，,。；;、]/)[0];return/雨停|雨后|雪停|雪后|放晴|将|预报|可能|无雨|无雪/.test(n)?"":/雪/.test(n)?"雪":/雨/.test(n)?"雨":""}let Xi=null;function fs(e,n){const o=Zi(e,{}),a=Zi({},n),i=e.name||"";let c=o||a;return Xi&&i===Xi.key&&o&&a&&o!==a&&o===Xi.a&&(c=a!==Xi.b?a:Xi.race),Xi={a:o,b:a,key:i,race:c},c}const Hr=new Image;Hr.referrerPolicy="no-referrer",Hr.onerror=()=>{Hr.bad=!0;let e=Fe("model7");e&&kl(e)};let Bo=!1;function od(e){var l,d,f,m;const n=e.hero||{},o=e.journal||{},a=[n.name,n.gender,n.job,n.weapon,n.element,n.race,n.level>1?n.level:null,n.hp,n.str,n.exp>0?n.exp:null,o.地点,o.当前环境,o.表面身份,o.种族血脉,o.潜能点,(l=o.地理)==null?void 0:l.区域,(d=e.outing)==null?void 0:d.id].some(yi)||((f=e.encounter)==null?void 0:f.active);a&&(fo=!0,hr=null);const i=!a&&!!hr,c=!a&&!i;ca.toggleAttribute("data-wait",c),ca.toggleAttribute("data-preview",i),ha.toggleAttribute("data-preview",i),c&&(ha.hidden=!0,ca.hidden=!1);const s=[o.地点,o.当前环境,(m=o.地理)==null?void 0:m.地貌].filter(Boolean).join(" ");ha.dataset.zone=i||!s?"":/洞|矿|地底|地下|深渊|岩窟|隧道/.test(s)?"mine":/公会|酒馆|旅店|驿站|商会|会馆|客栈/.test(s)?"inn":/林|树海|山|峡谷|森|崖/.test(s)?"wood":""}async function Ro(){var e;if(!(fo||bl||document.hidden||!((e=ut==null?void 0:ut.storage)!=null&&e.get))){bl=!0;try{const n=await Promise.race([ut.storage.get("origin.choices.8"),new Promise((a,i)=>setTimeout(()=>i(Error("slow")),4100))]);if(fo)return;const o=JSON.stringify(n||null);if(o===gl)return;gl=o,hr=(n==null?void 0:n.v)===8&&n.chosen&&n.hero&&n.journal?n:null,Er(Ke||{})}catch{}finally{bl=!1}}}function cs(e,n,o){const a=ui({hero:e});if(!a)return"";const i=String((o==null?void 0:o[6])||e.weapon||""),c=l=>/弓|弩|猎人|猎手|游侠|斥候|刺客|盗贼|猎户/.test(l)?1:/杖|法书|魔典|法器|术士|法师|魔法|巫|祭司|牧师|修女|咒|魔导/.test(l)?2:/剑|斧|刀|枪|盾|骑士|戟|槌|锤|长矛/.test(l)?0:null,s=c(i)??c(e.job||n.表面身份)??0;return'<button type="button" id="model7" aria-pressed="false" aria-label="切换'+["近战","游猎","施法"][s]+'立绘大小"><span class="actor8" style="--pos:'+50*s+"% "+(a==="女"?"0%;--trim:8%":"100%;--trim:1%")+'"></span></button>'}function ld(){const{hero:e,journal:n}=hr;Mn("a15addr","<b>建档预览</b><span>随选择更新</span>"),Mn("a15nav",""),ha.dataset.weather="";let o=[["姓名",e.name],["性别",e.gender],["等级",e.level],["职业",e.job],["属性",e.element],["力量",e.str],["敏捷",e.agi],["智力",e.int],["感知",e.per],...Object.entries(n)].filter(([,a])=>yi(a));ta.innerHTML=ri({...e,level:e.level||1,exp:0},n,!0)+o.filter(([a])=>!["姓名","等级","职业","种族血脉","阶位","潜能点"].includes(a)).map(([a,i])=>'<div class="line15"><span>'+Ze(a)+"</span><em>"+Ze(i)+"</em></div>").join("")+'<p class="alight">首轮正文登记后，手札将显示实际状态。</p>',ur()}function sd(e){var m,b;const n=e.outing||{},o=w=>'<p class="alight">'+w+"</p>";if(!n.id||!n.place||n.place!==((m=e.journal)==null?void 0:m.地点))return o("还没有搜获记录。到「札记」选择「勘察四周」可寻找线索。");if((b=e.encounter)!=null&&b.active)return o("交战中，暂时无法收取。");if(n.vendor)return o("正在与"+Ze(n.vendor)+"交易。请在正文商铺内确认报价。");const a=w=>Array.isArray(n[w])?n[w].filter(k=>k&&k.id&&Number.isInteger(+k.slots)&&+k.slots>=1&&+k.slots<=8):[],i=w=>(w==="bag"?8:2)-a(w).reduce((k,T)=>k+ +T.slots,0),c=i("bag"),s=i("ward"),l=(w,k,T="")=>'<button type="button" data-ask="'+Ze(("【行旅 "+n.id+"."+n.rev+"】 "+w+" "+T).trim())+'">'+k+"</button>";function d(w,k,T){const X=k==="bag",F=k==="ward",N=+w.slots;let E=(!X&&c>=N?l(F?"移出":"收取",F?"移出":"装包",w.id):"")+(!F&&s>=N&&w.grade!=="咒"?l("封存","护匣",w.id):"")+(X||F?l("放回","放回",w.id):"");return'<article class="ore8 '+(k==="finds"&&T<Math.min(3,+n.reveal)?"new8":"")+'" data-grade="'+Ze(w.grade)+'" data-n="'+N+'" style="--delay:'+T*680+'ms"><i class="rqArt" data-art="'+Ze(w.name+" "+w.kind)+'"></i><div><b>'+Ze(w.name)+" × "+Ze(w.count)+"</b><small>"+Ze((X?"行囊":F?"护匣":w.grade||"")+" · "+N+" 格")+"</small></div><p>"+Ze(w.desc)+"</p><footer>"+(E||"<small>可用空间不足</small>")+"</footer></article>"}const f=w=>'<div class="tray8">'+a(w).map((k,T)=>d(k,w,T)).join("")+"</div>";return'<div class="hunt8"><div class="count8">行囊 '+(8-c)+"/8　护匣 "+(2-s)+"/2　警戒 "+Ze(n.risk)+"</div><h3>"+Ze(n.source||n.place)+"</h3>"+(n.risk>=70?o("警戒偏高，继续搜索可能引来巡逻。"):"")+(n.receipt?o(Ze(n.receipt)):"")+(n.emptyScan?o("本次未发现可收取的物资。"):"")+(a("finds").length?(n.reveal>0?'<label><input class="skip8" type="checkbox"> 全部揭晓</label>':"")+f("finds"):o("没有待收取的物资。"))+Or(n,e,l)+(c!==8||s!==2?"<h3>已装物资</h3>"+f("bag")+f("ward"):"")+"<footer>"+l("侦察","侦察")+(n.exit?l("撤出","撤往"+Ze(n.exit)):"")+"</footer>"+o("撤出后物资才进入背包。失利只保留护匣里的新物资。")+"</div>"}function dd(e,n,o,a,i){var N,E,U;const c=e.journal||{},s=e.commission||{},l=(N=e.encounter)==null?void 0:N.active,d=(U=(E=e.outing)==null?void 0:E.deal)==null?void 0:U.id,f=new Set,m=(...M)=>M.filter(te=>te&&!f.has(te)&&f.add(te)).join(""),b=(M,te)=>te?a(M,te):"",w=(M,te)=>te!==""&&te!=null?n(M,te):"",k=(l?"":i("勘察四周","我先观察四周的地形、掩体、路口和可搜查之处，不碰物品。")+i("寻找商人","我想打听附近有没有正在营业的工坊或能用物资换购补给的行商。")+i("公会告示","我想看看附近公会张贴的讨伐委托，先打听委托内容，不接单。"))+'<button class="afill" type="button" id="codex84">查看图鉴　›</button>';let T="";if(s.id&&s.state!=="已谢绝"){const M=Ce=>i(Ce,"【讨伐 "+s.id+"."+s.rev+"】 "+Ce);let te=l?"交战结束后再办理委托。":d?"先完成当前交涉。":s.state==="可接取"?M("接取")+(s.asked?"":M("打听"))+M("谢绝"):s.state==="可交付"&&s.returnTo&&s.returnTo===c.地点?M("交付"):"";const J=Cn(s.reward).filter(Boolean).map(Ce=>Ce.name+" × "+Ce.count).join("、");T='<article class="quest84"><small>'+Ze([s.guild,s.rank,s.state].filter(Boolean).join(" · "))+"</small><strong>"+Ze(s.title||"讨伐委托")+"</strong>"+w("任务区域",s.zone)+w("目标",[s.target,+s.goal>0?(s.current??0)+" / "+s.goal:""].filter(Boolean).join("　"))+w("报酬",J)+w("线索",s.hint)+w("交付地",s.returnTo)+te+"</article>"}const X=m(!T||!s.title||c.当前委托!==s.title?o("当前委托"):"",o("进度"),c.近期目标===c.当前委托||c.近期目标===s.title?"":o("近期目标"),o("眼下动作 悬赏")),F=Cn(c.周围人物).map(M=>{if(!M)return"";if(typeof M=="string")return n("过客",M);const te=M.veiled||M.伪装||M.hidden;let Ce=(te?[M.可见举止]:[M.职业,M.等级!=null?"Lv. "+String(M.等级).replace(/^lv\.?\s*/i,""):"",M.态度,M.简况||M.可见举止]).filter(Boolean).join(" · "),ie=M.公开称呼||M.alias||!te&&Bn(M);return!ie&&!Ce?"":n(ie||"过客",Ce||"在附近")}).filter((M,te,J)=>J.indexOf(M)===te).join("");return'<div class="quick84">'+k+"</div>"+X+T+b("附近人物",F)+b("沿途见闻",o("市井传闻 环境动静 魔力潮汐 目击者"))+b("公会与声望",o("公会铭牌 完成委托 公会声望")+["格兰托亚王国","瓦尔哈拉铁血帝国","黄金海湾自由联邦"].map((M,te)=>w(M,c[M]??c[["格兰托亚","瓦尔哈拉","黄金海湾"][te]])).join("")+o("异族王庭 阿克夏议会 异族与议会"))+b("旅程设定",w("世界难度",e.difficulty||c.生存法则)+w("叙事文风",e.narrativeStyle||c.叙事文风)+o("开场设定")+(e.difficulty&&c.生存法则!==e.difficulty?o("生存法则"):""))}function fd(e,n){const o=["圣辉白金币","太阳天平金币","月桂纯银币","麦穗红铜币"].map((a,i)=>yi(e[a])?"<div><small>"+["白金","金币","银币","铜币"][i]+"</small><b>"+Ze(e[a])+"</b></div>":"").join("");return(o?'<div class="coins84">'+o+"</div>":"")+n("存折与筹码",e.存折与筹码)}function Or(e,n,o){var s;const a=Cn((s=n.kit)==null?void 0:s.items),i=n.journal||{},c=Cn(e.nodes).filter(l=>l&&l.id&&l.name).map(l=>{const d=!l.need||[i.主手,i.副手].some(m=>((m==null?void 0:m.name)||m)===l.need)||a.some(m=>(m==null?void 0:m.name)===l.need&&+m.count>0);let f=l.done?"已查明":l.blocked?"暂不可达":(d?o("搜查",{宝箱:"开箱",残骸:"剥取",矿脉:"挖矿",巢穴:"探巢"}[l.kind]||"搜查",l.id):"缺少"+Ze(l.need))+(l.need&&l.kind==="宝箱"&&l.force===!0?o("强开","强开 +25",l.id):"");return'<div class="node84"><div><b>'+Ze(l.name)+"</b><small>"+(l.done?"":Ze([l.hint,l.need?"需"+l.need:"",l.noise!=null?"警戒 +"+l.noise:""].filter(Boolean).join(" · ")))+"</small></div><div>"+f+"</div></div>"}).join("");return c?"<h3>周围线索</h3>"+c:""}let Fo=()=>!1,ql=null,ps=new WeakMap,go=new Map;function ms(e){const n=St=>typeof St=="string"?St.trim():"";let o=e.地理;if(typeof o=="string")try{o=JSON.parse(o)}catch{o=null}o=o||{};const a=n(e.地点),i=n(e.当前环境),c=n(o.区域||o.region),s=n(o.当前层||o.layer||o.层)||"地表",l=St=>St.split(/\s*[·•＞>／/｜|→]\s*/).filter(Boolean).pop()||"",d=ql,f=l(a),m=!!d&&d.base!==a,b=!!d&&d.stage!==s,w=n(e.眼下动作),k=b&&d.implicit&&(s===d.here||s===d.local||d.room&&s==="室内"||d.deep&&s==="地下"),T=d&&i===d.env&&(m||b&&!k||d.staleEnv),X=T?"":i,F=l(X.split(/[，,。；;！!：:\n]/)[0]).replace(/^(?:此时|目前|当前|这里是|正身处|身处|位于|已进入|正在|在|已抵达|走进了?|你已抵达|你走进了?|你已进入|你正站在|你身处)+/,"").trim(),N=/大厅|大堂|分部内|分部里|公会内|公会里|分会内|馆内|店内|酒馆|客栈|旅店|旅馆|房间|卧房|卧室|客房|厨房|寝室|书房|图书馆|教堂|殿堂|神殿|室内|屋内|室$|屋里|柜台|前台|吧台|接待处|接待台|委托板|公告板|任务板|商铺|商店|铁匠铺|药铺|工坊|餐厅|礼堂|议事厅|走廊|长廊|内厅|仓库|马厩内|马棚内/,E=/门口|门外|室外|屋外|门前|外面|院子|院内|庭院|前广场|外侧|外墙|屋顶|街头|路口|街上|外$|门旁|屋旁|马厩旁|马棚旁|马场旁/,U=/地窖|矿井|矿洞|地牢|洞穴|隧道|地下室|地下层|洞窟/,M=/大厅|大堂|分部|马棚|马厩|门前|门外|门口|门内|大门|城门|桥头|营地|街道|广场|河岸|柜台|酒馆|公会|墙边|墙下|林地|码头|荒野|小巷|市场|山道|溪边|坡道|渡口|密林|森林|废墟|小路|庭院|祠堂|花园/,J=F.length>0&&F.length<36&&!/准备|打算|将要|尚未|还未|未进|想去|前往|提到|远处|回忆|梦见|谈到|看见|通往|望向|门后是|听说|据说|经过|路过|望着|远眺|看向|据传|通向|前方|对面|去往|传来|响起|飘出|探头|看到|望去|方向|走向|尚在|还在路上|隔壁|远方|接近|离开|未来|明天|计划|传闻|目标|望见|可以|「|“/.test(F)&&(N.test(F)||M.test(F)||U.test(F)||E.test(F)),Ce=!f||f===c||/(镇|城|村|郡|县|盆地|地区|平原|大陆|王国|城区|地带|街区|国境|领地|境内|周边|区域|港区|山区|岛)$/.test(f),ie=l((w.match(/^(?:你|我|玩家|旅人)?(?:现已|已经|刚刚|刚|已)?(?:抵达|进入|走进|踏入|来到|身处|站在|到达|置身于)(?:了)?([^，。；、,！!？?]{1,28})(?:[，。；,！!]|$)/)||[])[1]||""),B=!!(ie&&!/准备|打算|明天|计划|想去|还没|之前|以后|的话|通往|再去|要去|前往|传闻|听说|梦|可能|假如|如果|“|「/.test(w)&&(N.test(ie)||M.test(ie)||E.test(ie)||U.test(ie))&&(d?d.arrival!==w&&!m&&d.env===i&&!b:Ce&&!J)),pe=!!(d!=null&&d.acted&&!m&&!b&&d.env===i&&!B),ue=/(公会|分部|协会|分会|行会|商会|旅店|旅馆|驿站|会馆|客栈|酒馆)$/.test(f)&&/大厅|大堂|房间|客房|柜台|接待处|委托板|门外|门口/.test(F),y=!B&&!pe&&J&&(Ce||ue||!m&&(d==null?void 0:d.base)===a&&d.env!==i&&d.local!==F&&(N.test(F)||E.test(F)||U.test(F))||!m&&(d==null?void 0:d.fromEnv)&&d.env===i),L=!!(Ce&&!m&&(d!=null&&d.fromEnv)&&!J&&d.stage===s&&d.area===c);let R=B?ie:pe?d.local:y?F:L?d.local:f||c||"附近";const ge=b&&!k&&!m&&!y&&(!J||T);k&&!m&&i===d.env&&(R=d.local),(ge||!m&&!b&&(d!=null&&d.layerOnly)&&i===d.env&&!B&&!pe)&&(R=/^(地表|地面|室外|地上|露天|默认)$/.test(s)&&Ce&&f||s),y&&Ce&&f&&R.startsWith(f)&&R.length>f.length+1&&(R=R.slice(f.length).replace(/^的/,""));const se=St=>!E.test(St)&&!U.test(St)&&N.test(St);let me=se(R)||/(冒险者公会|冒险者分部|冒险者协会)$/.test(R),I=U.test(R)&&!E.test(R)&&!/入口|洞口|出口/.test(R);const de=/^(地表|地面|室外|地上|露天|默认)$/.test(s),O=E.test(R)||/街道|街巷|林地|河岸|广场|荒野|城门|集市|马棚边|山道|森林|小巷|密林|沙漠|道路/.test(R),j=se(s)||/公会|分部|行会|会馆|客房|楼上|层内/.test(s)&&!E.test(s),ve=U.test(s)||/^地下/.test(s);!O&&!me&&!I&&!de&&(me=j,I=ve&&!me),!y&&!B&&!pe&&Ce&&R===f&&(me||I)&&s!==f&&(R=s),!O&&!me&&!I&&!/驿站|森林|河岸|雪原|街|港|牧场|马棚|马厩/.test(R)&&(me=/^(公会|酒馆|旅店|室内)$/.test(o.场景),I=o.场景==="地下");const Ae=!!(de&&(me||I)||O&&!me&&!I&&(j||ve)||me&&ve||I&&j),H=Ae?me?"室内":I?"地下":"地表":s,P=JSON.stringify([a,R,c,H,o.场景]),K=go.get(P),Qe=d&&d.key!==P,ot=JSON.stringify(o),Be=JSON.stringify(o.位置??o.position??o.坐标??o.当前位置??o.玩家位置),g=!!(d&&c&&c===d.area&&d.geo===ot&&(d.oldArea||m&&c===d.base&&!a.startsWith(c))&&(K==null?void 0:K.geo)!==ot),G=!!(d&&ot===d.geo&&(d.oldShape||Qe&&(d.room!==me||d.deep!==I||g))&&(K==null?void 0:K.geo)!==ot),qe=!!(d&&d.pos===Be&&(Qe||d.oldPos)&&d.stage===s&&(K==null?void 0:K.pos)!==Be),mt=JSON.stringify([e.附近地标,e.可行路线]),nt=!!(d&&mt===d.refs&&(Qe||d.oldRefs)&&(K==null?void 0:K.refs)!==mt);return go.set(P,{geo:G?K==null?void 0:K.geo:ot,refs:nt?K==null?void 0:K.refs:mt,pos:qe?K==null?void 0:K.pos:Be}),go.size>12&&go.delete(go.keys().next().value),ql={base:a,env:i,area:c,stage:s,local:R,arrival:w,acted:B||pe,layerOnly:ge||!!(d!=null&&d.layerOnly&&!m&&!b&&i===d.env&&!B&&!pe),staleEnv:T,fromEnv:y||L,key:P,room:me,deep:I,implicit:Ae,here:H,geo:ot,oldShape:G,refs:mt,oldRefs:nt,oldPos:qe,oldArea:g,pos:Be},{...ql,env:B||pe?"":X,view:!B&&!pe&&J?F:"",g:o}}function bo(){var k,T,X,F;let e="",n,o=!1;const a=N=>N&&typeof N=="object"&&!Array.isArray(N),i=N=>{for(let E=0;E<4;E++){if(typeof N=="string")try{N=JSON.parse(N)}catch{return}if(!a(N))return;if(["hero","player","主角","玩家","journal","手札","kit","encounter","outing","commission","battleMode","settledIds"].some(U=>U in N))return N;N=N.state??N.variables??N.detail??N.data}},c=N=>N&&("hero"in N||"player"in N||"主角"in N)&&("journal"in N||"手札"in N)&&("kit"in N||"encounter"in N),s=(N,E)=>{var M,te;if(!N||c(E))return E;const U={...N,...E};for(let J of["hero","journal","kit","encounter","outing","commission"])a(N[J])&&a(E[J])&&(U[J]={...N[J],...E[J]});return a((M=E.journal)==null?void 0:M.地理)&&a((te=N.journal)==null?void 0:te.地理)&&(U.journal.地理={...N.journal.地理,...E.journal.地理}),U},l=N=>{try{const E=i((window.huohu||ut).state),U=E?JSON.stringify(E):"",M=i(N),te=!!E&&U!==e;if(!M&&!te)return!1;let J=te?s(n,E):n;if(M&&(!te||JSON.stringify(M)!==U)&&(J=s(J,M)),!J)return!1;J=JSON.parse(JSON.stringify(J));const Ce=In;return Yr(J),n=J,e=U,Ce!==In}catch(E){return console.error(E),!1}},d=()=>l();Fo=d,d();try{(F=(T=(k=ut.stateReady)==null?void 0:k.then)==null?void 0:(X=T.call(k,N=>{!d()&&!o&&i(N)&&l(N)})).catch)==null||F.call(X,()=>{})}catch{}let f=!1,m=ut;function b(){if(window.huohu!==m&&window.huohu&&typeof window.huohu.subscribeState=="function"&&(m=window.huohu,f=!1),!f&&typeof m.subscribeState=="function"){const N=m;try{f=!0,N.subscribeState(E=>{m===N&&(o=!0,l(E))})}catch{f=!1}}}b();const w=setInterval(()=>{if(!ca.isConnected){clearInterval(w);return}document.hidden||(b(),(m!==ut||!f||ca.hasAttribute("data-wait")||!ha.hidden&&ba===5)&&d())},1450);document.addEventListener("visibilitychange",()=>{document.hidden||d()}),window.addEventListener("focus",d),Fe("seal").addEventListener("click",d,!0),Fe("a15nav").addEventListener("click",d,!0)}let Tr={};function Nr(e){const n=Fe("geo");if(!n)return;const o=H=>{if(typeof H=="string"&&/^[{[]/.test(H.trim()))try{return JSON.parse(H)}catch{}return H},a=H=>String(H??"").trim(),i=(H,...P)=>P.map(K=>H==null?void 0:H[K]).find(yi),c=e.journal||{},s=ps.get(c)||ms(c),l=s.oldArea?{}:s.g,d=e.outing||{},f=s.local,m=a(l.区域||l.region||c.地点||f||"附近"),b=a(l.地貌||l.terrain||s.env),w=s.here,k=H=>a((H==null?void 0:H.层)||(H==null?void 0:H.楼层)||(H==null?void 0:H.layer)||"地表"),T=s.implicit&&[...["地标","面","线"].flatMap(H=>Array.isArray(l[H])?l[H]:[])].some(H=>k(H)===w),X=s.implicit&&!T,F=H=>s.room&&/马厩|马场|马棚|干草堆|草垛|麦田|露天|镇外|林地|河岸|城外|旧商道|田埂/.test(H)&&!/马棚|马厩/.test(f);function N(H){let P=o(H);return!P||(typeof P=="object"&&!Array.isArray(P)&&(P=[P.x??P.X??P.横??P.横坐标??P[0],P.y??P.Y??P.纵??P.纵坐标??P[1]]),typeof P=="string"&&(P=P.match(/-?\d+(?:\.\d+)?/g)),!Array.isArray(P)||P.length!==2)?null:(P=P.map(K=>typeof K=="number"?K:typeof K=="string"&&K.trim()?Number(K.replace(/[%％]/g,"")):NaN),P.every(K=>K>=0&&K<=100)?[Math.round(65+8.3*P[0]),Math.round(67+5.68*P[1])]:null)}const E=H=>N(i(H,"位置","坐标","点位","pos","position","coord","中心","中心点")??H);function U(H){let P=o(H);return typeof P=="string"&&(P=P.match(/-?\d+(?:\.\d+)?/g)),P&&!Array.isArray(P)&&typeof P=="object"&&(P=Object.values(P)),Array.isArray(P)?(P.length&&P.every(K=>typeof K=="number"||typeof K=="string"&&/^\d+(\.\d+)?$/.test(K.trim()))&&(P=P.flatMap((K,Qe)=>Qe%2?[]:[P.slice(Qe,Qe+2)])),P.map(E).filter(Boolean)):[]}const M=(H,P=!1)=>(H=o(H),H?Array.isArray(H)?H.filter(Boolean):typeof H=="string"?P?H.split(/[、；;\n]/).filter(Boolean):[H]:typeof H!="object"?[]:H.名||H.name||H.名称||H.边界||H.路径||H.位置||H.类||H.type?[H]:Object.entries(H).map(([K,Qe])=>typeof Qe=="object"&&!Array.isArray(Qe)?{名:K,...Qe}:{名:K,位置:Qe}):[]),te=H=>a(i(H,"名","名称","name","地点","标题","label")||(typeof H=="string"?H:"")),J=!d.vendor&&d.id&&c.地点&&d.place===c.地点?M(d.nodes):[],Ce=[],ie=/["'](?:层|layer|楼层)["']\s*:/.test(JSON.stringify(l));function B(H,P,K="",Qe=!1){for(let ot of M(H,Qe)){const Be=te(ot)||a(ot.类||ot.type||K||["地标","路径","地形"][P]),g=ot.层||ot.楼层||ot.layer?k(ot):Qe||!s.implicit&&!ie?w:"地表";if(F(Be)&&g===w||!Qe&&s.oldShape&&g===w&&!s.implicit||!Be||/^(?:area|poi|marker|line|region|node|zone|road|loc)[_-][a-z0-9_-]+$/i.test(Be)||/^(无|暂无|未知|未探明|无记录|无可见地标|未发现|无可行路线|—|null)$/.test(Be))continue;const G=P===2?U(i(ot,"边界","轮廓","多边形","范围","坐标","顶点","points","vertices","polygon","path","boundary","点")):P===1?U(i(ot,"路径","坐标","点","节点","途经","points","path","coords")||[ot.起点,ot.终点]):[],qe=g===w&&J.find(ra=>ot.线索ID?ra.id===ot.线索ID:ra.name===Be);let mt=a(qe!=null&&qe.done?"已查明":qe!=null&&qe.blocked?"暂不可达":ot.状态||ot.status);const St=a(i(ot,"类","类型","type","类别","kind")||K)+Be,mn=/堵|封锁|断绝|禁行|塌方|封闭|不可达/.test(mt)?4:/巢|魔物|足迹|踪迹|怪物|猎物|兽|爪印|生物/.test(St)?1:/矿脉|草药|药草|采集|素材|宝箱|蘑菇|果|残骸|资源|药圃|钓点/.test(St)?2:/营地|驻地|据点|帐篷|篝火|补给|驿站|宿营/.test(St)?3:/危险|陷阱|毒|熔岩|落石|封锁|悬崖/.test(St)?4:5,yn=P>0&&G.length>P,Rn=E(ot)||(yn?[0,1].map(ra=>Math.round(G.reduce((En,la)=>En+la[ra],0)/G.length)):null),ea=[g,Be].join("|"),Ln=Ce.find(ra=>ra.key===ea||qe&&ra.node===qe),ia={title:Be.slice(0,80),key:ea,tag:St,cat:mn,layer:g,kind:P,p:Rn,loc:Rn,pts:G,ready:yn,status:mt,node:qe,note:[mt,ot.通往?"通往 "+a(ot.通往):"",a(ot.说明||ot.desc)].filter(Boolean).join(" · ")};Ln?((!Ln.p&&Rn||!Ln.ready&&yn)&&Object.assign(Ln,ia),!Ln.status&&mt&&(Ln.status=mt),!Ln.note&&ia.note&&(Ln.note=ia.note)):Ce.push(ia)}}B(l.面||l.区域面||l.areas||l.polygons,2),B(l.线||l.路线||l.lines||l.paths,1),B(l.地标||l.标记||l.点||l.markers||l.pois,0),s.oldRefs||(B(c.附近地标,0,"地标",!0),B(c.可行路线,1,"通路",!0)),B(J.map(H=>({...H,类:H.kind||"采集"})),0,"采集",!0);const pe=X||s.oldPos?null:N(l.位置||l.坐标||l.position||l.当前位置||l.玩家位置),ue=[...new Set([w,...Ce.map(H=>H.layer)])],y=JSON.stringify([m,s.key,pe,l.场景]);Tr.key!==y&&(Tr={key:y,layer:w,zoom:1,cat:0,track:""});const L=Tr;ue.includes(L.layer)||(L.layer=w);const R=["全部","生物","采集","营地","危险","通路"],ge=["","#b96d56","#59956a","#598da6","#b84f3e","#a6824f"];let se=[],me=[],I,de,O;function j(){const H=w===L.layer,P=H?f:L.layer,K=P+" "+L.layer,Qe=H&&a(l.场景),ot={草原:"plain",公会:"guild",旅店:"inn",酒馆:"inn",室内:"room",地下:"cave",聚落:"town",林地:"wood",水岸:"shore",雪原:"snow",荒漠:"sand",马厩:"stable"}[Qe],Be=/门外|街道|门前|街口|门口|广场/.test(P)?"town":H&&s.deep||/地窖|地牢|矿井|地下|洞穴|矿洞|洞窟|地底|隧道/.test(K)?"cave":/酒馆|旅店|客栈|吧台|酒楼/.test(K)?"inn":/公会|冒险者分部|冒险者协会|委托板|接待柜台/.test(K)?"guild":L.layer==="室内"&&["guild","inn"].includes(ot)?ot:H&&s.room||/室内|屋内|大厅|房间|商铺|柜台|客房|走廊/.test(K)?"room":/马棚|马厩|牧场/.test(K)?"stable":/雪|冻土|冰原/.test(K)?"snow":/荒漠|沙漠|沙丘|戈壁/.test(K)?"sand":/渡口|港|河岸|海岸|码头|湖边|河畔/.test(K)?"shore":/林|树海/.test(K)?"wood":typeof ot=="string"&&P===c.地点?ot:/镇|城|街|村|驿站|市场/.test(K)?"town":typeof ot=="string"?ot:"plain",g=["room","guild","inn"].includes(Be),G=Be==="cave",qe=a(c.时段||c.历法),mt=a(c.天象与节庆).split(/[，。；、,]/)[0],nt=g||G||/雨后|雪后|雨停|雪停|转晴|将|预报|无雨|无雪|可能|欲来|放晴/.test(mt)?"fair":/雪/.test(mt)?"snow":/雨/.test(mt)?"rain":/雾/.test(mt)?"fog":"fair",St=/夜|凌晨|星升/.test(qe)?"night":/暮|傍晚|日落|夕阳|黄昏/.test(qe)?"dusk":"day",mn=!me.some(ae=>ae.ready),yn=H&&(pe||mn&&!me.some(ae=>ae.p)),Rn={plain:'<i class="v86grain"></i><i class="v86hill v86n"></i><i class="v86hill v86s"></i><i class="v86hill v86w"></i><i class="v86tree" style="--x:13%;--y:8%;--k:0.9"></i><i class="v86tree" style="--x:19%;--y:5%;--k:1.3"></i><i class="v86tree" style="--x:25%;--y:8%;--k:0.78"></i><i class="v86tree" style="--x:41%;--y:5%;--k:1"></i><i class="v86tree" style="--x:74%;--y:8%;--k:0.9"></i><i class="v86tree" style="--x:91%;--y:6%;--k:1.4"></i><i class="v86tree" style="--x:5%;--y:21%;--k:1.5"></i><i class="v86tree" style="--x:9%;--y:24%;--k:1.1"></i><i class="v86tree" style="--x:15%;--y:19%;--k:0.87"></i><i class="v86tree" style="--x:1%;--y:34%;--k:0.82"></i><i class="v86tree" style="--x:22%;--y:21%;--k:1.2"></i><i class="v86tree" style="--x:87%;--y:21%;--k:1"></i><i class="v86tree" style="--x:94%;--y:28%;--k:1.4"></i><i class="v86tree" style="--x:79%;--y:26%;--k:1.15"></i><i class="v86tree" style="--x:7%;--y:57%;--k:0.97"></i><i class="v86tree" style="--x:2%;--y:62%;--k:1.65"></i><i class="v86tree" style="--x:13%;--y:65%;--k:1.22"></i><i class="v86tree" style="--x:9%;--y:70%;--k:0.8"></i><i class="v86tree" style="--x:92%;--y:77%;--k:0.88"></i><i class="v86tree" style="--x:85%;--y:81%;--k:1.4"></i><i class="v86tree" style="--x:98%;--y:83%;--k:1.3"></i><i class="v86tree" style="--x:26%;--y:93%;--k:1.5"></i><i class="v86tree" style="--x:31%;--y:97%;--k:1.1"></i><i class="v86tree" style="--x:37%;--y:99%;--k:0.72"></i><i class="v86tree" style="--x:12%;--y:102%;--k:1.7"></i><i class="v86tree" style="--x:77%;--y:100%;--k:1.7"></i><i class="v86tree" style="--x:93%;--y:102%;--k:1.4"></i><i class="v86tree" style="--x:84%;--y:108%;--k:1.4"></i><i class="v86rock" style="--x:18%;--y:28%;--k:0.8"></i><i class="v86rock" style="--x:26%;--y:15%;--k:1.2"></i><i class="v86rock" style="--x:75%;--y:17%;--k:0.78"></i><i class="v86rock" style="--x:1%;--y:40%;--k:1.2"></i><i class="v86rock" style="--x:11%;--y:48%;--k:0.78"></i><i class="v86rock" style="--x:85%;--y:65%;--k:1.3"></i><i class="v86rock" style="--x:89%;--y:66%;--k:0.6"></i><i class="v86rock" style="--x:66%;--y:89%;--k:0.87"></i><i class="v86rock" style="--x:18%;--y:85%;--k:1"></i><i class="v86rock" style="--x:39%;--y:93%;--k:0.8"></i><i class="v86rock" style="--x:76%;--y:43%;--k:1.05"></i>',wood:'<i class="v86grain"></i><i class="v86hill v86n"></i><i class="v86hill v86s"></i><i class="v86hill v86w"></i><i class="v86tree" style="--x:13%;--y:8%;--k:0.9"></i><i class="v86tree" style="--x:19%;--y:5%;--k:1.3"></i><i class="v86tree" style="--x:25%;--y:8%;--k:0.78"></i><i class="v86tree" style="--x:41%;--y:5%;--k:1"></i><i class="v86tree" style="--x:74%;--y:8%;--k:0.9"></i><i class="v86tree" style="--x:91%;--y:6%;--k:1.4"></i><i class="v86tree" style="--x:5%;--y:21%;--k:1.5"></i><i class="v86tree" style="--x:9%;--y:24%;--k:1.1"></i><i class="v86tree" style="--x:15%;--y:19%;--k:0.87"></i><i class="v86tree" style="--x:1%;--y:34%;--k:0.82"></i><i class="v86tree" style="--x:22%;--y:21%;--k:1.2"></i><i class="v86tree" style="--x:87%;--y:21%;--k:1"></i><i class="v86tree" style="--x:94%;--y:28%;--k:1.4"></i><i class="v86tree" style="--x:79%;--y:26%;--k:1.15"></i><i class="v86tree" style="--x:7%;--y:57%;--k:0.97"></i><i class="v86tree" style="--x:2%;--y:62%;--k:1.65"></i><i class="v86tree" style="--x:13%;--y:65%;--k:1.22"></i><i class="v86tree" style="--x:9%;--y:70%;--k:0.8"></i><i class="v86tree" style="--x:92%;--y:77%;--k:0.88"></i><i class="v86tree" style="--x:85%;--y:81%;--k:1.4"></i><i class="v86tree" style="--x:98%;--y:83%;--k:1.3"></i><i class="v86tree" style="--x:26%;--y:93%;--k:1.5"></i><i class="v86tree" style="--x:31%;--y:97%;--k:1.1"></i><i class="v86tree" style="--x:37%;--y:99%;--k:0.72"></i><i class="v86tree" style="--x:12%;--y:102%;--k:1.7"></i><i class="v86tree" style="--x:77%;--y:100%;--k:1.7"></i><i class="v86tree" style="--x:93%;--y:102%;--k:1.4"></i><i class="v86tree" style="--x:84%;--y:108%;--k:1.4"></i><i class="v86rock" style="--x:18%;--y:28%;--k:0.8"></i><i class="v86rock" style="--x:26%;--y:15%;--k:1.2"></i><i class="v86rock" style="--x:75%;--y:17%;--k:0.78"></i><i class="v86rock" style="--x:1%;--y:40%;--k:1.2"></i><i class="v86rock" style="--x:11%;--y:48%;--k:0.78"></i><i class="v86rock" style="--x:85%;--y:65%;--k:1.3"></i><i class="v86rock" style="--x:89%;--y:66%;--k:0.6"></i><i class="v86rock" style="--x:66%;--y:89%;--k:0.87"></i><i class="v86rock" style="--x:18%;--y:85%;--k:1"></i><i class="v86rock" style="--x:39%;--y:93%;--k:0.8"></i><i class="v86rock" style="--x:76%;--y:43%;--k:1.05"></i><i class="v86tree" style="--x:33%;--y:29%;--k:1.5"></i><i class="v86tree" style="--x:27%;--y:36%;--k:1.35"></i><i class="v86tree" style="--x:38%;--y:32%;--k:0.96"></i><i class="v86tree" style="--x:52%;--y:17%;--k:1.32"></i><i class="v86tree" style="--x:63%;--y:31%;--k:1.6"></i><i class="v86tree" style="--x:70%;--y:38%;--k:1"></i><i class="v86tree" style="--x:20%;--y:66%;--k:1.48"></i><i class="v86tree" style="--x:24%;--y:68%;--k:0.99"></i><i class="v86tree" style="--x:8%;--y:75%;--k:1.2"></i><i class="v86tree" style="--x:64%;--y:83%;--k:1.2"></i><i class="v86tree" style="--x:71%;--y:85%;--k:1.57"></i><i class="v86tree" style="--x:76%;--y:79%;--k:1.4"></i><i class="v86tree" style="--x:89%;--y:43%;--k:0.78"></i>',snow:'<i class="v86grain"></i><i class="v86hill v86n"></i><i class="v86hill v86s"></i><i class="v86hill v86w"></i><i class="v86tree" style="--x:13%;--y:8%;--k:0.9"></i><i class="v86tree" style="--x:19%;--y:5%;--k:1.3"></i><i class="v86tree" style="--x:25%;--y:8%;--k:0.78"></i><i class="v86tree" style="--x:41%;--y:5%;--k:1"></i><i class="v86tree" style="--x:74%;--y:8%;--k:0.9"></i><i class="v86tree" style="--x:91%;--y:6%;--k:1.4"></i><i class="v86tree" style="--x:5%;--y:21%;--k:1.5"></i><i class="v86tree" style="--x:9%;--y:24%;--k:1.1"></i><i class="v86tree" style="--x:15%;--y:19%;--k:0.87"></i><i class="v86tree" style="--x:1%;--y:34%;--k:0.82"></i><i class="v86tree" style="--x:22%;--y:21%;--k:1.2"></i><i class="v86tree" style="--x:87%;--y:21%;--k:1"></i><i class="v86tree" style="--x:94%;--y:28%;--k:1.4"></i><i class="v86tree" style="--x:79%;--y:26%;--k:1.15"></i><i class="v86tree" style="--x:7%;--y:57%;--k:0.97"></i><i class="v86tree" style="--x:2%;--y:62%;--k:1.65"></i><i class="v86tree" style="--x:13%;--y:65%;--k:1.22"></i><i class="v86tree" style="--x:9%;--y:70%;--k:0.8"></i><i class="v86tree" style="--x:92%;--y:77%;--k:0.88"></i><i class="v86tree" style="--x:85%;--y:81%;--k:1.4"></i><i class="v86tree" style="--x:98%;--y:83%;--k:1.3"></i><i class="v86tree" style="--x:26%;--y:93%;--k:1.5"></i><i class="v86tree" style="--x:31%;--y:97%;--k:1.1"></i><i class="v86tree" style="--x:37%;--y:99%;--k:0.72"></i><i class="v86tree" style="--x:12%;--y:102%;--k:1.7"></i><i class="v86tree" style="--x:77%;--y:100%;--k:1.7"></i><i class="v86tree" style="--x:93%;--y:102%;--k:1.4"></i><i class="v86tree" style="--x:84%;--y:108%;--k:1.4"></i><i class="v86rock" style="--x:18%;--y:28%;--k:0.8"></i><i class="v86rock" style="--x:26%;--y:15%;--k:1.2"></i><i class="v86rock" style="--x:75%;--y:17%;--k:0.78"></i><i class="v86rock" style="--x:1%;--y:40%;--k:1.2"></i><i class="v86rock" style="--x:11%;--y:48%;--k:0.78"></i><i class="v86rock" style="--x:85%;--y:65%;--k:1.3"></i><i class="v86rock" style="--x:89%;--y:66%;--k:0.6"></i><i class="v86rock" style="--x:66%;--y:89%;--k:0.87"></i><i class="v86rock" style="--x:18%;--y:85%;--k:1"></i><i class="v86rock" style="--x:39%;--y:93%;--k:0.8"></i><i class="v86rock" style="--x:76%;--y:43%;--k:1.05"></i>',sand:'<i class="v86grain"></i><i class="v86hill v86n"></i><i class="v86hill v86s"></i><i class="v86hill v86w"></i><i class="v86rock" style="--x:18%;--y:28%;--k:0.8"></i><i class="v86rock" style="--x:26%;--y:15%;--k:1.2"></i><i class="v86rock" style="--x:75%;--y:17%;--k:0.78"></i><i class="v86rock" style="--x:1%;--y:40%;--k:1.2"></i><i class="v86rock" style="--x:11%;--y:48%;--k:0.78"></i><i class="v86rock" style="--x:85%;--y:65%;--k:1.3"></i><i class="v86rock" style="--x:89%;--y:66%;--k:0.6"></i><i class="v86rock" style="--x:66%;--y:89%;--k:0.87"></i><i class="v86rock" style="--x:18%;--y:85%;--k:1"></i><i class="v86rock" style="--x:39%;--y:93%;--k:0.8"></i><i class="v86rock" style="--x:76%;--y:43%;--k:1.05"></i><i class="v86rock" style="--x:7%;--y:16%;--k:0.8"></i><i class="v86rock" style="--x:3%;--y:21%;--k:1.6"></i><i class="v86rock" style="--x:32%;--y:81%;--k:1.7"></i><i class="v86rock" style="--x:79%;--y:48%;--k:0.9"></i><i class="v86rock" style="--x:65%;--y:13%;--k:1.25"></i>',shore:'<i class="v86grain"></i><i class="v86hill v86n"></i><i class="v86hill v86s"></i><i class="v86hill v86w"></i><i class="v86rock" style="--x:18%;--y:28%;--k:0.8"></i><i class="v86rock" style="--x:26%;--y:15%;--k:1.2"></i><i class="v86rock" style="--x:75%;--y:17%;--k:0.78"></i><i class="v86rock" style="--x:1%;--y:40%;--k:1.2"></i><i class="v86rock" style="--x:11%;--y:48%;--k:0.78"></i><i class="v86rock" style="--x:85%;--y:65%;--k:1.3"></i><i class="v86rock" style="--x:89%;--y:66%;--k:0.6"></i><i class="v86rock" style="--x:66%;--y:89%;--k:0.87"></i><i class="v86rock" style="--x:18%;--y:85%;--k:1"></i><i class="v86rock" style="--x:39%;--y:93%;--k:0.8"></i><i class="v86rock" style="--x:76%;--y:43%;--k:1.05"></i><i class="v86tree" style="--x:27%;--y:12%;--k:1.13"></i><i class="v86tree" style="--x:31%;--y:19%;--k:0.97"></i><i class="v86tree" style="--x:14%;--y:51%;--k:1.2"></i><i class="v86tree" style="--x:7%;--y:54%;--k:1.44"></i><i class="v86tree" style="--x:16%;--y:59%;--k:0.8"></i><i class="v86tree" style="--x:24%;--y:90%;--k:1.1"></i><i class="v86tree" style="--x:12%;--y:18%;--k:1"></i><i class="v86lake"></i>',town:'<i class="v86grain"></i><i class="v86hill v86n"></i><i class="v86hill v86s"></i><i class="v86hill v86w"></i><i class="v86lane v86a"></i><i class="v86lane v86b"></i><i class="v86tree" style="--x:13%;--y:8%;--k:0.9"></i><i class="v86tree" style="--x:19%;--y:5%;--k:1.3"></i><i class="v86tree" style="--x:25%;--y:8%;--k:0.78"></i><i class="v86tree" style="--x:41%;--y:5%;--k:1"></i><i class="v86tree" style="--x:74%;--y:8%;--k:0.9"></i><i class="v86tree" style="--x:91%;--y:6%;--k:1.4"></i><i class="v86tree" style="--x:5%;--y:21%;--k:1.5"></i><i class="v86tree" style="--x:9%;--y:24%;--k:1.1"></i><i class="v86tree" style="--x:15%;--y:19%;--k:0.87"></i><i class="v86tree" style="--x:1%;--y:34%;--k:0.82"></i><i class="v86tree" style="--x:22%;--y:21%;--k:1.2"></i><i class="v86tree" style="--x:87%;--y:21%;--k:1"></i><i class="v86tree" style="--x:94%;--y:28%;--k:1.4"></i><i class="v86tree" style="--x:79%;--y:26%;--k:1.15"></i><i class="v86tree" style="--x:7%;--y:57%;--k:0.97"></i><i class="v86tree" style="--x:2%;--y:62%;--k:1.65"></i><i class="v86tree" style="--x:13%;--y:65%;--k:1.22"></i><i class="v86tree" style="--x:9%;--y:70%;--k:0.8"></i><i class="v86tree" style="--x:92%;--y:77%;--k:0.88"></i><i class="v86tree" style="--x:85%;--y:81%;--k:1.4"></i><i class="v86tree" style="--x:98%;--y:83%;--k:1.3"></i><i class="v86tree" style="--x:26%;--y:93%;--k:1.5"></i><i class="v86tree" style="--x:31%;--y:97%;--k:1.1"></i><i class="v86tree" style="--x:37%;--y:99%;--k:0.72"></i><i class="v86tree" style="--x:12%;--y:102%;--k:1.7"></i><i class="v86tree" style="--x:77%;--y:100%;--k:1.7"></i><i class="v86tree" style="--x:93%;--y:102%;--k:1.4"></i><i class="v86tree" style="--x:84%;--y:108%;--k:1.4"></i><i class="v86rock" style="--x:18%;--y:28%;--k:0.8"></i><i class="v86rock" style="--x:26%;--y:15%;--k:1.2"></i><i class="v86rock" style="--x:75%;--y:17%;--k:0.78"></i><i class="v86rock" style="--x:1%;--y:40%;--k:1.2"></i><i class="v86rock" style="--x:11%;--y:48%;--k:0.78"></i><i class="v86rock" style="--x:85%;--y:65%;--k:1.3"></i><i class="v86rock" style="--x:89%;--y:66%;--k:0.6"></i><i class="v86rock" style="--x:66%;--y:89%;--k:0.87"></i><i class="v86rock" style="--x:18%;--y:85%;--k:1"></i><i class="v86rock" style="--x:39%;--y:93%;--k:0.8"></i><i class="v86rock" style="--x:76%;--y:43%;--k:1.05"></i><i class="v86house" style="--x:59%;--y:37%;--k:0.83"><i></i><b></b></i><i class="v86house" style="--x:43%;--y:43%;--k:1.06"><i></i><b></b></i><i class="v86house" style="--x:64%;--y:47%;--k:0.66"><i></i><b></b></i>',stable:'<i class="v86grain"></i><i class="v86hill v86n"></i><i class="v86hill v86s"></i><i class="v86hill v86w"></i><i class="v86lane v86a"></i><i class="v86lane v86b"></i><i class="v86tree" style="--x:13%;--y:8%;--k:0.9"></i><i class="v86tree" style="--x:19%;--y:5%;--k:1.3"></i><i class="v86tree" style="--x:25%;--y:8%;--k:0.78"></i><i class="v86tree" style="--x:41%;--y:5%;--k:1"></i><i class="v86tree" style="--x:74%;--y:8%;--k:0.9"></i><i class="v86tree" style="--x:91%;--y:6%;--k:1.4"></i><i class="v86tree" style="--x:5%;--y:21%;--k:1.5"></i><i class="v86tree" style="--x:9%;--y:24%;--k:1.1"></i><i class="v86tree" style="--x:15%;--y:19%;--k:0.87"></i><i class="v86tree" style="--x:1%;--y:34%;--k:0.82"></i><i class="v86tree" style="--x:22%;--y:21%;--k:1.2"></i><i class="v86tree" style="--x:87%;--y:21%;--k:1"></i><i class="v86tree" style="--x:94%;--y:28%;--k:1.4"></i><i class="v86tree" style="--x:79%;--y:26%;--k:1.15"></i><i class="v86tree" style="--x:7%;--y:57%;--k:0.97"></i><i class="v86tree" style="--x:2%;--y:62%;--k:1.65"></i><i class="v86tree" style="--x:13%;--y:65%;--k:1.22"></i><i class="v86tree" style="--x:9%;--y:70%;--k:0.8"></i><i class="v86tree" style="--x:92%;--y:77%;--k:0.88"></i><i class="v86tree" style="--x:85%;--y:81%;--k:1.4"></i><i class="v86tree" style="--x:98%;--y:83%;--k:1.3"></i><i class="v86tree" style="--x:26%;--y:93%;--k:1.5"></i><i class="v86tree" style="--x:31%;--y:97%;--k:1.1"></i><i class="v86tree" style="--x:37%;--y:99%;--k:0.72"></i><i class="v86tree" style="--x:12%;--y:102%;--k:1.7"></i><i class="v86tree" style="--x:77%;--y:100%;--k:1.7"></i><i class="v86tree" style="--x:93%;--y:102%;--k:1.4"></i><i class="v86tree" style="--x:84%;--y:108%;--k:1.4"></i><i class="v86rock" style="--x:18%;--y:28%;--k:0.8"></i><i class="v86rock" style="--x:26%;--y:15%;--k:1.2"></i><i class="v86rock" style="--x:75%;--y:17%;--k:0.78"></i><i class="v86rock" style="--x:1%;--y:40%;--k:1.2"></i><i class="v86rock" style="--x:11%;--y:48%;--k:0.78"></i><i class="v86rock" style="--x:85%;--y:65%;--k:1.3"></i><i class="v86rock" style="--x:89%;--y:66%;--k:0.6"></i><i class="v86rock" style="--x:66%;--y:89%;--k:0.87"></i><i class="v86rock" style="--x:18%;--y:85%;--k:1"></i><i class="v86rock" style="--x:39%;--y:93%;--k:0.8"></i><i class="v86rock" style="--x:76%;--y:43%;--k:1.05"></i><i class="v86house" style="--x:59%;--y:37%;--k:0.83"><i></i><b></b></i><i class="v86house" style="--x:43%;--y:43%;--k:1.06"><i></i><b></b></i><i class="v86house" style="--x:64%;--y:47%;--k:0.66"><i></i><b></b></i><i class="v86fence"></i><i class="v86fence" style="left:65%;top:52%"></i>',guild:'<i class="v86rug"></i><i class="v86wall"></i><i class="v86beam" style="--x:2%"></i><i class="v86beam" style="--x:94.4%"></i><i class="v86win" style="--x:8%"></i><i class="v86win" style="--x:82%"></i><i class="v86flag"></i><i class="v86board" style="--x:22%"><b class="v86paper" style="--x:6%;--y:14%;--r:-6deg"></b><b class="v86paper" style="--x:51%;--y:8%;--r:6deg"></b><b class="v86paper" style="--x:28%;--y:46%;--r:8deg"></b></i><i class="v86shelf" style="--x:63%"></i><i class="v86bar"><b class="v86paper" style="--x:14%;--y:0%;--r:-9deg"></b><b class="v86paper" style="--x:24%;--y:11%;--r:7deg"></b><b class="v86paper" style="--x:78%;--y:5%;--r:2deg"></b></i><i class="v86table" style="--x:11%;--y:52%"><b class="v86paper" style="--x:16%;--y:20%;--r:-14deg"></b></i><i class="v86table" style="--x:72%;--y:52%"><b class="v86paper" style="--x:16%;--y:20%;--r:-14deg"></b></i><i class="v86fire" style="--x:17%;--y:26%;--k:1"></i><i class="v86fire" style="--x:80%;--y:26%;--k:1"></i><i class="v86fire" style="--x:26%;--y:27%;--k:1"></i><i class="v86fire" style="--x:72%;--y:27%;--k:1"></i>',inn:'<i class="v86rug"></i><i class="v86wall"></i><i class="v86beam" style="--x:2%"></i><i class="v86beam" style="--x:94.4%"></i><i class="v86win" style="--x:8%"></i><i class="v86win" style="--x:82%"></i><i class="v86shelf" style="--x:22%"></i><i class="v86win" style="--x:45%"></i><i class="v86shelf" style="--x:63%"></i><i class="v86bar"><b class="v86paper" style="--x:14%;--y:0%;--r:-9deg"></b><b class="v86paper" style="--x:24%;--y:11%;--r:7deg"></b><b class="v86paper" style="--x:78%;--y:5%;--r:2deg"></b></i><i class="v86table" style="--x:11%;--y:52%"><b class="v86paper" style="--x:16%;--y:20%;--r:-14deg"></b></i><i class="v86table" style="--x:72%;--y:52%"><b class="v86paper" style="--x:16%;--y:20%;--r:-14deg"></b></i><i class="v86fire" style="--x:17%;--y:26%;--k:1"></i><i class="v86fire" style="--x:80%;--y:26%;--k:1"></i><i class="v86fire" style="--x:26%;--y:27%;--k:1"></i><i class="v86fire" style="--x:72%;--y:27%;--k:1"></i><i class="v86table" style="--x:18%;--y:82%"><b class="v86paper" style="--x:16%;--y:20%;--r:-14deg"></b></i><i class="v86table" style="--x:66%;--y:82%"><b class="v86paper" style="--x:16%;--y:20%;--r:-14deg"></b></i>',room:'<i class="v86rug"></i><i class="v86wall"></i><i class="v86beam" style="--x:2%"></i><i class="v86beam" style="--x:94.4%"></i><i class="v86win" style="--x:8%"></i><i class="v86win" style="--x:82%"></i><i class="v86shelf" style="--x:22%"></i><i class="v86win" style="--x:45%"></i><i class="v86shelf" style="--x:63%"></i><i class="v86bar"><b class="v86paper" style="--x:14%;--y:0%;--r:-9deg"></b><b class="v86paper" style="--x:24%;--y:11%;--r:7deg"></b><b class="v86paper" style="--x:78%;--y:5%;--r:2deg"></b></i><i class="v86table" style="--x:11%;--y:52%"><b class="v86paper" style="--x:16%;--y:20%;--r:-14deg"></b></i><i class="v86table" style="--x:72%;--y:52%"><b class="v86paper" style="--x:16%;--y:20%;--r:-14deg"></b></i><i class="v86fire" style="--x:17%;--y:26%;--k:1"></i><i class="v86fire" style="--x:80%;--y:26%;--k:1"></i><i class="v86fire" style="--x:26%;--y:27%;--k:1"></i><i class="v86fire" style="--x:72%;--y:27%;--k:1"></i>',cave:'<i class="v86grain"></i><i class="v86hill v86n"></i><i class="v86hill v86s"></i><i class="v86hill v86w"></i><i class="v86lane v86a"></i><i class="v86lane v86b"></i><i class="v86rock" style="--x:18%;--y:28%;--k:0.8"></i><i class="v86rock" style="--x:26%;--y:15%;--k:1.2"></i><i class="v86rock" style="--x:75%;--y:17%;--k:0.78"></i><i class="v86rock" style="--x:1%;--y:40%;--k:1.2"></i><i class="v86rock" style="--x:11%;--y:48%;--k:0.78"></i><i class="v86rock" style="--x:85%;--y:65%;--k:1.3"></i><i class="v86rock" style="--x:89%;--y:66%;--k:0.6"></i><i class="v86rock" style="--x:66%;--y:89%;--k:0.87"></i><i class="v86rock" style="--x:18%;--y:85%;--k:1"></i><i class="v86rock" style="--x:39%;--y:93%;--k:0.8"></i><i class="v86rock" style="--x:76%;--y:43%;--k:1.05"></i><i class="v86mine"></i><i class="v86fire" style="--x:35%;--y:35%;--k:1"></i><i class="v86fire" style="--x:63%;--y:35%;--k:1"></i><i class="v86gem" style="--x:12%;--y:35%;--k:1"></i><i class="v86gem" style="--x:26%;--y:67%;--k:1"></i><i class="v86gem" style="--x:80%;--y:43%;--k:1"></i><i class="v86gem" style="--x:73%;--y:78%;--k:1"></i><i class="v86gem" style="--x:55%;--y:88%;--k:1"></i>',field:'<i class="v86grain"></i><i class="v86hill v86n"></i><i class="v86hill v86s"></i><i class="v86hill v86w"></i>',floor:'<i class="v86grain"></i>'},ea=([ae,$])=>[+(ae/9.6).toFixed(2),+($/7.1).toFixed(2)],Ln=ae=>{let[$,C]=ea(ae);return"--x:"+$+"%;--y:"+C+"%"};let ia='<div id="geoc" class="va86" data-location="'+Ze(P)+'" data-layout="'+(g?"room":G?"cave":"open")+'" data-biome="'+Be+'" data-room="'+(g?"yes":"no")+'" data-time="'+St+'" data-sky="'+nt+'" aria-label="'+Ze(P)+'地图"><div class="v86land">'+(mn?Rn[Be]:g?"":Rn.field);for(let ae of me.filter($=>$.kind===2&&$.ready)){const $=/湖|水|河|海|池/.test(ae.tag)?"aqua":/林|树/.test(ae.tag)?"pine":/危险|熔岩/.test(ae.tag)?"risk":/山|岩|石/.test(ae.tag)?"rock":"yard";ia+='<i class="v86area" data-ink="'+$+'" style="--pts:'+ae.pts.map(C=>ea(C).join("% ")+"%").join(",")+'"></i>'}for(let ae of me.filter($=>$.kind===1&&$.ready)){const $=ae.cat===4?"risk":/河|溪|水|江/.test(ae.tag)?"aqua":/墙|崖/.test(ae.tag)?"wall":"road";for(let C=1;C<ae.pts.length;C++){const V=ae.pts[C-1],yt=ae.pts[C],Ot=+(Math.abs(V[0]-yt[0])>=Math.abs(V[1]-yt[1])),_t=Wn=>[V,yt,yt,V].map((Vn,sa)=>ea(Vn).map((Dn,da)=>da===Ot?"calc("+Dn+"% "+(sa<2?"-":"+")+" "+Wn+"em)":Dn+"%").join(" ")).join(",");ia+='<i class="v86seg" data-ink="'+$+'" style="--path:'+_t(1.42)+";--core:"+_t(.91)+'"></i>'}}ia+='<i class="v86hour"></i><i class="v86climate"></i><i class="v86rim"></i><i class="v86rose"></i><span class="v86tag">'+Ze(mn?"场景示意":L.layer.slice(0,7))+"</span>";const ra=[],En=se.filter(ae=>ae.p).map(ae=>ae.p);yn&&En.push(I);function la(ae,$,C,V,yt){if(L.hide&&!yt)return"";const Ot=ae[1]>565,_t=C?8:6,Wn=$.length>_t?$.slice(0,_t-1)+"…":$,Vn=Math.max(144,Math.min(816,ae[0])),sa=ae[1]+(Ot?-76:68),Dn=Wn.length*16+18;return!yt&&!C&&(ra.some(([da,ga,rr])=>Math.abs(Vn-da)<Dn+rr&&Math.abs(sa-ga)<58)||En.some(da=>ae!==da&&Math.abs(da[0]-Vn)<Dn+32&&Math.abs(da[1]-sa)<56))?"":(ra.push([Vn,sa,Dn]),'<span class="v86caption'+(C?" v86me":"")+(Ot?" v86up":"")+'" '+(C?"":'data-mark="'+V+'"')+' data-hot="'+ +yt+'" style="'+Ln(ae)+'">'+Ze(Wn)+"</span>")}let At=yn?la(I,P,!0,-1,!1):"";for(const ae of se.map(($,C)=>C).sort(($,C)=>+(se[C]===de)-+(se[$]===de)||se[$].kind-se[C].kind)){const $=se[ae];if(!$.p)continue;const C=$===de;ia+='<i class="v86pin" data-mark="'+ae+'" data-k="'+$.cat+'" data-hot="'+ +C+'" style="'+Ln($.p)+'" title="'+Ze($.title)+'"></i>',At+=la($.p,$.title,!1,ae,C)}return yn&&(ia+='<i class="v86you" style="'+Ln(I)+'"></i>'),ia+At+"</div></div>"}function ve(H,P){const K=Fe("geobox"),Qe=Fe("geoc");if(!Qe||!K)return;L.zoom=Math.min(3,Math.max(1,H)),Qe.style.width=100*L.zoom+"%",Tn("geoFit",100*L.zoom+"%");const ot=()=>{P&&(K.scrollLeft=P[0]*Qe.clientWidth/960-K.clientWidth/2,K.scrollTop=P[1]*Qe.clientHeight/710-K.clientHeight/2)};ot(),requestAnimationFrame(ot)}function Ae(){const H=L.layer===w;me=Ce.filter(nt=>nt.layer===L.layer).map(nt=>({...nt})),I=pe||(H&&s.room?/告示|委托板|任务板|公告板/.test(f)?[228,277]:/柜台|前台|接待处/.test(f)?[480,362]:/门边|门内/.test(f)?[480,573]:[480,424]:[480,355]);const P=me.filter(nt=>nt.p&&!nt.ready).map(nt=>nt.p);H&&pe&&P.push(I);for(let nt of me.filter(St=>St.p&&St.ready)){const St=([mn,yn])=>Math.min(161,...P.map(([Rn,ea])=>Math.hypot(mn-Rn,yn-ea)));if(St(nt.p)<80){let mn=nt.pts.flatMap((yn,Rn,ea)=>Rn?[[0,1].map(Ln=>Math.round((yn[Ln]+ea[Rn-1][Ln])/2)),yn]:[yn]);nt.kind===2&&(mn=mn.map(yn=>yn.map((Rn,ea)=>Math.round(.65*Rn+.35*nt.p[ea])))),nt.p=[nt.p,...mn].sort((yn,Rn)=>St(Rn)-St(yn))[0]}P.push(nt.p)}const K=!me.some(nt=>nt.ready),Qe=me.some(nt=>!nt.p);O=K||Qe||H&&!pe,se=me.filter(nt=>!L.cat||nt.cat===L.cat),de=se.find(nt=>nt.key===L.track);const ot=(nt,St,mn)=>nt.map((yn,Rn)=>'<button type="button" data-'+St+'="'+Rn+'" aria-pressed="'+mn(Rn)+'">'+Ze(yn)+(St==="floor"&&yn===w?" ◆":"")+"</button>").join(""),Be=nt=>{if(!nt)return"方位待定";if(!H||!pe)return"";const St=(nt[0]-I[0])/8.3,mn=(I[1]-nt[1])/5.68;return Math.hypot(St,mn)<1?"当前位置":["东","东北","北","西北","西","西南","南","东南"][(8+Math.round(Math.atan2(mn,St)*4/Math.PI))%8]+"侧"},g=de?[de.title,Be(de.loc),de.note]:[H?"当前位置　"+f:"查看　"+L.layer,H&&c.区域危险度?"危险度 "+c.区域危险度:"",H&&pe?"坐标 "+Math.round((pe[0]-65)/8.3)+" · "+Math.round((pe[1]-67)/5.68):"",me.length+" 项记录"];let G=K?"插画仅示意环境，不能据此判断路线。":Qe?"无坐标的条目仅列入索引。":H&&!pe?"旅人坐标待确认。":"上北下南，点选图标查看详情。";me.length?!se.length&&L.cat&&(G="本层暂无此类记录。"):G="场景仅供参考，可在「札记」勘察四周。";const qe=H?[s.room||s.deep||s.oldShape?"":b,s.env].filter((nt,St,mn)=>nt&&nt!==m&&nt!==c.地点&&mn.indexOf(nt)===St).join(" · "):"",mt=se.map((nt,St)=>'<button type="button" data-geo="'+St+'" aria-pressed="'+(nt===de)+'"><b>'+Ze(nt.title)+"</b><small>"+Ze([nt.status,Be(nt.loc)].filter(Boolean).join(" · ")||R[nt.cat])+"</small></button>").join("");n.innerHTML='<div class="cart8"><b>'+Ze(H?f:L.layer)+"</b>"+(m!==f&&m!==c.地点?"<small>"+Ze(m)+"</small>":"")+(qe?"<small>"+Ze(qe)+"</small>":"")+"</div>"+(ue.length>1?'<div class="floor8">'+ot(ue,"floor",nt=>ue[nt]===L.layer)+"</div>":"")+(me.length?'<div class="filters8">'+ot(R,"cat",nt=>L.cat===nt)+"</div>":"")+'<div id="geobox">'+j()+'</div><div id="geotools"><button id="geoLess" aria-label="缩小">−</button><button id="geoFit" title="还原比例"></button><button id="geoPlus" aria-label="放大">＋</button><button id="loc8">定位</button><button id="refresh85" title="重读最新会话状态">同步</button><button id="labels84" aria-pressed="'+!L.hide+'">标注</button></div><div id="geoRead" role="status">'+Ze(g.filter(Boolean).join(" · "))+'</div><div class="hint82">'+G+"</div>"+(mt?'<div id="geoKeys">'+mt+"</div>":""),ve(L.zoom,(de==null?void 0:de.p)||(H?I:[480,355]))}n.onclick=H=>{var Qe;const P=H.target.closest("[data-mark],button");if(!P)return;let K=P.dataset;if(P.id==="refresh85"){const ot=Fo();ot||(L.track="",L.cat=0,L.layer=w,Ae()),typeof ii=="function"&&ii(ot?"已读取最新会话状态":"地点未变，已回到当前位置。");return}if("floor"in K)L.layer=ue[+K.floor],L.track="",L.zoom=1,L.cat=0;else if("cat"in K)L.cat=+K.cat,L.track="";else if("geo"in K||"mark"in K){const ot=(Qe=se[+(K.geo??K.mark)])==null?void 0:Qe.key;L.track=L.track===ot?"":ot}else if(P.id==="loc8"){if(Fo())return;L.layer=w,L.track="",L.cat=0}else if(P.id==="labels84")L.hide=!L.hide;else return ve(P.id==="geoFit"?1:L.zoom+(P.id==="geoPlus"?.5:-.5),(de==null?void 0:de.p)||(w===L.layer?I:[480,355]));Ae(),"geo"in K&&Fe("geoRead").scrollIntoView({block:"nearest"})},Ae()}function jl(e,n,o=!1){const a=$o.map(w=>w==="主手"?n[w]??e.weapon:n[w]),i=w=>Array.isArray(w)?w.map(i).filter(Boolean).join("、"):w&&typeof w=="object"?w.name||w.名称||w.物品||w.装备||Object.values(w).filter(k=>typeof k=="string").join(" · "):String(w??"").trim(),c=a.map(i),s=c.map(w=>!!w&&!/^(空|无|空手|空置|无装备|未穿戴|已卸下|未装备|空槽|未佩戴|未持有|—|-|未知|不明)$/.test(w));if(o)return cs(e,n,c);const l=s.filter(Boolean).length,d=["M4 16V9Q12-4 20 9V16L14 21V13L19 10H5L10 13V21Z","M3 4Q4 12 12 13Q20 12 21 4M12 12L16 16L12 21L8 16Z","M9 3L3 6L7 12L6 19L12 22L18 19L17 12L21 6L15 3Q12 10 9 3ZM7 10L12 13L17 10","M6 3H18L20 21H14L12 10L10 21H4ZM6 7H18","M4 3H14V13L21 17V21H4L6 13ZM5 8H14M5 16L14 13","M8 4Q12 0 16 4L21 19L12 22L3 19ZM8 4L12 9L16 4","M6 14L17 3L21 3L21 7L10 18ZM4 12L12 20M8 16L3 21","M12 2L21 6Q20 17 12 22Q4 17 3 6ZM12 3V21M4 9H20","M7 21L3 13Q3 9 8 13V5Q9 2 11 5V10V3Q13 1 14 4V10V5Q16 3 17 6V11V8Q20 6 20 9V15L17 21Z","M12 2L17 6L12 11L7 6ZM8 8A7 7 0 1 0 16 8"],f=Aa>=0,m=a[Aa],b=m&&typeof m=="object"&&!Array.isArray(m)?Object.values(m).filter(w=>typeof w=="string"&&w!==c[Aa]):[];return Aa===6&&n.武器耐久!=null&&s[6]&&b.push("耐久 "+i(n.武器耐久)),'<div class="kit4"><div class="ktitle4"><i></i>随身武装<i></i><span>'+(c.some(Boolean)?l:"—")+' / 10</span></div><div class="gear4">'+[6,7,0,2,5,1,8,9,3,4].map(function(w){return/弓|弩/.test(c[6])?d[6]="M5 5Q20 3 19 19L5 5M3 21L21 3M16 3H21V8":/杖/.test(c[6])&&(d[6]="M3 21L14 10M13 4L19 2L22 6L20 11L14 10Z"),'<button type="button" style="--hue:'+["#528691","#d39340","#477974","#905f44","#a6693e","#467e9c","#54708b","#425775","#a66e47","#7c5f9f"][w]+'" data-eq="'+w+'" class="'+(s[w]?"wear":"")+'" aria-pressed="'+(Aa===w)+'"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+d[w]+'"/></svg></i><span>'+$o[w]+"</span><b>"+Ze(c[w]||"—")+"</b></button>"}).join("")+'</div><div class="note4" aria-live="polite">'+(f?"<b>"+$o[Aa]+"　</b>"+Ze([c[Aa]||"尚无记录",...b].join(" · ")):!n.手足||n.手部||n.足部?"轻触装备查看详情":"手足　"+Ze(i(n.手足)))+"</div></div>"}ta.addEventListener("click",e=>{var a;const n=e.target.closest("[data-eq]");if(!n)return;const o=+n.dataset.eq;Aa=Aa===o?-1:o,n.closest(".kit4").outerHTML=jl((Ke==null?void 0:Ke.hero)||{},(Ke==null?void 0:Ke.journal)||{}),ur(),(a=ta.querySelector('[data-eq="'+o+'"]'))==null||a.focus({preventScroll:!0})});let Ba=!1;function ur(){const e=Fe("model7");if(!e)return;const n=()=>{e.setAttribute("aria-pressed",String(Ba)),e.closest(".skhero").classList.toggle("big7",Ba)};e.onclick=()=>{Ba=!Ba,n(),kl(e)},n(),kl(e);for(let o of e.querySelectorAll("[data-piece]"))o.classList.toggle("pick7",Aa!==-1&&o.dataset.piece===String(Aa))}function Er(e){var n,o;if(od(e),Sr.journal(e),(function(a){const i=+a.level>=99,c=i?100:a.exp!=null&&+a.nextExp>0&&isFinite(+a.exp)?100*st(+a.exp/a.nextExp):0;Fe("seal").style.setProperty("--exp",c+"%"),Tn("skval",hr?"预览":a.level!=null?"Lv. "+a.level:"旅札");for(let[s,l,d,f]of[["life4",a.hp,a.maxHp,"#fc8481"],["mana4",a.mp,a.maxMp,"#70dbff"]]){let m=Fe(s);m||(m=document.createElement("span"),m.className="mini4",m.id=s,m.append(document.createElement("i")),Fe("seal").append(m)),m.hidden=!(l!=null&&isFinite(+l)&&d>0),m.firstChild.style.cssText="background:"+f+";width:"+(m.hidden?0:100*st(l/d))+"%"}Fe("seal").setAttribute("aria-label","打开冒险手札"+(a.name?" · "+a.name:"")+(i?" · 已满级":(function(s){return s.exp!=null&&+s.nextExp>0})(a)?" · 经验 "+a.exp+" / "+a.nextExp:""))})((e==null?void 0:e.hero)||{}),Rl(ui(e)),Fe("seal").title="冒险手札"+((n=e.hero)!=null&&n.name?" · "+e.hero.name:""),Fe("a15fight").hidden=$e.hidden||!!Ga||!ut,Fe("a15fight").textContent=$e.textContent,!ha.hidden){if(((o=document.activeElement)==null?void 0:o.id)==="m15")return void(pl=!0);na(ba,!0)}}function na(e=0,n=!1){var se,me,I,de,O,j,ve,Ae,H;if(ca.hasAttribute("data-wait"))return;Za.paper111(),Bo||(Bo=!0,Hr.src="https://imgant.com/v2/oUk3AUQ.png",Sr.prepare()),n||(Fe("skindex").hidden=!0),z(),Tn("a15back",Ga&&Ga===((se=ze==null?void 0:ze.encounter)==null?void 0:se.id)?"返回战场":"收起旅札");let o=Tr.key,a=ta.scrollTop,i=[...ta.querySelectorAll("details[open]")].map(P=>P.firstChild.textContent);if(ba=e,ha.hidden=!1,ca.hidden=!0,Xt.hidden=!0,fa.hidden=!0,Fe("a15fight").hidden=$e.hidden||!!Ga||!ut,Fe("a15fight").textContent=$e.textContent,Nd(),hr)return ld();let c=Ke||{},s=c.hero||{},l=c.journal||{},d=c.kit||{},f=!!s.name,m=(Cn(l.同伴).length?l.同伴:Cn((me=c.encounter)==null?void 0:me.allies)).filter(Boolean).slice(0,5),b=P=>P!=null&&P!==""&&typeof P!="object",w=P=>b(P)?Ze(P):Array.isArray(P)?P.filter(b).map(Ze).join("、"):"",k=P=>"<h3>"+P+"</h3>",T=P=>'<p class="alight">'+P+"</p>",X=(P,K)=>w(K)?'<div class="line15"><span>'+Ze(P)+"</span><em>"+w(K)+"</em></div>":"",F=(P,K)=>K?k(P)+K:"",N=(P,K)=>"<details><summary>"+Ze(P)+"</summary>"+K+"</details>",E=(P,K)=>'<button class="afill" data-ask="'+Ze(K)+'">'+P+"　›</button>",U=P=>Cn(P).filter(K=>K&&K.active!==!1&&!K.disabled&&!K.sealed).map(K=>{let Qe=Bn(K),ot=X("类别",K.type)+X("消耗",K.cost??[b(K.mp)?K.mp+" MP":"",b(K.sp)?K.sp+" SP":""].filter(Boolean).join(" · "))+X("射程",K.range)+X("基础冷却",b(K.cd)?K.cd+" 秒":null)+X("施法",b(K.cast)?K.cast+" 秒":null)+X("阶位",K.阶位)+X("熟练度",K.熟练度)+X("持有",K.count)+X("记述",K.effect||K.desc||K.description||K.效果||Object.entries(K.mods||{}).map(([Be,g])=>{let G={shieldPct:"开局护盾",resist:"控制抗性",crit:"暴击率",atkPct:"攻击",mana:"每秒回魔",regen:"每秒恢复生命",speedPct:"移速",haste:"攻速",instant:"免吟唱",leech:"吸血",dodge:"闪避",ccImmune:"免控",defPct:"防御",reduction:"减伤",cdPct:"冷却缩减",shield:"护盾",hpPct:"生命上限",startMp:"初始魔力",mpPct:"魔力上限",castPct:"缩短蓄力",dotImmune:"免持续伤害"}[Be];return G&&b(g)&&g!==!1?G+(g===!0?"":" "+g+(["shield","mana","startMp"].includes(Be)?"":"%")):""}).filter(Boolean).join("，"));return Qe?ot?N(Qe,ot):"<p>✧　"+Ze(Qe)+"</p>":""}).join(""),M="";const te=P=>b(P)&&typeof P!="boolean"&&Number.isFinite(Number(P))&&String(P).trim()!=="",J=P=>te(P)?(+P).toLocaleString("en-US"):w(P)||"—",Ce=P=>P&&typeof P=="object"&&!Array.isArray(P)?Object.entries(P).filter(([K,Qe])=>b(Qe)).map(([K,Qe])=>K+" "+Qe).join(" · "):P,ie=(P,K)=>K.split(" ").map(Qe=>X(Qe,Ce(P[Qe]))).join(""),B=P=>ie(l,P),pe=(P,K,Qe=!1)=>'<details class="folio" id="f'+P+'" '+(Qe?"open":"")+"><summary><i>"+ml(P)+"</i>"+ul[P-1]+'</summary><div class="ftext">'+(K||T("此页尚无记录。"))+"</div></details>",ue=(P,K,Qe,ot,Be=!1)=>{let g=te(K)&&te(Qe)&&+Qe>0,G=Be?100:g?+(100*st(+K/+Qe)).toFixed(1):null,qe=Be?"MAX · 已满级":b(K)?J(K)+" / "+J(Qe):"待记录";return'<div class="skmeter" style="--tone:'+ot+'"><div><b>'+P+"</b><span>"+qe+"</span><small>"+(G===null?"—":G+"%")+'</small></div><div class="skrail" role="meter" aria-label="'+Ze(P)+'" aria-valuetext="'+qe+'" '+(G===null?"":'aria-valuenow="'+G+'"')+'><i style="width:'+(G||0)+'%"></i></div></div>'},y=+s.level>=99,L='<div class="skstats">'+["力量","敏捷","智力","感知","魅力","幸运"].map((P,K)=>{let Qe=["str","agi","int","per","cha","luk"][K];return"<div><small>"+Qe.toUpperCase()+"</small>"+P+"<b>"+J(s[Qe])+"</b></div>"}).join("")+"</div>",R=l.时段||l.历法||"",ge=/黄昏|日落|暮|傍晚|夕阳/.test(R)?1:/星升|微光|永夜|子夜|夜晚|深夜|夜间|^夜$|夜色|凌晨|午夜|入夜|双月/.test(R)?2:0;if(ha.dataset.sky=ge,ha.dataset.weather=uo(l.天象与节庆),Mn("a15addr","<b>"+(w(l.地点)||"起源大陆")+"</b><span>"+([l.历法,l.时段&&!String(l.历法).includes(l.时段)?l.时段:"",l.天象与节庆].filter(b).map(w).join(" · ")||"创世圣历　·　旅程待启")+"</span>"),Mn("a15nav",is.map((P,K)=>'<button data-t="'+K+'" aria-pressed="'+(e===K)+'">'+an(["person36","pack36","sword","team","log","map","chest82"][K])+P+"</button>").join("")),e===0)ha.dataset.job=f?s.gender==="男"?1:s.gender==="女"?0:2:2,M=ri(s,l)+jl(s,l)+pe(2,L+(function(P,K,Qe){var Ln,ia,ra;const Be=["力量","敏捷","智力","感知"],g=["str","agi","int","per"].map(En=>K[En]),G=(Ln=P.journal)==null?void 0:Ln.潜能点,qe=Number.isSafeInteger(+G)&&+G>=0&&G!=null&&G!=="",mt=Number.isSafeInteger(+P.pointRev)?+P.pointRev:0;let nt=JSON.stringify(["主角",K.name,K.level,Be,g,G,mt,(ia=P.encounter)==null?void 0:ia.active]),St=oo.get(Qe);nt!==(St==null?void 0:St.sig)&&(St={sig:nt,adds:Be.map(()=>0)},oo.set(Qe,St));const mn=St.adds,yn=(ra=P.encounter)==null?void 0:ra.active,Rn=yn?"交锋结束后可分配。":qe?"每级获得 5 点。魅力与幸运由天命决定。":"尚未登记点数，核对后即可分配。",ea=(En,la,At,ae=!1,$="")=>'<button type="button" data-step="'+En+'" data-row="'+la+'" '+(ae?"disabled":"")+($?' aria-label="'+Ze($)+'"':"")+">"+At+"</button>";return St.paint=()=>{const En=mn.reduce(($,C)=>$+C,0),la=G-En,At=!!yn||!qe||St.sent||St.busy,ae="【自主加点】"+JSON.stringify({版本:mt,角色:"主角",类别:"潜能",余额:G,分配:Be.map(($,C)=>[$,mn[C]]).filter($=>$[1])});return'<div class="skbudget"><b>潜能点</b><strong>'+(qe?la:"—")+"</strong> 可用"+(En?"　·　已选 "+En:"")+"</div>"+Be.map(($,C)=>{const V=g[C],yt=V!=null&&V!==""&&Number.isFinite(+V),Ot=+V+mn[C];return'<div class="skstep"><span>'+Ze($)+" <small>"+(yt?V:"未定")+(mn[C]?" → "+Ot:"")+"</small></span>"+ea("-",C,"−",At||!mn[C],"减一点"+$)+"<b>+"+mn[C]+"</b>"+ea("+",C,"＋",At||!yt||la<1,"加一点"+$)+"</div>"}).join("")+(En?'<div class="skcheck">生命上限 +'+12*mn[0]+"　魔力上限 +"+(10*mn[2]+5*mn[3])+"</div>":"")+'<p class="alight">'+(St.sent?"已写入聊天，发送并收到确认后生效。":Rn)+"</p>"+(En?'<div class="skactions">'+ea("clear",0,"重置草稿",St.busy)+ea("ok",0,St.review?"写入聊天":"确认分配",At)+"</div>":"")+(St.review?'<div class="skcheck">'+Ze("主角")+" · 消耗 "+En+" 点，剩余 "+la+" 点。仅发送后才扣点。</div>":"")+(St.copy?'<textarea readonly rows="4" aria-label="手动复制加点指令">'+Ze(ae)+"</textarea>":"")},St.change=async(En,la,At)=>{if(St.busy)return;const ae=()=>{At.isConnected&&(At.innerHTML=St.paint())};if(En==="clear")mn.fill(0),St.sent=St.copy=St.review=!1;else if(!yn&&qe&&!St.sent)if(En==="ok"){const $=Be.map((C,V)=>[C,mn[V]]).filter(C=>C[1]);if(!$.length)return;if(St.review){St.busy=!0,ae();try{let C="【自主加点】"+JSON.stringify({版本:mt,角色:"主角",类别:"潜能",余额:G,分配:$});if(!(ut!=null&&ut.insertInput))throw 0;const V=await ut.insertInput(C);if(V===!1||(V==null?void 0:V.success)===!1)throw 0;St.sent=!0,St.copy=!1,oo.get(Qe)===St&&ha.hidden===!1&&mr()}catch{St.copy=!0,ii("请确认输入框，未写入时可复制下方指令。")}St.busy=!1}else St.review=!0}else En==="+"&&mn.reduce(($,C)=>$+C,0)<G&&mn[la]++,En==="-"&&mn[la]>0&&mn[la]--,St.copy=St.review=!1;ae()},'<div class="skpoints" data-book="stat">'+St.paint()+"</div>"})(c,s,"stat")+B("进阶条件 年龄 经验修正")+(s.job&&s.job!==l.表面身份?B("表面身份"):"")+X("性别",s.gender)+X("元素",s.element)+B("魔力状态 饥饱与体感 负面状态 武器耐久 护甲减伤 穿戴负重")+(b(l.侵蚀度)?ue("侵蚀",l.侵蚀度,100,"#d698fb"):"")+B("侵蚀阶段与影响"),!0)+'<button class="aback" id="motion15">'+(io?"恢复战斗动效":"减弱战斗动效")+"</button>";else if(e===6)M=sd(c);else if(e===1)M=pe(7,fd(l,X)+(function(P){let K=u(P).filter(mn=>mn.left!==0),Qe=P.journal||{},ot=Qe.负重,Be=Qe.容量,g=ot!=null?String(ot).split(/[/／]/):[],G=parseFloat(Be||g[1]),qe=parseFloat(g[0]),mt=g.length>1?ot:ot!=null&&Be!=null?ot+" / "+Be:ot,nt=wr.map((mn,yn)=>'<button data-sort="'+yn+'" aria-pressed="'+(yn===Dr)+'">'+mn+"</button>").join(""),St=K.reduce((mn,yn)=>mn+(yn.left>0?yn.left:0),0);return'<div class="pack36"><div><b>随身背包</b> <span>'+K.length+" 格 · "+St+" 件</span></div>"+(mt!=null?"<small>负重　"+Ze(mt)+"</small>":"")+"</div>"+(isFinite(qe)&&G>0?'<div class="load36"><i style="width:'+100*st(qe/G)+'%"></i></div>':"")+'<div class="sort36">'+nt+'<button id="find36" title="搜索物品" aria-label="搜索物品">'+an("search36")+"</button></div><input "+(Mi?"":"hidden")+' id="query36" aria-label="查找物品" placeholder="按名称、类型或描述查找" type="search" value="'+Ze(Mi)+'"><div id="grid36">'+Y()+"</div>"+(wa.length?'<div class="pending36"><div><b>'+Ze(wa.slice(-1)[0].name)+" ×"+wa.slice(-1)[0].qty+' 已丢弃</b><button id="undo36">撤销上次</button></div>'+(ut?"<small>"+wa.length+' 笔待同步 · 正文负重待更新</small><button id="send36" class="afill">核对并写入聊天</button>':"")+"</div>":"")+(!ut||K.length||wa.length?"":'<p class="alight">可在聊天中清点行囊，收录随身物品。</p>')})(c)+(Cn(d.items).length?"":B("药剂与干粮 素材与古物"))+(f?E("清点行囊","我找个方便的地方，清点一下身上的钱物和行装。"):""),!0);else if(e===2){let P=Cn(d.skills),K=Be=>/被动/.test((Be==null?void 0:Be.type)||(Be==null?void 0:Be.类型)),Qe=P.filter(Be=>Be&&!K(Be)&&!Be.disabled&&!Be.sealed&&Be.active!==!1),ot=Qe.length?Ut(s,0,!1,c):null;M=pe(8,U(Qe)+B("法术位")+(ot?F("实战参数",ot.kit.filter(Be=>Qe.some(g=>Bn(g)===Be.n)).map(Be=>{var g;return N(Be.n,X("类别",Ee[Be.k])+X("魔力",zs(Be))+X("实战倍率",Be.power.toFixed(2)+" ×")+X("射程",Be.range)+X("熟练度",(g=P.find(G=>Bn(G)===Be.n))==null?void 0:g.熟练度)+X("冷却",Be.cd.toFixed(1)+" 秒")+X("施法",Be.cast.toFixed(2)+" 秒")+X("招式",Be.desc||be[Be.fx]))}).join("")):""),!0)+pe(9,F("固有被动",U(P.filter(K).concat(Cn(d.passives))))+F("神明赐福",U(d.gifts))+B("信仰 宿命代价 生活技艺 种族被动 炼金配方"),!0)}else M=e===3?pe(12,so(m,ue,ie,N,E,T)+F("尚未相逢",X("异世羁绊",c.pledged))+(ut?E("自定义旅伴","我想加入一位自定义旅伴。姓名【】、来历【】、性格【】、武器【】、元素【】、小技能【】、大招【】、被动【】。请先安排合理的相遇，确认同行后再加入战局。"):""),!0):e===5?pe(11,'<div id="geo"></div>',!0):pe(10,dd(c,X,B,N,E),!0)+(ro?N("上回战报 · 尚须对照正文",'<div class="arecord">'+Ze(ro)+"</div>"):"")+k("页边小记")+'<textarea id="m15" rows="4" maxlength="1200" placeholder="这几行字，留给日后的自己。" aria-label="本次会话的私人笔记">'+Ze(Eo)+'</textarea><button class="aback" id="save15">收好这页</button>'+T("小记仅供自己翻阅，不会写入对话。");if(M.includes("data-ask")&&(M+=T("行动只写入草稿，发送后生效。")),ta.innerHTML=M,e===0&&ur(),e===5&&(l.地点||l.当前环境||(I=l.地理)!=null&&I.区域||(O=(de=l.地理)==null?void 0:de.地标)!=null&&O.length||(ve=(j=l.地理)==null?void 0:j.线)!=null&&ve.length||(H=(Ae=l.地理)==null?void 0:Ae.面)!=null&&H.length||l.附近地标||l.可行路线?Nr(c):Mn("geo",T("抵达后，根据已知地形绘图。"))),n)for(let P of ta.querySelectorAll("details"))P.open=i.includes(P.firstChild.textContent);ta.scrollTop=n&&(e!==5||o===Tr.key)?a:0,e===4&&(Fe("m15").oninput=P=>{Eo=P.target.value,os=!0},Fe("m15").onblur=()=>setTimeout(()=>{pl&&!ha.hidden&&(pl=!1,Er(Ke||{}))},250))}function $r(e,n){return n.asc?!e.released:e.id!==229||n.k!==2||n.n!==e.u||e.dream>=3}function Ml(e){if(e.burning&&oe>=e.burning&&(e.burning=0,ti(e,e,.13*e.hpMax),Hn(e,"解甲")),!(e.ascend>oe)||e.beats>=3||oe<e.nextBeat)return;e.nextBeat+=2.6,e.beats++;let n=e.id,o=Pn[e.el];un||gn("crest",e,o,1.6,{r:211,big:!0,sig:n,asc:!0});for(let a of kt(e))if(et(a)&&xt(e,a)<535){if(n||(a.sick=a.burn=a.stun=a.mute=a.slow=a.ice=a.root=0,ti(e,a,.82*e.at)),n===2&&(si(e,a,.88*e.at),a.mirror=.4),n===4&&(a.mp=Ie(a.mpMax,a.mp+32)),n===5){a.root=a.slow=0;for(let i of a.kit)i.k===1&&(i.left=0)}n===6&&(a.poise=100,a.guard=2.7,si(e,a,.56*e.at)),n===7&&(a.sprout=3.2),n===9&&si(e,a,.6*e.at),n===11&&(a.buff=3,a.mp=Ie(a.mpMax,a.mp+20)),un||gn("halo",a,o,.7,{r:59})}for(let a of Te(e))if(et(a)&&!a.immortal&&xt(e,a)<535){if(n===3&&Yo(e,a,{k:1,fx:"burn",power:.76,aoe:!0,el:"火"}),n===9&&(a.shield=a.leftOpening=0),a.ccImmune)continue;n===1&&(a.mp=Xe(0,a.mp-16),a.slow=2),n===4&&xt(e,a)<240&&Ur(a,e,-82),n===7&&(a.root=1),n===8&&(Ra(a,"神域冻结"),a.stun=a.ice=.9*(1-a.tenacity)),n===10&&(Ur(a,e,Ie(92,Xe(0,xt(e,a)-75))),a.exposed=2.6)}}function Fs(e,n,o){if(et(n)&&!n.immortal&&(e.id===223&&(o.n===e.u&&n.nail===e?(n.nail=null,Yo(e,n,{k:1,fx:"tick",el:"血",power:1.46}),Hn(n,"共鸣")):o.n===e.b&&(n.nail=e)),e.id===221&&o.n===e.u&&/鬼/.test(n.n)&&!n.dotImmune&&(n.burn=4,n.dot=e,n.tick=.5,n.venom=!0),o.k===1&&(n.slow||n.stun||n.burn||n.break||n.mute||n.root||n.exposed)))for(let a of kt(e))a.id===229&&et(a)&&(a.dream||0)<3&&(a.dream=(a.dream||0)+1,Hn(a,"残梦 "+a.dream+"/3","#ef93cf"))}function Go(e,n){if(n)for(let o of kt(e))o.id===226&&et(o)&&(o.cheer=(o.cheer||0)+n/e.hpMax)}function xo(e,n,o,a){let i=Pn[e.el],c=1+.06*le(4*a);A.save(),A.translate(n,o-49),A.scale(c,c),ma(0,0,i,92,.36);for(let s of[-1,1]){A.save(),A.scale(s,1),A.rotate(-.13*le(3*a));for(let l=0;l<7;l++){let d=98-8*l,f=62-14*l;Je([8,12,23,-10,d,-f-10,d-10,11-f,32,15+3*l],l%2?i+"c2":"#ffeabac9",1,!0),Je([23,7+2*l,d-3,-f],qt,1.5)}A.restore()}ft(0,-41,32,jt,2,.28),ft(0,-41,38,qt,1,.28),Zt(0,-53,8,jt);for(let s=0;s<12;s++)Zt(76*re(.524*s+a),46*le(.524*s+a)-5,s===e.id?10:3,jt);A.restore()}function Jo(e,n,o,a){let i=parseFloat(e);return!isFinite(i)||i<=0?n:st(i*((i<=15||/格|cell/i.test(e))&&!/px|像素/i.test(e)?100:1),o,a)}function vo(e){if(typeof e!="string")return e;let n=parseFloat(e);return/瞬发|无咏/.test(e)?0:n/(/毫秒|ms/i.test(e)?1e3:1)}tn("fold15",mr),tn("a15back",mr),tn("a15fight",()=>{z(),Ga="",mr(),$e.click()}),document.addEventListener("keydown",e=>{ha.hidden||e.key!=="Escape"||(e.stopImmediatePropagation(),Bt.hidden?mr():Ua(),e.preventDefault())}),Fe("a15nav").onclick=e=>{var o;let n=(o=e.target.closest("[data-t]"))==null?void 0:o.dataset.t;n!==void 0&&na(+n)},ta.onclick=async e=>{var i,c,s;let n=e.target;if(n.id==="codex84"){Fe("tide").append(Bt),Gi=-1,jr="",Hl(),Fe("close").focus();return}const o=(i=n.closest)==null?void 0:i.call(n,"[data-buddy]"),a=(c=n.closest)==null?void 0:c.call(n,"[data-zoom83]");if(o&&o.dataset.buddy!=null){Ei=+o.dataset.buddy,na(3);const l=ta.querySelector('[data-buddy="'+Ei+'"]');if(l==null||l.focus({preventScroll:!0}),l){const d=l.parentElement;d.scrollLeft=Ei===0?0:l.offsetLeft-d.offsetLeft-(d.clientWidth-l.offsetWidth)/2}return}if(a&&a.hasAttribute("data-zoom83")){const l=a.getAttribute("aria-pressed")!=="true";a.setAttribute("aria-pressed",String(l)),a.closest(".lead83").classList.toggle("expanded83",l);return}if(n.id==="motion15"&&(un=io=!io,un&&(Si=null,xa.remove()),na(0,!0)),n.id==="save15")try{if(!((s=ut==null?void 0:ut.storage)!=null&&s.set)||await ut.storage.set("leaf15",Eo)===!1)throw 0;ii("已收进本次会话的旅札。")}catch{ii("保存未成功，请在离开前另行复制。")}if(n.dataset.ask)try{if(!(ut!=null&&ut.insertInput)||await ut.insertInput(n.dataset.ask)===!1)throw 0;mr()}catch{let l=document.createElement("textarea");l.value=n.dataset.ask,n.after(l),l.select(),ii("请手动复制所选文字。")}};const Vo={永恒圣辉之躯:{regen:1.5,dotImmune:!0},夜幕的绝对庇护:{dodge:15,reduction:8},真龙之心脏:{hpPct:15,atkPct:12},不灭的灰烬之炎:{atkPct:15,dotImmune:!0},瀚海之息:{mana:4,mpPct:12},苍穹之轻羽:{speedPct:22,dodge:6},不动的山岳之铠:{defPct:20,shieldPct:18},永歌古树的眷顾:{regen:1.5,hpPct:12},绝对零度之冠:{ccImmune:!0},真理之黄金瞳:{crit:12},次元漫游者之匙:{dodge:16,speedPct:10},天籁之神圣咏叹:{castPct:20,mana:3}};function Br(e){return e?Array.isArray(e)?e:typeof e=="string"||Bn(e)?[e]:Object.entries(e).filter(([,n])=>n).map(([n,o])=>({name:n,...typeof o=="object"?o:{effect:o}})):[]}function Ra(e,n,o=0){var i;let a=(i=e.wind)==null?void 0:i.s;a&&((a.k||e===Q)&&tt(e.n+" · "+a.n+" 中断 · "+n),a.left=Xe(a.left,o),e.wind=null,e===Q&&(ci=a.n+" 中断 · "+n,qr=oe+1))}function Yi(){return!(qi||!ze||!Q||lt!=="deploy"&&lt!=="fight"||Cn(Ke==null?void 0:Ke.settledIds).includes(ze.encounter.id))}let Rr="";function Do(){if(!Yi())return;Rr=ze.encounter.id;const e=lt==="deploy"?"尚未接战，现在撤走不会消耗技能、物品或体力。":"全队停止交战，保留现有伤势和消耗。";Fi("撤离战场",'<div class="vhead"><b>'+Ze(Ht())+"　·　"+Cr(oe)+"</b>"+e+"本场不计胜负，经验为零。"+(ut?"结果写入聊天框后，请点发送继续旅程。":"可以返回战役地图或重新挑战。")+'</div><div class="way14">'+Gn("retreat",ut?"确认撤退并写入聊天":"确认撤退",!0)+Gn("cancel",lt==="deploy"?"继续布阵":"留在战场")+"</div>")}function zl(e){return e.aid?e.fx==="heal"?"愈":e.fx==="shield"?"盾":"颂":/乖离|断界|撕裂空间/.test(e.n)?"裂":/财宝|宝具|剑雨|千刃|箭雨/.test(e.n)?"锋":e.fx==="chain"||e.fx==="dash"?"斩":e.el}function ki(e,n){const{x:o,y:a,color:i,r:c,style:s,face:l}=e;let d="#fff7db",f="#1b1034",m="#ffcc62",b=le(ln*n),w=1-n,k=1-w*w*w,T=st(2.3*w);function X(N,E,U=0){for(let M=0;M<N;M++)A.save(),A.rotate(U+M*On/N),E(M),A.restore()}function F(N,E,U,M,te,J){let Ce=U-N,ie=M-E,B=te/Xe(.01,nn(Ce,ie));Je([N,E,N+.72*Ce+ie*B,E+.72*ie-Ce*B,U,M,N+.72*Ce-ie*B,E+.72*ie+Ce*B],J,1,!0),Je([N,E,U,M],d,.24*te)}if(A.save(),A.translate(o,a-16),A.scale(l*c/175,c/175),A.lineJoin="round",A.globalAlpha=T,ft(0,8,171*k,i,4*w,.43,i+"21"),ft(0,8,182*k,d,1.8,.43),ma(0,-18,i,137*(.4+w),.6*w),s==="裂"){A.rotate(-.24);for(let N of[-1,1]){A.save(),A.scale(N,N);for(let E=0;E<4;E++){let U=180*k+17*E,M=b*(13+12*E);Je([.94*-U,0,-44,M,16,.6*M,U,-11],E%2?m:"#cf234b",6*w+1)}A.restore()}Je([-254*k,0,-32,-34*b,250*k,0,39,31*b],f,1,!0),F(-257*k,0,261*k,0,7+7*b,"#ff513f");for(let N=0;N<3;N++)A.save(),A.rotate(1.1),ft(0,0,109*b,N===1?d:m,4,.28),A.restore()}else if(s==="锋"||s==="金")for(let N=-3;N<=3;N++){let E=st(3.9*(n-.064*Me(N))),U=40*N,M=36-20*Me(N);if(E>0){let te=U+95*(1-E),J=M-255*(1-E);ft(U,M,32*E,m,3*w,.29),F(te+67,J-156,te,J,10,m),Je([te+27,J-59,te+57,J-47],d,4),Zt(te,J,16*b,d)}}else if(s==="斩"||s==="血")for(let N=0;N<5;N++){let E=st(3.5*(n-.101*N)),U=le(E*ln);U<=.01||(A.save(),A.rotate(2.07*N-.66),F(-212,61*E-24,397*E-171,4,17*U,N%2?i:d),ft(0,0,145,i,9*U,.52,null,3*E,3*E+1.84),A.restore())}else if(s==="雷")for(let N=-2;N<=2;N++){let E=55*N,U=17-22*Me(N),M=st(5*(n-.086*Me(N)));if(!M)continue;let te=[E,U];for(let J=1;J<8;J++)te.push(E+27*le(7*J+N+Math.floor(13*n))*M-6*J,U-43*J*M);Je(te,"#7144cf",15*w),Je(te,i,10*w),Je(te,d,4*w),Zt(E,U,22*b,d),ft(E,U,44*M,i,2,.34)}else if(s==="冰"||s==="岩")for(let N=-3;N<=3;N++){let E=37*N,U=27-19*Me(N),M=le(ln*st(1.27*(n-.07*Me(N)))),te=(209-28*Me(N))*M;Je([E-18,U,E-25,U-.72*te,E+12*N,U-te,E+19,U-.6*te,E+16,U+6],s==="岩"?"#8f4932":"#2669ae",0,!0),Je([E+16,U+6,E+12*N,U-te,E+19,U-.6*te],d,0,!0),Je([E-18,U,E+12*N,U-te,E+12,U-12],i,0,!0),Zt(E+12*N,U-te,10*M,d)}else if(s==="火"){for(let N=0;N<14;N++){let E=128*le(2.4*N)*k,U=46*re(2.4*N),M=(99+70*re(4*N))*b;Je([E-27*w,U,E+12,U-.52*M,E-13,U-M,E+29,U-.34*M,E+23*w,U],N%2?"#ff5b24":"#ffab21",0,!0),F(E,U,E+12,U-.68*M,10*w,d)}ft(0,0,127*b,m,5,.61,null,ln,On)}else if(s==="盾"||s==="光"){for(let N=-2;N<=2;N++){let E=62*N;Je([E-31,-263,E+24,-263,E+6,12,E-19,12],i+"5e",1,!0),Zt(E,-177*b+38*Me(N),15*b,d)}A.translate(0,-48),A.scale(b,b),Je([0,-78,74,-55,63,12,0,71,-63,12,-74,-55,0,-78],i,6),F(0,42,0,-74,11,d),F(-41,-21,41,-21,6,d);for(let N of[-1,1])for(let E=0;E<5;E++)F(53*N,10*E-25,N*(197-19*E),32*E-137,10,i)}else if(s==="森"||s==="愈"||s==="毒"){X(9,N=>{let E=(94+N%2*38)*b;Je([0,0,-28,.76*E,0,E,28,.76*E,0,0],N%2?i:d,3),Zt(0,E,9,d)},.85*n);for(let N=0;N<8;N++){let E=135*le(4*N+2*n),U=31-(n+.17*N)%1*184;s==="愈"?(Ct(d,E-10,U-2,20,4),Ct(d,E-2,U-10,4,20)):ft(E,U,13*b,i,2,1,i+"8d")}}else if(s==="水"||s==="风")for(let N=0;N<9;N++){let E=6*n+1.87*N,U=N*(s==="风"?13:6),M=(143+28*le(3*n+N))*k;ft(0,21-U,M,i,13*w,.35,null,E,E+3.85),ft(0,19-U,M+5,d,3*w,.35,null,E,E+2.8),Zt(re(E)*M,21-U+le(E)*M*.35,9,d)}else if(s==="音"||s==="颂")for(let N=0;N<5;N++){let E=[];for(let J=-158;J<=158;J+=7)E.push(J,12*N-42+42*le(.02*J-8*n)*b);Je(E,i,2.6);let U=18+8*N,M=E[U],te=E[U+1];ft(M,te,10,d,1,.71,i),Je([M+9,te,M+9,te-43,M+28,te-36],d,4)}else s==="夜"&&ft(0,-27,88*b,i,6,1,f),X(6,N=>{ft(0,-31*b,119*b,i,2,.35),Zt(123*b,0,13,d)},1.9*n),Zt(0,-17,82*b,d);for(let N=0;N<(Sn?12:22);N++){let E=2.4*N+k,U=(105+N%5*23)*k;Zt(re(E)*U,le(E)*U*.54-79*n,(3+N%6)*b,N%3?i:d)}A.restore()}tn("retreat",Do);const xa=document.createElement("canvas");xa.id="castWing361",xa.setAttribute("aria-hidden","true");let wo=!1;function gr(e,n,o,a,i){un||(Si={a:e,s:n,b:o,t:Si&&Si.a.enemy===e.enemy?.19:0,d:a?1.35+.12*a.length:1.36,chain:a,name:i})}let Fr=[],Ya=[],Wo=0,Sl=-1;function hs(){Fr=[0,1].map(()=>({cd:0,n:0,last:"",pair:"",types:{}})),Ya=[],Wo=0,Sl=-1}function Un(e,n){return n&&e!==n&&e.enemy===n.enemy&&et(e)&&et(n)&&!e.spent&&!n.spent&&!e.stun&&!n.stun&&!e.powerLock&&!n.powerLock&&xt(e,n)<=530}function us(e,n){let o=(a,i)=>e===a&&n===i||e===i&&n===a;return o("冰","火")?["霜焰裂斩","#ffac78",1.34]:o("水","雷")?["潮雷贯流","#76dfff",1.24]:o("风","火")?["风卷燎原","#ffc150",1.28]:o("光","夜")?["日月交辉","#eab1ff",1.2]:["交错追击","#ffe08e",1.18]}function Ll(e){return e.n?Object.entries(e.types).map(([n,o])=>n+" ×"+o).join("、"):"未触发"}function gs(){let e=Ye&&!Ye.enemy?Ye:Q,n=qn.filter(o=>o!==e&&et(o)).map(o=>'<div class="jr"><b>'+Ze(o.n)+" · "+o.el+"</b><span>"+(xt(e,o)/100).toFixed(1)+" 格　"+(Un(e,o)?us(e.el,o.el)[0]:"距离过远或无法行动")+"</span></div>").join("");Fi("小队连携",'<div class="vhead"><b>'+Ze(e.n)+" · "+e.el+"　/　"+(lt==="deploy"?"站位预览":"协作记录")+"</b>我方 "+Ll(Fr[0])+"　敌方 "+Ll(Fr[1])+"</div>"+n+"<h3>队友指令</h3>"+["均衡","集火","护卫"].map((o,a)=>Gn("stance"+a,o,a===Wo)).join(" ")+"<p>集火跟进锁定目标，护卫拦截敌方突击。谨慎者优先避险，冷静者盯紧读条，游击者绕后。</p><h3>奥义接力 · 6 秒</h3><p>相邻两棒相距 5.3 格内，不同成员先后成功释放大招，后手威力提升 18% 至 34%。第三、四人各追加 12%，四人后重置。普攻与小技能无法触发。冰火裂斩，水雷贯流，风火燎原，光夜与支援得盾。</p>"+Gn("cancel","返回战场",!0))}function yo(e,n){let o=(Yn==null?void 0:Yn.u)||Ye,a=e===(o==null?void 0:o.cell)&&!o.enemy,i=e===Sl||e===Xo;if(!nd(e)&&!a){if(i&&(Yn!=null&&Yn.el))for(let f of[-1,1])Je([n.x-25,n.y+25*f,n.x+25,n.y-25*f],"#ff594d",8);return}let c=qn.find(f=>f.cell===e),s=n.x,l=n.y,d=a?"#ffca40":i?"#ddffff":c?"#73bdff":"#50fff1";Ct(a?"#da82157a":i?"#00dca696":c?"#08418f94":"#004f7196",s-47,l-45,94,90),A.strokeStyle=a?"#ffbd2c":i?"#d8fff4":"#6ff5e789",A.lineWidth=a||i?6:2,A.strokeRect(s-46,l-44,92,88);for(let f of[-1,1])for(let m of[-1,1]){let b=s+43*f,w=l+41*m,k=a||i?23:13,T=[b-k*f,w,b,w,b,w-m*k];Je(T,"#062435",9),Je(T,d,5)}if(c)(a||i)&&ni(s,l+23,a?"选中":"换位",a?"#ffea8b":"#edffff",Sn?26:19);else{let f=i?16:8;Ct("#031d3bd9",s-f-2,l-4,2*f+4,8),Ct("#031d3bd9",s-4,l-f-2,8,2*f+4),Ct(d,s-f,l-2,2*f,4),Ct(d,s-2,l-f,4,2*f)}}tn("bond13",gs),tn("restart",()=>{if(lt!=="deploy"||!Ya.length)return;let{list:e,u:n}=Ya.pop();qn.forEach((o,a)=>Object.assign(o,we(e[a]),{cell:e[a]})),Ye=n,Ka("pick"),Pa(!0)});let aa,_i=!1,fi=0,Cl=0,Ko="";function bs(e,n,o,a,i){let c=i?.176:.233,s=o%6,l=Math.floor(o/6)%16,d=l%8,f=Math.floor(o/96)%4,m=[[38,45,50,53,57,64],[34,41,46,50,53,60],[41,48,53,57,60,65],[36,43,48,52,55,62],[31,38,43,46,50,57],[34,41,46,50,53,57],[36,43,48,52,55,60],[33,40,45,49,52,57]][d],b=[69,0,72,74,0,76,77,0,74,72,0,69,72,0,69,65,0,67,64,0,0,0,67,69,70,0,74,79,77,74,77,0,74,69,0,65,67,0,72,76,0,74,73,0,0,69,0,0,81,0,79,77,76,74,77,0,74,72,0,70,69,0,72,77,0,81,79,0,76,72,0,67,70,0,74,77,0,79,82,0,81,77,0,74,76,0,72,67,69,70,69,0,67,64,0,61],w=b[o%96];function k(X,F,N,E="sine",U=.009,M=0,te=!1){let J=e.createOscillator(),Ce=e.createGain(),ie=a+M,B=440*2**((X-69)/12);J.type=E,J.frequency.setValueAtTime(B,ie),te&&J.frequency.exponentialRampToValueAtTime(44,ie+.145),Ce.gain.setValueAtTime(1e-4,ie),Ce.gain.linearRampToValueAtTime(N,ie+U),Ce.gain.exponentialRampToValueAtTime(1e-4,ie+F),J.connect(Ce),Ce.connect(n),J.start(ie),J.stop(ie+F+.01)}if(f===1&&(w=[74,0,77,81,0,76,74,72,70,65,0,62,65,0,69,72,69,65,67,0,0,64,67,72,74,0,70,67,65,62,65,0,62,70,74,77,76,0,72,67,0,64,61,64,69,73,0,0][o%48]),f===2&&l<8&&(w=s%3?0:m[s?4:3]),!s){k(m[0],7*c,.079,"triangle",.048);for(let X of[2,3,4])k(m[X],8*c,.023,"triangle",2*c)}s===3&&k(m[1],3*c,.054,"triangle");let T=m[[2,4,5,3,4,5][s]]+(l%4==2&&s>3?12:0);if(k(T,4*c,.047,"triangle"),k(T+12,.34,.016),w){let X=c*(b[(o+1)%96]?1.4:2.68);k(w,X,.079,"sine",.045),k(w+12,X,.018,"sine",.064),k(w-12,X,.023,"triangle",.035,.012)}return(f===3||f===1&&l>7)&&!s&&(k(m[2]+12,6*c,.04,"triangle",.12),k(m[4],5*c,.024,"sine",.08)),f===3&&s%3==2&&k(m[4],1.2*c,.038,"triangle",.008,.5*c),i&&((s===0||s===3||s===5&&l%2)&&k(50,.39,s===0?.15:.09,"sine",.004,0,!0),(s===3||s===1&&d===7)&&k(62,.17,.028,"triangle",.004,0,!0),s!==5&&s!==2||k(m[3]+12,.148,.023,"triangle")),c}function Al(){Sa=!_i;try{Sa&&($a??($a=new(window.AudioContext||window.webkitAudioContext)),aa??(aa=(function(e){let n=e.createGain(),o=e.createDelay(),a=e.createGain(),i=e.createBiquadFilter();return i.frequency.value=2180,n.connect(i),i.connect(e.destination),i.connect(o),o.delayTime.value=.29,o.connect(a),a.gain.value=.21,a.connect(e.destination),n})($a)),$a.resume()),aa&&aa.gain.setTargetAtTime(Sa?1:0,$a.currentTime,.03)}catch{Sa=!1}Mn("sound",an(Sa?"sound":"mute")),Fe("sound").setAttribute("aria-pressed",Sa)}setInterval(()=>{if(!Sa||!aa||$a.state!=="running")return;let e=lt==="fight"&&!Xt.hidden&&fa.hidden,n=!(document.hidden||ut&&Xt.hidden||e&&Wt),o=$a.currentTime,a=n?e?"battle":"road":"off";if(Ko!==a&&(Ko=a,Cl=0,fi=o+.03,aa.gain.setTargetAtTime(n?1:0,o,.06)),n)for(fi=Xe(o+.009,fi);fi<o+.13;)fi+=bs($a,aa,Cl++,fi,e)},55);let $i="",Bi="",Qa=!1;function qa(){var e;return ut&&Bi&&$i&&((e=Ke==null?void 0:Ke.encounter)==null?void 0:e.id)===Bi&&bi(Ke)}function va(){return qa()?'<div class="relay13">'+Gn("draft",Ti?"再次写入聊天":"写入聊天，继续冒险　›",!0)+Gn("copy","复制战果")+"<small>写入后点发送，下一轮结算。相同编号只计一次。</small></div>":""}async function Pl(e=!1){var a;if(!qa()||Qa===Bi)return;const n=Bi,o=$i;Qa=n;try{if(e||typeof ut.insertInput!="function"){if(!e||!((a=navigator.clipboard)!=null&&a.writeText))throw Error();await navigator.clipboard.writeText(o),Wa("战果已复制，粘贴到聊天后发送")}else{const i=await Promise.race([Promise.resolve(ut.insertInput(o)),new Promise(c=>setTimeout(()=>c(!1),3200))]);if(i===!1||(i==null?void 0:i.success)===!1)throw Error();Bi===n&&qa()&&(Ti=!0,dr(),$e.textContent=o.includes("全队撤退")?"已撤退 · 待发送":"战果 · 待发送")}}catch{if(Bi!==n||!qa())return;Fi("手动发送战果",'<p>未确认写入，请先核对输入框。若为空，请复制下方战果。</p><textarea readonly id="report">'+Ze(o)+"</textarea>"+Gn("backchat","返回对话",!0)+" "+Gn("cancel","查看战报")),Fe("report").select()}finally{Qa===n&&(Qa=!1)}}const xs=["小怪","精英","小首领","大首领"];let Ta=[],Gr=-4,_a=[];const br=(e,n)=>e.drawn===n||e.drawn==="天命·风怒";function xr(e,n=Math.random){let o=e.force35>=5,a=o?"天命·风怒":["疾影","裂锋","定风"][Math.floor(3*n())];if(e.force35=o?0:e.drawn===a?Ie(5,e.force35+1):1,e.drawn=a,e.signDue+=e.drawGap,Hn(e,a+(o?"":" ×"+e.force35),"#9bffdf",!0),tt(e.n+" 抽得 "+a+" · 风势 "+e.force35+" 层"),gn("halo",e,"#94ffda",.82,{r:108}),o)for(let i of Te(e))et(i)&&(Yo(e,i,{k:1,fx:"break",power:2.6,el:"风",n:a}),gn("slash",i,"#7bffdb",.48,{ang:1.4,r:109}))}function $n(e,n){e.ostrich||(e.phase=2,e.ostrich=!0,e.hp=Xe(1,e.hp),e.form="疾风鸵鸟",e.flee={x:e.enemy?1750:-750,y:e.y},Ra(e,"化羽"),e.plan=e.dest=null,e.stun=e.slow=e.burn=e.ice=e.root=e.mute=0,e.powerLock=!1,e.ccImmune=e.dotImmune=!0,e.face=e.enemy?1:-1,Hn(e,"疾风鸵鸟","#ffeab7",!0),tt(e.n+" 化为疾风鸵鸟，免疫致死伤害并撤离"),gn("halo",e,"#ffd585",.9,{r:106})),e.moving=!0,e.stride+=18*n,e.x+=500*e.face*n,(e.x-e.flee.x)*e.face>=0&&(e.fled=!0,oa("撤离"),tt(e.n+" 已安全逃走"))}function cd(e){var n;return((n=String(e||"").match(/雷暴|雷雨|暴雨|大雨|晴朗|风雪|暴雪|浓雾|烈日|强风|沙暴|极夜/))==null?void 0:n[0])||""}function vr(e){let n=(e==null?void 0:e.encounter)||{},o=(e==null?void 0:e.journal)||{},a=n.environment||n.环境||n.description||n.环境描写||o.当前环境||n.地形||n.place||o.地点;return Ma(a,340)||""}const vs={65:["逆鳞·追猎","猎","dash"],66:["影缝·噤声","默","chain"],67:["亡者点名","墓","drain"],68:["蚀城毒雨","瘟","poison"],69:["断脊震地","怒","stun"],70:["梦隙·失语","魇","slow"],71:["坍缩界线","裂","break"],72:["红月回流","血","drain"],73:["黑钨重炮","械","aoe"],74:["镜像·残响","像","hit"],95:["夺旗号令","契","drain"],96:["双首瘴息","瘟","poison"],97:["迷宫回钩","拖","stun"],98:["血宴终曲","血","drain"],99:["灼鳞焚野","烬","burn"],100:["冰镜反照","碎","freeze"],101:["虬根封路","锁","slow"],102:["黄金裁决","金","break"],103:["群星坍缩","裂","break"],168:["狼后追迹","猎","dash"],169:["破寨战鼓","震","stun"],170:["涌潮回弹","潮","slow"],171:["蛛网迷障","蛊","poison"],172:["灼沙尾针","瘟","poison"],173:["铁轨爆雷","械","aoe"],174:["高空俯冲","翎","chain"],175:["巡夜挽歌","墓","drain"],176:["熔甲迸裂","炉","burn"],177:["严冬獠牙","碎","freeze"],178:["沉眠孢子","眠","stun"],179:["折光奇点","井","slow"]};function Qo(e){let n=vs[e.id];if(!n)return;let[o,a,i]=n;return vt({name:o,type:"大招",element:e.el,fx:i,tag:a,power:i==="chain"?2.94:3.78,mp:st(Ve(.16*e.mpMax),20,95),cd:24,cast:i==="dash"?1.45:2.48,range:i==="dash"?455:675,aoe:!0,radius:i==="chain"?151:231,effect:li[a].split(" ")[1]},e)}let Fa="",ja=0,qi=null;const Gs={wall:{n:"棱晶壁垒",cost:24,cast:.65,cd:14,el:"冰",detail:"点空地筑起纵向三格晶墙，最多维持 12 秒。两边的直射都会被挡住。"},ram:{n:"攻城震波",cost:18,cast:.52,cd:8,el:"岩",detail:"点一处工事，震碎木栅或城门，对附近的墙体也造成 5 点破坏。"}};function Jr(e,n,o,a=0){let i=Ia[e];i&&!i.block&&(i.block=!0,_a.push({...we(e),j:e,p:i,hp:o,kind:n,cap:o,until:a}))}function Uo(e,n,o){e.hp&&(e.hp=Xe(0,e.hp-n),gn("impact",e,"#ffce77",.46,{r:66}),e.hp||(e.p.block=!1,echoGround.shatter(e,o),tt(o.n+" 击破"+e.kind),oa("击破"+e.kind)),e.hp?e.lastHit36=oe+.72:Hn(e,"击破"+e.kind,"#ffd181"))}function Zo(e){return[e,e-26,e+26].filter(n=>Va(n)&&!Ia[n].wet&&!jn.some(o=>et(o)&&(Ci(o)===n||xt(o,we(n))<62)))}function Js(){if(Fa)return Fa="",void Wa("已取消选点");if(!ze||lt==="end"||qi)return;let e=lt==="fight"&&et(Q)&&!Q.spent&&!Q.ostrich;Fi("战场工事",'<div class="vhead"><b>战术施法　·　'+Math.floor(Q.mp)+" MP</b>"+(e?oe<ja?"共用冷却还剩 "+(ja-oe).toFixed(1)+" 秒":"选点时战场暂停，拖动画面可查看远处。":"开战后由主控施放，无法行动时不可用。")+"</div>"+Object.entries(Gs).map(([n,o])=>"<h3>"+o.n+"　·　"+o.cost+" MP</h3><p>"+o.detail+"<br>咏唱 "+o.cast+" 秒，战术冷却 "+o.cd+" 秒，射程 7 格。</p>"+(e&&oe>=ja&&Q.mp>=o.cost?Gn(n,n==="ram"?"选择破坏目标":"选择筑墙位置",!0):"")).join("")+(echoGround.describe()?"<h3>元素地形</h3><p>"+echoGround.describe()+"</p><p>破坏后产生半径 1.74 格、持续 6 秒的地表效果，敌我双方都会受到影响。火与毒的地形伤害不致死。大范围法术、首领阵式和攻城震波都能破坏地物。</p>":"")+"<h3>攻守要领</h3><p>城门耐久 5，城墙 9，岩障 4，木栅 2。普攻破坏 1 点，主动技 2 点，破甲招式 3 点。攻破后立即恢复通行。范围法术可越墙，直射和冲锋会被工事拦截。</p>"+Gn("cancel","返回"))}function oi(e){return Wa(e),!1}function Vr(e){let{x:n,y:o,kind:a,hp:i,cap:c}=e,s=a==="城门",l=a==="晶墙";if(A.save(),A.translate(n,o),ft(0,13,51,null,0,.35,"#12132d9c"),i){if(l)for(let d=-1;d<=1;d++){let f=24*d,m=26*Me(d)-87;Je([f-17,10,f-18,m+32,f,m,f+16,m+27,f+17,10],"#4087c1",2,!0),Je([f-14,6,f-13,m+32,f,m+5,f-3,5],"#a3ffef",2,!0),Je([f+1,m+10,f+11,m+32,f+4,-8],"#68d6f9",2,!0)}else if(a==="岩障")for(let d of[-20,19,0]){let f=d?-16:-41;Je([d-23,9,d-25,f,d-10,f-14,d+16,f-11,d+24,7],"#625264",1,!0),Je([d-23,f,d-9,f-13,d+13,f-10,d+1,f+4],"#c5abb1",1,!0)}else{Ct("#292538",-46,-68,92,80);for(let d=0;d<5;d++)for(let f=0;f<3;f++){let m=30*f-44,b=15*d-64;Ct((d+f)%2?"#8b869c":"#797d95",m,b,28,13),Ct("#c7c6ca",m,b,27,3)}for(let d=-39;d<41;d+=30)Ct("#494659",d,-82,19,16),Ct("#b1aec1",d+2,-81,15,11),Ct("#f0dfc4",d+2,-82,15,4);if(s){Ct("#352033",-33,-46,66,57),Ct("#352033",-24,-55,48,10);for(let d=-27;d<27;d+=11)Ct("#a9603a",d,-45,9,55),Ct("#da9655",d,-44,3,54);for(let d of[-34,-7])Ct("#452839",-30,d,60,7);Ct("#ffcf72",-7,-25,14,11),Je([-18,-99,20,-99,20,-72,0,-60,-18,-72],"#922e45",1,!0),Zt(1,-84,10,"#ffe0a2")}else i<c&&Je([-3,-61,9,-40,-9,-22,0,1],"#372c48",5)}Ct("#2a1932",-40,15,80,10),Ct(l?"#8ffce9":s?"#ffbf58":"#ece2fb",-38,17,76*i/c,6),e.lastHit36>oe&&ni(0,-47,i+"/"+c,"#fff1bb",Sn?21:16),A.restore()}else{for(let d=0;d<6;d++)Ct("#8b8695",14*d-46,13-d%2*16,12,8);A.restore()}}function ji(e,n,o,a){let i=n.x-e.x,c=n.y-e.y,s=i*i+c*c,l=st(((o.x-e.x)*i+(o.y-e.y)*c)/(s||1));return nn(o.x-e.x-l*i,o.y-e.y-l*c)<=a?l:1/0}function er(e,n){return _a.some(o=>o.hp&&ji(e,n,o,50)<1/0)}function pd(e,n){let o,{w:a,a:i}=e,c=e.pos,s=st(1-(e.delay-n)/e.d),l={x:dn(e.origin.x,e.x,s),y:dn(e.origin.y,e.y,s)},d=1/0;for(let f of _a)if(f.hp){let m=ji(c,l,f,51);m<d&&(d=m,o=f)}for(let f of Te(i))if(et(f)&&!f.ostrich){let m=ji(c,l,f,(f.boss?44:31)+(a.s.k?9:3));m<d&&(d=m,o=f)}return e.pos=l,!!o&&(e.delay=0,o.p&&o.cap?(Uo(o,a.s.fx==="break"?3:a.s.k?2:1,i),un||gn("halo",o,Pn[a.s.el],.42,{r:69}),tt(i.n+" · "+a.s.n+" 被"+o.kind+"拦截"),!0):(o!==a.b&&Hn(o,"截击","#ffe096"),a.b=o,a.x=o.x,a.y=o.y,md(i,a),!0))}tn("fort35",Js);const ws="way.bag.36",wr=["全部","补给","材料","装备","其他"];let yr=!1,wa=[],kr="",Dr=0,Mi="",Ga="",ko=0,t=Promise.resolve(),r=!!ut;const p=["药剂与干粮","素材与古物"],h=e=>typeof e=="number"?e:/^\d+$/.test(e)?Number(e):NaN;function u(e=Ke){var l,d;const n=(e==null?void 0:e.hero)||{},o=(e==null?void 0:e.journal)||{},a=(e==null?void 0:e.kit)||{},i=[],c=new Map;function s(f,m,b){if(f==null)return;let w=typeof f=="string"?f.trim():String(f.name??f.名称??f.名字??f.n??"").trim(),k=h(f.count??f.数量??f.qty??1);if(typeof f=="string"){let J=w.match(/^(.+?)\s*(?:[xX×*]\s*(\d+)|(\d+)\s*[个包枚份瓶支组块只张件粒根袋朵颗片])$/);J&&(w=J[1].trim(),k=+(J[2]??J[3]))}if(!w||k===0||m!=="items"&&i.some(J=>J.src==="items"&&J.name===w))return;let T=f.id??f.uid??f.编号,X=JSON.stringify([m,w,T??null]),F=(c.get(X)||0)+1;c.set(X,F);let N=X+"#"+F,E=String(f.type||f.类别||f.category||""),U=E+w,M=/补给|药|饼|粮|汤|食|酒|水壶|面包|果|肉|饮/.test(U)?1:/装备|武器|剑|杖|盔|弓|甲|盾|帽|靴|戒|刀|斧|披风/.test(U)?3:/素材|材料|矿|晶|羽|皮|草|木|石|花|铁|骨|丝|鳞|叶/.test(U)?2:4,te=f.equipped||f.已装备||[...$o,"手足"].some(J=>[o[J],Bn(o[J])].includes(w))||o.主手==null&&n.weapon===w?"穿戴中":f.locked||f.锁定||f.discardable===!1||f.不可丢弃||f.bound?"已锁定":!Number.isSafeInteger(k)||k<1?"数量待核对":"";i.push({v:f,src:m,i:b,name:w,n:k,key:N,tag:X,ord:F,uid:T,cat:M,lock:te,kind:E,desc:f.effect||f.desc||f.description||f.效果||f.描述||"",quality:f.rarity||f.品质||""})}Cn(a.items).forEach((f,m)=>s(f,"items",m));for(let f of p){let m=o[f];(Array.isArray(m)?m:typeof m=="string"?m.split(/[、，,；;\n]/):[]).forEach((b,w)=>{/^(?:无|暂无|空|无记录|—)$/.test(b)||s(b,f,w)})}for(let f of i){f.copies=c.get(f.tag);let m=wa.filter(b=>b.key===f.key&&b.before===f.n&&b.copies===f.copies);f.left=f.n-m.reduce((b,w)=>b+w.qty,0),/晨曦回溯铜币/.test(f.name)&&(Q!=null&&Q.revived)&&lt!=="idle"&&ut&&((l=ze==null?void 0:ze.encounter)==null?void 0:l.id)===((d=e==null?void 0:e.encounter)==null?void 0:d.id)&&!Cn(e==null?void 0:e.settledIds).includes(ze.encounter.id)&&(f.lock="战果待核销")}return i}function x(){const e=JSON.parse(JSON.stringify(wa));t=t.then(async()=>{var n;try{if(ut){if(!((n=ut.storage)!=null&&n.set)||await ut.storage.set(ws,e)===!1)throw 0}else throw 0}catch{ii("变动仅在当前页面有效，请及时核对。")}})}function v(e){if(!ut||!(e!=null&&e.kit)||!wa.length||!Array.isArray(e.kit.items)&&!p.some(a=>{var i;return(i=e.journal)==null?void 0:i[a]}))return;let n=u(e),o=wa.length;wa=wa.filter(a=>!Cn(e.kit.dropIds).includes(a.id)&&n.some(i=>i.key===a.key&&i.n===a.before&&i.copies===a.copies&&(!i.lock||i.lock==="战果待核销"))),o!==wa.length&&x()}function S(e){var o,a;if(!wa.length)return(o=e==null?void 0:e.kit)==null?void 0:o.items;let n=u(e);return Cn((a=e==null?void 0:e.kit)==null?void 0:a.items).filter((i,c)=>n.some(s=>s.src==="items"&&s.i===c&&s.left>0))}function D(){!ze||!Q||Q.revived||lt!=="deploy"&&lt!=="fight"||(Q.revive=Ut(ze.hero,0,!1,ze).revive),ba!==1||ha.hidden||na(1,!0)}function fe(e){let n=e.name,o=/箱|盒/.test(n)?9:/钥匙/.test(n)?0:/币|钱|金锭/.test(n)?1:/羽|笔/.test(n)?2:/草|花|叶|枝/.test(n)?3:/面包|饼|粮|肉/.test(n)?4:/信|纸|卷|书|地图|路引/.test(n)?5:e.cat===1?6:e.cat===2?7:e.cat===3?8:9,[a,i]=[["#ffc873","M13 28l15-15m-20 20 5-5m-2-2 5 5m0-10 4 4M35 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0"],["#efb65a","M7 15a13 13 0 1 0 26 8A13 13 0 0 0 7 15ZM20 9l3 8 6 3-6 3-3 8-3-8-6-3 6-3Z"],["#8bd4ee","M8 34 26 13M10 31C8 15 19 6 34 5l-4 12-6 2 4 1Q22 30 10 31Z"],["#7fdbad","M8 34 26 13M16 26Q12 6 34 5 33 23 16 26ZM12 30Q2 26 6 15 16 20 12 30ZM14 29Q23 21 33 27 26 36 14 29Z"],["#eea561","M5 20Q17 4 30 10 40 15 34 24 19 36 8 30 3 28 5 20ZM10 15l4 6m3-11 5 7m2-8 5 6"],["#ecca94","M8 9h24l-3 22H6Zm0 0q-2-5 3-5h21q5 0 0 5M6 30q-3 5 2 5h21q4-1 0-5M13 15h12m-13 5h8m-8 5h6"],["#ff8c89","M16 8h8v6c15 9 10 21-4 21S1 23 16 14ZM14 4h12v5H14ZM9 22q5-3 11 0t11 0M17 27h6m-3-3v6"],["#8bc5ff","M5 24l6-10 4 2L23 4l5 11 5-2 2 13-15 10Zm10-8 5 20 8-21M23 4l-3 32m8-21-2 10 7-12M5 24l10 2"],["#ceb5fd","M6 33l9-9m-7-4 12 12m-8-10L27 6l8-1-2 9-15 14Zm3 3L30 10M4 32l4 4"],["#efc680","M6 17h28v15H6Zm0 0Q6 8 14 8h12q8 0 8 9M12 9v23M28 9v23M6 21h28m-17-3h6v7h-6Z"]][o];return'<svg class="loot36" style="--h:'+a+'" viewBox="0 0 40 40" aria-hidden="true"><path d="'+i+'" stroke="#080f1a" stroke-width="4" transform="translate(0 1)"/><path d="'+i+'" fill="'+a+'66" stroke="'+a+'" stroke-width="'+(o===0?3:1.55)+'" stroke-linejoin="round" stroke-linecap="round"/><path fill="#fff4c9" d="M8 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1zm24 23 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/></svg>'}function Y(){let e=u().map((n,o)=>({...n,i:o})).filter(n=>n.left!==0&&(!Dr||n.cat===Dr)&&(n.name+n.kind+n.desc).toLowerCase().includes(Mi.toLowerCase()));return e.length?e.map(n=>'<button class="item36" data-item="'+n.i+'" aria-label="'+Ze(n.name)+'"><span>'+fe(n)+(n.lock?"<i>锁</i>":"")+"<b>×"+(Number.isSafeInteger(n.left)?n.left:"?")+"</b></span><em>"+Ze(n.name)+"</em></button>").join(""):'<p class="alight">'+(Dr||Mi?"没有符合条件的物品。":"背包是空的。")+"</p>"}function z(){var e;(e=Fe("sheet36"))==null||e.remove(),kr=""}function ee(e=Q){if(!et(e))return null;let n;function o(a,i,c,s,l,d,f,m=!1,b=!1){s>=0&&(!n||s<n.left)&&(n={o:a,src:i,n:c,left:s,x:l,y:d,r:f,line:m,all:b})}for(let a of ka)if(!(!a.a.enemy||a.pressure||a.chain||a.delay<=0))if(a.shot)if(a.pos){let i=ji(a.pos,a,e,(e.boss?44:31)+(a.w.s.k?9:3));i===1/0||er(a.pos,e)||o(a,a.a,a.w.s.n,Xe(0,i*a.delay-36*a.d/Xe(1,xt(a.origin,a))),a.x,a.y,39,!0)}else(a.b===e||a.w.s.aoe&&xt(a,e)<a.r)&&o(a,a.a,a.w.s.n,a.delay,a.x,a.y,a.r);else et(a.a)&&!a.a.stun&&xt(a,e)<=a.r+10&&o(a,a.a,a.order36||"重击",a.delay,a.x,a.y,a.r);for(let a of zn){let i=a.wind;if(!i||!et(a)||i.s.aid||i.s.fx==="tele")continue;let c=i.s,s=c.range<184||c.fx==="dash",l=s?i.b:i;if(!c.all&&!(c.aoe?xt(e,l)<=c.r+8:i.b===e)||!c.ground&&!c.all&&er(a,e))continue;let d=s||c.ground||c.all?0:xt(a,e)/(c.bolt?c.el==="雷"?840:c.el==="冰"?670:c.el==="火"?545:640:a.w==="弓"?1310:980);o(i,a,c.n,i.left+d,l.x,l.y,c.r,c.bolt,c.all)}return n}function ne(e,n){let o=xt(e,n),a=Math.ceil(o/7);for(let i=1;i<=a;i++)if(!Wr(dn(e.x,n.x,i/a),dn(e.y,n.y,i/a)))return!1;return!er(e,n)}function W(){var d;let e=Q;if(!et(e)||lt!=="fight"||!Bt.hidden||Xt.hidden||qi||Fa||Wt||e.stepCD36>oe)return!1;if(e.stun||e.root||e.ostrich||e.spent||e.powerLock||((d=e.wind)==null?void 0:d.s.k)===2)return Wa("受控、脱力或奥义施放中，无法闪步"),!1;let n=ee(e),o=(n==null?void 0:n.src)||Xn(zn.filter(et),f=>xt(f,e));if(!o)return!1;let a,i=e.x-o.x,c=e.y-o.y,s=ya(c,i),l=-1/0;for(let f=0;f<16;f++){let m=s+ln*f/8;for(let b of[135,91,56]){let w={x:e.x+b*re(m),y:e.y+b*le(m)};if(!ne(e,w))continue;let k=.35*b+65*Me(le(m-s))+re(m-s)*(Na(e)?58:24)+10*Cs(w);echoBattle.danger(w)&&(k-=320),e.dest&&(k-=1.2*xt(w,e.dest)),n&&!n.all&&(k+=n.line?ji(n.o.pos||o,n,w,55)===1/0?80:-150:Ie(xt(w,n),n.r+22));for(let T of ka)!T.chain&&!T.pressure&&T.a.enemy&&xt(w,T)<T.r+12&&(k-=175);for(let T of jn)e!==T&&et(T)&&(k-=2*Xe(0,83-xt(w,T)));k>l&&(a=w,l=k);break}}return a?(Ra(e,"闪步"),e.dest=e.plan=e.escapePoint=null,e.moveLock=0,e.step36={x:e.x,y:e.y,p:a,start:oe},e.stepCD36=oe+4.5,e.immune36=oe+.26,e.face=o.x>e.x?1:-1,e.gcd=Ie(e.gcd,.19),oa("闪步"),Ka("pick"),tt(e.n+" 闪步"),un||gn("trail",e,"#83ffed",.26,{to:e}),Pa(),!0):oi("没有可通行的闪步路线")}function ye(e){let n=e.wind,o=n.s;if(o.aid||o.all||o.fx==="tele"||o.fort)return;let a=o.range<184||o.fx==="dash"?n.b:n;if(o.bolt||o.fx==="dash"){if(!e.enemy&&!tr||n.d<.26)return;let i=n.b,c=ya(i.y-e.y,i.x-e.x),s=xt(e,i),l=e.enemy?"#ff624c":"#4cd8d0";A.save(),A.translate(e.x,e.y),A.rotate(c),Ct(l+"33",0,-17,s,34),Ct(l,0,-17,s,2),Ct(l,0,15,s,2);for(let d=0;d<3;d++){let f=s*(1-st(n.left/n.d))-22*d;f>12&&Je([f-8,-8,f,0,f-8,8],"#fff8d7",3)}A.restore()}else(o.k||o.aoe)&&yd({...n,a:e,x:a.x,y:a.y,r:o.r,delay:n.left})}function Ge(e){return e.enemy&&e.id>=64&&e.id<=74&&e.boss}function We(e){return e.enemy&&e.id>=246&&e.id<252}ta.addEventListener("click",e=>{let n=e.target.closest("button");if(n){if(n.dataset.item!=null&&(function(o){const a=u()[o];if(r)return ii("正在读取会话中的背包记录。");if(!a||a.left<=0)return;z();let i=document.createElement("div");i.id="sheet36";const c=a.left,s=a.lock;if(kr=JSON.stringify([a.key,c,a.copies]),i.innerHTML='<section role="dialog" aria-label="物品详情" aria-modal="true"><div class="summary36">'+fe(a)+"<div><small>"+Ze([a.quality,a.kind||wr[a.cat],a.copies>1?"同名第 "+a.ord+" 组":""].filter(Boolean).join(" · "))+"</small><b>"+Ze(a.name)+"　×"+(c>0?c:"?")+"</b></div></div>"+(a.desc?"<p>"+Ze(a.desc)+"</p>":"")+(s?"<p>"+s+"，暂不可丢弃。</p>":'<div class="step36"><span>丢弃数量</span><button id="less36" aria-label="减少">−</button><input id="qty36" aria-label="丢弃数量" type="number" min="1" max="'+c+'" value="1" inputmode="numeric"><button id="more36" aria-label="增加">＋</button><button id="max36">全部</button></div><small id="after36"></small>')+'<div class="confirm36"><button id="cancel36">返回</button>'+(s?"":'<button id="discard36">确认丢弃</button>')+"</div></section>",ha.append(i),i.onclick=f=>{f.target===i&&z()},tn("cancel36",z),Fe("cancel36").focus({preventScroll:!0}),s)return;let l=Fe("qty36"),d=f=>{let m=+l.value;f&&(m=l.value=st(Math.floor(m||1)+f,1,c));let b=Number.isSafeInteger(m)&&m>=1&&m<=c;Fe("discard36").disabled=!b,Tn("after36",b?"丢弃后剩余 "+(c-m)+" 件"+(ut?" · 需同步到正文":""):"请输入 1 到 "+c+" 之间的整数")};tn("less36",()=>d(-1)),tn("more36",()=>d(1)),tn("max36",()=>d(c)),l.oninput=()=>d(0),d(0),tn("discard36",()=>{var b;let f=u()[o],m=+l.value;!f||kr!==JSON.stringify([f.key,f.left,f.copies])||f.lock||!Number.isSafeInteger(m)||m<1||m>c||(wa.push({key:f.key,name:f.name,src:f.src,uid:f.uid,ord:f.ord,before:f.n,copies:f.copies,qty:m,start:c,id:Date.now().toString(36)+"-"+ ++ko}),z(),x(),D(),(b=Fe("undo36"))==null||b.scrollIntoView({block:"nearest"}))})})(+n.dataset.item),n.dataset.sort!=null&&(Dr=+n.dataset.sort,na(1,!0)),n.id==="find36"){let o=Fe("query36");o.hidden=!o.hidden,o.hidden?(Mi=o.value="",Mn("grid36",Y())):o.focus()}n.id==="undo36"&&wa.length&&(wa.pop(),x(),D(),ii(ut?"已撤销，请移除对应的旧草稿。":"已放回背包。")),n.id==="send36"&&wa.length&&(function(){z(),kr="review";let o=document.createElement("div");o.id="sheet36",o.innerHTML='<section role="dialog" aria-label="核对丢弃"><b>待同步的丢弃记录</b>'+wa.map(a=>"<p>"+Ze(a.name)+"　−"+a.qty+"　剩余 "+(a.start-a.qty)+"</p>").join("")+'<small>只写入草稿。请确认后发送，旧草稿若含已撤销的变动请删除。</small><div class="confirm36"><button id="cancel36">返回</button><button class="afill" id="write36">写入聊天</button></div></section>',ha.append(o),tn("cancel36",z),tn("write36",async()=>{let a=`【行囊变动】以下为已丢弃物品，请按编号逐笔核对，只扣一次。
`+wa.map(i=>JSON.stringify({编号:i.id,来源:i.src==="items"?"kit.items":"journal."+i.src,物品:i.name,id:i.uid,同名序号:i.ord,原有:i.start,丢弃:i.qty,剩余:i.start-i.qty})).join(`
`);Fe("write36").disabled=!0;try{if(!(ut!=null&&ut.insertInput)||await ut.insertInput(a)===!1)throw 0;o.isConnected&&(z(),Ga="",mr())}catch{o.isConnected&&(o.querySelector("section").innerHTML='<p>未能写入，请手动复制。</p><textarea readonly rows="6">'+Ze(a)+'</textarea><button id="cancel36">返回</button>',tn("cancel36",z),o.querySelector("textarea").select())}})})()}}),ta.addEventListener("input",e=>{e.target.id==="query36"&&(Mi=e.target.value,Mn("grid36",Y()))}),Lo.search36="M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 6 6",Lo.pack36="M8 7V5q0-3 4-3t4 3v2M4 11q0-5 8-5t8 5v9q0 2-2 2H6q-2 0-2-2ZM4 12q8 4 16 0m-8 1v4M4 11H2v7h2m16-7h2v7h-2",Mn("bag36",an("pack36")+"背包"),tn("bag36",()=>{Dr=0,Mi="",na(1)}),Mn("combatBag36",an("pack36")),tn("combatBag36",()=>{var e;Ga=((e=ze==null?void 0:ze.encounter)==null?void 0:e.id)||"",na(1)}),Lo.person36="M17 7a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM3 22a9 8 0 0 1 18 0",tn("dodge36",W),tn("focus36",xd);const xe=["黯日坍缩","黑鳞焰息","影缝追命","亡者围袭","王水浸蚀","碎界余震","无色梦魇","裂隙收束","赤潮血祭","魔蛛连爆","镜界投影"];function Ne(e){let n=e.id,o=xe[n-64],a=e.phase===2;if(e.mute||e.break||e.powerLock||ka.some(f=>f.order36&&f.delay>0&&et(f.a)))return;let i=e.lure&&et(e.taunt)?e.taunt:Xn(qn.filter(et),f=>{var m;return .35*xt(e,f)+f.hp/f.hpMax*120+(f.immortal?5e3:0)-((m=f.wind)!=null&&m.s.k?175:0)-(Na(f)?90:0)-(f.mark36>oe?200:0)});if(!i)return;e.charge=oe,i.mark36=oe+3.8,oa("军令");let c=a?1.06:1.36,s=n===64?136:n===73?85:108,l=["drain","burn","hit","drain","poison","stun","slow","break","drain","burn","hit"][n-64];a&&n===69&&(s+=Ve(144*(1-e.hp/e.hpMax)));let d=(f,m,b,w)=>ka.push({x:f,y:m,r:s,delay:b,d:b,a:e,order36:o,fx:l,power:w,second:a});if(a&&n===66&&d(i.x,i.y,c+.65,1.35),d(i.x,i.y,c,a?2.26:1.82),n===73||a&&(n===64||n===65||n===68)||n===71){let f=ya(i.y-e.y,i.x-e.x)+ln/2;for(let m of[-1,1])d(i.x+m*re(f)*s*1.52,i.y+m*le(f)*s*1.52,c+.46,1.05)}if(n===65||n===67){let f=ai(e);f&&si(e,f,.044*f.hpMax)}n===66&&(e.dodge=Xe(e.dodge,.52)),tt(e.n+" · 军令 "+o+" → "+i.n),Hn(i,o,"#ffac9a")}const wt=["光系或破势穿透黑剑","连击三次暴露逆鳞","抓住咏唱空隙","范围技或光系碎骨","酸雨削盾，避开红圈","血越少震圈越大","梦魇封咒，留闪步","裂隙落下时站定","冰系断回血","轮换属性破甲","回放最近的攻击"],$t=["黑剑降临","暗鳞逆转","千影杀阵","白骨巨像","强酸暴雨","痛觉转化","颠倒视界","次元断层","血神降临","黑钨降临","深渊投影"],Qt=Object.values(bn),ke=[108,45,103,166,144,67],Z=[111,54,173,116,57,155],he=e=>26*Math.floor(e/20)+e%20+55,we=e=>({x:e%26*100-750,y:100*Math.floor(e/26)-165});let Q,Ye,sn,Rt,Oe=!0,Ue=0,_e=0,ze=null,Ke=null,In="",xn=null,lt="idle",Wt=!1,Yt=.75,fn=!1,oe=0,Jt=0,jn=[],qn=[],zn=[],ei=[],zi=[],ka=[],Si=null,qo="",jo="",Mo=0,Yn=null,Xo=-1,un=!1,ci="",qr=0;const Cn=e=>Array.isArray(e)?e:[],Bn=e=>typeof e=="string"?e:Ma((e==null?void 0:e.name)||(e==null?void 0:e.姓名)||(e==null?void 0:e.名称)||(e==null?void 0:e.名字)||(e==null?void 0:e.n),80),Vs=["光之女神","暗之女神","龙神","火之女神","水之女神","风之女神","土之女神","森之女神","冰之女神","炼金女神","空间女神","音律女神"];function rt(e){let n=Bn(e);return!n||/附魔|赐福|信徒|祝福|眷属|使徒|祭司|雕像|圣女|信仰/.test(n)?-1:Vs.findIndex((o,a)=>n===o||n===bn[a].n||n===bn[a].name||n.includes(o+"·"+bn[a].n)||n==="女神·"+bn[a].n||a===2&&n.startsWith("伊芙利雅·")||a===11&&n==="洛音·清初")}const Se={43:["疾风步","移速 +12%"],89:["地脉聆听","每秒回魔 3"],90:["空月星瞳","施法加速 20%"],91:["黄铜精调","暴击率 +18%"],92:["甘泉感知","再生 1.5%"],93:["风精轻语","冷却缩减 12%"],94:["疾风足","移速 +28%"],63:["大贤者","无咏唱"]},De=[["atkPct","攻击",/强攻|剑术精通|攻击(?:力)?(?:提升|提高|加成|增幅|增强|\s*\+)|狂战之心/,15],["defPct","防御",/坚韧|防御(?:力)?(?:提升|提高|加成|增强|\s*\+)|硬化/,20],["hpPct","生命上限",/体魄|生命(?:值)?上限|最大生命/,20],["mpPct","魔力上限",/魔力上限|最大魔力/,15],["startMp","开局魔力",/开(?:局|场)(?:获得)?魔力/,15],["speedPct","移速",/疾风步|神行|移速|移动速度|苍穹之轻羽/,15],["haste","攻速",/攻速|攻击速度|迅击/,15],["crit","暴击率",/暴击|会心|致命一击/,15],["leech","吸血",/吸血|汲取|嗜血/,15],["regen","每秒回血",/每秒回血|每秒恢复.*生命|(?:^|[^力]|^力|[^魔]力)再生|自愈|永恒圣辉之躯/,1.3],["mana","每秒回魔",/回魔|魔力再生|魔力回复|每秒恢复.*魔力/,3],["shieldPct","初始护盾",/开场护盾|初始护盾|铁壁|护体|屏障|不动的山岳之铠|护盾/,18],["reduction","减伤",/减伤|伤害减免|受到伤害降低/,12],["dodge","闪避率",/闪避|回避率|次元漫游者之匙/,12],["cdPct","冷却缩减",/冷却|CD缩减/i,15],["castPct","施法加速",/施法加速|速咏|快速吟唱/,20],["resist","控制抗性",/控制抗性|韧性/,30]];function Pt(e,n){let o=n.startShield-e.startShield;if(o>0)e.shield+=o,e.leftOpening+=o;else if(o<0){let a=Ie(e.leftOpening,-o);e.shield=Xe(0,e.shield-a),e.leftOpening-=a}e.startShield=n.startShield}function at(e){e.immortal&&(e.hp=e.hpMax,e.stun=e.slow=e.break=e.burn=e.ice=0,e.poise=100,e.powerLock=!1)}function gt(e){var a;let n=e.hero||{},o=Cn(e.encounter.allies??[]).map(i=>typeof i=="number"&&bn[i]?{name:bn[i].n,portraitId:i}:i).filter(i=>Bn(i)&&Bn(i)!==n.name);return[{...n,name:n.name||((a=ut==null?void 0:ut.chat)==null?void 0:a.user)||"旅人"},...o].slice(0,6)}function ce(e,n=43){var s;if(/^(亚斯娜|结城明日奈)$/.test(Bn(e)))return 230;if(/^(奔奔|阿奔|疾风鸵鸟娘·?阿?奔)$/.test(Bn(e)))return 94;if(/^(逐风者·?小风|小风)$/.test(Bn(e)))return 93;if(/^(慧慧|惠惠|爆裂魔法使·[慧惠]{2})$/.test(Bn(e)))return 197;if(e!=null&&e.module&&Number.isInteger(+e.module)&&bn[e.module]&&+e.module>=196)return+e.module;let o=rt(e);if(o>=0)return o;if(typeof e=="number"&&bn[e])return e;if((e==null?void 0:e.portraitId)!=null&&e.portraitId!==""&&!(+e.portraitId<12&&/赐福|祭司|信徒|使徒|眷属|雕像|圣女|祝福/.test(Bn(e)))&&bn[+e.portraitId])return+e.portraitId;let a=Bn(e);if(n!==43){let l=Qt.find(d=>d.id>=246&&a.includes(d.n));if(l)return l.id;if(/魔王军/.test(a)&&!Qt.some(d=>d.id>=64&&d.id<=74&&a.includes(d.n))&&!/莉莉丝|织梦/.test(a))return/祭司|治疗|牧师/.test(a)?250:/咒|法师/.test(a)?251:/弓|弩/.test(a)?248:/刺客|斥候/.test(a)?249:/盾|守卫|重装/.test(a)?246:247}if(n!==43&&/哥布林/.test(a)&&!/王|领主/.test(a))return 106;if(n!==43){let l=[/亚斯娜|结城明日奈/,/桐谷和人/,/修塔尔克/,/和真/,/钟离/,/甘雨/,/丹恒/,/银狼$/,/野猪|野豕/,/棕熊|巨熊|黑熊|灰熊|白熊/,/雄鹿|麋鹿|野鹿|驯鹿/,/蝙蝠|夜羽蝠/,/强盗|山贼|劫匪|土匪|盗贼|山匪/,/弩手|匪弓/,/士兵|盾兵|卫兵|守军/,/枪兵|长矛兵/].findIndex(d=>d.test(a));if(l>=0)return l+230}let i=Qt.find(l=>a===l.n||a===l.name)||Qt.filter(l=>l.id>=12&&l.n.length>1&&a.includes(l.n)).sort((l,d)=>d.n.length-l.n.length)[0];if(i)return i.id;if(n===43)return 43;let c=a+" "+Ma(e==null?void 0:e.job)+" "+Ma(e==null?void 0:e.race);return((s=[[/蛛/,150],[/蝎/,152],[/鹰|隼/,156],[/蜥|鳄/,107],[/蟹/,161],[/狐狸|野狗|野犬|豹|虎|狮子|狼|野兽|猛兽/,133],[/^暗之女神$/,1],[/暮色千面|·影$/,58],[/引路人|·曦$/,89],[/魔王(?!军)|虚空之眼/,64],[/织梦|莉莉丝/,70],[/大肥鱼|小鲸/,92],[/^龙神$/,2],[/角兔/,105],[/骷髅|亡灵/,195],[/盗贼|强盗|山匪/,134],[/魔狼|狼/,133],[/史莱姆/,104],[/火龙|炎龙/,99],[/冰龙/,100],[/精灵弓|弓手|游侠/,136],[/牧师|圣职|奶妈/,137],[/巫师|法师|术士|魔导/,140],[/守卫|枪兵|士兵/,135],[/佣兵|剑士/,139]].find(([l])=>l.test(c)))==null?void 0:s[1])??n}const Ee=["普攻","小技能","大招","被动"],dt={链:"链锤横扫",剑:"平斩",刀:"拔刀",弓:"速射",刃:"双切",盾:"盾击",炮:"点射",琴:"拨弦",杖:"魔弹",锤:"锤击",斧:"横劈",枪:"直刺",爪:"撕咬",扇:"扇击",锅:"锅击",拳:"直拳",书:"咒文",环:"星芒",伞:"飞针",踢:"踢击",鞭:"鞭击",瓶:"投掷",球:"法球"},be={heal:"治疗",shield:"护盾",dash:"突进",stun:"眩晕",freeze:"冻结",burn:"灼烧",poison:"中毒",aoe:"群伤",drain:"吸血",break:"破甲",boost:"鼓舞",tele:"闪避",hit:"伤害",chain:"连击",slow:"减速"};function Pe(e,n){for(let[o,a]of[[/冰|霜|雪|寒|冻/,"冰"],[/雷|电/,"雷"],[/炎|火|焚|灼/,"火"],[/风|岚|飓/,"风"],[/星|虚空|次元/,"星"],[/圣|光|晨|辉|净化/,"光"],[/暗|夜|影|黑|梦/,"夜"],[/血|绯红/,"血"],[/水|海|潮|泉/,"水"],[/毒|瘴/,"毒"],[/木|草|藤|森|花/,"森"],[/岩|地裂|崩山/,"岩"],[/音|琴|弦/,"音"]])if(o.test(e))return a;return n}function bt(e,n){var a;let o=e.match(new RegExp("(\\d+(?:\\.\\d+)?)\\s*(?:"+n+")","i"));return(o==null?void 0:o[1])??((a=e.match(new RegExp("(?:"+n+")\\s*[:：]?\\s*(\\d+(?:\\.\\d+)?)","i")))==null?void 0:a[1])}function vt(e,n){var F;typeof e=="string"&&(e={name:e});const o=Bn(e),a=[e.type,e.kind,e.类型,o].join(" "),i=a+" "+Ma(e.effect||e.desc||e.效果||e.描述,210);let c=e.passive||/被动|常驻|passive/i.test(a)||/赐福|祝福|blessing/i.test(e.type??e.kind??e.类型)?3:/普攻|普通攻击|平[ AaＡａ]|basic|normal|^base/i.test(a)?0:/大招|奥义|绝技|禁咒|终结|终极|必杀|ultimate|^ult\b/i.test(a)?2:1,s=e.element??e.元素,l=Object.prototype.hasOwnProperty.call(Pn,s)?s:Pe(i,n.el),d=/嘲讽|挑衅/.test(i)||e.fx==="taunt"?"shield":Object.prototype.hasOwnProperty.call(be,e.fx)?e.fx:Object.prototype.hasOwnProperty.call(be,e.effect)?e.effect:/治疗|治愈|回血|恢复生命|复苏|疗愈|heal/i.test(i)?"heal":/护盾|屏障|护体|防御姿态|守护|shield/i.test(i)?"shield":/鼓舞|增益|强化|boost/i.test(i)?"boost":/闪避|闪现|瞬移|后撤|身法/.test(i)?"tele":/冲锋|突进|突刺|冲刺|突袭/.test(i)?"dash":/冻|冰封/.test(i)?"freeze":/眩晕|击晕|击飞|打断|雷击|定身|束缚|禁锢/.test(i)?"stun":/破甲|破防|破势|穿甲/.test(i)?"break":/吸血|汲取/.test(i)?"drain":/毒/.test(i)?"poison":/燃烧|灼烧|火球|烈焰/.test(i)?"burn":/减速|迟缓/.test(i)?"slow":/连击|连斩|多段/.test(i)?"chain":/群伤|范围|全体|风暴|爆炸|剑雨|群体/.test(i)?"aoe":c&&{火:"burn",冰:"freeze",雷:"stun",血:"drain",毒:"poison"}[l]||"hit",f=["heal","shield","boost"].includes(d),m=String(e.cost??e.消耗??""),b=+(((F=m.match(/[\d.]+/))==null?void 0:F[0])||0),w=/精力|体力|sp/i.test(m),k=c===2,T=Jo(e.range??e.射程,f||d==="tele"?1300:c?k?640:d==="dash"?365:Xe(n.reach,320):n.reach,45,1300),X=e.aoe??(d==="aoe"||/全体|范围|群体|群伤|风暴|剑雨|爆炸/.test(i)||k);return{delivery:e.delivery??e.释放方式,tag:typeof e.tag=="string"&&Object.prototype.hasOwnProperty.call(li,e.tag)?e.tag:e.fx==="taunt"||/嘲讽|挑衅/.test(i)?"挑":"",n:o,k:c,el:l,fx:d,aid:f,range:T,aoe:X,mod:e.mods??e.加成??{},r:Jo(e.radius??e.半径,X?f?1500:k?211:128:c?70:48,25,1500),power:An(e.power??e.multiplier??e.倍率,k?3.8:c?1.85:1,0,40),cost:An(e.mp??e.MP??bt(m,"MP|魔力"),w||/能量|战意|energy|怒气/i.test(m)?0:b),cast:An(vo(e.cast??e.castTime??e.蓄力??e.施法时间??e.吟唱时间),/瞬发|无咏/.test(i+e.cast)?0:/速咏/.test(i+e.cast)?.22:/吟唱|咏唱/.test(i+e.cast)?1.1:k?1.92:c?/火球|术|弹/.test(o)?.65:.38:.16,0,12),cd:An(vo(e.cd??e.cooldown??e.冷却),k?9:c?4.5:n.interval,.2,100),left:0,desc:Ma(e.effect||e.desc||e.效果||e.描述,210)}}function Ut(e,n,o,a=ze){var U,M,te,J,Ce,ie,B,pe,ue;let i=a&&!o&&!n&&+(e==null?void 0:e.portraitId)==43||a&&!o&&!n&&ui(a)&&!["小风","奔奔","阿奔","慧慧","惠惠"].includes(Bn(e))&&(e==null?void 0:e.portraitId)==null&&rt(e)<0?43:ce(e,o?143:n?139:43),c=bn[i],s=typeof e=="object"&&e?e:{},l=i>=95&&i<=103||i>=64&&i<=74||i>=168&&i<=179||!!s.boss,d=An(s.level??s.lv,(c.echo&&a?An((U=a.hero)==null?void 0:U.level,c.lv,1,99):+c.lv)||(i<12||i>=75&&i<=88?99:a?An((M=a.hero)==null?void 0:M.level,1,1,99):{104:3,105:6,106:8,133:12,134:14,131:5,132:23}[i]||30),1,99),f=o?(function(y,L,R,ge){var me;let se=y.tier??y.rank??y.阶级??(y.boss?3:(me=c.echo)==null?void 0:me.rank)??L;return/^小怪|^普通$|^0$/.test(se)?0:/小首领|小头目|小boss|mini|^2$/i.test(se)?2:/大首领|大boss|首领|boss|^3$/i.test(se)?3:/精英|elite|^1$/i.test(se)?1:ge?R>=168&&R<=179?2:3:0})(s,Bn(e),i,l):l?3:0;l=f>=2;let m={...c,rank:f,n:Ma(Bn(e))||c.n,i:n,enemy:o,lv:d,boss:l,face:o?-1:1,x:0,y:0,cell:-1,job:Ma(s.job)||c.job||(c.heal?"支援":c.w==="盾"?"守护":l?"首领":c.ran>1?"远程":"近战")},b=An(s.str??s.STR,6+.78*d),w=An(s.agi??s.AGI,6+.55*d),k=An(s.int??s.INT,6+.72*d),T=An(s.per??s.PER,6+.42*d),X=m.w==="盾"||m.w==="锤";if(m.traits={str:b,agi:w,int:k,per:T,cha:An(s.cha??s.CHA,10),luk:An(s.luk??s.LUK,10)},m.immortal=i<12,m.w=(function(y,L){var ge;let R=Ma(y.weapon||y.武器||y.job||y.职业);return Object.prototype.hasOwnProperty.call(dt,R)?R:((ge=[[/链|流星锤/,"链"],[/战斧|双斧/,"斧"],[/鞭/,"鞭"],[/法师|魔导|法杖|牧师|魔杖/,"杖"],[/弓|游侠/,"弓"],[/琴|诗人/,"琴"],[/重盾|盾卫/,"盾"],[/火枪|铳|炮/,"炮"],[/长枪|枪兵/,"枪"],[/刺客|匕首|双刃/,"刃"],[/剑/,"剑"],[/锤/,"锤"],[/刀/,"刀"],[/拳|武斗/,"拳"]].find(([se])=>se.test(R)))==null?void 0:ge[1])||L.w})(s,c),m.el=Object.prototype.hasOwnProperty.call(Pn,s.element)?s.element:c.el,a&&!o&&!n){let y=Cn(Cn((te=a.kit)==null?void 0:te.skills).length?a.kit.skills:s.skills).filter(R=>R&&!/被动|常驻/.test(R.type||R.类型||"")&&!R.passive),L=y.find(R=>/奥义|大招|禁咒|终结|必杀/.test(Bn(R)+(R.type||R.类型||"")))||y.slice(-1)[0];if(L&&!s.element&&(m.el=Object.prototype.hasOwnProperty.call(Pn,L.element)?L.element:Pe(Bn(L)+" "+Ma(L.effect||L.效果),m.el)),!(s.weapon||s.job&&s.job!=="旅人"||i!==43)){let R=y.map(Bn).join(" ");m.w=((J=[[/弓|箭矢|箭雨|射击|弦月箭/,"弓"],[/炮|枪弹|爆弹|榴弹/,"炮"],[/暗杀|影刃|匕首/,"刃"],[/拳|掌法/,"拳"],[/琴|音律|独奏/,"琴"],[/盾击|重盾/,"盾"],[/剑|斩|剑术/,"剑"],[/魔法|法球|火球|禁咒|咏唱|陨石|治疗术/,"杖"]].find(([ge])=>ge.test(R)))==null?void 0:J[1])||c.w}i!==43||s.job||(m.job={弓:"游侠",炮:"炮手",杖:"魔导师",刃:"刺客",剑:"剑士",琴:"乐师",盾:"盾卫",拳:"斗士"}[m.w]||"旅人")}X="盾锤链".includes(m.w),m.lv=Ve(m.lv),m.reach=Jo(s.range,"杖炮琴环弓伞书瓶球扇锅".includes(m.w)?330:m.w==="链"?152:m.w==="枪"||m.w==="鞭"?132:88,60,700),m.interval=st(1.5-.006*w,.68,1.46),m.speed=st(92+.95*w+10*(c.mv-3),85,200);let F=(function(y,L,R,ge){var O,j,ve;let se=R&&Cn(L==null?void 0:L.skills).length?L.skills:y.skills??((O=y.kit)==null?void 0:O.skills)??(R?L==null?void 0:L.skills:void 0),me=Cn(se).filter(Ae=>Ae&&Bn(Ae)),I=[y.passives,y.gifts,y.blessings,(j=y.kit)==null?void 0:j.passives,(ve=y.kit)==null?void 0:ve.gifts,R&&(L==null?void 0:L.passives),R&&(L==null?void 0:L.gifts),R&&(L==null?void 0:L.blessings)].flatMap(Br).filter(Ae=>Ae&&Ae.active!==!1&&!Ae.disabled&&!Ae.sealed);if((!R||ge.id!==43)&&Se[ge.id]&&!I.concat(me).some(Ae=>Bn(Ae)===Se[ge.id][0])){let[Ae,H]=Se[ge.id];I.push({name:Ae,effect:H})}let de=I.filter(Ae=>Ae&&Bn(Ae)).map(Ae=>typeof Ae=="string"?{name:Ae,type:"被动"}:{...Ae,passive:!0});return ge.bonus=de,Array.isArray(se)?me:void 0})(s,a==null?void 0:a.kit,!o&&!n,m);if(!a||o||n||i!==43||F||(F=[]),([93,94,197].includes(i)||m.id!==43&&!(F!=null&&F.length))&&(F=void 0),m.kit=(function(y,L){let R={圣:"heal",宴:"heal",奏:"heal",护:"heal",守:"shield",增:"boost",冻:"freeze",锁:"stun",震:"stun",梦:"slow",破:"break",连:"chain",吸:"drain",毒:"poison",退:"tele",穿:"dash"}[y.fx]||{火:"burn",毒:"poison",冰:"freeze",雷:"stun",血:"drain"}[y.el]||"aoe",ge=[{name:dt[y.w]||"攻击",type:"普攻",fx:"hit"},{name:y.b,type:"小技能",fx:y.heal?"heal":y.w==="盾"?"shield":y.el==="火"?"burn":y.el==="冰"?"slow":y.reach>150?"aoe":"break",cost:12},{name:y.u,type:"大招",fx:R}];ge=(function(de,O){if(de.id===43)return O;let j=de.id,ve=de.tag,Ae=de.act,H=10+j%6,P=(ot,Be,g=!1)=>{let[G,qe]=li[ot].split(" "),mt=["heal","shield","boost"].includes(G),nt=g&&Is[de.fx]||G;g&&[0,1,2,3,4,5,6,7,8,9,10,11,64,65,66,67,68,69,70,71,72,73,74,196,197,198,199,200,201,202,203,204,205].includes(j)&&(nt=G),g&&[0,7,198].includes(j)&&(nt="heal"),g&&j===196&&(nt="freeze"),g&&j===201&&(nt="chain"),g&&j===205&&(nt="shield"),g&&j===66&&(nt="chain"),g&&j===65&&(nt="chain"),g&&j===1&&(nt="stun"),g&&j===5&&(nt="boost"),g&&j===23&&(nt="burn"),g&&j===90&&(nt="heal"),g&&["heal","boost","shield"].includes(nt)!==mt&&![0,7,198].includes(j)&&(nt=G);let St=["heal","shield","boost"].includes(nt);return{name:Be,type:g?"大招":"小技能",fx:nt,tag:ot,effect:qe,element:de.el,aoe:g||!St&&"烬震井蛊".includes(ot),radius:g?St?590:157+31*j%95:115+j%4*11,range:St?850:g?590+j%6*18:nt==="dash"?380:de.reach+65,cd:g?12+j%5:6+j%4,cast:g?1.42+j%7*.14:St?.35:.43+j%5*.085,power:g?nt==="chain"?2.8:3.35:1.32,mp:g?0:H}};j>=230&&(O[0].name=de.base);let K=P(ve,de.u,!0),Qe=P(Ae,de.extra);return O[1]={...O[1],fx:de.bfx||O[1].fx,cast:j===201?.18:.27+j%6*.073,cd:3.8+j%5*.32,range:de.heal?800:de.reach<=150?165:385},j===197?[{name:"杖柄轻敲",type:"普攻",fx:"hit",range:70,power:.24},{...K,fx:"burn",aoe:!0,cast:4.2,power:13,range:1300,radius:286,cd:999,effect:"一日一次。无视距离、木栅和格挡，对敌方全场造成高额火伤，随后耗尽魔力并脱力。"}]:j===93?[{name:"回旋纸燕",type:"普攻",fx:"hit",range:370,power:.93},{name:"疾影·追羽",fx:"chain",cast:.42,power:1.42,range:455,mp:16,cd:4.5,effect:"四道追羽。疾影签加速普攻并提高暴击。"},{name:"裂锋·拆阵",fx:"break",range:490,mp:24,power:1.38,aoe:!0,radius:158,cd:7,cast:.85,effect:"撕开前排护甲，裂锋签下攻击穿透更多防御。"},{...K,name:"逆风棋局·千羽",fx:"stun",tag:"井",radius:270,power:3.32,cast:1.9,effect:"风眼聚拢敌人并眩晕，随风势提升伤害。"}]:j===94?[{name:"飞砂踢",type:"普攻",fx:"hit",range:105},{name:"折返蹬",fx:"dash",power:1.6,range:370,mp:13,cd:5},{...Qe,name:"扬尘",fx:"slow",tag:"潮",aoe:!0,radius:164},{...K,fx:"tele",tag:"影",effect:"佯退闪避。生命降至三成时另行变身逃生。"}]:(j===196&&(O[1].power=1.5,O[1].element="水",K.radius=224),j===198&&(K.fx="hit",K.tag="昼",K.effect="净化污秽，对亡灵造成额外伤害并吸引注意。",K.power=2.1,K.radius=241,K.range=525,Qe={...Qe,name:"净水",tag:"解",fx:"heal",effect:"驱散异常，恢复架势。"}),j===199&&(O[0].name="笨拙挥剑",O[0].power=.75,Qe.tag="挑",Qe.effect=li.挑.split(" ")[1]),j===200&&(O[0]={name:"投掷药粉",type:"普攻",power:.38,fx:"hit"},K.radius=172,K.power=1.62,K.range=260,Qe={...Qe,name:"止血",tag:"抚",fx:"heal",effect:"就地急救，额外照顾伤者。"}),j===201&&(O[1].cd=2.4,K.range=1040,K.aoe=!1,K.radius=100,K.cast=1.35),j===202&&(O[1].range=570,K.range=705,K.power=2.41),j===203&&(O[1].tag="护",O[1].range=365),j===204&&(de.speed*=1.16,K.fx="chain",K.range=215),j===205&&(O[0].name="练习剑击",O[0].power=.63,O[1].power=.37,O[1].range=140,K.power=1,K.radius=160),j>=246&&(O[1].fx=de.bfx,O[1].range=["heal","shield"].includes(de.bfx)?710:de.bfx==="dash"?365:de.reach+51,O[1].power=de.heal?1.28:1.52,O[1].aoe=!1,j===246&&(O[1].tag="护",O[1].effect="替受伤的队友抵挡攻击。"),j===251&&(O[1].tag="魇"),j===261&&(O[1].tag="导")),j!==95&&j!==106&&j!==67&&j!==168||(Qe.cast=.84),(function(ot,Be,g,G){const qe=ot.id;qe<218||(Be[0].name=ot.base,G.effect=li[G.tag].split(" ")[1],qe===218&&(G.effect="冰花沿地面绽开，冻结并打断施法。",G.radius=238),qe===219&&(G.effect="风刃封住咏唱，消耗额外魔力。",G.mp=22,G.cast=.92),qe===220&&(G.element="火",G.fx="hit",G.tag="钉",G.effect="圆舞命中后令敌人露出破绽，消耗 28 魔力。火焰仅为剑技意象。",G.mp=28,G.range=233),qe===221&&(G.fx="chain",G.aoe=!1,G.range=235,G.effect="高速连刺。对已确认的鬼附加藤花毒。",G.tag="钉",g.fx="slow",g.tag="滞",g.effect="先试探对方的反应，延长冷却。"),qe===222&&(Be[1].tag="震",Be[1].effect="斥力推开目标。",g.aoe=!0,g.radius=210,G.radius=227,G.cast=2.08),qe===223&&(Be[0].range=Be[1].range=335,G.effect="引爆落点。若命中身上留有自己咒钉的目标，追加一次共鸣。"),qe===224&&(Be[1].tag="导",G.effect="拔刀后为附近同伴恢复 18 魔力，并触发跳弧。"),qe===225&&(Be[1].effect="以 12% 当前生命为代价突进，短时提高伤害。",G.effect="命中吸取生命，半血以下施放威力更强。",G.tag="血"),qe===226&&(Be[1].range=449,G.effect="全队鼓舞。队友生命变化积累气氛，最多额外恢复 20 魔力。"),qe===227&&(g.aoe=!0,g.radius=235,g.tag="砦",g.power=.88,g.cd=10,g.effect="为落点附近同伴筑起冰墙，获得护盾和短暂减伤。",Be[1].range=801,Be[1].tag="镜",Be[1].effect="授予护盾，反击下一次受击。"),qe===228&&(Be[1].effect="消耗 10% 当前生命击破架势。",G.effect="着甲 7 秒，提升攻势与行动频率，结束时回复 13% 生命。",G.cast=.87),qe===229&&(G.fx="chain",G.effect="命中减速、封咒等负面状态累积 3 次残梦后才可拔刀。",G.cast=.86,Be[1].range=345))})(de,O,Qe,K),[O[0],O[1],Qe,K])})(y,ge),y.echo&&!L&&(ge[1].element=y.el,ge[1].fx=y.bfx,ge[1].tag=y.echo.role==="盾"?"挑":"",ge[1].power=y.heal?1.16:1.45,ge[1].aoe=y.echo.role==="爆",ge[1].radius=113,ge[1].delivery=y.echo.role==="爆"?"ground":void 0),y.id===43&&(ge=[{name:"掠风斩",type:"普攻",fx:"hit"},{name:"流光突刺",fx:"dash",cost:12,cd:4,element:"风"},{name:"霜华剑阵",fx:"freeze",element:"冰",aoe:!0,cost:22,cd:7,range:470},{name:"星落千刃",type:"大招",element:"星",fx:"chain",radius:260,power:4.5}]),y.id===90&&(ge[1].fx="heal"),y.id===89&&(ge[1].fx="break"),Array.isArray(L)&&(ge=L.filter(de=>de&&Bn(de)).slice(0,70)),y.id!==92||Array.isArray(L)||(ge[0]={name:"米汤暖流",type:"普攻",fx:"heal",power:.67}),y.id!==89||Array.isArray(L)||(ge.slice(-1)[0].fx="break"),ge.push(...y.bonus);let se=ge.filter(de=>de.active!==!1&&!de.sealed&&!de.disabled).map(de=>vt(de,y)),me=new Map;for(let de of se)if(de.k===3){let O=me.get(de.n);O&&(de.desc=de.desc||O.desc,de.mod={...O.mod,...de.mod}),me.set(de.n,de)}y.passive=[...me.values()],se=se.filter(de=>de.k!==3);let I=se.find(de=>!de.k&&!de.aid);return I&&(y.reach=I.range),I||se.push(vt({name:dt[y.w]||"普攻",type:"普攻",fx:"hit"},y)),se.sort((de,O)=>de.k-O.k)})(m,F),i===106&&!F&&/弩|投石|射手/.test(m.n)){let y=/弩|射手/.test(m.n);m.w=y?"弓":"锤",m.reach=m.kit[0].range=y?345:280,m.kit[0].n=y?"短箭":"投石";let L=m.kit[1];L.n=y?"钉射":"碎石雨",L.range=380,L.fx=y?"slow":"aoe",L.aoe=!y,L.power=1.48}!o||f||F||m.immortal||!(Ar(i)||i>=246)||(m.kit=m.kit.filter(y=>y.k<2).slice(0,2)),(function(y,L){y.immortal&&L.veiled!==!0&&L.divineRelease!==!1&&y.kit.push({...vt({name:"神性解放·"+y.divineName,type:"大招",element:y.el,cast:.92,cd:100,fx:"boost",mp:80,power:0,range:1300,radius:535,aoe:!0,effect:"每场一次。神域维持 8 秒，三次脉动。"+y.domainNote+"。"},y),asc:!0})})(m,s),JSON.stringify(((Ce=a==null?void 0:a.kit)==null?void 0:Ce.gifts)||[]),m.hpMax=An(s.maxHp??s.maxHP,Ve(a?100+25*d+12*b:(X?1700:1190)+19*(c.hp-30)),1),m.mpMax=An(s.maxMp??s.maxMP,a?Ve(50+15*d+10*k+5*T):120),a&&s.maxHp==null&&s.maxHP==null&&(m.hpMax=Xe(m.hpMax,An(s.hp,0))),a&&s.maxMp==null&&s.maxMP==null&&(m.mpMax=Xe(m.mpMax,An(s.mp,0))),m.monster=s.monster??Ar(i),m.baseXP=An(s.baseExp??s.exp,[1,2,4,7][f]*(20+10*d),0,1e10),s.maxHp==null&&s.maxHP==null&&(m.hpMax=Xe(An(s.hp,1),Ve(m.hpMax*(o?(function(y,L){var I,de,O;if(!y.boss)return y.rank?1.38:.79;let R=y.rank===2?2.82:4.94;if(!Ge(y))return R;let ge=Cn((I=L==null?void 0:L.encounter)==null?void 0:I.enemies).length,se=Ie(5,Cn((de=L==null?void 0:L.encounter)==null?void 0:de.allies).length),me=Cn((O=L==null?void 0:L.encounter)==null?void 0:O.enemies).filter(j=>{let ve=ce(j,143);return ve>=64&&ve<=74}).length;return R*(y.id===64?1.31:1.08)*(1+.116*se/Xe(1,ge))/(1+.15*st(me-1,0,2))})(m,a):l?2.75:a?1:1.34)))),We(m)&&!f&&s.maxHp==null&&s.maxHP==null&&(m.hpMax=Ve(m.hpMax*(i===246?1.56:1.21))),s.reserve&&(m.hpMax=Ve(.78*m.hpMax)),m.at=An(s.atk,Ve(a?18+2.5*d+1.6*("杖琴书扇环瓶伞球".includes(m.w)?k:b):(60+2.5*c.atk)*(l?1.15:1))),o&&s.atk==null&&(m.at*=[.72,1,1.17,1.43][f]),s.reserve&&(m.at*=.9),m.spellScale=a&&s.atk==null&&!"杖琴书扇环瓶伞球".includes(m.w)?(18+2.5*d+1.6*k)/(18+2.5*d+1.6*b):1,m.form=m.immortal?"":s.form||s.形态||(i===196?"鬼化":i===64?"魔王化":i===65||i>=59&&i<=63||[99,100,118,157].includes(i)?"龙化":i>=47&&i<=52||[147,169].includes(i)?"兽人化":l?"二阶段":""),m.phaseAt=An(s.phaseAt,((ie=c.echo)==null?void 0:ie.slot)===5?.55:.5,.1,.9);for(let y of["sick","help","taken","rescue","lure","sprout","mute","root","exposed","coverTime","parryBlink","evadeBlink","sneak"])m[y]=0;m.def=An(s.def,a?.9*d+5*c.df:10+6*c.df),o&&s.def==null&&(m.def*=[.82,1.12,1.32,1.63][f]);let N=m.hpMax,E=m.mpMax;return(function(y,L){var de;let R={},ge=!1,se=!1,me=!1;for(let O of y.passive){let j=O.n+" "+O.desc,ve=[],Ae=O.mod||{},H=Object.keys(Vo).find(P=>O.n.includes(P)||P==="不灭的灰烬之炎"&&O.n.includes("不灭灰烬之炎"));Object.keys(Ae).length||!H||/[%％+]/.test(O.desc)||(Ae=Vo[H]),O.n!=="黄金律"||O.desc||Object.keys(Ae).length||(Ae={mana:3}),(/免控|霸体|免疫控制|控制免疫|绝对零度之冠/.test(j)||Ae.ccImmune)&&(ge=!0,ve.push("控制免疫")),(/净化之躯|免疫持续伤害|永恒圣辉之躯|不灭的?灰烬之炎/.test(j)||Ae.dotImmune)&&(me=!0,ve.push("免疫持续伤害")),(/无咏唱|瞬发精通|无需吟唱|免吟唱/.test(j)||Ae.instant)&&(se=!0,ve.push("免吟唱"));for(let[P,K,Qe,ot]of De){let Be=j.match(Qe),g=Ae[P];(g!=null||Be&&!Object.keys(Ae).length)&&(g==null&&(g=((de=j.slice(Be.index+Be[0].length).split(/[,，、；。|]/)[0].match(/^[^\d]{0,9}(\d+(?:\.\d+)?)/))==null?void 0:de[1])??ot),g=An(parseFloat(g),0,0,1e3),g&&(R[P]=(R[P]||0)+g,ve.push(K+" +"+g+(["mana","startEnergy"].includes(P)?"":"%"))))}Ae.shield&&(R.flat=(R.flat||0)+An(Ae.shield,0),ve.push("初始护盾 +"+An(Ae.shield,0))),O.applied=ve.length>0,O.detail=ve.join(" · ")||"叙事特性，未配置战斗数值"}let I=(O,j=5)=>Ie(j,(R[O]||0)/100);y.ccImmune=ge||y.immortal,y.dotImmune=me||y.immortal,y.tenacity=I("resist",1),y.at*=1+I("atkPct"),y.def*=1+I("defPct"),y.speed*=1+I("speedPct"),y.interval/=1+I("haste"),y.crit=Ie(1,.083+I("crit",1)),y.reduction=I("reduction",.9),y.avoid=Ie(.78,.048+I("dodge",.9)+("刃爪扇".includes(y.w)?.055:0)),y.parry=An(L.block,"盾链".includes(y.w)?.29:"斧剑锤刀".includes(y.w)?.14:.055,0,.9),y.precision=An(L.precision,y.w==="弓"?.105:.047,0,.9),y.regen=I("regen",1),y.leech=I("leech",1),y.mana=R.mana||0,y.openingMp=R.startMp||0,y.mpMax=Ve(y.mpMax*(1+I("mpPct"))),y.hpMax=Xe(1,Ve(y.hpMax*(1+I("hpPct")))),y.startShield=Ve(y.hpMax*I("shieldPct")+(R.flat||0));for(let O of y.kit)O.cast=se&&y.id!==197?0:O.cast*(1-I("castPct",1)),O.cd=Xe(.12,O.cd*(1-I("cdPct",.85))*(O.k?1:1/(1+I("haste"))));y.immortal&&y.passive.unshift({n:"绝对神威",el:"光",k:3,detail:"生命恒满 · 免疫伤害、控制、破势、威压和持续异常",applied:!0})})(m,s),(function(y){let L=y.traits;y.crit=st(y.crit+Ie(.2,8e-4*L.per)+Ie(.13,.002*L.luk)),y.precision=st(y.precision+Ie(.22,.0013*L.per),0,.9),y.avoid=Ie(.78,y.avoid+Ie(.2,9e-4*L.agi)+Ie(.07,.001*L.luk)),y.parry=Ie(.9,y.parry+Ie(.12,5e-4*L.str));let R=Ie(.35,.05*Math.floor(L.int/50));for(let ge of y.kit)ge.k&&y.id!==197&&(ge.cost||"杖琴书扇环瓶伞球".includes(y.w))&&(ge.cast*=1-R);y.contact=Ie(63,y.reach-4,...y.kit.filter(ge=>!ge.aid).map(ge=>ge.range-4))})(m),(function(y,L){let R=L.personality||L.性格||y.mind||"";y.mind=/谨慎|胆小|怯|慎重/.test(R)?"谨慎":/守护|温柔|保护|忠诚/.test(R)||y.w==="盾"?"守护":/冷静|理性|沉着|沉稳/.test(R)?"冷静":/游击|机敏|灵活|狡猾/.test(R)?"游击":/强攻|勇敢|鲁莽|好战|冲动/.test(R)?"强攻":"均衡";let{per:ge,agi:se,int:me,str:I,luk:de,cha:O}=y.traits;y.mana+=Ie(6,.065*me),y.spellScale*=1+Ie(.32,.004*me),y.crit=Ie(1,y.crit+Ie(.12,.0025*de)),y.avoid=Ie(.78,y.avoid+Ie(.13,.002*se)),y.parry=Ie(.9,y.parry+Ie(.12,.002*I)),y.precision=Ie(.9,y.precision+Ie(.16,.002*ge));for(let j of y.kit)j.k&&!j.asc&&(j.cost||(j.cost=j.k===2?st(Ve(.14*y.mpMax),20,90):12),y.id!==197&&(j.cast*=1-Ie(.19,.003*me)),j.aid&&(j.power*=1+Ie(.35,.006*O)))})(m,s),m.revive=[s.items,(B=s.kit)==null?void 0:B.items,s.gifts,(pe=s.kit)==null?void 0:pe.gifts,...o||n?[]:[S(a),(ue=a==null?void 0:a.kit)==null?void 0:ue.gifts]].flatMap(Br).some(y=>y&&/晨曦回溯铜币/.test(Bn(y))&&y.active!==!1&&!y.used&&!y.sealed&&!y.disabled&&(y.count==null||+y.count>0)&&!/已碎|已用|耗尽/.test(JSON.stringify(y))),Object.assign(m,{hp:s.hp!=null&&+s.hp===N?m.hpMax:An(s.hp,m.hpMax,0,m.hpMax),mp:s.mp!=null&&+s.mp===E?m.mpMax:An(s.mp,m.mpMax,0,m.mpMax),shield:m.startShield,leftOpening:m.startShield,break:0,stun:0,ice:0,burn:0,slow:0,buff:0,dodge:0,guard:0,poise:100,gcd:.13*n,wind:null,plan:null,dest:null,stride:0,dmg:0,healed:0,hit:0,slash:0,moving:!1,phase:1,act:0,charge:0,record:[],wait:0,moveLock:0,threat:0}),(function(y,L,R){var j;const ge=y.id,se=y.kit,me=R==null?void 0:R.encounter,I=!y.enemy&&!y.i;y.wisdom=An(L.wisdom??L.智慧??L.int??L.INT??L.智力,y.monster&&!y.boss?/术士|斥候|猎手|头领/.test(y.n)?14:5:Xe(13,y.traits.int)),y.mp=Ie(y.mpMax,y.mp+y.openingMp);const de=(ve,Ae)=>y.passive.push({n:ve,detail:Ae,applied:!0,k:3,el:y.el});if(I&&Cn(me==null?void 0:me.allies).length===0&&Cn(me==null?void 0:me.enemies).length>=2){let ve=Ve(y.hpMax*st(.11+.025*(me.enemies.length-2)+.001*y.traits.per,.1,.22));y.shield+=ve,y.leftOpening+=ve,y.startShield+=ve,de("孤身迎敌","接敌时感知周围敌意，获得 "+ve+" 护盾。")}let O=y.heal||se.some(ve=>ve.fx==="heal")?"援护":"盾锤链".includes(y.w)?"壁垒":"扇琴杖书环瓶球伞".includes(y.w)?"咏唱":"炮弓".includes(y.w)?"瞄准":"拳踢刃爪".includes(y.w)?"快攻":"强袭";if(ge===93){let ve=L.opportunities??L.契机词条??L.契机??(I?(j=R==null?void 0:R.kit)==null?void 0:j.opportunities:null),Ae=Array.isArray(ve)?ve.filter(H=>H&&H.active!==!1).length:An(ve,y.passive.filter(H=>H.n.includes("契机")).length);y.signDue=y.drawGap=Ae>=3?8:10,y.force35=0,y.drawn="",de("风向难测","每 "+y.drawGap+" 秒抽风签。同签连抽累积风势，每层伤害 +5.5%，五层后下一签必为天命·风怒。疾影加速暴击，裂锋穿甲，定风必中。")}else ge===94?(y.form="疾风鸵鸟",y.phaseAt=.3,y.hp=Xe(1,y.hp),de("金蝉脱壳","生命降至 30% 时化为疾风鸵鸟，解除控制并脱离战场。致死伤害保留最后一点生命。")):ge===197?de("一日一爆","需至少一半魔力。全场爆裂后锁定魔力并脱力，次日才可恢复。"):O==="援护"?(y.mana+=.8,de("同心","每秒多恢复 0.8 MP。治疗生命不足四成的同伴时效果提高 25%。")):O==="壁垒"?(y.parry=st(y.parry+.055),de("稳阵","格挡率 +5.5%。格挡时额外恢复 4 点魔力。")):O==="咏唱"?(y.mana+=1,de("凝神","每秒额外恢复 1 MP。魔力过半时施法加快 10%。")):O==="瞄准"?(y.precision+=.065,de("鹰眼","要害率 +6.5%。对距离超过 300 的目标造成额外 10% 伤害。")):O==="快攻"?(y.avoid=Ie(.78,y.avoid+.035),de("疾步","闪避率 +3.5%。从背后命中时额外恢复 4 MP。")):(y.crit=Ie(1,y.crit+.035),de("乘隙","暴击率 +3.5%。对破势目标伤害额外提高 14%。"));y.style35=[93,94,197].includes(ge)?"专属":O;for(let ve of se){let Ae="杖扇伞书环球瓶琴".includes(y.w)||/法师|术师|魔导|咒师/.test(y.job),H=!ve.aid&&!["tele","dash"].includes(ve.fx);if(ve.ground=H&&(ve.delivery==="ground"||ve.delivery==="法阵"||!ve.delivery&&/法阵|结界|地裂|地刺|召唤|陨石/.test(ve.n)),ve.bolt=H&&!ve.ground&&(Ae||["bolt","弹道"].includes(ve.delivery))&&!(ge===197||ve.asc),ve.bolt&&(ve.range=Xe(240,ve.range)),!ve.k){ve.cost=0,ve.cd=Xe(.58,1.34*ve.cd);continue}let P=ve.k===2;ve.cd=ve.cd>=99?ve.cd:Xe(P?16:5.2,ve.cd*(P?1.68:1.57)),!ve.asc&&ve.cast>0&&(ve.cast*=P?1.14:1.22),ve.left=me!=null&&me.showcase&&!y.enemy?0:P?(ve.asc?6.5:9.5)+.54*y.i+(y.enemy?1:0):1.75+.34*y.i,ge===197&&P&&(ve.all=!0,ve.ground=!1,ve.range=5e3,ve.cost=Xe(1,Math.ceil(.5*y.mpMax)),ve.cast=4.2),ve.n!==y.b||ve.tag||ge===197||ge===93||ge===94||(O!=="壁垒"||ve.aid||ve.fx!=="hit"||(ve.fx="break"),O!=="瞄准"||ve.aid||ve.fx!=="hit"||(ve.fx="slow"))}})(m,s,a),(function(y,L){let R=y.id;if(We(y))return y.form="血战",y.passive.push({n:"列阵",detail:"半血进入血战，响应军令追击印记目标。",applied:!0,k:3,el:y.el}),void(!L&&y.kit[1]&&(y.kit[1].left=1+.21*y.i));if(!Ge(y)||(y.charge=1.1*y.i-8,y.passive.push({n:xe[R-64],detail:"在目标脚下布阵。走出红圈或击晕施术者。半血解放 · "+wt[R-64],applied:!0,k:3,el:y.el}),y.tenacity=Ie(.82,y.tenacity+.22),R===69&&(y.regen=Xe(y.regen,.007)),L))return;let[,ge,se,me]=y.kit;if(!me)return;let[I,de,O]=[["渊","drain",540],["震","dash",415],["猎","dash",465],["墓","drain",495],["蛊","poison",445],["震","dash",395],["魇","slow",462],["钉","dash",490],["契","drain",375],["械","aoe",490],["像","hit",515]][R-64];Object.assign(ge,{tag:I,fx:de,range:O,aid:!1,aoe:de!=="dash",r:de==="dash"?78:139,ground:[67,68,70,73].includes(R),bolt:[64,72,74].includes(R),cast:de==="dash"?.52:.78,left:.72+.29*y.i,cd:6.2,power:1.8,desc:li[I].split(" ")[1]}),se.left=2.35+.32*y.i,se.cd=8.1,se.range=Xe(se.range,340),me.left=6.6+.9*y.i,me.cd=16.5,me.cast=Xe(1.15,.86*me.cast),!me.aid&&me.fx!=="dash"&&[64,67,68,70,71,73].includes(R)&&(me.bolt=!1,me.ground=!0)})(m,F),i===229&&(m.dream=An(s.dream,0,0,3)),i===197&&s.spent&&(m.spent=!0,m.mp=0),i===43&&(m.echoRace=Zi(s,(a==null?void 0:a.journal)||{})),echoBattle.decorate(m,s),at(m),m.init37={hpOK:s.hp!=null,mpOK:s.mp!=null,hp:Math.ceil(m.hp),mp:Math.floor(m.mp),hide:!!s.veiled},i>=95&&i<180&&!mi.includes(i)&&Di(gi(i,!0)[0]),m}function tt(e){(function(n){if(!/星辉追刃|折咏|月守|调律|进入二阶段|军令|深渊解放|精准闪避|乘隙反击|架势瓦解|命中|撤离|击破|已施放|连携|倒下|回溯铜币|失去战斗力|负伤后退|工事|借墙掩护|侧移躲避|化为疾风鸵鸟/.test(n))return;let o=Cr(oe)+" "+n;/命中|已施放/.test(n)&&Ta.length>1&&oe-Gr<3||(Gr=oe,Ta.push(o),Ta.length>12&&Ta.splice(2,1))})(e),ei.unshift([Cr(oe),e]),ei.length>140&&ei.pop()}function Ht(){var e;return Ma((e=ze==null?void 0:ze.encounter)==null?void 0:e.place,35)||"当前区域"}function Lt(e,n){if(!e||e.enemy||lt!=="deploy"||!nd(n))return;if(e.cell===n)return void Kt(e);Ya.push({u:e,list:qn.map(a=>a.cell)}),Ya.length>32&&Ya.shift();let o=qn.find(a=>a.cell===n);o&&e!==o&&(o.cell=e.cell,o.cell>=0&&Object.assign(o,we(o.cell))),e.cell=n,Object.assign(e,we(n)),Ye=qn.find(a=>a.cell<0)||e,(function(){let a=new Set(qn.map(i=>i.cell));for(let i of qn)if(i.cell<0){let c=[...ke.slice(i.i),...ke,0,2,4,8].find(s=>!a.has(s));a.add(c),Object.assign(i,we(c))}})(),Ka("pick"),Pa(!0)}function Kt(e){Ye=e,Ri=-1,lt!=="fight"&&(_e=0),e.enemy&&(ys=e.i,sn=e),lt==="fight"&&(e.enemy&&et(e)?sn=e:!e.enemy&&et(e)&&(Rt=Rt===e?null:e)),Pa(!0)}const kt=e=>e.enemy?zn:qn,Te=e=>e.enemy?qn:zn;function Ft(e,n){return n&&$r(e,n)&&!e.spent&&(!e.mute||!n.k)&&n.left<=0&&e.mp>=n.cost&&!e.ostrich}function cn(e,n){return $r(e,n)?e.spent?"爆裂后脱力":e.mute&&n.k?"沉默中":et(e)?n.left>0?"冷却 "+n.left.toFixed(1)+" 秒":e.mp<n.cost?"魔力不足 · 普攻可恢复":"":"已失去战斗力":n.asc?"本场已解放":"残梦 "+(e.dream||0)+" / 3"}const je=function(e,n){if(e.id===92&&!n.k&&n.aid&&kt(e).filter(et).every(i=>i.hp>=i.hpMax))return null;if(n.asc||n.fx==="tele"||n.tag==="挑"||n.tag==="援")return e;if(n.aid)return e===Q&&et(Rt)?Rt:Xn(kt(e).filter(et),i=>(i.hp+.38*i.shield)/i.hpMax+(i.immortal?2:0)+(n.tag==="护"&&e===i?1:0));if(e.lure>0&&et(e.taunt))return e.taunt;if(e===Q&&et(sn))return sn;if(e.id===202&&Te(e).some(i=>i.id===112&&et(i)))return Te(e).find(i=>i.id===112&&et(i));let o=e.sneak>0||"刃爪".includes(e.w)||[41,52,66,71,133,134,144,153,187,189].includes(e.id),a="盾链".includes(e.w);return Xn(Te(e).filter(et),i=>{var d;let c=xt(e,i),s=c+(i.immortal?4500:0)+(i.sneak>0&&c>155?490:0)-(i.threat>0?390:0),l=e.enemy?0:Wo;return!e.enemy&&e!==Q&&(s+=echoBattle.target(e,i)-(i.break>0?138:0)-(i.echo&&e.el===i.echo.weak?78:0)),(Ge(e)||We(e))&&i.mark36>oe&&(s-=230),e.mind==="守护"&&kt(e).some(f=>f!==e&&et(f)&&f.hp<.6*f.hpMax&&xt(f,i)<260)&&(s-=361),e.mind==="冷静"&&((d=i.wind)!=null&&d.s.k)&&(s-=373),e.mind==="强攻"&&(s-=200*(1-i.hp/i.hpMax)),e.mind==="游击"&&Na(i)&&(s-=260),e.mind==="谨慎"&&(s+=104*Te(e).filter(f=>et(f)&&xt(i,f)<210).length),i.flee&&(s+=300),l===1&&sn===i&&(s-=380),l===2&&qn.some(f=>et(f)&&(f===Q||Na(f))&&xt(f,i)<206)&&(s-=325),o&&(s-=(Na(i)?225:0)+(i.heal?130:0)+Ie(195,i.dmg/7)+(i.wind?88:0)+120*(1-i.hp/i.hpMax)),oe>42&&i.healed>100&&(o||!a)&&(s-=Ie(600,12*(oe-42))),a&&kt(e).some(f=>f!==e&&et(f)&&Na(f)&&xt(f,i)<140)&&(s-=250),s})};function zt(e,n,o,a){if(e.root||e.spent)return!1;(!e.probe||oe-e.probe.t>.9)&&(e.probe&&xt(e.probe,e)<13&&nn(e.x-n,e.y-o)>90&&(e.detour=oe+1.75),e.probe={x:e.x,y:e.y,t:oe});let i=(function(m,b,w){let k=Ci(m),T=Li(b,w);function X(U,M){let te=Math.ceil(nn(U-m.x,M-m.y)/8);for(let J=1;J<te;J++)if(!Va(Li(dn(m.x,U,J/te),dn(m.y,M,J/te))))return!1;return!0}if(Va(T)||(T=ir(T),{x:b,y:w}=we(T)),k===T||!(m.detour>oe)&&X(b,w))return{x:b,y:w};let F=[],N=[k];F[k]=-1;for(let U=0;U<N.length&&F[T]==null;U++){let M=N[U];for(let te of[M-26,M+26,M-1,M+1])!Va(te)||F[te]!=null||Me(te%26-M%26)>1||(F[te]=M,N.push(te))}if(m.detour>oe&&F[T]!=null){let U=T;for(;F[U]!==k&&F[U]>=0;)U=F[U];return we(U)}let E=we(k);for(let U=T;U>=0&&F[U]!=null;U=F[U]){let M=we(U);if(X(M.x,M.y)){E=M;break}}return E})(e,n,o),c=nn(e.x-n,e.y-o);n=i.x,o=i.y;let s=nn(n-e.x,o-e.y);if(s<1)return c<3;let l=Ie(s,e.speed*Cs(e)*(e.slow>0?.5:1)*(e.hp<.3*e.hpMax?.84:1)*(e.buff>0?1.19:1)*a),d=e.x,f=e.y;return e.x+=(n-d)/s*l,e.y+=(o-f)/s*l,Va(Ci(e))||(e.x=d,e.y=f,Va(Li(n,f))?e.x+=Math.sign(n-d)*Ie(l,Me(n-d)):e.y+=Math.sign(o-f)*Ie(l,Me(o-f))),Me(n-d)>2&&(e.face=n>d?1:-1),e.stride+=l/9.1,e.moving=!0,l>=c-1}function Dt(e){e.x=st(e.x,-750,1750),e.y=st(e.y,-165,1235);let n=Ci(e);if(!Va(n)){let o=e.x,a=e.y,i=we(n),c=[{x:i.x+51,y:a},{x:i.x-51,y:a},{x:o,y:i.y+.5*zo+1},{x:o,y:i.y-.5*zo-1}].filter(s=>Va(Ci(s)));Object.assign(e,Xn(c,s=>xt(s,e))||we(ir(n)))}}function pn(e,n){qi||lt==="fight"&&et(Q)&&!Q.spent&&(Q.wind&&Q.wind.s.k!==2&&(Ra(Q,"移动"),Q.gcd=.1),Q.dest={...we(ir(Li(e,n))),until:oe+2.8},Q.plan=null,Q.moveLock=.6,Ye=Q,gn("point",Q.dest,"#9cfff1",.75,{r:38}),Pa(!0))}function ua(e){if(lt==="deploy")return void(Ye.kit[e]&&wd(e));if(lt!=="fight"||!et(Q)||qi||Fa)return;let n=Q.kit[e];if(!n)return;_e=e,Ri=-1;let o=cn(Q,n);o?Wa(o):(Q.plan=n,Q.dest=null,Q.moveLock=0,Ye=Q,Q.wind&&Q.wind.s.k===0&&n.k&&(Ra(Q,"切换战技"),Q.gcd=0),ci="已指令 · "+n.n,qr=oe+1.2,Pa(!0))}function gn(e,n,o,a,i={}){zi.push({kind:e,x:n.x,y:n.y,color:o,d:a,life:a,...i}),zi.length>280&&zi.shift()}function Hn(e,n,o="#ffffff",a=!1){let i=e.enemy?1:-1,c=e.x+i*(42+13*le(25*oe+(e.i||0))),s=e.y-(Sn?156:125)-(e.boss?20:0),l=hn.y-172/zr(),d=Sn?41:32;s=Xe(l,s);for(let f=0;f<6&&zi.some(m=>m.kind==="float"&&m.life>.26&&Me(c-m.x)<3*d&&Me(s-m.y+58*(1-m.life/m.d))<d);f++)s-d>=l?s-=d:(c=e.x+i*(f%2?1:-1)*d*(2+(f>>1)),s=Xe(l,e.y-125));gn("float",e,o,.73,{text:n,big:a,x:c,y:s})}function ti(e,n,o){if(!et(n))return;let a=Ie(n.hpMax-n.hp,Ve(o*(n.sick>0?.48:1)*Qr()));n.hp+=a,Go(n,a),e.healed+=a,a>0&&Hn(n,"+"+a,"#8affc7")}const Yo=function(e,n,o,a=1){var N,E;if(!et(n)||n.ostrich)return;if(n.immortal)return void Hn(n,"神权免疫","#ffedaf");let i=!["tick","reflect"].includes(o.fx);if(i&&(function(U,M,te){return M===Q&&!te.all&&M.immune36>oe&&!br(U,"定风")&&(M.flashCD36!==M.stepCD36&&(M.flashCD36=M.stepCD36,M.reposte36=oe+2.4,M.mp=Ie(M.mpMax,M.mp+8),M.gcd=0,oa("精准闪避"),echoBattle.precision(),Hn(M,"精准闪避","#99ffe9",!0),tt(M.n+" 精准闪避了"+U.n+"的"+(te.n||"重击")),gn("halo",M,"#79ffe5",.41,{r:110}),Ka("cast")),!0)})(e,n,o)||(i&&!o.all&&(n=(function(U,M,te){if(te.aoe||te.fx==="tick"||te.fx==="reflect"||M.immortal)return M;let J=M.coverTime>0&&et(M.cover)&&xt(M,M.cover)<344?M.cover:Xn(kt(M).filter(Ce=>Ce!==M&&et(Ce)&&!Ce.stun&&!Ce.spent&&!Ce.immortal&&Ce.rescue<=0&&("盾链".includes(Ce.w)||Ce.id===199||Ce.id===203)&&xt(Ce,M)<175&&(M.hp/M.hpMax<.62||Na(M)&&te.k)),Ce=>xt(Ce,M));return!J||J===M||J.flee||J.stun||J.spent||J.powerLock||J.rescue>0?M:(J.guard=1.45,J.rescue=3.4,J.help+=.6*U.at,gn("trail",J,"#6bfddd",.45,{to:M}),Hn(J,"援护","#84ffdb"),Wi(J,"cover",M),oa("代挡"),J)})(e,n,o)),n.ostrich||n.immortal||!et(n)))return;let c=(e.x-n.x)*n.face<-26;if(i&&!o.all&&!br(e,"定风")&&(n.dodge>0||Math.random()<n.avoid*(1-Ie(.33,.004*e.traits.per))||e.id===199&&Math.random()<.39))return(o.k||e===Q)&&tt(n.n+" 闪避了"+(o.n||"攻击")),Hn(n,"闪避","#caeeff"),oa("闪避"),void(n.evadeBlink=.26);let s=_o(e,n),l=[1,(d=o.el)==="火"?.78:"水雷".includes(d)?1.22:1,d==="雷"?1.35:d==="火"?.85:1,d==="冰"?1.25:1,1,d==="火"?1.25:d==="冰"?.8:1,d==="风"?1.25:1,d==="岩"?1.25:1,d==="夜"?1.25:d==="光"?.85:1][Ca]*(Jn===1&&Xr(e)&&o.el==="水"?1.3:1)*(Jn===6&&Xr(n)?.82:1);var d;e.id===198&&/亡灵|幽魂|死灵|幽灵|骸骨|巡夜爵|朽甲/.test(n.n)&&(l*=1.95),o.tag==="墓"&&(l+=Ie(1,.16*kt(e).filter(U=>U.hp<=0).length)),o.tag==="怒"&&(l+=1-e.hp/e.hpMax),o.tag==="猎"&&n.hp/n.hpMax<.45&&(l*=1.42);let f=o.tag!=="像"||n.immortal||(N=n.lastSkill)!=null&&N.asc?o.power:Ie(5.2,((E=n.lastSkill)==null?void 0:E.power)||o.power),m=e.at*(o.cost?e.spellScale:1)*f*a*(e.id===225&&o.n===e.u&&e.hp<=.5*e.hpMax?1.4:1)*(1+st((oe-75)/65))*s.mult*l*(e.buff>0?1.25:1)*(e.phase===2?1.19:1)*(e.sneak>0?1.38:1);i&&echoBattle.weak(e,n,o)&&(m*=1.35),m*=o.all?1:e.enemy?.51:.615,e.style35==="瞄准"&&xt(e,n)>300&&(m*=1.1),e.style35==="强袭"&&n.break>0&&(m*=1.14),e.style35==="快攻"&&i&&c&&(e.mp=Ie(e.mpMax,e.mp+4)),i&&e.reposte36>oe&&(e.reposte36=0,m*=1.25,Hn(e,"乘隙反击","#ffe2a1"),oa("反击"),tt(e.n+" 乘隙反击 · "+(o.n||"攻击"))),i&&!s.lethal&&(m*=(function(U,M,te){var Ce;if(!Ge(M)||M.phase!==2||M.break>0||U.immortal||te.asc)return 1;let J=M.id;if(J===64)return te.el==="光"||te.fx==="break"||(Ce=te.n)!=null&&Ce.includes("破晓圣剑")?1.25:.68;if(J===65)return M.weak36>oe?1.32:(M.scales36=(M.scales36||0)+1,M.scales36===3?(M.scales36=0,M.weak36=oe+2.8,Hn(M,"逆鳞暴露"),1.32):.52);if(J===66)return M.wind?1.25:.78;if(J===67)return te.aoe||te.el==="光"?1.21:.48;if(J===72)return te.el==="冰"?(M.sick=5,1.35):M.sick>0?1:.8;if(J===73){let ie=M.lastEl36===te.el?.46:1.12;return M.lastEl36=te.el,ie}return 1})(e,n,o)),e.signDue&&(m*=1+.055*e.force35);let b=i&&!o.all&&!c&&!n.stun&&!n.break&&Math.random()<n.parry+(n.guard>0?.22:0),w=i&&!b&&Math.random()<e.crit+(br(e,"疾影")?.16:0),k=i&&!b&&Math.random()<e.precision+(br(e,"定风")?.18:0)+(c?.09:0)+(n.exposed>0?.21:0)+(n.break>0?.12:0);i&&!s.lethal&&(m*=(function(U,M){if(!U.enemy||M.enemy||M.immortal)return 1;let te=zn.filter(B=>et(B)&&!B.flee&&xt(B,M)<460).length-qn.filter(B=>et(B)&&xt(B,M)<460).length,{str:J,per:Ce,agi:ie}=M.traits;return 1-Ie(.43,Xe(0,te)*(.109+Ie(.12,.00125*(J+Ce+ie)))+(te>0?.065:0))})(e,n));let T=Xe(1,Ve(m*(160/(160+(k?0:n.break>0?.22*n.def:n.def*(br(e,"裂锋")?.35:1))))*(n.break>0?1.2:1)*(n.guard>0?.72:1)*(b?.32:1)*(w?1.62:1)*(k?1.38:1)*(1-n.reduction)*echoGround.armor(n)));s.lethal&&i&&T>n.shield&&(T=n.hp+n.shield,Hn(n,s.aura?"威压":"一击必杀","#ffda87",!0)),s.lethal||n.id!==64||n.phase!==1||o.el!=="夜"||(T=Ve(.48*T)),!s.lethal&&(Ge(n)||n.echo&&n.boss)&&n.phase===1&&n.hp>n.hpMax*n.phaseAt&&n.hpMax>=10&&(T=Ie(T,Xe(1,Math.ceil(n.hp+n.shield-n.hpMax*n.phaseAt*.78)))),b&&(n.style35==="壁垒"&&(n.mp=Ie(n.mpMax,n.mp+4)),oa("格挡"),n.parryBlink=.31,n.help+=.3*T),w&&oa("暴击"),k&&oa("要害"),n.id!==94&&i&&T>=n.shield+n.hp&&!s.lethal&&!n.revive&&!n.revived&&!n.lucky&&n.hp>1&&Math.random()<Ie(.27,.004*n.traits.luk)&&(n.lucky=!0,T=n.shield+n.hp-1,n.dodge=.75,Hn(n,"幸运 · 险避","#ffe48e"),tt(n.n+" 幸运避开致命一击"));let X=Ie(n.shield,T);n.shield-=X,n.leftOpening=Xe(0,n.leftOpening-X),T=Ie(n.id===94?Xe(0,n.hp-1):n.hp,T-X),T>0&&(n.trail36=Xe(n.hp,n.life36>oe?n.trail36:0),n.life36=oe+.46),!un&&X&&n.shield<=0&&(gn("crack36",n,"#a9f9ff",.42),oa("破盾")),!un&&i&&T&&(e===Q||n===Q)&&(w||k||o.k===2||n.hp<=T)&&(Il=Xe(Il,o.k===2?.063:.039)),n.hp-=T,Go(n,T),n.taken+=T+X,o.n&&(o.k||e===Q)&&tt(e.n+" · "+o.n+" 命中 "+n.n+"　−"+Ve(T)+(X?"　护盾吸收 "+Ve(X):"")),e.dmg+=T,n.hit=.17,et(e)&&(o.fx==="drain"||e.leech)&&ti(e,e,T*(o.fx==="drain"?.42:e.leech)),(o.k===2||e===Q)&&a>=.48&&Ka("hit"),Hn(n,(b?"格挡 ":w?"暴击 ":"")+(k?"要害 ":"")+(T?"−"+Ve(T):"吸收"),k?"#ffdf68":w?"#ffad47":b?"#99eaff":n.enemy?"#fff9e6":"#ffa38c",o.k===2||k),i&&echoBattle.strike(e,n,o,b);let F=Pn[o.el]||"#fff8cd";if(gn("impact",n,F,.42,{r:o.k===2?70:o.k?41:26}),!(n.id===94&&n.hp<=.3*n.hpMax)){if(!et(n))return n.revive?(n.hp=Xe(1,Ve(.18*n.hpMax)),n.dodge=2,n.revive=!1,n.revived=!0,Hn(n,"晨曦回溯","#ffe89b"),void tt(n.n+" 消耗晨曦回溯铜币")):(Ra(n,"倒下"),n.plan=null,tt(n.n+" 失去战斗力"),void gn("fall",n,F,.72,{a:n}));if(n.mirror&&i){let U=n.mirror*e.at*f/n.at;n.mirror=0,Yo(n,e,{k:0,fx:"reflect",el:o.el,power:U})}return!b&&i&&(n.poise-=n.break>0?0:(1-Ie(.26,.003*n.traits.str))*(1-.085*n.rank)*(o.fx==="break"?75:o.fx==="chain"?13:o.k===2?53:o.k?24:10),n.poise<=0&&!n.ccImmune&&(n.poise=100,n.break=3.5,n.stun=.9,Ra(n,"破势",1.8),n.plan=null,oa("破势"),echoBattle.broken(n),un||(gn("crack36",n,"#ffcb70",.5),Il=.075),Hn(n,"破势","#ffe282",!0),Ka("break"),tt(n.n+" 架势瓦解，易伤 3.5 秒")),n.ccImmune&&(n.poise=Xe(1,n.poise)),n.ccImmune||o.fx!=="stun"&&o.fx!=="freeze"||(Ra(n,o.fx==="freeze"?"冻结":"眩晕",2),n.stun=Xe(n.stun,(o.k===2?2.05:1.06)*(n.boss?.62:1)*(1-n.tenacity)),o.fx==="freeze"&&(n.ice=n.stun)),o.fx==="break"&&(n.break=Xe(n.break,3.25)),n.dotImmune||o.fx!=="burn"&&o.fx!=="poison"||(n.burn=3.8,n.dot=e,n.tick=.7,n.venom=o.fx==="poison"),o.fx!=="slow"||n.ccImmune||(n.slow=3.2*(1-n.tenacity))),et(n)&&n.form&&n.phase===1&&n.hp/n.hpMax<=n.phaseAt&&Hs(n),!b&&n}$n(n,0)},md=function(e,n){let{s:o,b:a}=n,i=Pn[o.el],c=o.k===2,s={x:n.x,y:n.y};if(!o.aid&&o.fx!=="tele"&&o.range<184&&xt(e,a)>o.range+30)return tt(e.n+" · "+o.n+" 落空 · 脱离射程"),Hn(a,"脱离射程"),void oa("落空");if((o.aid||o.range<184||o.fx==="dash"||n.guided&&et(a)&&xt(s,a)<=Xe(76,o.r))&&(s={x:a.x,y:a.y}),!o.aid&&o.fx!=="tele"&&!o.all&&!o.ground&&!n.flying&&(function(d,f,m){let b=!1;for(let w of _a)if(w.hp){let k=f.x-d.x,T=f.y-d.y,X=st(((w.x-d.x)*k+(w.y-d.y)*T)/(k*k+T*T||1)),F=nn(w.x-d.x-X*k,w.y-d.y-X*T)<48&&X>0&&X<1;if(!(F||m.aoe&&xt(w,f)<m.r+42))continue;if(Uo(w,m.fx==="break"?3:m.k?2:1,d),F&&(!m.aoe||m.fx==="dash")){b=!0;break}}return b})(e,s,o))return;if(!o.aid&&o.aoe&&(o.ground||n.flying)&&!o.all&&echoGround.slam(e,s,o.r,o.k===2?3:2),o.fx==="tele")return kd(e,n,e),e.dodge=1.5,e.x=st(e.x-120*e.face,-750,1750),e.buff=3,Dt(e),gn("halo",e,i,.6,{r:95}),void Vl(e,o,s,a);if(o.fx==="dash"){let d=e.dashFrom={x:e.x,y:e.y};gn("bloom",d,i,.52,{mode:"dash",r:79,k:1,face:e.face}),e.x=st(s.x-56*e.face,-750,1750),e.y=s.y,Dt(e),gn("trail",d,i,.42,{to:e})}let l=o.all?Te(e).filter(et):o.aid?o.aoe?kt(e).filter(d=>et(d)&&xt(d,a)<=o.r):[a]:o.aoe?Te(e).filter(d=>et(d)&&xt(d,s)<=o.r):et(a)&&xt(a,s)<=o.r?[a]:[];if(!o.aid&&e.reach<=160&&!c&&gn("slash",e,i,.32,{ang:ya(s.y-e.y,s.x-e.x),r:o.k?106:80}),c&&(Mo=.11),o.all){if(!un)for(let d of l)gn("super",d,"#ff9535",1.16,{r:170,el:"火",mode:"star"}),gn("halo",d,"#ffd879",1.32,{r:218});tt("爆裂魔法覆盖全场 · "+l.length+" 个目标")}o.k&&!un&&(!c||e.id<12||e.id>=64&&e.id<=74||e.id>=196)&&gn("crest",s,i,c?1.21:.71,{r:c?Ie(145,o.r):76,sig:e.id,tag:o.tag||o.el,el:o.el,big:c,face:e.face}),kd(e,n,s),!o.k&&e!==Q||l.length||tt(e.n+" · "+o.n+" 落空"),l.length||(Hn(s,"落空","#c5ecff"),oa("落空"),Dl++),Vl(e,o,s,a);for(let d of l)if(o.aid){if(!et(d))continue;o.fx==="heal"&&(d.hp/d.hpMax<.65&&e!==d&&Wi(e,"heal",d),ti(e,d,(e.style35==="援护"&&d.hp/d.hpMax<.4?1.25:1)*e.at*.71*(o.cost?e.spellScale:1)*o.power*(c?1.14:1.32)*(1+Ie(.4,.002*e.traits.per))),c&&(d.burn=d.stun=d.slow=0)),o.fx==="shield"&&(si(e,d,.71*e.at*(o.cost?e.spellScale:1)*o.power),d.guard=1.5,Hn(d,"护盾",i)),o.fx==="boost"&&(d.buff=4+Ie(2,.04*e.traits.cha),e.help+=.25*e.at),gn("halo",d,"#82ffd3",.65,{r:58}),Jl(e,d,o,s)}else{let f=Yo(e,d,o,o.fx==="chain"?.48:1);if(f&&(d=f,Jl(e,d,o,s),Fs(e,d,o),o.fx==="chain"))for(let m=1;m<4;m++)ka.push({delay:.145*m,chain:!0,a:e,b:d,s:o})}},Na=e=>e.reach>=180||"杖弓炮琴书扇环瓶伞球".includes(e.w),Ds=(e,n)=>e.enemy!==n.enemy?Ie(e.contact,n.contact):Na(e)&&Na(n)?126:Na(e)||Na(n)?107:81;function Wr(e,n){return e>=-750&&e<=1750&&n>=-165&&n<=1235&&Va(Li(e,n))}function s1(e,n){let o=e===Q&&!fn;if(e.moving=!1,e.step36)return void(function(l){let d=l.step36,f=st((oe-d.start)/.18),m=1-(1-f)**2,b={x:dn(d.x,d.p.x,m),y:dn(d.y,d.p.y,m)};l.stun||l.root||!ne(l,b)?l.step36=null:(l.stride+=xt(l,b)/8,l.moving=!0,Object.assign(l,b),l.striding=oe+.08,l.backpedal=(d.p.x-d.x)*l.face<0,f>=1&&(l.step36=null))})(e);if(e.stun>0||e.powerLock||e.spent)return void(e.kiting=!1);if(!e.wind&&echoBattle.evade(e,n))return;if(e.wind)return e.mute&&e.wind.s.k?Ra(e,"沉默"):(e.wind.left-=n,void(e.wind.left<=0&&(function(l){if(!et(l)||!l.wind)return;let d=l.wind,f=d.s;if(f.fort)return(function(b,w){let{s:k,f:T,j:X}=w;if(!Ft(b,k)||b.stun||b.spent||oe<ja||xt(b,we(X))>700||T&&!T.hp||!T&&!Zo(X).includes(X))Ra(b,"工事目标失效");else{if(b.wind=null,b.mp-=k.cost,b.gcd=.42,ja=oe+k.cd,b.record.includes(k.n)||b.record.push(k.n),T){for(let F of _a)F.hp&&xt(F,T)<126&&Uo(F,5,b);gn("halo",T,"#ffcb87",.7,{r:155})}else for(let F of Zo(X))Jr(F,"晶墙",4,oe+12),gn("halo",we(F),"#8fffe0",.7,{r:69});tt(b.n+" 已施放 "+k.n+" · MP −"+k.cost),Ka("hit"),Hn(w,k.n,"#a3ffee")}})(l,d);if(!et(d.b)&&!f.aoe)return Ra(l,"目标已离场");if(!Ft(l,f))return Ra(l,cn(l,f));l.wind=null;let m=f.all?l.mp:f.cost;if(l.mp-=m,f.left=f.cd,l.lastAction=oe,l.lastSkill=f,Sr.cast(l,f),l.gcd=f.k===2?.78:f.k?.44:.33,l.slash=.29,f.k?f.k&&tt(l.n+" · "+f.n+" 已施放"+(m?" · MP −"+Math.ceil(m):"")):l.mp=Ie(l.mpMax,l.mp+7),l.record.includes(f.n)||l.record.push(f.n),f.k===2){Fe("castline").hidden=!0;let b=(function(w,k,T){let X=Fr[+!!w.enemy];if(!X||T.k!==2||T.asc||!et(w)||w.spent||w.stun||w.powerLock)return 1;let F=(X.chain||[]).filter(J=>oe-J.t<=6&&et(J.a)&&!J.a.spent);(F.some(J=>J.a===w)||F.length&&!Un(F.slice(-1)[0].a,w))&&(F=[]);let N=F.slice(-1)[0];if(F.push({a:w,s:T,t:oe}),X.chain=F.length===4?[]:F,!N)return 1;let[E,U,M]=us(N.s.el,T.el);N=N.a,(T.aid||M===1.2)&&(si(N,w,.56*N.at),si(w,N,.56*w.at)),F.length>=3&&(E=F.length===3?"三星共鸣":"四象终章",M+=.12*(F.length-2));for(let J of F)J.a.joined13=oe+.64;X.n++,X.last=E,X.pair=F.map(J=>J.a.n).join(" × "),X.types[E]=(X.types[E]||0)+1;let te=w.enemy?"敌方":"我方";return oa(te+"连携"),tt(te+"连携 · "+X.pair+"「"+E+"」"),gn("link13",k,U,1.03,{a:w,u:N,name:E}),Ka("link"),Pr=X.pair+"　✦ "+E,Hi=oe+1.6,gr(w,T,k,F,E),M})(l,d.b,f);b>1?d.s={...f,power:f.power*b}:(Wi(l,"ult",d.b),un||(gr(l,f,d.b),Ka("ult")))}f.asc?(function(b){b.immortal&&!b.released&&(b.released=!0,b.ascend=oe+8,b.nextBeat=oe,b.beats=0,b.kit=b.kit.filter(w=>!w.asc),Pr=b.n+"　「"+b.oath+"」",Hi=oe+3,tt("神性解放 · "+b.divineName+"　"+b.oath),oa("神性解放"),Ml(b),Pa(!0))})(l):((function(b,w){let k=b.id;if(!(k<218)&&w.k&&(w.n!==b.b||k!==225&&k!==228||(b.hp=Xe(1,Math.ceil(b.hp*(k===225?.88:.9))),b.buff=3.6),w.n===b.u)){if(k===224||k===226){let T=k===224?18:Ie(20,Math.floor(25*(b.cheer||0)));for(let X of kt(b))et(X)&&X!==b&&xt(X,b)<610&&(X.mp=Ie(X.mpMax,X.mp+T));b.cheer=0,Hn(b,"魔力 +"+T,jt)}k===228&&(b.burning=oe+7,b.buff=7,b.guard=2,Hn(b,"萨姆 · 着装",jt)),k===229&&(b.dream=0)}})(l,f,d.b),(function(b,w){let{s:k,b:T}=w;if(k.all||k.ground||k.aid||k.fx==="tele"||k.fx==="dash"||k.range<184)return void md(b,w);let X=xt(b,T),F=Ca===4||Ca===7?.23:Ca===6?.16:.063;(k.bolt||!k.aoe&&w.d<.57)&&(w.x=T.x,w.y=T.y);let N=Math.random()<F+(b.id===199?.45:0)?1:.095,E=Math.random()*On,U=(k.aoe?k.r+45:87+.09*X)*N;w.x+=re(E)*U+(Ca===6?22:0),w.y+=le(E)*U;let M=st(X/(k.el==="雷"?1850:b.w==="弓"?1310:980),.09,.68);if(k.bolt){M=st(X/(k.el==="雷"?840:k.el==="冰"?670:k.el==="火"?545:640),.16,1.46);let te=k.el==="风"?.62:.79;w.x=dn(T.x,w.x,te),w.y=dn(T.y,w.y,te),w.flying=!0}w.guided=!k.bolt&&!k.k&&!k.aoe&&N<1,ka.push({a:b,b:T,w,shot:!0,...k.bolt?{origin:{x:b.x,y:b.y},pos:{x:b.x,y:b.y}}:{},delay:M,d:M,r:k.r,x:w.x,y:w.y,from:{x:b.x,y:b.y-40},el:k.el})})(l,d),l.id===197&&f.k===2&&(l.mp=0,l.spent=!0,Hn(l,"脱力","#bdeeff"),tt(l.n+" 已耗尽今日爆裂魔法")),l.sneak>0&&(l.sneak=Ie(l.sneak,.48),oa("偷袭")))})(e)));if((function(l,d){if(l===Q||l.boss||l.immortal||l.id===94||l.enemy&&l.wisdom<12)return l.flee=null,!1;let f=l.hp/l.hpMax;if(f>.44)return l.flee=null,!1;if(!l.flee){if(f>(l.enemy?st(.003*(l.wisdom-12),0,.1):0)+(l.mind==="谨慎"?.31:l.mind==="强攻"?.11:l.mind==="守护"?.14:.21)-Ie(.05,.001*l.traits.cha))return!1;let m=Li(l.enemy?1750:-750,l.y);l.flee=we(ir(m)),l.plan=l.dest=null,Hn(l,"撤离","#ffdf8e"),tt(l.n+" 负伤后退")}return(zt(l,l.flee.x,l.flee.y,1.5*d)||xt(l,l.flee)<55)&&(l.fled=!0,tt((l.enemy?"敌方":"我方")+l.n+" 已撤离"),oa("撤离")),!0})(e,n))return;if(e.dest){let l=xt(e,e.dest);if((e.dest.last==null||l<e.dest.last-2)&&(e.dest.last=l,e.dest.blocked=oe),!(oe-e.dest.blocked>1.15||fn&&oe>e.dest.until||zt(e,e.dest.x,e.dest.y,n)))return;e.dest=null,e.moveLock=fn?0:.3}let a=e!==Q||fn;if(a&&(function(l,d){var te;if(l.enemy||l===Q||l.root||l.plan||l.powerLock||l.ostrich||l.spent)return!1;let f=l.cover35;if(f&&f.until>oe&&Wr(f.x,f.y)&&(!f.shot||f.shot.delay>0)&&(!f.wall||f.wall.hp))return xt(l,f)>6&&zt(l,f.x,f.y,1.24*d),l.striding=oe+.1,!0;if(l.cover35=null,l.scan35>oe||l.cover35Used&&oe-(l.lastAction||0)>3.3)return!1;l.scan35=oe+.14;let m=l.mind==="守护"||l.style35==="壁垒",b=l.mind==="谨慎"||Na(l),w=l.mind==="游击"||l.mind==="冷静",k=ka.find(J=>J.shot&&J.a.enemy&&J.pos&&J.delay>.1&&ji(J.pos,J,l,63)<1/0),T=m&&l.hp/l.hpMax>.45&&ka.find(J=>J.pos&&J.a.enemy&&J.b!==l&&J.delay>.13&&et(J.b)&&xt(l,J.b)<165&&(Na(J.b)||J.b.hp<.5*J.b.hpMax)),X=Te(l).find(J=>{var Ce;return et(J)&&((Ce=J.wind)==null?void 0:Ce.s.bolt)&&J.wind.b===l&&J.wind.left<1.25}),F=(k==null?void 0:k.pos)||X,N=ka.find(J=>!J.shot&&!J.chain&&!J.pressure&&J.a.enemy&&xt(l,J)<J.r+15);if(!F&&!T&&!N)return!1;let E,U,M=-1;if(T&&!N){let J=T.b,Ce=Xe(1,xt(T.pos,J)),ie={x:J.x+69*(T.pos.x-J.x)/Ce,y:J.y+69*(T.pos.y-J.y)/Ce};Wr(ie.x,ie.y)&&xt(l,ie)<l.speed*T.delay*1.23&&!er(l,ie)&&(E={...ie,shot:T},U="掩护")}if(!E&&(b||w||N||l.hp<.4*l.hpMax)){let J=st(l.speed*((k==null?void 0:k.delay)||((te=X==null?void 0:X.wind)==null?void 0:te.left)||.6),35,116);for(let Ce=0;Ce<12;Ce++){let ie=Ce*ln/6,B={x:l.x+J*re(ie),y:l.y+J*le(ie)};if(!Wr(B.x,B.y)||er(l,B)||!Wr(dn(l.x,B.x,.5),dn(l.y,B.y,.5)))continue;let pe=9*Cs(B);if(N&&(pe+=xt(B,N)-xt(l,N)),F){let ue=_a.find(L=>L.hp&&ji(F,B,L,51)<1/0);ue&&(B.wall=ue,pe+=b?120:75);let y=Xe(1,xt(l,F));pe+=Me((B.x-l.x)*(F.y-l.y)-(B.y-l.y)*(F.x-l.x))/y,k&&ji(k.pos,k,B,50)<1/0&&(pe-=88)}Ia[Ci(B)].wet&&(pe-=58),qn.some(ue=>ue!==l&&et(ue)&&xt(ue,B)<69)&&(pe-=68),pe>M&&(E=B,M=pe,U=B.wall?"借墙掩护":"侧移躲避")}}return!!E&&(l.cover35Used=!0,l.cover35={...E,until:oe+st((k==null?void 0:k.delay)||(T==null?void 0:T.delay)||.64,.14,.74),why:U,shot:E.shot||k},l.scan35=oe+(w?1.21:b?1.65:2.1),l.counter=l.cover35.until+.42,Hn(l,U,"#aaffed"),oa(U),l.acted35||(l.acted35=!0,tt(l.n+" "+U)),!0)})(e,n))return;if(a&&!e.plan&&!(e===Q&&oe-(e.lastAction||0)>2.5)){let l=(function(d){if(d.evadeUntil>oe)return d.evadeFrom;if(d.testUntil>oe)return;d.testUntil=oe+.23;let f=ka.find(m=>!m.chain&&!m.pressure&&m.a.enemy!==d.enemy&&m.delay<.86&&xt(d,m)<m.r+6);if(!f){let m=Te(d).find(b=>b.wind&&!b.wind.s.aid&&!b.wind.s.all&&!b.wind.s.fort&&b.wind.s.k&&b.wind.left<.89&&b.wind.d>.54&&xt(d,b.wind)<b.wind.s.r+5);m&&(f={x:m.wind.x,y:m.wind.y,r:m.wind.s.r})}return f&&Math.random()<(d.mind==="谨慎"?.72:d.mind==="强攻"?.14:Na(d)?.39:.23)?(d.evadeUntil=oe+.47,d.evadeFrom=f):void 0})(e);if(l){let d=ya(e.y-l.y,e.x-l.x);return void zt(e,st(l.x+re(d)*(l.r+46),-750,1750),st(l.y+le(d)*(l.r+46),-165,1235),n)}}e.plan&&!Ft(e,e.plan)&&(e.plan=null);let i=e.plan;if(i||o||(i=e.kit.filter(l=>Ft(e,l)&&(l.tag!=="援"||e.hp/e.hpMax<.64||oe>11)&&(l.tag!=="挑"||Te(e).some(d=>et(d)&&xt(d,e)<408))&&(!l.aid||kt(e).some(d=>et(d)&&(l.fx==="heal"?d.hp/d.hpMax<.78:l.fx==="shield"?d.shield<10||l.tag==="挑":d.buff<=0)))&&(l.fx!=="tele"||e.hp<.55*e.hpMax)).sort((l,d)=>+!!d.asc-+!!l.asc||d.k-l.k)[0]),o&&!i)return;let c=!i;i=i||e.kit[0];let s=je(e,i);if(s){if(!o&&!e.plan&&i.k&&!i.aid&&xt(e,s)>i.range){let l=e.kit.find(d=>!d.k&&!d.aid&&Ft(e,d)&&xt(e,s)<=d.range);l&&(i=l)}!i.all&&a&&!e.plan&&e.moveLock<=0&&Na(e)&&!e.root&&(function(l,d,f,m,b){var Ce;if(!b&&!f.aid&&f.range<185)return l.kiting=!1,l.escapePoint=null,!1;let w=Te(l).filter(et),k=kt(l).filter(ie=>ie!==l&&et(ie)),T=Xn(w,ie=>xt(l,ie));if(!T)return!1;let X=xt(l,T),F=f.aid?Xe(250,l.reach):Ie(l.reach,f.range),N=st(.85*F,145,380),E=X<.76*N||l.kiting&&X<.98*N,U=k.some(ie=>xt(l,ie)<Ds(l,ie)+8),M=!b&&Ft(l,f)&&l.gcd<=0,te=X<Ie(152,.65*N);if(!E&&!U&&!(b&&X<1.16*N)||M&&(l.counter>oe||!E)||f.fx==="tele"&&M)return l.kiting=!1,l.escapePoint=null,!1;if(!l.kiting&&E&&(l.kiting=!0,l.retreatAt=oe,l.escapePoint=null),M&&(oe-(l.retreatAt??oe)>.64||oe-(l.lastAction||0)>1.6)&&l.kiting&&xt(l,d)<=f.range)return l.counter=oe+.22,l.kiting=!1,!1;if(!l.escapePoint||l.escapePoint.until<oe||xt(l,l.escapePoint)<7||!Wr(l.escapePoint.x,l.escapePoint.y)){let ie,B=-1/0,pe=(l.i%2?1:-1)*(l.enemy?-1:1),ue=ya(l.y-T.y,l.x-T.x);for(let y=0;y<16;y++){let L=ue+y*ln/8,R=re(L),ge=le(L),se=te?124:93;for(let O=12;O<=se+10;O+=11)if(!Wr(l.x+O*R,l.y+O*ge)){se=O-10;break}if(se<40)continue;let me={x:l.x+R*se,y:l.y+ge*se},I=Ie(...w.map(O=>xt(me,O))),de=E?1.55*Ie(I,N):.52*-Me(I-N);de+=pe*le(L-ue)*(te?10:30),d&&!f.aid&&(de-=1.6*Xe(0,xt(me,d)-f.range+14));for(let O of k){let j=Ds(l,O)+35;de-=1.9*Xe(0,j-xt(me,O)),((Ce=O.escapePoint)==null?void 0:Ce.until)>oe&&(de-=1.5*Xe(0,j-xt(me,O.escapePoint)))}de+=28*Cs(me),l!==Q&&er(me,T)&&(de+=b?73:-92),de-=.72*Xe(0,125-Ie(me.x+750,1750-me.x,me.y+165,1235-me.y));for(let O of ka)O.a.enemy!==l.enemy&&!O.chain&&!O.pressure&&xt(me,O)<O.r+26&&(de-=450);de>B&&(ie=me,B=de)}if(!ie)return l.kiting=!1,!1;l.escapePoint={...ie,until:oe+.42}}te&&!(l.nextHop>oe)&&!l.ice&&l.slow<=0&&(l.hop=oe+.31,l.nextHop=oe+2.45);let J=l.escapePoint;return zt(l,J.x,J.y,m*(l.hop>oe?1.97:1)),Me(T.x-l.x)>6&&(l.face=T.x>l.x?1:-1),l.striding=oe+.11,l.backpedal=(J.x-l.x)*l.face<0,!0})(e,s,i,n,c)||(xt(e,s)>i.range?(!o||e.plan)&&e.moveLock<=0&&(e.plan||oe-(e.lastAction||0)>3?zt(e,s.x,s.y,n):(function(l,d,f,m){var N,E;let b=Ie(.93*f.range,Na(l)?355:127),w=xt(l,d);if(f.range<=75||w>b+300||f.aid||f.fx==="dash"||Na(l)&&f.range<172)return l.slot=null,void zt(l,d.x,d.y,m);let k=ya(l.y-d.y,l.x-d.x),T=kt(l).filter(U=>U!==l&&et(U)),X=1/0,F=d;if(((N=l.slot)==null?void 0:N.b)===d&&l.slot.until>oe&&xt(l.slot,d)<f.range&&xt(l,l.slot)>8)F=l.slot;else{for(let U=0;U<16;U++){let M=k+Math.ceil(U/2)*(U%2?1:-1)*ln/8,te={x:d.x+b*re(M),y:d.y+b*le(M)};if(!Wr(te.x,te.y))continue;let J=xt(l,te)+(f.bolt&&er(te,d)?159:0)+(Ia[Ci(te)].wet?17:0);for(let Ce of T){let ie=Ds(l,Ce)+14;J+=2.7*Xe(0,ie-xt(te,Ce)),((E=Ce.slot)==null?void 0:E.until)>oe&&Ce.slot.b===d&&(J+=3.6*Xe(0,ie-xt(te,Ce.slot)))}J<X&&(F=te,X=J)}l.slot=F!==d?{...F,b:d,until:oe+.42}:null}zt(l,F.x,F.y,m)})(e,s,i,n)):(e.slot=null,e.gcd>0||!Ft(e,i)||(e.kiting=!1,e.escapePoint=null,(function(l,d,f){if(!et(l)||l.wind||!et(f)||!Ft(l,d))return;Me(f.x-l.x)>1&&(l.face=f.x>l.x?1:-1);let m=d.cast*(l.style35==="咏唱"&&l.mp>.5*l.mpMax?.9:1)*(d.k&&l.hp<.2*l.hpMax?1.12:1)*(d.k&&d.cost>0&&l.mp<.1*l.mpMax?1.15:1)*(l.phase===2?.9:1)*(Jn===5&&Xr(l)?.76:1);(l.sneak>0||"刃爪".includes(l.w)&&Na(f)&&!l.flanked)&&(l.flanked=!0,Wi(l,"flank",f)),l.combo=((l.combo??1)+1)%2,l.wind={s:d,b:f,x:f.x,y:f.y,left:m,d:m},l.plan=null,l.moving=!1,(d.k||l===Q)&&tt(l.n+" · "+d.n+" → "+f.n+(m?" · 施法 "+m.toFixed(2)+" 秒":" · 瞬发")+(d.k&&m&&l.hp<.2*l.hpMax?" · 重伤":"")+(d.cost&&m&&l.mp<.1*l.mpMax?" · 魔力枯竭":"")),d.k===2?Di(gi(l.id)[0]):d.k&&l===Q&&Ka("cast")})(e,i,s))))}}function Ud(){if(Qn&&!qi&&!Fa&&bi(ze)&&fa.hidden)if(lt!=="end"){if(lt==="fight")return Wt=!Wt,Pa(),void Xs();if(!qn.every(e=>e.cell>=0))return a1(),Ye=Q,void Pa(!0);if(qn.some(et)&&zn.some(et)){Al(),lt="fight",Ye=Q,hn.z===.59&&(hn.follow=!0,t1(Sn?1.31:.95)),hn.follow&&n1(Q),tt("开战"),Wi(qn.find(e=>e!==Q&&et(e)),"start"),zn.some(e=>e.immortal)&&tt("神域试炼 · 击败凡俗敌人，并坚持到 30 秒");for(let e of jn)for(let n of e.passive)n.applied&&tt(e.n+" · "+n.n+" 已生效　"+n.detail);Q.passive.some(e=>e.applied)&&(gn("halo",Q,"#84ffe2",.94,{r:117}),ci="✦ "+Q.passive.filter(e=>e.applied).map(e=>e.n).join(" · ")+" 已生效",qr=2.4),(function(){if(!gd()&&!Ws())for(let e of jn){if(!et(e)||e.ccImmune)continue;let n=Xn(Te(e).filter(et),o=>-o.lv);n&&!e.immortal&&_o(n,e).aura&&(e.stun=1.45,e.powerLock=!0,Hn(e,"威压定身","#ffc784",!0),ka.push({a:n,b:e,pressure:!0,delay:1.05}),tt(n.n+" 对 "+e.n+" 施加威压 · 高出 "+(n.lv-e.lv)+" 级"))}})(),Ka("go"),Pa(!0)}else Wa("双方都需要有可行动的角色")}else zd()}let ys=0,hd="";const ud=e=>Math.round(An(typeof e=="string"?e.replace(/^lv\.?\s*/i,""):e,1,1,99)),d1=e=>e>0?"+"+e:String(e),gd=()=>!1,Ws=()=>/简单|悠闲|easy/i.test((ze==null?void 0:ze.difficulty)||"");function _o(e,n){let o=n.lv-e.lv,a=Me(o),i=gd(),c=e.id<12||n.id<12,s=!i&&!Ws(),l=c?"神权":a>=30?"威压":a>=15?"一击必杀":a>3?"等级压制":"势均力敌",d=c?null:a<=3?100:o>3?Ie(200,100+15*o):a>=15?0:a>=10?1:a>=7?15:50;return{d:o,tier:l,divine:c,verdict:c?"神权":i?"同阶演练":Ws()&&a>=15?"简单保护":l,xp:d,off:i,hard:s,lethal:!c&&s&&o<=-15,aura:!c&&s&&o<=-30,mult:i||c?1:1-.025*st(o,-15,15)}}const ks=e=>e.divine?"神权":e.d===0?"同级":(e.d>0?"敌高":"我高")+Me(e.d)+"级",bd=e=>e.xp==null?"经验待定":"经验 "+e.xp+"%";function Ks(){return et(sn)?sn:lt==="deploy"&&(Ye!=null&&Ye.enemy)?Ye:(et(zn[ys])?zn[ys]:zn.find(et))||zn[0]}function xd(){let e=Ks(),n=zn.map((o,a)=>{let i=_o(Q,o);return'<div class="sheetrow"><span class="grow"><b>'+Ze(o.n)+" · Lv."+(o.immortal?"∞":o.lv)+'</b><br><small style="color:'+(i.d>0?"#ffb197":"#9df6db")+'">'+ks(i)+" · "+i.verdict+"</small></span><small>"+bd(i)+"</small>"+Gn("focus"+a,e===o?"当前":"锁定",e===o)+"</div>"}).join("");Fi("等级差 · 正文遭遇","<h3>"+Ze(Q.n)+"　Lv."+Q.lv+"</h3>"+n+"<h3>等级与结算</h3><p>等级差取敌方等级减主角等级，正数表示敌方更强。战斗按每一对攻击者和受击者单独计算。每级改变 2.5% 伤害，最多 37.5%。相差 15 级起，先判援护、闪避和护盾，未挡住的高阶直击可一击击倒。相差 30 级起，开场先受威压定身，再承受余波。简单模式关闭强制击倒和威压，回溯铜币可保命，神权单独判定。</p><p>经验仅供战胜魔物时结算参考。同阶演练关闭等级压制和经验结算，面板仍显示原等级差与预估倍率。正文以会话变量中的等级为准。若敌方等级未填，优先采用对应等级差推算。</p>")}function f1(e){var c,s;let n=e.levelGap||{},o=Ve(An(n.targetIndex,0,0,11)),a=ud(((c=e.hero)==null?void 0:c.level)??((s=e.hero)==null?void 0:s.lv)??n.heroLevel),i=Cn(e.encounter.enemies).filter(l=>Bn(l)||typeof l=="number").map((l,d)=>{var w,k;let f=typeof l=="string"?{name:l}:typeof l=="number"?{name:(w=bn[l])==null?void 0:w.n,portraitId:l}:l,m=f.levelGap??((k=n.byEnemy)==null?void 0:k[d])??(d===o?n.delta:void 0),b=f.level??f.lv??(m!=null?a+An(m,0,-98,98):d===o?n.enemyLevel:null);return{...f,...b!=null?{level:ud(b)}:{}}});return{...e,hero:{...e.hero,level:a},encounter:{...e.encounter,enemies:i}}}let _n=1,Sn=!1;function qs(){let e=on.getBoundingClientRect();if(e.width<1||e.height<1)return;_n=st(e.width/e.height*.535,.62,1.15),Sn=e.width<560;let n=st(devicePixelRatio||1,Sn?2:1,Sn?2:1.75);on.width=Ve(e.width*n),on.height=Ve(e.height*n)}function Ct(e,n,o,a,i){A.fillStyle=e,A.fillRect(n,o,a,i)}function Je(e,n,o=1,a=!1){A.beginPath();for(let i=0;i<e.length;i+=2)A[i?"lineTo":"moveTo"](e[i],e[i+1]);a?(A.closePath(),A.fillStyle=n,A.fill()):(A.strokeStyle=n,A.lineWidth=o,A.stroke())}function ft(e,n,o,a,i=2,c=1,s=null,l=0,d=On){A.beginPath(),A.ellipse(e,n,Xe(.01,o),Xe(.01,o*c),0,l,d),s&&(A.fillStyle=s,A.fill()),a&&(A.strokeStyle=a,A.lineWidth=i,A.stroke())}function ni(e,n,o,a,i=16,c=!0,s="center",l="sans-serif",d=800){if(A.canvas.width&&A.canvas.height){A.save();try{A.translate(e,n),A.scale(1,_n),A.textAlign=s,A.font=(c?"bold ":"")+i+"px "+l,A.textBaseline="middle",A.lineJoin="round",A.strokeStyle="#071120dc",A.lineWidth=.19*i,A.strokeText(o,0,0,d),A.fillStyle=a,A.fillText(o,0,0,d)}catch(f){if(f.name!=="NS_ERROR_FAILURE"&&f.name!=="InvalidStateError")throw f}finally{A.restore()}}}function Zt(e,n,o,a){Je([e,n-o,e+.19*o,n-.18*o,e+.82*o,n,e+.19*o,n+.18*o,e,n+o,e-.19*o,n+.18*o,e-.82*o,n,e-.19*o,n-.18*o],a,1,!0)}function ma(e,n,o,a,i=.5){A.save(),A.globalAlpha*=i;let c=A.createRadialGradient(e,n,0,e,n,Xe(1,a));c.addColorStop(0,"#ffffff"),c.addColorStop(.21,o),c.addColorStop(1,o+"00"),Ct(c,e-a,n-a,2*a,2*a),A.restore()}function js(e,n,o,a,i){A.save(),A.translate(e,n),A.scale(1,.54),A.rotate(.43*i),ft(0,0,o,a,2),ft(0,0,.93*o,a,1),ft(0,0,.73*o,a,1.4);for(let c=0;c<3;c++)A.rotate(On/9),Je([0,.92*-o,.797*o,.46*o,.797*-o,.46*o,0,.92*-o],a,1.5);for(let c=0;c<36;c++)A.rotate(On/36),c%6==0?Zt(0,-o,.11*o,"#fff6ca"):Je([0,.93*-o,0,.98*-o],a,1.6);A.restore()}window.ResizeObserver?new ResizeObserver(qs).observe(on):window.addEventListener("resize",qs);let el=!1,tr=!1,Ri=-1;function Ms(){for(let[e,n]of[["mesh",el],["range",tr]])Fe(e).classList.toggle("lit",n),Fe(e).setAttribute("aria-pressed",n)}function vd(){let e=lt==="fight"?Q:Ye,n=Ri<0?_e:Ri,o=e.kit[n]||e.kit[0];if(!o||!et(e))return{};let a=je(e,o),i=o.fx==="tele";return{a:e,s:o,b:a,r:i?120:o.range,k:n,tele:i}}function wd(e,n=!1){n?Ri=e:(_e=e,Ri=-1,tr=!0,Ms()),Pa()}function yd(e){let n=e.r,o=st(1-e.delay/(e.d||1.45));if(e.a&&!e.a.enemy)return ft(e.x,e.y,n,"#87fbdb",2,1,"#3ce9dd17"),void ft(e.x,e.y,n*o,"#a8ffe6",2);ft(e.x,e.y,n,"#9b2d36",5,1,"#ec381c29"),ft(e.x,e.y,n,"#ffb18b",2),ft(e.x,e.y,n*o,"#ff906a",3,1,"#ff422033"),ft(e.x,e.y,n-4,"#fff0c2",5,1,null,-ln/2,o*On-ln/2),Zt(e.x,e.y,12,"#ffebc4"),e.order36&&(ft(e.x,e.y,.85*n,"#ff678d",2),ni(e.x,e.y-27,e.order36,"#fff0de",17,!0))}tn("mesh",()=>{el=!el,Ms()}),tn("range",()=>{tr=!tr,Ms(),Pa()}),Ms(),Fe("skills").addEventListener("pointerover",e=>{let n=e.target.closest("[data-skill]");n&&e.pointerType!=="touch"&&wd(+n.dataset.skill,!0)}),Fe("skills").addEventListener("pointerleave",()=>{Ri=-1,Pa()});const Qs=[];function Zd(e){var N,E,U,M,te,J,Ce,ie;if(!et(e))return;const n=lt==="deploy",o=Ye===e&&(!e.enemy||n),a=e.immortal?"#ffd16c":e.enemy?"#ff785e":"#65f6cd";let i=e.x+e.face*le(12*e.evadeBlink)*23,c=e.y,s=(e.spent?.72:e.phase===2?1.16:1)*(e.boss?2.62:2.12)*(Sn?1.31:1.05),l=11*s;if(lt==="fight"&&(function(B,pe,ue,y){var R,ge;let L=(ge=(R=Fr[+!!B.enemy])==null?void 0:R.chain)==null?void 0:ge.find(se=>se.a===B);L&&oe-L.t<6&&ft(pe,ue,y+10,"#ffd36b",5,.5,null,-ln/2,On*(1-(oe-L.t)/6)-ln/2)})(e,i,c,l),e.wind&&(function(B,pe){let ue=pe.s,y=Pn[ue.el],L=st(1-pe.left/Xe(.01,pe.d)),R=B.x,ge=B.y-31,se=zl(ue);if(!(un||ue.k!==2||pe.d<.16)){A.save(),A.translate(R,ge),ma(0,0,y,60+50*L,.22+.32*L);for(let me=0;me<(Sn?6:10);me++){let I=2.4*me+2*L,de=22+(.13*me+1-L)%1*87,O=re(I)*de,j=le(I)*de*.58-38*L;Je([O,j,.85*O,.85*j],y,2),Zt(O,j,3+4*L,qt)}if(se==="裂"||se==="锋"||se==="金")for(let me=-2;me<=2;me++){let I=48*me,de=15*Me(me)-109+10*le(6*L+me),O=(24-3*Me(me))*st(4*L-.6*Me(me));ft(I,de,O,jt,2,.92,"#61283aa9"),ft(I,de,.78*O,qt,1),Je([I-.5*O,de,I,de-.77*O,I+.5*O,de,I,de+.76*O,I-.5*O,de],jt,2),Zt(I,de,.47*O,qt)}A.restore()}})(e,e.wind),e.wind&&e.wind.s.k&&js(i,c,e.wind.s.k===2?74:48,Pn[e.wind.s.el],Jt),echoScene.shadow(e,i,c,l),ft(i,c+3,1.05*l,null,0,.29,"#0911277a"),ft(i,c+2,l,o?"#ffde85":a,o?3:2,.29,a+"23"),(o||sn===e||Rt===e)&&(A.save(),A.setLineDash([18,9]),A.lineDashOffset=29*Jt,ft(i,c+2,l+6,sn===e?"#ff614b":Rt===e?"#80ffe2":"#fff1b0",2.3,.32),A.restore()),e.ascend>oe&&!un&&xo(e,i,c,Jt),e.burning>oe&&!un){ma(i,c-30,"#52ffef",66);for(let B of[-1,1])Je([i,c-20,i+53*B,c-73,i+24*B,c-18],"#92ffe8",1,!0)}if(e.immortal){js(i,c,44,"#ffef92",Jt);for(let B=0;B<4;B++)Zt(i+42*re(Jt+1.6*B),c-49-42*le(1.3*Jt+3.7*B),5,"#ffffb4")}A.save(),e.spent&&(A.globalAlpha=.68),e.hit>.09?A.filter="brightness(170%)":e.ice>0&&(A.filter="saturate(0.5) brightness(1.4)"),e.phase===2&&(function(B,pe,ue){let y=Pn[B.el],L=le(6*Jt+B.i);A.save(),A.translate(pe,ue-40);for(let R of[-1,1]){if(A.save(),A.scale(R,1),B.form==="龙化"||B.form==="魔王化")Je([7,10,26,-33,65,13*L-56,55,9*L-23,79,4+10*L,46,0,41,18,24,6],B.form==="龙化"?"#eb622f":"#9940da",1,!0),Je([7,10,26,-33,65,13*L-56,55,9*L-23,79,4+10*L],qt,2),Je([26,-33,41,17,55,9*L-23],y,2),Je([4,-29,21,-64,15,-19],qt,2,!0);else if(B.form==="兽人化")for(let ge=0;ge<6;ge++)Je([7,6*ge-29,27+4*L,10*ge-47,21,7*ge-15],ge%2?jt:"#dc612e",1,!0);else for(let ge=0;ge<4;ge++)Zt(36+5*L,18*ge-38,7,y);A.restore()}A.restore()})(e,i,c),e.parryBlink&&ft(i+22*e.face,c-30,37,"#b5faff",6,.95,"#77d3ff51");let d=st(5*e.slash);if(!un&&e.moving&&!e.immortal)for(let B=0;B<3;B++){let pe=(e.stride/ln+B/3)%1;ft(i-e.face*(14+24*pe),c-12*pe,2+4*pe,null,0,.59,"#fff4c873")}if(!un&&e.step36){for(let B=1;B<=3;B++)A.globalAlpha=.48-.12*B,Mr(e,dn(i,e.step36.x,.31*B),dn(c,e.step36.y,.31*B),s);A.globalAlpha=1}if(!un&&e.slash>.11&&((N=e.lastSkill)!=null&&N.k)&&e.lastSkill.fx==="dash"&&e.dashFrom){for(let B=1;B<=3;B++)A.globalAlpha=st(2.8*(e.slash-.11))*(1-.21*B),Mr(e,dn(e.x,e.dashFrom.x,.25*B),dn(e.y,e.dashFrom.y,.25*B),s);A.globalAlpha=1}if(e.slash>.1&&((E=e.lastSkill)==null?void 0:E.k)===2&&e.lastSkill.fx!=="dash"){let B=1-e.slash/.29;for(let pe=0;pe<6;pe++)Zt(i+48*re(4*B+1.05*pe),c-34+45*le(4*B+1.05*pe),6,Pn[e.lastSkill.el])}if(!un&&e.joined13>oe){let B=st((e.joined13-oe)/.64),pe=Pn[e.el]||"#fff1bc";for(let ue=0;ue<4;ue++)Ct(pe,i+(ue%2?1:-1)*(24+9*ue),c-110*(1-(B+.25*ue)%1),5,9)}Mr(e,i+(d*(e.reach>165?-6:10)-(e.hit>0?5:0))*e.face,c-2*Me(le(e.stride))*Number(e.moving),s),A.restore(),echoScene.action(e,i,c,s),e.reposte36>oe&&ft(i,c,l+6,"#ffc761",4,.32,null,-ln/2,On*(e.reposte36-oe)/2.4-ln/2),(e.shield>0||e.dodge>0||e.immune36>oe)&&ft(i,c-1.32*l*_n,1.57*l,"#b9feffc4",2,_n,"#73d7ff1a");let f=c-(s*([89,90,92,93,105,145].includes(e.id)||e.immortal?42:e.id===104?26:e.boss?39:37)+5)*_n,m=(Sn?100:84)*(e.boss?1.19:.88);n&&hn.z>.8&&e.enemy===!1&&e.y<210&&e.immortal&&(f+=9);let b=e.ostrich?"化羽逃离":e.flee?"撤离中":e.spent?"脱力":e.lure>0?"嘲讽":e.mute>0?"沉默":e.root>0?"束缚":e.sneak>0?"潜袭":e.powerLock?"威压":e.stun>0?e.ice>0?"冻结":"眩晕":(U=e.wind)!=null&&U.s.k?e.wind.s.n:e.break>0?"破势":e.n;e.enemy&&e.rank&&(b=(Sn&&!n?e.boss?"♛ ":"◆ ":["","◆精英 ","♛小首领 ","♛大首领 "][e.rank])+b),sn===e&&(b="◎ "+b),e.immortal&&(b=(e.ascend>oe?"✧ "+Math.ceil(e.ascend-oe)+"s ":"∞ ")+b);let w=(Sn?27:13)/Xe(.54,Ie(1.05,hn.z));n&&Sn&&jn.length>7&&e!==Ye&&!e.rank&&e!==sn&&(b=""),!(Sn||jn.length>5||xt(e,Q)<145)||e===Q||e===sn||e.rank||e.flee||((M=e.wind)==null?void 0:M.s.k)===2||((te=e.wind)==null?void 0:te.b)===Q&&((J=e.wind)!=null&&J.s.k)||lt!=="fight"||(b="");let k=Xe(m+6,Ie(Sn?230:169,w*b.length)),T=(b?21+.6*w:9)*_n,X=f;for(let B=0;B<10;B++){let pe=Qs.find(ue=>Me(ue.x-i)<.5*(k+ue.w)&&f+9*_n>ue.y&&f-T<ue.b);if(!pe)break;f=pe.y-10*_n}Qs.push({x:i,y:f-T,b:f+8*_n,w:k}),A.save(),A.translate(i,f),A.scale(1,_n),f<X-12&&Je([0,6,0,(X-f)/_n+6],a+"9a",1.7);let F=m*e.hp/e.hpMax;Ct("#0c1327",-m/2-2,-8,m+4,14),Ct("#573141",-m/2,-6,m,7),!un&&e.life36>oe&&Ct("#fff2c1",-m/2,-6,(e.trail36-e.hp)*m/e.hpMax*st((e.life36-oe)/.3)+F,7),Ct(a,-m/2,-6,F,7),Ct("#ffffff90",-m/2,-6,F,2);for(let B=1;B<4;B++)Ct("#04183780",m*(B/4-.5),-5,1.4,6);if((Ge(e)||We(e)||e.echo&&e.boss)&&e.phase===1&&Ct(qt,m*(e.phaseAt-.5)-1,-7,2,9),e.mark36>oe&&Zt(0,-22,10,"#ff8b87"),(e.boss||e===Q)&&Zt(-m/2-5,-1,6,e.boss?"#ffbb67":"#fff2a1"),Ct("#fff6a4",-m/2,2,m*((Ce=e.wind)!=null&&Ce.d?1-e.wind.left/e.wind.d:e.mp/Xe(1,e.mpMax)),2),e.shield>0&&Ct("#94f2ff",-m/2,0,m*st(e.shield/e.hpMax),2),!n&&e.enemy&&(e===sn||e.rank||e.poise<75)&&(Ct("#212236",-m/2,5,m,5),Ct(e.break>0?"#ffd598":"#f3c76e",-m/2,6,m*st(e.break>0?e.break/3.5:e.poise/100),3)),o&&n&&Je([-12,8,12,8,0,20],"#ffda72",1,!0),A.restore(),b&&ni(i,f-19*_n,b,e.boss||e.immortal?"#ffe197":o?"#fff3bb":e.enemy?"#ffebe4":"#fff",w,!0,"center","sans-serif",Sn?230:169),(ie=e.wind)==null?void 0:ie.s.k){let B=Pn[e.wind.s.el];ma(i+32*e.face,c-43,B,18+18*(1-e.wind.left/Xe(e.wind.d,.001)),.9)}e.burn>0&&ma(i,c-15,e.venom?"#b6fc40":"#ff732a",24,.55)}let Us=0,nr=0,Kr=null;function kd(e,n,o){let a=n.s,i=a.el,c=a.k===2,s=Pn[i],l=a.aid?n.b:o;if(Sr.burst(e,a,l),c)return void(un?gn("halo",l,s,.63,{r:120}):gn("finale",l,s,1.36,{style:zl(a),look:e.echoLook,hero:e===Q,face:e.face,r:st(a.r,108,158)}));if(!a.k&&e.reach<180&&e!==Q&&e.id!==90&&e.id!==91||un&&e!==Q)return;let d=a.k===2&&e.id<12?a.el:a.fx==="heal"?"life":a.fx==="shield"?"ward":a.fx==="dash"?"dash":a.fx==="chain"?"blade":a.el;e.id!==90&&e.id!==11||(d="音"),e.id===89&&a.k&&(d="survey"),e.id===91&&a.k&&(d="gear"),e.id===92&&(d="水"),a.k||(d=e.w==="琴"?"音":e.w==="炮"?"火":e.reach>150?i:"dash"),gn("bloom",l,s,c?1.1:a.k?.66:.37,{mode:d,big:c,el:i,k:a.k,r:c?Ie(224,Xe(132,a.r)):a.k?Ie(118,Xe(75,a.r)):45,from:{x:e.x,y:e.y},face:e.face})}function Xd(e,n,o,a,i){A.save(),A.translate(e,n),A.rotate(a),A.scale(o,o),Je([0,5,-7,-24,-4,-106,4,-106,7,-24,0,5],i,1,!0),Je([0,4,-1,-103,4,-103,4,-21],"#fffde4",1,!0),Je([-20,-113,0,-104,20,-113,13,-100,0,-96,-13,-100],"#ffeba5",1,!0),Je([0,-105,0,-130],"#ffdc82",5),Zt(0,-102,10,"#ffffff"),A.restore()}function Zs(e){let{x:n,y:o,d:a,life:i,kind:c,color:s,r:l}=e,d=st(1-i/a),f=1-d;if(A.save(),A.globalAlpha=Ie(1,3.4*f),c==="crack36"){A.translate(n,o-36);for(let m=0;m<9;m++){let b=On*m/9+.68*d,w=32+51*d,k=w*re(b),T=w*le(b)+d*d*21;Je([k,T,k+13*re(b+.6)*f,T+13*le(b+.6)*f,k+26*re(b)*f,T+26*le(b)*f],m%3?s:"#fff8d9",1,!0)}}else if(c==="link13")(function(m,b){let{u:w,a:k,x:T,y:X,color:F}=m;if(!un){for(let N of[w,k]){let E=st(3.2*b),U=N.x,M=N.y-32,te=dn(U,T,E),J=dn(M,X-24,E);Je([U,M,te,J],"#121735ac",8),Je([U,M,te,J],F,4);for(let Ce=0;Ce<5;Ce++){let ie=(1.6*b+.2*Ce)%1;Zt(dn(U,te,ie),dn(M,J,ie),Ce?7:15,"#fffde8")}}if(b>.24){(function(E,U){let{x:M,y:te,name:J,color:Ce,a:ie,u:B}=E,pe=35+90*U,ue=te-34;if(J==="潮雷贯流"){for(let y of[-1,1]){let L=[M+41*y,ue-170,M-13*y,ue-112,M+24*y,ue-101,M-6*y,ue-46,M+11*y,ue-48,M,ue];Je(L,Ce,10),Je(L,"#ffffff",3)}for(let y=0;y<3;y++)ft(M,te,16+(180*U+36*y)%107,Ce,3,.35)}else if(J==="风卷燎原")for(let y=0;y<16;y++){let L=y*ln/8+7*U,R=(11+6*y)*(1-.45*U),ge=M+re(L)*R,se=te+le(L)*R*.52-95*U;Ct(y%2?"#ff6433":"#64ffb1",ge,se,9,14),Ct("#fff6c9",ge+2,se+3,5,9)}else if(J==="星灯守望"||J==="日月交辉")for(let y of[B,ie]){let L=y.y-30,R=42+14*le(ln*U);ft(y.x,L,R,Ce,3,1,Ce+"28");for(let ge=0;ge<6;ge++)Zt(y.x+re(ge*ln/3+2*U)*R,L+le(ge*ln/3+2*U)*R,11,"#fff5b6")}else for(let y of[-1,1]){let L=J==="霜焰裂斩"?y<0?"#ff753e":"#75dfff":Ce,R=[M-pe*y,ue+.63*pe,M-7*y,ue-13,M+pe*y,ue-.8*pe,M+9*y,ue+10];Je(R,L,1,!0),Je([R[0],R[1],R[4],R[5]],"#fffae5",3),J==="破阵合击"&&ft(M,te-15,90*U,L,6,.7)}})(m,(b-.24)/.76);let N=155*(b-.24);ft(T,X,N,F,4,.56),ma(T,X-25,F,110,1-b);for(let E=0;E<8;E++){let U=E*ln/4+.44*b;Zt(T+N*re(U),X-24+N*le(U)*.72,18*(1-b),E%2?F:"#fffbea")}}}ni(T,X-108-30*b,m.name,F,Sn?36:28)})(e,d);else if(c==="finale")Sr.finale(e,d)||ki(e,d);else if(c==="crest")Zl(e,d);else if(c==="bloom")(function(m,b){let{x:w,y:k,r:T,mode:X,big:F,color:N,face:E}=m,U=1-b,M=le(b*ln),te=F?11:m.k?6:3;if(A.save(),A.globalCompositeOperation="lighter",A.translate(w,k-28),m.k)for(let J=0;J<2;J++)A.save(),A.rotate((J?-.26:.26)*E),ft(0,-4,T*(.36+.66*b),J?"#fff6ca":N,(1+2*J)*U,.37,null,6*b+J*ln,6*b+J*ln+4.3),A.restore();for(let J=0;J<te;J++){let Ce=2.4*J+1.8*b,ie=re(Ce)*T*(.4+.58*b),B=le(Ce)*T*.44*(.45+.56*b),pe=J%3?N:"#fff3c7",ue=(b+.43*J)%1;if(X==="gear"||X==="survey"){if(J%4==0){A.save(),A.translate(.72*ie,B-19),A.rotate((J%3?1:-1)*b*4);let y=(F?43:25)*M;for(let L=0;L<2;L++)ft(0,0,y*(L?.47:1),pe,1.8);for(let L=0;L<8;L++)A.rotate(.25*ln),X==="gear"?Ct(pe,-3,-y-3,6,7):Je([0,1.42*-y,4,0,0,4,-3,0],pe,1,!0);Zt(0,0,.43*y,qt),A.restore()}}else if(X==="光"){if(J%2==0){let y=.8*ie;Je([y,B,y,-T*M],pe,3),Zt(y,B-43,16*M,qt)}}else if(X==="夜")ft(ie,B-30*b,16*M,N,2,1,"#28144b9e");else if(X==="金")A.save(),A.translate(ie,B),A.rotate(Ce),A.strokeStyle=pe,A.lineWidth=3,A.strokeRect(-7,-7,14,14),A.restore();else if(X==="毒")ft(ie,B-45*ue,15*M,pe,2,1,"#91bc454d"),Ct("#e6ff74",ie,B-45*ue,3,3);else if(X==="血")ft(ie,B-60+56*ue,6*M,pe,1,1.8,pe);else if(X==="岩")Ct("#947060",ie,B-42*M,17*M,35*M),Ct(N,ie,B-42*M,15*M,6);else if(X==="雷"){if(J%3==0){let y=.75*ie,L=(80+T)*M;Je([y,-L,y+12,.68*-L,y-7,.5*-L,y+10,.29*-L,y,B],N,7*U),Je([y,-L,y+12,.68*-L,y-7,.5*-L,y+10,.29*-L,y,B],"#fffbea",3*U),Zt(y,B,12*M,qt)}}else if(X==="火"||X==="血"){let y=.82*ie,L=B-80*ue;Je([y-14*M,B,y+18*E,L-.37*T*M,y+9*M,B+6],J%2?N:"#ffb634",1,!0),Zt(y,L,5+8*M,qt)}else if(X==="冰"||X==="岩"){let y=B-T*(.48+.7*ue)*M;Je([ie-10,B,ie+12,y,ie+7,B+5],N,1,!0),Je([ie-3,B,ie+12,y,ie+1,B],qt,1,!0)}else if(["life","森","ward","水"].includes(X)){let y=ie,L=B+17-T*ue;X==="life"?(Ct(pe,y-2,L-7,4,14),Ct(pe,y-7,L-2,14,4)):X==="森"?Je([y,L,y+14*M,L-18*M,y+12*M,L-3*M],pe,1,!0):ft(y,L,4+8*M,pe,2,1,pe+"21"),J===0&&ft(0,-8,T*(.56+.19*M),N,3*U,.82,N+"26")}else if(["dash","风","blade"].includes(X)){if(J%3==0){A.save(),A.rotate(Ce);let y=.85*T;Je([-y,0,.25*-y,-13*M,1.1*y,0,.25*-y,-4*M],pe,1,!0),Je([-y,-2,y,-2],qt,2*M),A.restore()}}else if(X==="音"){let y=ie,L=B-68*b;ft(y,L,6,pe,0,.66,pe),Je([y+5,L,y+5,L-21,y+14,L-14],pe,3)}else Zt(ie,B-48*ue,5+10*M,pe),J%4==0&&ft(ie,B-48*ue,12*M,pe,1.5);m.k&&F&&J%3==0&&Ct(pe,1.24*ie,1.24*B-55*ue,3,3)}A.restore()})(e,d);else if(c==="float")ni(n,o-58*d,e.text,s,(e.big?24:17)*(Sn?1.42:1)*(1+.13*le(d*ln)));else if(c==="fall")A.globalAlpha=f,Mr(e.a,n,o-38*d,2.9*f);else if(c==="point")ft(n,o,l*f,s,3,.55),Zt(n,o,12,s);else if(c==="trail"){let m=e.to.x,b=e.to.y;Je([n,o-41,m,b-35],s,8*f),Je([n,o-41,m,b-35],"white",3*f),ma(dn(n,m,d),dn(o,b,d)-35,s,21)}else if(c==="impact"){ma(n,o-40,s,l*f,.6);for(let m=0;m<8;m++){let b=2.4*m;Je([n+l*d*re(b),o-40+l*d*le(b),n+1.46*l*d*re(b),o-40+1.46*l*d*le(b)],m%2?"#fff3ce":s,3*f)}}else if(c==="halo"){ft(n,o,l*(.35+.65*d),s,4*f,.52,s+"18"),ft(n,o,l*d,"#fff9cd",1.8,.52);for(let m=0;m<7;m++)Zt(n+l*re(2.7*m)*d,o+l*le(2.7*m)*d*.45-42*d,7*f,s)}else if(c==="slash"){A.translate(n,o-38),A.rotate(e.ang);for(let m=0;m<12;m++){let b=2*d-1.4+.065*m;ft(0,0,l,s,2+.87*m,.73,null,b,b+.08),ft(0,0,l+2,"#fff",1+.29*m,.73,null,b,b+.08)}}else if(c==="super"){A.globalCompositeOperation="lighter",l=st(l,130,263),js(n,o,l*(.66+.34*Ie(1,4*d)),s,4*d),ma(n,o-34,s,.78*l,.5*le(d*ln));for(let m=0;m<15;m++){let b=2.4*m+.27*d,w=l*(.27+m%5*.67/5),k=n+re(b)*w,T=o+le(b)*w*.43,X=st(2.55*(d-m%5*.075));if(e.mode==="sword"||e.mode==="ice"){let F=.42+m%4*.66/4,N=340*(1-X)**2;e.mode==="sword"?Xd(k+.32*N,T-N,F,.31,s):Je([k-11,T,k+33*re(b),T-175*X,k+15,T,k,T+6],m%2?"#cbfeff":s,1,!0),X>.8&&Zt(k,T,24*f,"#fff")}else{let F=250*(e.mode==="heal"?1-X:X);Je([k-8,T,k+30*re(b),T-F,k+10,T],s+"af",1,!0),ma(k,T-F,s,34,.85),e.mode==="star"&&Zt(k,T-F,24,s)}}for(let m=0;m<32;m++){let b=2.4*m;Zt(n+re(b)*l*d*1.5,o+le(b)*l*d*.79-80*d,3+m%6,s)}}A.restore()}function Xs(){A.setTransform(on.width/1e3,0,0,on.height/535,0,0),A.clearRect(0,0,1e3,535),A.imageSmoothingQuality="high",A.save(),Mo>0&&!un&&A.translate(le(91*oe)*Mo*21,re(110*oe)*Mo*18),(function(){if(lt!=="fight"||!hn.follow||nl||Wt||echoBattle.camera())return;let a=et(Q)?Q:qn.find(et)||Q,i=et(sn)?sn:Xn(zn.filter(et),l=>xt(a,l)),c=Sn&&!un&&zi.find(l=>l.kind==="finale"&&l.hero&&l.life>.38);c&&(i=c),i&&xt(a,i)<760&&(a={x:dn(a.x,i.x,c?.5:.31),y:dn(a.y,i.y,c?.5:.31)});let s=c?63:22;hn.x+=.44*st(a.x-hn.x,-s,s),hn.y+=.44*st(a.y-43-hn.y,-s,s),Nl()})(),Nl();let e=_n,n=zr();_n*=hn.z/n,A.translate(500,267.5),A.scale(hn.z,n),A.translate(-hn.x,-hn.y),(function(){Hd(),A.save(),A.imageSmoothingEnabled=!1,A.drawImage(Tl,-800,-215,2600,1500),echoScene.floorLight(),A.translate(-800,-215),A.scale(2.6,1500/535);for(let[a,i,c]of Id){if(A.save(),A.translate(a,i),c===4){Ct("#502740",-2,-34,4,37),Ct("#c17b40",-1,-33,2,35),Zt(0,-34,5,"#ffdc72");for(let s=1;s<=21;s++){let l=3*le(.25*s-(un?0:3*Jt)),d=-28+Ve(l),f=14-Xe(0,s-13);Ct("#642646",s,d,1,f+2),Ct(s<10?"#ec5345":"#cb3441",s,d+1,1,f),Ct("#ffca78",s,d+1,1,1),s>=5&&s<12&&Ct(qt,s,d+4+Me(s-8),1,8-2*Me(s-8))}}else if(c===1||c===2)for(let s=0;s<5;s++){let l=(.58*Jt+.2*s)%1;A.globalAlpha=1-l,c===1?ft(7*l+2*le(8*l),24*-l,3+4*l,null,0,1,"#fff6e19a"):Zt(11*re(7*l),17*-l,2+2*le(3*l),qt)}else{A.rotate(Jt*(c?-.53:.84)+a);for(let s=0;s<(c?8:4);s++)if(A.rotate(c?ln/4:ln/2),c)Ct(jt,-3,-20,7,8);else{Ct("#623536",-2,-26,4,28),Ct("#743e34",-1,-27,9,19),Ct("#ffdf93",0,-26,7,17);for(let l=0;l<4;l++)Ct("#fffadc",0,4*l-26,6,3)}ft(0,0,4,"#63383b",2,1,jt)}A.restore()}if(!un)for(let a=0;a<39;a++){let i=Jt+2.36*a,c=(331*a+13*Jt)%1e3,s=(137*a+14*le(.6*i)+5*Jt)%535;if(a%3){let l=le(1.7*i);l>0&&(ma(c,s,Ca===8?"#99fdff":"#ffdd75",7,.83*l),Zt(c,s,1+2*l,"#fff9bc"))}else Ct("#ffdda8c9",c,s,4*re(i),2),Ct("#fff9ec",c-1,s-1,2,1)}(function(){var s;if(un)return;const a=Jn===4,i=[7,8,9].includes(Jn)||Ca===8,c=a||i;for(let l=0;l<(Sn?35:67);l++){let d=.25*Jt+7.91*l,f=(157*l+Jt*(Ca===6?66:9)+19*le(d))%1e3,m=((117*l+Jt*(c?-9:4))%535+535)%535;if((s=Ia[Li(2*f-500,2*m)])!=null&&s.wet&&!a){let b=d%1;A.save(),A.globalAlpha=.65*le(b*ln),Ca===1||Ca===2?ft(f,m,9*b,"#d7faff",1,.41):(Ct("#beffff",f,m,8+7*b,1),Ct(qt,f+3,m-2,4,1)),A.restore()}else c?(ma(f,m,a?"#ff982b":"#ae8bff",6,.43+.32*le(3*d)),Ct("#fff7a7",f,m,1,2)):Jn!==0&&Jn!==2||(l%3==0?Je([f,m,f+4,m-3*le(3*d),f+7,m+1,f+4,m+2],l%2?"#ffe7a7c7":"#d2f288ca",0,!0):l%5==1&&Zt(f,m,1.4+le(5*d),qt))}})();for(let a=0;a<26;a++){let i=(371*a+4*Jt)%1e3,c=(131*a+8*le(a+Jt))%535;Ia[Ci({x:2*i-500,y:2*c})].wet?(Ct("#efffff90",i,c,6,1),Ct("#ffffff80",i+7,c-1,3,1)):a%3==0&&Ct("#fff5ab9a",i,c,2,2)}A.restore()})(),(function(){echoGround.draw();for(let a of _a){if(a.typeEcho!=null){echoGround.prop(a);continue}if(a.kind!=="木栅"){Vr(a);continue}let{x:i,y:c,hp:s}=a;if(A.save(),A.translate(i,c),ft(0,6,50,null,0,.4,"#17283156"),s){for(let l=-36;l<=36;l+=18){let d=-42-Me(l)%7;Ct("#321f29",l-8,d,17,10-d),Ct(s===1?"#a0462e":"#a96734",l-6,d+2,13,5-d),Ct("#f5bd6e",l-5,d+2,4,4-d),Je([l-8,d,l,d-11,l+8,d],"#f8cf8b",1,!0)}Ct("#492935",-46,-26,92,17),Ct("#cc8845",-46,-24,92,12);for(let l of[-34,0,34])Ct("#293645",l,-21,5,5);Ct("#482137",-41,14,82,8),Ct("#ffc978",-39,16,39*s,4)}else for(let l=0;l<8;l++)A.rotate(2.1),Ct(l%2?"#975735":"#ffc281",4*l,3,6,13);A.restore()}})(),(function(){if(Jn===4||Jn===9)return;A.save();let a=Pn[Oi[Jn][2]];for(let i of[-470,0,470])for(let c of i?[-268,268]:[0]){let s=i?86:156,l=i+500,d=c+535;if(ft(l,d,s,a+"99",1.6,1,a+"13"),A.setLineDash([16,12]),A.lineDashOffset=10*Jt,ft(l,d,s-7,a+"76",2),A.setLineDash([]),!i)for(let f=0;f<8;f++)Zt(l+s*re(f*ln/4),d+s*le(f*ln/4),7,a)}A.restore()})(),(function(){var k;let a=lt==="deploy",{a:i,s:c,b:s,r:l,tele:d}=vd(),f=c&&tr&&lt!=="end",m=(c==null?void 0:c.aid)||d,b=m?"#62ffdc":i!=null&&i.enemy?"#ff8876":"#ffe287",w=s&&xt(i,s)<=l;if(A.save(),el){A.beginPath();for(let T=0;T<=26;T++)A.moveTo(100*T-800,-215),A.lineTo(100*T-800,1285);for(let T=0;T<=15;T++)A.moveTo(-800,T*zo-215),A.lineTo(1800,T*zo-215);A.lineWidth=2.4,A.strokeStyle="#16333375",A.stroke(),A.lineWidth=1,A.strokeStyle="#fffad791",A.stroke()}for(let T=0;T<390;T++){let X=we(T),F=X.x-50,N=X.y-zo/2;f&&el&&xt(X,i)<=l&&Ct(b+"32",F+2,N+2,96,zo-4),a&&yo(T,X)}if(a&&(function(){let T=(Yn==null?void 0:Yn.u)||Ye;if(!T||T.enemy||!et(T))return;let X=Xo>=0?we(Xo):T;for(let F of qn.slice(0,6))if(F!==T&&et(F)&&xt(X,F)<=530){A.save(),A.setLineDash([12,12]),A.lineDashOffset=un?0:24*-Jt;let N=[X.x,X.y+5,F.x,F.y+5];Je(N,"#0a203b",8),Je(N,"#fff19d",4),A.restore(),Zt((N[0]+N[2])/2,(N[1]+N[3])/2,13,"#fff4a5")}})(),f&&(ft(i.x,i.y,l,"#4534467a",5.5,1,b+"0f"),ft(i.x,i.y,l,b,2.8),A.setLineDash([10,8]),A.lineDashOffset=12*-Jt,ft(i.x,i.y,Xe(1,l-6),b,1.8),!d&&s)){let T=((k=i.wind)==null?void 0:k.s)===c&&!c.aid&&c.k?i.wind:s;if(w)A.setLineDash([]);else{let X=ya(s.y-i.y,s.x-i.x);Je([i.x+l*re(X),i.y+l*le(X),s.x,s.y],"#2826409a",5),Je([i.x+l*re(X),i.y+l*le(X),s.x,s.y],b,3)}c.aoe?ft(T.x,T.y,c.r,m?"#9dffbe":"#ff9268",3,1,m?"#38ffd223":"#ff43251a"):w&&s!==i&&ft(s.x,s.y,38,b,3,.55,b+"37")}A.restore()})(),Sr.horizon();let o=a=>a.kind==="finale"||a.kind==="super"||a.kind==="crest"||a.kind==="link13";for(const a of jn)Sr.charge(a);zi.filter(o).forEach(Zs),echoBattle.paint();for(let a of ka)a.shot?Bs(a):a.chain||a.pressure||yd(a);for(let a of jn)a.wind&&ye(a);Q!=null&&Q.dest&&(A.save(),A.setLineDash([5,6]),Je([Q.x,Q.y,Q.dest.x,Q.dest.y],"#caffed",2),A.restore(),ft(Q.dest.x,Q.dest.y,16,"#81ffdd",2,.55)),Qs.length=0,[...jn].sort((a,i)=>a.y-i.y).forEach(Zd),zi.filter(a=>a.kind!=="float"&&!o(a)).forEach(Zs),zi.filter(a=>a.kind==="float").forEach(Zs),(function(){if(!Fa)return;ft(Q.x,Q.y,700,"#97ffe2",4,.85);let a=Fa==="wall"?Ia.map((i,c)=>c).filter(i=>xt(Q,we(i))<=700&&Zo(i).includes(i)).map(we):_a.filter(i=>i.hp&&xt(Q,i)<=700);for(let i of a){let c=Fa==="wall"?"#6fffd7":"#ffcd71";Ct(c+"39",i.x-46,i.y-46,92,92),ft(i.x,i.y,28,c,3,.82)}})(),_n=e,A.restore(),echoScene.lens(),Sr.cinematic(),(function(){if(!Ca)return;let a=Ca;A.save(),Ct(["","#14417928","#0a15464a","#c1e6ff2a","#dfedff44","#ff8e2e23","#e3fff20e","#ffb24c40","#0a003958"][a],0,0,1e3,535),a===2&&!un&&Jt%6<.12&&Ct("#edeaff3c",0,0,1e3,535);let i=un?24:a===4?7:51;for(let c=1;c<=i;c++){let s=Jt*(.7+c%7*.1),l=(133.31*c+s*([6,7].includes(a)?226:a===4?34:55))%1100-60,d=(59.37*c+s*(a<=2?530:a===3?70:10))%575-20;a<=2?Je([l,d,l+5,d+19],"#e4fcff96",1.5):a===4?ft(l,d,116,null,0,.34,"#e4f4ff14"):a===6||a===7?Je([l,d,l+16,d-3,l+48,d-2],a===7?"#ffcc7888":"#dcfff78c",1.3):a===3?ft(l+11*le(s+c),d,1+c%3*.58,null,0,1,"#f5fcffd8"):Zt(l,535-d,1.5+le(c+s),a===5?"#ffed88":"#b2c8ff")}A.restore()})(),(function(){if(lt!=="fight"||hn.z<.76)return;A.save(),A.translate(14,Sn?79:60),A.scale(Sn?1.22:1,Sn?1.22:1),A.globalAlpha=.82,Ct("#0c2039",0,0,124,68),A.drawImage(Tl,2,2,120,64),Ct("#07172952",2,2,120,64),A.globalAlpha=1;let a=c=>2+120*(c+800)/2600,i=c=>2+64*(c+215)/1500;A.strokeStyle="#fffbd8",A.lineWidth=1.5,A.strokeRect(a(hn.x-500/hn.z),i(hn.y-267.5/zr()),46.154/hn.z,22.83/zr());for(let c of jn)et(c)&&ft(a(c.x),i(c.y),c===Q?4:2.8,"#10203b",1,1,c===Q?"#ffdb68":c.enemy?"#ff6755":"#92ffdf");A.restore()})(),(function(){if(!Si||un||lt!=="fight")return void(xa.parentNode&&xa.remove());let{a,s:i,t:c,d:s,chain:l,name:d}=Si,f=st(c/s),m=a.enemy,b=Fe("portrait"),w=!wo&&b.clientWidth>=190&&b.clientHeight>=140&&b.getBoundingClientRect().left>=on.getBoundingClientRect().right-1,k=w?b:on.parentNode,T=on.clientWidth,X=on.clientHeight,F=w?b.clientWidth:Ve(Ie(178,.29*T,112+.14*Xe(0,T-390))),N=w?b.clientHeight:Ve(Ie(1.16*F,.31*X,.69*X-85));if(!F||N<1)return void xa.remove();k!==xa.parentNode&&k.append(xa);let E=w?0:on.offsetLeft+(m?T-F-5:5),U=w?0:on.offsetTop+Ve(.31*X)+3,M=w?1:jn.reduce((pe,ue)=>{if(!et(ue))return pe;let y=Me((.5+(ue.x-hn.x)*hn.z/1e3)*T+on.offsetLeft-E-F/2)-F/2,L=Me((.5+(ue.y-hn.y-35)*zr()/535)*X+on.offsetTop-U-N/2)-N/2;return Ie(pe,st(.6+Xe(y,L)/56,.48,1))},1),te=st(Ie(10*f,6*(1-f)));xa.width===2*F&&xa.height===2*N||(xa.width=2*F,xa.height=2*N);let J=xa.style;J.width=F+"px",J.height=N+"px",J.top=U+"px",J.left=E+"px",J.opacity=te*M;let Ce=(1-te)**2*100+"%";J.clipPath="inset(0 "+(w||m?"0 0 "+Ce:Ce+" 0 0")+" round 7px)";let ie=A,B=_n;try{A=xa.getContext("2d"),_n=1,A.setTransform(2,0,0,2,0,0),A.save(),A.clearRect(0,0,F,N),A.imageSmoothingQuality="high";let pe="#081a2b",ue="#ffe3a2",y=l||i.asc?ue:Pn[i.el]||jt,L=m?"#ff9c85":"#92f1dc",R=l||[Si],ge=R.length,se=w?st(.099*F,21,32):st(.14*F,12,21),me=w?15:st(.74*se,10,13),I=N<61,de=N-.86*se-4,O=de-.7*se-.54*me;I&&(de=.68*N,O=.26*N),Ct(pe,0,0,F,N);let j=w&&l?27:0,ve=ge===4&&O>.45*F?2:1,Ae=ge/ve,H=(O+4-j)/ve;if(!I)for(let g=0;g<ge;g++){let{a:G,s:qe}=R[g],mt=Pn[qe.el]||y,nt=g%Ae,St=F*nt/Ae,mn=F*(nt+1)/Ae,yn=Ae===1?0:Ie(F/Ae*.12,.1*H);A.save(),A.translate(0,j+Math.floor(g/Ae)*H);let Rn=St-yn,ea=mn+yn;Je([nt?St+yn:0,0,nt===Ae-1?F:ea,0,nt===Ae-1?F:mn-yn,H,nt?Rn:0,H],pe,1,!0),A.clip();let Ln=G===Q?wl(ss(co().hero||{},co().journal||{})):gi(G.id),ia=Di(Ln[0]),ra=(St+mn)/2;if(ia.naturalWidth){let En=ia.naturalHeight*Ln[2]/(ia.naturalWidth*Ln[3]),la=Xe(ea-Rn,H/En)*(1.04+.064*f),At=la*En;Gl(Ln,ra-la/2,st(.4*H-At*(G.id===196?.44:En>1.25?.25:.36),H-At,0),la,At,.012)}else ma(ra,.46*H,mt,.6*H,.5),Mr(G,ra,.91*H,H/42,1);if(nt&&Je([St+yn,0,Rn,H],mt,3),g>=Ae&&Je([0,0,F,0],ue,2),w&&l&&N>=205){let En=A.createLinearGradient(0,H-40,0,H);En.addColorStop(0,pe+"00"),En.addColorStop(1,pe),Ct(En,0,H-40,F,40)}A.restore()}let P=A.createLinearGradient(0,0,0,N);if(P.addColorStop(0,pe+(w?"83":"24")),P.addColorStop(.26,pe+"00"),P.addColorStop(st((O-(l&&w?38:26))/N,.27,.87),pe+"00"),P.addColorStop(st((O-5)/N,.32,.92),pe+"e6"),P.addColorStop(1,pe),Ct(P,0,0,F,N),w){let g=.5*F;l&&N>=205&&R.forEach(({a:qe},mt)=>ni((mt%Ae+.5)*F/Ae,j+(1+Math.floor(mt/Ae))*H-(mt<ge-Ae?12:24),qe.n,qt,13,!0,"center","serif",F/Ae-7));for(let qe=0;qe<13;qe++)Zt((73*qe+11*f)%F,N*(1-(.8*f+.39*qe)%1),1+qe%4,qe%2?y:ue);l?(Je([0,26,F,26],L+"85",1),A.save(),A.translate(g-71,0)):Je([0,0,137,0,124,28,0,28],pe+"ee",1,!0),l?Zt(127,14,6,L):Je([0,28,124,28,137,0],L,1),Zt(15,14,6,L),ni(71,14,(m?"敌方":"我方")+" · "+(l?ge+"人连携":i.asc?"神性解放":i.el+"系奥义"),L,13,!0,"center","sans-serif",97),l&&A.restore();let G=l?.32*F:st(8*a.n.length+17,34,.63*g);for(let qe of[-1,1])Je([g+qe*G,O,g+qe*(g-16),O],y+"b5",1),Zt(g+qe*G,O,4,y)}let K=l?w?a.n+" · "+i.n:ge+"人连携":w?a.n:a.n+" · "+(i.asc?"神性":i.el+"奥义");ni(F/2,O,K,y,me,!0,"center","sans-serif",F*(w?.58:.88));let Qe=Array.from(d||i.n),ot=w?14:10;ni(F/2,de,Qe.length<=ot?Qe.join(""):Qe.slice(0,ot-1).join("")+"…",qt,se,!0,"center","serif",F-10),A.strokeStyle=y+"a4",A.lineWidth=2,A.strokeRect(0,0,F,N);let Be=F*(1-f);Ct(y,0,N-3,Be,2),Zt(Be,N-3,5,qt)}finally{A.restore(),A=ie,_n=B}})(),Wt&&!Fa&&(Ct("#040d223c",0,0,1e3,535),ni(500,249,"战术暂停","#fff0c6",Sn?53:38,!0,"center","serif"),ni(500,295,"可指定目标、移动或预选技能","#fff",Sn?31:20))}let qd=0,c1=0,jd=0,Il=0;const zs=e=>e.all?"全部 MP · 至少 "+e.cost:e.cost?e.cost+" MP":e.k?"无消耗":"回复 7 MP",Yd=e=>e.fx==="heal"?"heal":e.fx==="shield"?"shield":e.k===2?"star":e.k?{火:"fire",风:"wind",冰:"ice",雷:"bolt",星:"star"}[e.el]||"aim":"sword",Ss=e=>{var n;return e.fled?"已撤离":((n=e.cover35)==null?void 0:n.until)>oe?e.cover35.why:e.ostrich?"疾风鸵鸟 · 无法击杀":e.flee?"向边缘撤离":e.ascend>oe?"神性解放 · "+Math.ceil(e.ascend-oe)+"s":e.burning>oe?"完全燃烧":e.id===229&&et(e)?"残梦 "+(e.dream||0)+"/3":e.spent?"脱力 · 今日爆裂已用":e.immortal?"神权 · 无敌":et(e)?e.stun>0?e.ice>0?"冻结":"晕眩":e.wind?"施放 · "+e.wind.s.n+" "+e.wind.left.toFixed(1)+" 秒":e.signDue?(function(o){return(o.drawn||"待抽签")+" · "+o.force35+" 层 / "+Xe(0,Math.ceil(o.signDue-oe))+"s"})(e):e.striding>oe?e.kiting?"后撤拉距":"侧移换位":e.break>0?"破势":e.burn>0?e.venom?"中毒":"灼烧":e.shield>0?"护盾 +"+Ve(e.shield):e.buff>0?"鼓舞":e.slow>0?"迟缓":e.moving?"移动中":lt==="deploy"?e.enemy?"敌方":e.cell<0?"待布阵":"已就位":e.phase>1?e.form:"正常":"失去战斗力"};function Md(e){return[["生命",Math.ceil(e.hp),e.hpMax,e.hp/e.hpMax<.2?"#ff726e":e.hp/e.hpMax<.5?"#ffc365":"#55d9b0"],["魔力",Math.floor(e.mp),e.mpMax,"#6faeff"]].map(([n,o,a,i])=>'<div class="stat"><b>'+n+"</b>"+Kn(o/a,i)+"<span>"+(e.enemy&&ze&&n==="生命"?Math.ceil(o/a*100)+"%":o+" / "+a)+"</span></div>").join("")}const ar=(e,n)=>an(e)+"<span>"+Ze(n)+"</span>";function Pa(e=!1){if(!Q||Xt.hidden)return;(function(){var T;let f=(function(){var N;let X=Ks();if(!X)return null;let F=_o(Q,X);return{encounterId:Ma((N=ze==null?void 0:ze.encounter)==null?void 0:N.id),targetIndex:X.i,target:X.n,heroLevel:Q.lv,enemyLevel:X.lv,delta:F.d,tier:F.verdict,expPercent:F.xp,byEnemy:zn.map(E=>E.lv-Q.lv)}})();if(!f)return;let m=zn[f.targetIndex],b=_o(Q,m),w=m.immortal?m.n+" · ∞ 无敌":Q.immortal?"主控 · ∞ 无敌":Sn?ks(b)+" · "+b.verdict:m.n+"  Lv."+m.lv+"　"+ks(b)+" · "+b.verdict;Fe("gap").textContent!==w&&Tn("gap",w),Fe("gap").title="等级差 · "+Q.n+" Lv."+Q.lv+" / "+m.n+" Lv."+m.lv+" · "+bd(b),Fe("gap").style.color=b.off?"#fff0c0":b.d>3?"#ffac98":b.d<-3?"#98f7de":"#ffffff";let k=JSON.stringify(f);if(ze&&!ze.practice&&((T=ut==null?void 0:ut.storage)!=null&&T.set)&&k!==hd){hd=k;try{Promise.resolve(ut.storage.set("star7.levelGap",f)).catch(()=>{})}catch{}}})(),(function(){Tn("config",ol[La]+(Zr+Co.length>1?" "+Zr+"/"+(Zr+Co.length):"")+"　"+lr[Ca]+"  ❖");let f=jn.filter(b=>b.ascend>oe),m=lt==="fight"&&Hi>oe?Pr:f.length?f.map(b=>b.divineName+" "+Math.ceil(b.ascend-oe)+"秒").join(" · "):Oi[Jn][0]+"　·　"+Oi[Jn][1];lt==="fight"&&Q.wind&&Q.wind.d>.33&&(m=Q.wind.s.n+"　"+Q.wind.left.toFixed(1)+" 秒　"+m),Tn("sceneNote",Sn&&m.includes("　·　")?Oi[Jn][0]:m)})(),(function(){var N,E;let f=lt==="fight"&&!Fa&&!qi,m=Fe("dodge36"),b=Fe("focus36");if(m.hidden=!f||!et(Q)||Q.spent||Q.ostrich,b.hidden=!f,Fe("gap").hidden=f,!f)return;let w=Ks(),k=ee(),T=Q.stepCD36-oe,X=k&&!k.all&&k.left<.78;if(m.disabled=T>0||Wt||Q.stun>0||Q.root>0||Q.powerLock||((N=Q.wind)==null?void 0:N.s.k)===2,m.classList.toggle("urgent36",!!X&&!m.disabled),m.innerHTML=an("wind")+"<b>"+(T>0?T.toFixed(1):"闪步")+"</b>",!w)return void(b.hidden=!0);let F=k&&k.left<1.8?(k.all?"全场 · ":"来袭 · ")+k.n+" "+k.left.toFixed(1)+"s":Q.reposte36>oe?"反击增强　"+(Q.reposte36-oe).toFixed(1)+"s":w.immortal?"神权免疫":w.break>0?"破势　"+w.break.toFixed(1)+"s":(E=w.wind)!=null&&E.s.k?w.wind.s.n+" "+w.wind.left.toFixed(1)+"s":Ge(w)&&w.phase===2?wt[w.id-64]:"架势 "+Math.ceil(w.poise)+(w.ccImmune?" · 免控":"");b.classList.toggle("alarm36",!!(k&&k.left<1.8)),b.innerHTML='<span><b class="clip">'+Ze((Ge(w)||We(w)?w.phase===2?"Ⅱ ":"Ⅰ ":sn?"锁定 ":"")+w.n)+"</b><em>"+Math.ceil(100*w.hp/w.hpMax)+'%</em></span><i style="--v:'+100*w.hp/w.hpMax+'%"></i><i style="--v:'+(w.break>0?0:w.poise)+'%"></i><small class="clip">'+Ze(F)+"</small>"})(),Fe("retreat").hidden=!Yi(),ut&&(Fe("mods").hidden=!Yi(),Fe("mods").classList.contains("e14")||(Fe("mods").classList.add("e14"),Fe("mods").textContent="撤退"));let n=lt==="deploy",o=lt==="fight",a=o&&Sn?Q:Ye,i=o?Q:a,c=qn.filter(f=>f.cell<0).length;Fe("portrait").dataset.who!==String(jn.indexOf(a))&&(e=!0),e&&(Fe("portrait").dataset.who=jn.indexOf(a),Mn("map",an("map")+'<span class="clip">'+Ze(Ht())+"</span>"+an("down")),Mn("portrait",po(a)+'<span class="expand">'+an("expand")+'</span><span class="headinfo"><span class="line"><strong class="clip">'+Ze(a.n)+'</strong><span class="gold">Lv.'+(a.id<12?"∞":a.lv)+"</span></span><small>"+[mo(a),Ze(a.job),Ze(a.el)+"系 / "+Ze(a.w)].filter(Boolean).join(" · ")+"　"+(a===Q?"主控":a.enemy?xs[a.rank]:"队友")+"</small></span>"),Mn("team",qn.slice(0,6).map((f,m)=>'<button class="member '+(a===f?"on":"")+'" data-unit="'+m+'" aria-label="'+Ze(f.n)+'">'+po(f)+'<span class="tag">'+(m===0?"主控":Ze(f.job))+'</span><span class="caption clip" id="cap'+m+'"></span></button>').join("")),Fe("team").style.gridTemplateColumns="repeat("+Math.max(1,Ie(6,qn.length))+",minmax(0,196px))",Mn("skills",i.kit.map((f,m)=>'<button data-skill="'+m+'" title="'+Ze(f.n+" · "+be[f.fx]+" · "+zs(f))+'" class="skill '+(f.k===2?"ultimate":"")+'" style="--tint:'+(f.k===2?"#ffda8d":Pn[f.el])+'"><span class="glyph">'+an(Yd(f))+'</span><span class="grow"><b><em>'+Ee[f.k]+"</em>"+Ze(f.n)+"</b><small>"+zs(f)+" · "+be[f.fx]+'</small></span><span class="cool"></span><span class="key"></span></button>').join("")),Tn("footer","D 闪步　·　I 背包　·　R 撤退　·　数字键施法　·　空格暂停　·　点地移动"),Tn("restart","↶ 撤销"),Fe("restart").setAttribute("aria-label","撤销上一步布阵")),(function(){let f=Fr[0];f&&(Tn("bond13",lt==="deploy"?"✦ 连携":oe<f.cd?(Sn?"连携":f.last)+" "+Math.ceil(f.cd-oe)+"s":"连携 ×"+f.n),Fe("restart").hidden=lt!=="deploy"||!Ya.length)})(),Mn("vitals",Md(a)+ds(a)),e&&(function(f){let m=f.passive.filter(w=>w.applied),b=Fe("passives");b.hidden=!f.passive.length,b.textContent=m.length?"✦ 已生效　"+m.map(w=>w.n).join(" · "):"✧ 叙事特性　"+f.passive.map(w=>w.n).join(" · "),b.title=f.passive.map(w=>w.n+"　"+w.detail).join(`
`)})(i),Tn("state",Ss(a)+(o&&a!==Q?" · 下方为主控技能":"")),Tn("info",Sn?"属性与技能 ›":"技能详情 ›"),Array.from(Fe("skills").children).forEach((f,m)=>{let b=i.kit[m];b&&(f.classList.toggle("focusSkill",tr&&m===((Ri<0?_e:Ri)<i.kit.length?Ri<0?_e:Ri:0)),f.querySelector(".cool").style.width=(b.left>0?100*b.left/b.cd:0)+"%",f.querySelector(".key").textContent=b.left>0?b.left.toFixed(1):b===Q.plan?"待发":Sn?"":m<9?m+1:"·",f.classList.toggle("depleted",!Ft(i,b)),f.classList.toggle("ready",b.k===2&&Ft(i,b)))}),qn.forEach((f,m)=>{let b=Fe("cap"+m);b&&(b.innerHTML=(f.fled?"已撤离":Ze(f.n))+Kn(f.hp/f.hpMax,et(f)?"#68e7c1":"#fb745b"),b.parentNode.style.filter=et(f)?"":"grayscale(1) brightness(.6)")}),Mn("blue",ar("flag",n?"我方 "+(qn.length-c)+" / "+qn.length:"我方 "+qn.filter(et).length+" / "+qn.length)),Mn("red",ar("cross","敌方 "+zn.filter(et).length+" / "+zn.length)),Tn("timer",n?"布阵阶段":lt==="end"?jo:Cr(oe)),Mn("go",n?c?ar("grid","一键布阵"):ar("cross","开始战斗"):lt==="end"?ar("log","查看战报"):Wt?ar("play",Xt.classList.contains("observing")?"继续":"继续战斗"):ar("pause",Xt.classList.contains("observing")?"暂停":"战术暂停")),Mn("manage",n?ar("book","正文队伍"):lt==="end"?ar("book",ut?"返回对话":"冒险手札"):ar("aim",sn?"取消锁定":"锁定首领")),Fe("auto").setAttribute("aria-pressed",fn),Mn("auto",an("auto")+(fn?"全自动":"手动")),Fe("auto").classList.toggle("chosen",fn),Tn("fort35",Fa?"取消":oe<ja?"工事 "+Math.ceil(ja-oe):"工事"),Fe("fort35").disabled=lt==="end",Mn("speed",an("fast")+Yt+"×"),Mn("all","全员状态 "+an("team"));let s=Fe("castline"),l=o&&Q.wind;s.hidden=!l||!l.s.k||l.d<.25,s.hidden||(s.textContent=l.s.n+"　"+Xe(0,l.left).toFixed(1)+" 秒",s.style.setProperty("--progress",100*st(1-l.left/l.d)+"%"));let d=xn?"正文有更新 · 点击顶部同步图标":n?c?Sn?"选人后点青色格子，或一键布阵":"拖动角色到青色格子，或点选后放置　·　虚影为建议站位":Sn?"青格可放 · 金格选中":"青格可放 · 金格选中 · 拖动换位 · 虚线为连携距离":oe<qr?ci:lt==="end"?jo:sn?"锁定目标 · "+sn.n:Rt?"支援对象 · "+Rt.n:fn?"自动作战中，可随时点地或施放技能":"点地移动，选敌后按 1 普攻或点技能";zn.some(f=>f.immortal)&&!xn&&lt!=="end"&&(d="神域试炼 · 清除非神敌人并存活至 30 秒"),tr&&!xn&&(n||o&&oe>=qr)&&!zn.some(f=>f.immortal)&&(d=(function(){let{a:f,s:m,b,r:w,k,tele:T}=vd();if(!m)return"";const X=F=>+(F/100).toFixed(2);return(T?"后撤 ":m.aid?"支援 ":"射程 ")+X(w)+" 格"+(T?"":m.aoe?" · 半径 "+X(m.r)+" 格":" · 单体")+(Sn?"":"　"+m.n+(b&&xt(f,b)>w?" · 需靠近":"")+(lt==="deploy"?"　拖动换位 · 点技能预览":""))})()||d),o&&Q.wind&&Q.wind.s.k?d="施法中 · "+Q.wind.s.n+(Q.wind.s.fort?"":" → "+Q.wind.b.n):o&&Q.hp>0&&Q.hp<.2*Q.hpMax?d="重伤 · 施法变慢，可撤退":o&&oe>qr&&fn&&Q.lastSkill&&!sn&&!tr&&!zn.some(f=>f.immortal)&&(d=Ss(Q)+" · 上次出手 "+Q.lastSkill.n),Mn("msg",an("star")+" "+Ze((o?(function(f){var m;return((m=Ia[Ci(f)])==null?void 0:m.name)||"原野"})(Q)+" · ":"")+d)),echoBattle.hud(),Fe("sync").style.color=xn?"#ffbf70":ze?"#82ebcb":""}function Fi(e,n){Tn("title",e),Ja.innerHTML=n,Bt.hidden=!1,Ja.scrollTop=0}function Ua(){var e;Kr=null,Bt.hidden=!0,Ja.textContent="",Bt.parentElement===Fe("tide")&&(Xt.append(Bt),(e=Fe("codex84"))==null||e.focus({preventScroll:!0}))}function _d(e){let n=e.k===3?(e.applied?"已生效 · ":"")+e.detail:(e.all?"全场 · ":e.bolt?"弹道 · ":e.ground?"落点 · ":"")+(e.aoe?"范围":"单体")+be[e.fx]+"　"+e.power+" 倍　"+(e.fx==="tele"?"后撤 1.2 格":"射程 "+e.range/100+" 格"+(e.aoe?" · 半径 "+e.r/100+" 格":""))+"　"+zs(e)+"　冷却 "+e.cd.toFixed(1)+" 秒　"+(e.cast?+e.cast.toFixed(2)+" 秒蓄力":"瞬发");return'<div class="sheetrow"><span><b style="color:'+Pn[e.el]+'">'+Ee[e.k]+" · "+Ze(e.n)+"</b><br><small>"+Ze(n)+"</small>"+(!e.desc||e.applied&&e.k===3?"":"<br><small>"+Ze(e.desc)+"</small>")+"</span></div>"}let Gi=16,jr="";function tl(e,n="state"){Us=performance.now(),Kr={...e,face:1,wind:null,slash:0,stun:0,moving:!1},nr=0;let o=n==="atlas"?Gn("atlas","‹ 返回图鉴"):Gn("all","全员状态")+(lt==="fight"&&et(e)?Gn("lock"+jn.indexOf(e),e.enemy?"锁定目标":"指定支援",!0):"");Fi(e.n+" · "+(e.enemy?xs[e.rank]:Ii[e.gr]||"旅人")+" · "+e.mind,'<div class="profile"><div><div class="profilePic '+(e.id>=196||Da["p"+e.id]?"fullArt":"")+'">'+po(e)+"</div><h3>"+Ze(e===Q?e.n:e.name)+"</h3><small>"+Ze(e.job||e.mind)+" · "+e.el+"系 / "+e.w+"</small>"+(e===Q?'<div class="alight">'+mo(e)+" · Lv. "+e.lv+"</div>"+ds(e):"")+(e!==Q&&Za.plate94(e.id)?Gn("perform"+e.id,"查看像素立绘与招式")+'</div><div><div class="filters">':'<div class="previewRow"><canvas id="demo" width="288" height="224"></canvas><div class="filters">'+["待机","跑动","攻击","慢放","奥义",...e.kit.some(i=>i.asc)?["神性解放"]:[]].map((i,c)=>Gn("act"+c,i,!c)).join("")+'</div></div></div><div><div class="filters">')+o+"</div>"+(e.start||e.oath||e.voice?'<p class="verse">「'+Ze(e.start||e.oath||e.voice)+"」</p>":"")+Md(e)+"<p>力量 "+Ve(e.traits.str)+"　敏捷 "+Ve(e.traits.agi)+"　智力 "+Ve(e.traits.int)+"　感知 "+Ve(e.traits.per)+"　幸运 "+Ve(e.traits.luk)+"<br>魅力 "+Ve(e.traits.cha)+"　等级 "+(e.id<12?"∞":e.lv)+"　攻击 "+Ve(e.at)+"　防御 "+Ve(e.def)+"　架势 "+Ve(e.poise)+"/100<br>射程 "+e.kit[0].range/100+" 格　移速 "+Ve(e.speed)+"　护盾 "+Ve(e.shield)+"　"+Ze(Ss(e))+"<br>格挡 "+Ve(100*e.parry)+"%　闪避 "+Ve(100*e.avoid)+"%　暴击 "+Ve(100*e.crit)+"%　要害 "+Ve(100*e.precision)+"%"+(e.form?"<br>生命降至 "+Ve(100*e.phaseAt)+"% 时进入「"+Ze(e.form)+"」":"")+"</p>"+e.kit.concat(e.passive).map(_d).join("")+"</div></div>");let a=Ja.querySelectorAll(".profile > div");a.length>1&&a[1].firstElementChild.after(Ja.querySelector(".previewRow"))}function Ys(){Fi("全员状态",jn.map((e,n)=>'<div class="sheetrow"><button class="tile" data-do="unit'+n+'" style="width:62px;height:62px">'+po(e)+'</button><span class="grow"><b style="color:'+(e.enemy?"#ffab94":"#91efdc")+'">'+Ze(e.n)+"</b>　"+Ze(Ss(e))+" · Lv."+(e.immortal?"∞":e.lv)+(e.enemy?" · "+ks(_o(Q,e)):"")+"<br><small>HP "+(ze&&e.enemy?Math.ceil(e.hp/e.hpMax*100)+"%":Math.ceil(e.hp)+"/"+e.hpMax)+"　MP "+Math.floor(e.mp)+"</small>"+Kn(e.hp/e.hpMax,e.enemy?"#ff836d":"#65dabe")+"</span>"+Gn("unit"+n,"详情")+"</div>").join(""))}function _s(){let e=Qt.filter(n=>jr?(n.n+n.name+n.el+n.w+(n.title||"")+(Ii[n.gr]||"")).includes(jr):Gi===-1||n.gr===Gi);Mn("tiles",e.map(n=>'<button class="tile" data-do="look'+n.id+'">'+Fl(n.id)+'<span class="caption clip">'+Ze(n.n)+"</span></button>").join("")||"没有匹配的角色")}function Hl(){Fi("角色图鉴 · "+Qt.length+" 席",'<div class="filters">'+Gn("echobook","迷宫魔物",Gi===19)+Gn("cast","异世羁绊",Gi===16)+Gn("gods","十二女神",Gi===0)+'</div><div class="filters"><input id="search" class="grow" placeholder="搜索角色、元素、武器" value="'+Ze(jr)+'"><select id="group">'+["全部阵营",...Ii].map((e,n)=>e?'<option value="'+(n-1)+'" '+(Gi===n-1?"selected":"")+">"+Ze(e)+"</option>":"").join("")+'</select></div><div class="grid" id="tiles"></div>'),_s(),Fe("search").oninput=e=>{jr=e.target.value.trim(),_s()},Fe("group").onchange=e=>{Gi=+e.target.value,jr="",Fe("search").value="",_s()}}function zd(){Fi(jo?"战斗结束 · "+jo.replace(/^战斗/,""):"战斗记录",(qo?va():"")+'<div class="vhead"><b>'+ol[La]+"　·　"+lr[Ca]+"</b>"+Ze(Rs||Oi[Jn][1])+"<br>"+Object.entries(Ao).map(([e,n])=>e+" × "+n).join("　")+"</div>"+(qo?'<textarea readonly id="report">'+Ze(qa()?$i:qo)+'</textarea><div class="filters">'+(ut?Gn("backchat","返回对话"):Gn("book","冒险手札"))+"</div>"+(qa()?'<details><summary>展开完整战报</summary><p style="white-space:pre-line">'+Ze(qo)+"</p></details>":""):"")+"<h3>小队贡献 · "+Cr(oe)+"</h3>"+qn.map((e,n)=>'<div class="perf"><button class="tile" data-do="unit'+n+'">'+po(e)+'</button><span><b class="grade">'+Ze(e.n)+"</b>　<small>"+Math.ceil(e.hp)+" HP</small>"+Kn(e.dmg/Xe(1,...qn.map(o=>o.dmg)),"#e6bd75")+"</span><small>伤害　"+Ve(e.dmg)+"<br>治疗　"+Ve(e.healed)+"</small></div>").join("")+"<h3>战斗经过</h3>"+ei.map(([e,n])=>'<div class="log"><time>'+e+"</time>"+Ze(n)+"</div>").join(""))}function p1(e){var s;let n=vr(e),o=Ol.findIndex(l=>l.name===n),a=[[/沼泽|泥潭/,9],[/雪原|冰川|雪山|风雪|冻土/,13],[/火山|熔岩|岩浆|熔谷/,12],[/沙丘|沙海|沙漠|荒漠/,4],[/深渊|魔王城/,11],[/码头|海港|港口|海边/,2],[/密林|森林|林地|树海/,3],[/草原|草甸|河岸|溪流|木桥/,0]].find(([l])=>l.test(n));if(o>=0)return o;if(a)return a[1];let i=-1,c=0;return Ol.forEach(({name:l,group:d,alias:f},m)=>{let b=[l,Vt[m],...l.split("·"),...(f||"").split(" "),d];for(let w of b)if(w&&w.length>1&&n.includes(w)){let k=w===d?.5:w.length;k>c&&(i=m,c=k)}}),i>=0?i:((s=[[/奥尔良多河|渡口|母河|河岸|橡木镇/,0],[/阿瓦隆|王都/,1],[/古堡|深渊|魔城/,11],[/冰|雪|霜/,13],[/熔|炎|炉/,12],[/林|树|沼/,3],[/星|虚空|裂隙/,16],[/海|港|船/,2],[/荒|沙|兽人/,4],[/城|王庭/,1],[/橡木|草|风车/,0]].find(l=>l[0].test(n)))==null?void 0:s[1])??18}tn("passives",()=>tl(lt==="fight"?Q:Ye)),tn("gap",xd),tn("hide",dr),tn("go",Ud),tn("sync",sl),tn("help",fr),tn("log",zd),tn("map",_r),tn("close",Ua),tn("all",Ys),tn("atlas",()=>(Gi=16,jr="",void Hl())),tn("portrait",()=>tl(Sn&&lt==="fight"?Q:Ye)),tn("info",()=>tl(lt==="fight"?Q:Ye)),tn("manage",()=>{lt==="deploy"?Ys():lt==="end"?ut?dr():na(ba):(sn=sn?null:zn.find(e=>et(e)&&e.boss)||zn.find(et),Ye=Q,Pa(!0))}),tn("speed",()=>{Yt=Yt===1?1.5:Yt===1.5?2:Yt===2?.5:Yt===.5?.75:1,Pa()}),tn("sound",()=>{_i=Sa,Al(),Ka("pick")}),tn("auto",()=>{Oe=fn=!fn,fn&&Q&&(Q.plan=Q.dest=null,Q.moveLock=0),Pa(),Wa(fn?"主控自动寻敌与施法，可手动接管":"手动模式 · 主控移动和施法均需下令")}),tn("skills",e=>{let n=e.target.closest("[data-skill]");n&&(lt==="end"?tl(Ye):ua(+n.dataset.skill))}),Bt.onclick=e=>{e.target===Bt&&Ua()},Ja.onclick=async e=>{var s;let n=e.target.closest("button[data-do]");if(!n)return;let o=n.dataset.do,a=+(((s=o.match(/\d+/))==null?void 0:s[0])||0),i=o.replace(/\d+/g,"");if(i==="echobook")return Gi=19,jr="",void Hl();if(i==="fort")return Js();if(i==="wall"||i==="ram")return c=i,void(lt==="fight"&&Gs[c]&&(Ua(),Fa=c,Wa(c==="wall"?"点青色空格筑墙，点「取消」退出":"点亮起的工事，点「取消」退出"),Pa(),Xs()));var c;if(i==="bonds")return gs();if(i==="stance")return Wo=a,Ua(),void Wa(["均衡应战","集火追击","护卫后排"][a]);if(i==="backchat")return dr();if(i==="draft"||i==="copy")return Pl(i==="copy");if(i==="mesh"||i==="zone")return Fe(i==="mesh"?"mesh":"range").click(),void _r();if(i==="escape")return Do();if(i==="retreat")return(function(){var l;if(Yi()&&ze.encounter.id===Rr){Rr="";for(let d of jn)Ra(d,"撤退"),d.dest=d.plan=d.wind=null,d.moving=!1;return(l=Yn==null?void 0:Yn.el)==null||l.remove(),Yn=nl=Si=null,ka=[],zi=[],sn=Rt=null,Mo=0,pa("全队撤退"),ut&&qa()?Pl(!1):void 0}Ua()})();if(i==="cast"||i==="gods")return Gi=i==="cast"?16:0,jr="",void Hl();if(i==="book")return Ua(),void na(ba);if(i==="perform"){Za.reader(a)||Wa("请先结束当前遭遇。");return}if(i==="act"){nr=a;let l=Ja.querySelector(".verse"),d=Kr;l&&d&&(l.textContent="「"+((a===5?d.oath:a===4?d.voice:a===3?d.weak:d.start)||d.oath||d.start||d.voice)+"」"),Us=performance.now();for(let f of Ja.querySelectorAll(".previewRow button"))f.classList.toggle("chosen",f===n)}if(i==="alternate"){let l=Ja.querySelector(".profilePic .portraitArt");l&&(l.src=Oa(l.src===Oa("p42")?"p442":"p42"))}if(i==="focus")return et(zn[a])?(ys=a,sn=zn[a],Ye=zn[a],Pa(!0),void Ua()):void Wa("该敌人已失去战斗力");i!=="cancel"&&i!=="finish"||Ua(),i==="unit"&&tl(jn[a]),i==="look"&&tl(Ut(a,1,!1,null),"atlas"),i==="all"&&Ys(),i==="lock"&&(Kt(jn[a]),Ua()),i==="atlas"&&Hl(),i==="sync"&&sl(),i==="flank"&&(wo=!wo,fr()),i==="reduce"&&(un=io=!un,un&&(Si=null,xa.remove()),fr())};const Sd="32314c 553859 d3dafa f8ba4e ed473b 73a4f4 74c899 a56742 995fcf f8afce b4a1ea e9edff 2975bc 24253b 247367 b63440 844624 6b7b9e 5237ab f1d886 b7e9ff 4a4781 5479d9 74459b 8352ce 949bcc 7ab337 82b7cb 332342 4f9ecd".split(" ").map(e=>"#"+e),Ld=[[3,11,"flower",1],[10,1,"bonnet",1],[7,11,"horn",1],[4,15,"fire",2],[5,20,"flower",1],[6,14,"feather",0],[7,19,"leaf",1],[6,14,"elf",1],[20,22,"crystal",1],[3,16,"glass",3],[18,21,"moon",1],[0,12,"star",1],[2,15,"king"],[3,12,"armor"],[2,14,"glass"],[4,15,"fire"],[5,22,"crystal",1],[3,11,"flower",1],[3,17,"armor",2],[7,17,"beard"],[20,22,"witch",1],[3,11,"veil",1],[9,15,"crown",1],[2,15,"king"],[1,15,"armor"],[1,13,"bonnet",1],[4,16,"beard"],[2,13,"cap"],[3,14,"cat",1],[7,12,"pirate"],[11,12,"lion"],[4,11,"chef",3],[5,12,"feather"],[6,14,"glass",3],[4,16,"king"],[2,16,"glass",3],[7,13,"beard"],[11,16,"cap"],[4,15,"beard"],[4,13,"armor",2],[6,14,"elf",1],[10,18,"elf",1],[3,14,"elf",2],[0,13,"scarf"],[3,6,"elf",1],[10,23,"elf",1],[2,17,"elf"],[3,16,"lion",3],[17,21,"wolf",3],[7,16,"lion"],[11,15,"cat",1],[3,13,"feather"],[4,13,"cat",2],[17,7,"beard"],[3,15,"cat"],[4,16,"glass"],[6,14,"elf",1],[3,16,"lion"],[2,13,"mask",1],[11,22,"horn",1],[2,13,"horn"],[4,15,"horn",2],[6,14,"horn",1],[8,18,"horn",3],[2,13,"moon",1],[0,15,"horn"],[1,23,"horn",2],[2,13,"skull"],[14,13,"witch"],[0,16,"beard"],[15,1,"horn",1],[13,18,"mask"],[13,15,"moon",1],[14,16,"glass"],[0,13,"mask"],[3,11,"veil",1],[17,16,"beard"],[0,14,"glass",1],[3,11,"crown"],[11,20,"star",1],[7,16,"band"],[7,14,"leaf",1],[9,15,"flower",1],[3,1,"bonnet",1],[3,13,"crown",1],[8,23,"witch",1],[4,15,"horn",2],[18,21,"moon",1],[2,13,"veil",1],[0,0,"cat",1],[11,22,"star",1],[1,23,"glass",2],[20,12,"sail",3],[11,10,"ribbon",3],[7,6,"feather",2]];for(let[e,n]of Lr.entries())Ld[e+196]=n;const pi=document.createElement("canvas");pi.width=144,pi.height=112;const e1=pi.getContext("2d"),ct="#1a142b",qt="#fff9eb",jt="#ffc05d",ed=new Map;function Nn(e,n){let o=e+n;if(ed.has(o))return ed.get(o);let a=parseInt(e.substr(1),16),i="#"+[16,8,0].map(c=>Ve(st((a>>c&255)*(1-Me(n))+255*Xe(0,n),0,255)).toString(16).padStart(2,"0")).join("");return ed.set(o,i),i}function Cd(e,n,o=!1){var Bd,Rd;const a=e1,i=e.id,c=2.733*i,s=n*(2.7+i%7*.14)+c,l=Ve(1.5*le(s)),d=(1.2*n+c+1.57)%4.1<.14;let f=o?((n+.01)%1.14-.425)/.43:e.wind?-e.wind.left/Xe(.001,e.wind.d):e.slash>0?1-e.slash/.29:2;const m=q=>st(q)**2*(3-2*st(q)),b=e.w==="弓",w=e.w==="炮",k="杖瓶伞琴书扇球环".includes(e.w),T=e.w==="枪"||((Rd=((Bd=e.wind)==null?void 0:Bd.s)||e.lastSkill)==null?void 0:Rd.fx)==="dash",X="锤斧盾锅".includes(e.w),F="刃拳踢爪".includes(e.w),N=w||b||k;let E=m((f+1)/.56)*(1-m((f+.24)/.235)),U=m((f+.25)/.25)*(1-m((f-.16)/.8)),M=m((f+.14)/.14)*(1-m((f-.09)/.33)),te=m((f-.05)/.35)*(1-m((f-.39)/.6)),J=st(7*(e.hit||0)),Ce=(o?Math.floor((n+.01)/1.14):e.combo||0)%2&&!X&&!T&&"剑刀刃".includes(e.w);const ie=!!e.moving,B=(e.stride||0)*(e.backpedal&&e.striding>oe?-1:1),pe=ie?le(B):0,ue=U>.3,y=le(.62*s),L=le(1.07*s-.8),R=(le(s-(ie?B:0)),ie?re(B):0),ge=ie?2:1.1*y;let se=!un&&e.joined13>oe?le(ln*st((e.joined13-oe)/.64)):0,me=!un&&e.parryBlink>0?le(ln*st(e.parryBlink/.31)):0,I=se*(N?1:2)-2*me+(N?b?-1:w?-2:1:F?4:3)*U-(X?2:1.5)*E-1.4*J,de=se*(N?2.6:1.4)-2*me+(k?3*E:X?1.3*-E:F?3*U:Ce?2*U:0)-1.1*te;const O=(q,_,Re,He,ht)=>{a.fillStyle=ht,a.fillRect(Ve(q),Ve(_),Ve(Re),Ve(He))},j=(q,_,Re,He,ht)=>{for(let It=-He;It<=He;It++){let Gt=Ve(Re*Math.sqrt(1-(It/(He+.18))**2));O(q-Gt,_+It,2*Gt+1,1,ht)}},ve=(q,_,Re,He,ht,It)=>{let Gt=Xe(1,Math.ceil(nn(Re-q,He-_)));for(let Le=0;Le<=Gt;Le++)O(q+(Re-q)*Le/Gt-.5*(ht-1),_+(He-_)*Le/Gt-.5*(ht-1),ht,ht,It)},Ae=(q,_,Re)=>{O(q,_-2,1,5,Re),O(q-2,_,5,1,Re),O(q,_,1,1,qt)},H=(q,_)=>a.translate(Ve(2*q)/2,Ve(2*_)/2);a.setTransform(2,0,0,2,0,0),a.clearRect(0,0,72,56),a.imageSmoothingEnabled=!1,H(26,49);let[P,K,Qe,ot=0]=Ld[i]||[i%9,13,["armor","cap","band","scarf","mask"][i%5],i%2];i===43&&za==="女"&&(P=0,Qe="ribbon",ot=2);let Be=i===95||i===106||i===73;Be&&([P,K,Qe,ot]=[14,i===95?15:16,i===95?"crown":"band",0]);let g=Pn[e.el]||jt,G=Sd[P],qe=Sd[K],mt=Nn(G,-.38),nt=Nn(G,.38),St=Nn(qe,-.34),mn=Nn(qe,.39),yn=Be?"#a1ce4a":[3,30,47,49,51,57,69,80,94].includes(i)?"#df925c":"#ffdbb9",Rn=Be?"#4d842a":"#de8a72",ea={43:"#42e8fd",89:"#f43b61",90:"#3375ff",91:"#ce54ea",92:"#328aff",93:"#b784ff",0:"#fc9827",1:"#a25dc5"}[i]||Nn(g,-.27),Ln=Ve((ie?1.7*Me(pe):.85*le(s))+de-.95*E-.7*J),ia=3*E,ra=Ve((N?w?-2:1:3)*U+ge-(X?3:2)*E-2.6*J+.4*te),En=Ve(U*(w?-4:b?1:T?7:5)-E*(b?-1:3)+2*pe);function la(q,_){O(q-2,_-4,5,5,ct),O(q-1,_-4,3,3,St),O(q-1,_-4,3,1,jt),O(q,_-2,4,3,ct),O(q,_-2,3,1,"#946047")}if(e.immortal||[90,92,142,155,166,167].includes(i)?H(0,-3-l):ie&&e.hop>oe&&e.striding>oe&&H(0,3.2*-le(st((e.hop-oe)/.31)*ln)),i===43&&e.w!=="剑"&&(qe={杖:"#386be3",琴:"#508578",盾:"#676791",炮:"#833843",刃:"#7340a3",弓:"#327047",书:"#5443ae"}[e.w]||qe,St=Nn(qe,-.38),mn=Nn(qe,.48)),e.phase===2&&(Ge(e)||We(e))){let q=We(e)?"#ff484c":g;for(let _ of[-1,1]){for(let Re=0;Re<3;Re++){let He=_*(15+3*Re),ht=5*Re-20+l;ve(5*_,-12,He,ht,4,ct),ve(5*_,-13,He,ht,2,q),ve(He,ht,He+2*_,ht-7-Re,2,q),O(He,ht-5,1,3,qt)}Ae(15*_,-32-l,q)}}if(Ge(e)&&i===64&&e.phase!==2){H(I,-22-Ln);let q="#42225f",_="#171229",Re="#f04862";for(let He=0;He<19;He++){let ht=He*On/19+.13*y,It=12+He%4*2,Gt=It*re(ht),Le=It*le(ht),it=4+He%3;j(Gt,Le,it,it,q),j(Gt,Le,it-1,it-1,_),ve(Gt,Le,Gt+3*re(f+He),Le-3-l,1,He%2?g:q)}j(0,0,17,16,_);for(let He of[-1,1])for(let ht=0;ht<3;ht++){let It=He*(7+3*ht);ve(-11,It-2*He,0,It+2*He,1,q),ve(0,It+2*He,11,It-2*He,1,q)}j(2,0,14,7,"#9a513c"),j(2,0,13,6,jt),j(2,0,13,5,ct),j(3,0,7,6,Re),j(3,0,5,5,jt),j(4,0,2,6,ct),Ae(6,-3,qt);for(let He of[-1,1])ve(1+13*He,0,1+18*He,-6,1,jt),O(1+16*He,2,1,3,Re);return pi}if(e.ostrich){let q="#fcf3e7",_="#ffa447",Re="#292342";H(0,2*-Me(pe));for(let He of[-1,1]){let ht=9*He*pe,It=.45*Me(ht);ve(0,-14,ht-3,-7-It,3,ct),ve(ht-3,-7-It,ht,-2-It,3,ct),ve(0,-14,ht-3,-7-It,2,_),ve(ht-3,-7-It,ht,-2-It,2,_),O(ht,-3-It,5,2,_)}for(let He=0;He<3;He++)ve(-4,-15,-16,5*He-24+l,5,ct),ve(-4,-15,-16,5*He-24+l,3,q);return j(0,-16,11,8,ct),j(0,-16,10,7,Re),j(-3,-16+l,7,4,q),j(-4,-18+l,6,3,"#595069"),ve(6,-19,10,-33+Ln,6,ct),ve(6,-19,10,-33+Ln,4,q),j(12,-34+Ln,6,5,ct),j(12,-34+Ln,5,4,q),O(16,-34+Ln,6,3,ct),O(16,-34+Ln,5,2,_),O(13,-36+Ln,2,3,ct),O(13,-36+Ln,1,1,qt),ve(9,-24,0,-26+l,3,"#dc4d53"),ve(0,-26+l,-6,-25,2,"#ff8965"),pi}if(i>=238&&i<=241||[150,163,171,152,172,161,176,156,115,174,117,107,141,118,157,99,100].includes(i)){let it=function(Mt,rn,wn,Zn,or,Vi=It){ve(Mt,rn,wn,Zn,or+2,ct),ve(Mt,rn,wn,Zn,or,Vi)},Et=function(Mt,rn,wn,Zn,or=It){j(Mt,rn,wn+1,Zn+1,ct),j(Mt,rn,wn,Zn,or),j(Mt-1,rn-2,Xe(1,wn-2),Xe(1,Zn-3),Le)},q=[241,156,115,174,118,157,99,100].includes(i),_=[150,163,171,152,172,161,176].includes(i),Re=i===239,He=i===240,ht=i===238,It=He?"#c2803d":ht?"#8e5062":Re?"#a75435":i===241?"#7347ad":g,Gt=Nn(It,-.51),Le=Nn(It,.48);if(H(7*U-3*E,-Ln-(q?13+2*l:0)-2*Me(pe)),q){for(let Mt of[-1,1]){let rn=4*l-17;it(3*Mt,-10,13*Mt,rn,5,Gt);for(let wn=3;wn>=0;wn--)it(12*Mt,rn,(22-2*wn)*Mt,rn+7+3*wn,3,wn%2?It:Le)}if(Et(0,-8,6,7),Et(4,-16,6,5),i===241||i===115)for(let Mt of[-1,1])it(4+4*Mt,-18,4+6*Mt,-24,2);else it(9,-15,15,-14,2,jt);for(let Mt of[-1,1]){ve(4*Mt,-11,13*Mt,4*l-17,1,Le),O(12*Mt,4*l-19,2,3,jt);for(let rn=0;rn<3;rn++)O(Mt*(5-rn),3*rn-10,2,2,rn%2?It:Le)}return O(6,-17,3,2,"#ff3841"),O(7,-17,1,1,qt),O(6,-13,1,2,qt),pi}if(_){for(let Mt of[-1,1])for(let rn=0;rn<4;rn++){let wn=Mt*(10+2*rn),Zn=3*rn-16+pe*Mt;it(0,-8,wn,Zn,2,Gt),it(wn,Zn,wn+4*Mt,pe*(rn%2?1:-1)-1,1)}Et(-4,-12,9,8),Et(6,-8,7,5,Gt);for(let Mt=0;Mt<3;Mt++)O(3+4*Mt,-10,2,2,"#ff3f64");return i!==152&&i!==172||it(-11,-12,-15,-25,4,jt),pi}for(let Mt of[-1,1])for(let rn of[-1,1]){let wn=8*Mt+2*rn,Zn=wn+pe*Mt*rn*4;it(wn,-10,Zn,-1,Re?5:3,rn<0?Gt:It),O(Zn-2,-2,5,3,ct)}if(it(-9,-11,-16,-14+l,2),Et(-2,-12,12,Re?10:7),ht)for(let Mt=0;Mt<4;Mt++)it(4*Mt-10,-18,4*Mt-12,-21,2,Gt);let Tt=He?-24:Re?-19:-13;it(6,-12,9,Tt,5);for(let Mt of[-1,1]){let rn=10+5*Mt;He?(it(rn,Tt-4,rn+4*Mt,Tt-14,2,jt),it(rn+3*Mt,Tt-9,rn+7*Mt,Tt-11,1,qt)):Et(rn,Tt-6,2,2,Gt)}Et(10,Tt,7,6),O(11,Tt,9,5,ct),O(12,Tt,6,4,Le),O(10,Tt-3,4,d?1:3,ct),O(12,Tt-3,1,2,jt);let vn=Re?"#7b3c26":Gt;for(let Mt=0;Mt<6;Mt++){let rn=3*Mt-11,wn=Mt%3*1.5-14;ve(rn,wn,rn-1,wn+2,1,Mt%2?It:Le)}for(let Mt=0;Mt<3;Mt++)O(2-2*Mt,-7+Mt,1,2,vn),O(4*Mt-10,Mt%2-6,2,1,It);ve(5,-14,9,-7,3,ct),ve(5,-14,9,-7,2,Re?"#a62639":"#5c4358"),O(8,-10,2,2,jt);for(let Mt of[-1,1])O(8*Mt-1,-2,3,1,vn),O(8*Mt,-2,1,1,Le);if(O(14,Tt,4,2,ct),O(15,Tt,1,1,qt),O(9,Tt+1,1,1,It),O(16,Tt+3,2,1,Gt),d||(O(11,Tt-3,1,1,qt),O(10,Tt-2,1,1,"#c74d37"),ve(8,Tt-5,12,Tt-4,1,vn)),Re){for(let Mt=0;Mt<3;Mt++)ve(3,Tt-2+2*Mt,1,Tt+2*Mt,2,It);O(15,Tt+4,1,2,qt),O(5,-25,2,2,"#ad6552")}if(He)for(let Mt=0;Mt<4;Mt++)O(4*Mt-10,Mt%2*2-14,2,2,"#fff3be");return ht&&(O(15,Tt-1,5,4,"#ff9878"),ve(13,Tt+3,15,Tt-2,2,qt)),pi}if([104,131,132,148,149,170].includes(i)){let q=i===104||i===170?"#8bde3e":g,_=Nn(q,-.39),Re=12-Ln+Math.floor(3*U),He=8+Ln-Ve(2*U);H(5*U,4*-Me(pe)),ve(-1,2*-He,2*l,-2*He-4,2,ct);for(let ht of[-1,1])j(4*ht+l,-2*He-5,4,2,ct),j(4*ht+l,-2*He-5,3,1,q);j(0,-He-1,Re,He,ct),j(0,-He-1,Re-1,He-1,_),j(1,-He-3,Re-3,He-3,q),O(2-Re,-4,2*Re-3,2,_),j(-4,-He-5,3,1,qt),O(-7,-He-3,2,1,qt);for(let ht of[-1,1])O(3+4*ht,-He-2,2,d?1:4,ct),O(3+6*ht,2-He,2,1,"#ff9879");return O(2,1-He,3,ue?4:1,ct),ue&&O(2,3-He,3,2,"#ff7574"),i===170&&Ae(0,-2*He-9,jt),pi}if([105,145,133,144,154,162,168,177].includes(i)){let q=i===105||i===145,_=q?qt:i===162||i===177?"#a0dcff":"#525c88",Re=Nn(_,-.3);H(6*U,4*-Me(pe)-3*U);for(let He of[-1,1])la(6*He+4*pe,0),la(6*He-4*pe,-1);H(0,-Ln),ve(-7,-9,-15,-10+l,6,ct),ve(-7,-9,-15,-10+l,4,_),j(-3,-9,10,7,ct),j(-3,-9,9,6,Re),j(-4,-11,8,4,_),O(0,-13,4,10,jt);for(let He of[-1,1]){let ht=5+5*He,It=q?5:2,Gt=q?-29:-22;ve(ht,-17,ht-It+l,Gt,5,ct),ve(ht,-17,ht-It+l,Gt,3,_),ve(ht,-17,ht-It+l,Gt+1,1,"#ef9d90")}return j(6,-14,8,7,ct),j(6,-14,7,6,_),O(11,-13,6,4,ct),O(11,-13,4,3,_),O(5,-14,3,d?1:4,ct),O(6,-14,1,2,q?"#ed4054":jt),q?(ve(10,-18,16,-25,3,ct),ve(10,-18,16,-25,2,jt),O(13,-23,2,2,qt)):O(6,-15,4,1,ct),pi}if(i>=95&&i<180&&!Be&&![98,109,113,114,121,134,135,136,137,138,139,140,143,146,147,159,169,173,175].includes(i)){let[q,_,Re,He]=gi(i,!0),ht=Di(q);if(ht.naturalWidth){let It=ht.naturalWidth/Re,Gt=ht.naturalHeight/He;H(ra+3*U,-Ln);let Le=32+Ve(2*E-4*U);a.drawImage(ht,It*(_%Re+.015),Gt*(Math.floor(_/Re)+.015),.97*It,.97*Gt,-17,-Le,34,Le);for(let it=0;it<3;it++)Ae(Ve(17*re(.6*s+2.1*it)),Ve(10*le(.6*s+2.1*it)-14),g);if(ue||E)for(let it=0;it<4;it++)ve(10,4*it-17,16+En,4*it-13,2,it%2?g:qt);return pi}}const At=(q,_,Re,He,ht)=>{a.fillStyle=ht,a.fillRect(Ve(2*q)/2,Ve(2*_)/2,Ve(2*Re)/2,Ve(2*He)/2)};function ae(q,..._){a.fillStyle=q;let Re=90,He=-90;for(let ht=1;ht<_.length;ht+=2)Re=Ie(Re,_[ht]),He=Xe(He,_[ht]);for(let ht=Ve(2*Re),It=Ve(2*He);ht<It;ht++){let Gt=(ht+.5)/2,Le=80,it=-80;for(let Et=0,Tt=_.length-2;Et<_.length;Tt=Et,Et+=2){let vn=_[Et+1],Mt=_[Tt+1];if(vn>Gt==Mt>Gt)continue;let rn=_[Et]+(_[Tt]-_[Et])*(Gt-vn)/(Mt-vn);Le=Ie(Le,rn),it=Xe(it,rn)}it>Le&&a.fillRect(Ve(2*Le)/2,ht/2,Xe(.5,(Ve(2*it)-Ve(2*Le))/2),.5)}}function $(q,_,Re,He,ht,It){let Gt=nn(Re-q,He-_)||1,Le=(He-_)*ht/(2*Gt),it=(q-Re)*ht/(2*Gt);ae(It,q-Le,_-it,Re-Le,He-it,Re+Le,He+it,q+Le,_+it)}function C(q,_,Re,He){ae(ct,q-Re-1,_,q,_-Re-1,q+Re+1,_,q,_+Re+1),ae(jt,q-Re-.5,_,q,_-Re-.5,q+Re+.5,_,q,_+Re+.5),ae(He,q-Re,_,q,_-Re,q+Re,_,q,_+Re),At(q-.5,_-.5,1,.5,qt)}const V="#667899",yt="#ccdfed",Ot="#ce8840",_t="#ffe6a0",Wn="#884435",Vn=X||Qe==="armor"||e.w==="枪",sa=i===43,Dn=sa?{弓:"#1e947c",杖:"#36a0c0",琴:"#189976",书:"#704cd1",刃:"#6538a5",伞:"#b34076",盾:"#426b99",拳:"#e74541",斧:"#ac4527",枪:"#c18d34",炮:"#c45a29"}[e.w]||"#d52c45":qe,da=Nn(Dn,-.48),ga=Nn(Dn,.38),rr=Nn(qe,-.53);sa&&(qe={弓:"#246754",杖:"#548ccf",琴:"#257157",书:"#453778",刃:"#352b62",伞:"#723b77",盾:"#3e536e",拳:"#973843",斧:"#50382f",枪:"#586393",炮:"#573e38"}[e.w]||"#27334f",St=Nn(qe,-.37),mn=Nn(qe,.42));for(let q of[-1,1]){let _=pe*q,Re=ie?5*Xe(0,R*q):0,He=e.w==="踢"&&q===1,ht=ie?1.7*q+6.3*_:3.6*q+(q>0?(He?12:4)*U:1.5*-E),It=-Re-(He?10*U:0)-.5*Number(ie),Gt=.58*ht+.45*I+.64*Re+.8*q+.6,Le=Ie(-4.2-.55*Ln,It-2.3);for(let it of[0,1]){let Et=it?q<0?St:mn:ct;$(1.8*q+I,-9-Ln,Gt,Le+1,it?3:4.5,Et),$(Gt,Le,ht,It-1,it?2.5:4,Et)}ae(ct,ht-2.2,It-4.6,ht+2,It-4.5,ht+2,It-2,ht+3.6,It-1.4,ht+3.6,It+.5,ht-2.1,It+.5),At(ht-1.5,It-4,3,3,Vn?V:"#473046"),At(ht-1,It-3.8,2.5,1,Ot),At(ht,It-4,1.5,.5,_t),At(ht-.5,It-1.5,3.5,1,Vn?yt:"#935945"),At(ht+1,It-1.5,1,.5,_t)}if(H(I,-Ln),["cat","wolf","lion"].includes(Qe))for(let q=0;q<20;q++){let _=.16*q,Re=-7-9*le(_),He=6*re(_)-11+q*l*.1;At(Re-1,He-1,3,3,ct),At(Re-.5,He-.5,2,2,q>14?nt:G)}if(Qe==="sail"){ve(-4,-5,-13,-5+l,5,ct),ve(-4,-5,-13,-5+l,3,"#76a3fc");for(let q of[-1,1])ve(-13,-5+l,-17,3*q-6+l,3,"#76a3fc")}if(sa||!ot||k||i===91||Vn)for(let q of[1,0])for(let _=0;_<=35;_++){let Re=_/35,He=-3-.5*_+(q?1:0),ht=le(1.45*s-5*Re+1.3*q)*Re,It=Re*((q?7:4)-(ie?5:0)-5*U)-16+ht*(ie?3.1:1.6)+3*q,Gt=(q?8:7)-Re*(q?5:3.5)-11*Xe(0,Re-.84);Gt<.65||(At(He,It,.5,Gt,ct),At(He,It+.5,.5,Xe(.5,Gt-1),q?da:Dn),At(He,It+.5,.5,.5,q?Dn:ga),Gt>3&&At(He,It+Gt-1.5,.5,1,q?Dn:da),_!==27&&_!==29||At(He,It+1,.5,Gt-2,_===27?Ot:_t))}if(b){for(let q=0;q<3;q++)$(-8+q,-14,2*q-15,-24-q,1.5,ct),$(-8+q,-14,2*q-15,-24-q,.5,jt),$(2*q-13,-21-q,2*q-15,-24-q,1.5,g);$(-4,-7,-11,-18,6,ct),$(-4,-7,-11,-18,4,Wn),$(-9,-16,-11,-18,4,jt)}const pt=sa&&za==="女";if(ot||Qe==="horn"||pt)for(let q of[-1,1]){if(pt&&q===1)continue;let _=7*q+ra,Re=pt?-11:ot===2?-16:-6,He=_+q*(pt?8:ot===3?6:3)+2*L-3*Number(ie)-3*U+E,ht=.5*(_+He)+1.7*le(s-1);for(let It of[0,1]){let Gt=It?mt:ct,Le=It?5.5:7;$(_,-25,ht,-17,Le,Gt),$(ht,-19,He,Re,Le,Gt),ae(Gt,He-3+.5*It,Re-3,He+3-.5*It,Re-3,He-1,Re+3-It,He-4,Re+1-It)}$(_,-24,ht,-17,2.7,G),$(ht,-18,He,Re,2,G),$(ht+1,-18,He+.5,Re-1,.5,nt),pt&&(C(-10,-26,1.6,Dn),$(-10,-26,-17,-25+l,1.5,Dn))}H(Ve(.5*ra),0);let Nt=ot||k?8.5:6;ae(ct,-6,-16,6,-16,5,-8,Nt,-4,0,-3,-Nt,-4,-5,-8),ae(St,-5,-15,5,-15,4,-8,Nt-1,-5,0,-4,1-Nt,-5,-4,-8);for(let q of[-1,1])ae(qe,.5*q,-14,4.5*q,-13,4*q,-8,(Nt-2)*q,-5,1.5*q,-5.5),$(q,-5,(Nt-1)*q,-5.6,.65,jt),$(2*q,-8,(Nt-4)*q,-5.5,.7,mn),Vn&&(ae(V,q,-15,5*q,-15,4*q,-10,q,-9),$(q,-10,4*q,-12,.8,yt));$(-4,-15,3,-8,2,rr),$(-3,-14,3,-8,1,Ot),$(4,-14,-3,-9,1.5,Rn),At(-5,-9.5,10,2.5,ct),At(-4.5,-9,9,1,Wn),At(-.5,-9.5,3,2.5,jt),At(0,-9,2,1.5,da),At(-4,-9,.5,1,_t),At(3.5,-9,.5,1,_t);let kn=-8-4*U+3*pe+2*E+y,Fn=-8-l-(i===90?4:0)-3*E+2*pe;function Ea(q,_,Re,He){let ht=dn(q,Re,.48)-1,It=dn(_,He,.45)+1;for(let Gt of[0,1]){let Le=Gt?3.5:5,it=Gt?qe:ct;$(q,_,ht,It+1,Le,it),$(ht,It-1,Re,He,Le,it)}if($(ht,It,Re,He,2,Vn?V:mn),$(dn(ht,Re,.6),dn(It,He,.6),Re,He,2.7,Ot),Vn||sa&&!N&&!F){let Gt=Vn?4:3.3;ae(ct,q-Gt,_-1,q,_-3,q+Gt,_-1,q+Gt-.5,_+2,q,_+3,q-Gt,_+2),ae(V,q-Gt+.5,_,q,_-2.5,q+Gt-1,_,q+Gt-1,_+1,q,_+2.5,q-Gt+.5,_+1),$(q-Gt+.5,_,q,_-1.6,1,yt),$(q-Gt+.5,_+1,q,_+2.4,.8,jt),At(q-1,_,1.5,1,qt)}At(Re-1.8,He-1,4,3.5,ct),At(Re-1.4,He-.5,3,2,Rn),At(Re-1,He-.5,2.5,1.5,yn)}b&&(kn=8-7*E-6*U,Fn=-11-3*E),k&&(Fn-=5*E,kn-=3*E),Ea(-5,-14,kn,Fn),ae(ct,-7,-17,6,-17,6,-14,1,-11,-5,-13),ae(Dn,-6,-16.5,5,-16.5,5,-14,1,-12,-5,-14),$(-6,-15,1,-13,1,ga),$(1,-13,5,-15,.8,da),C(1,-12,1.3,g),i===89&&(O(-9,-7,5,5,ct),O(-8,-6,3,3,"#b46d41"),O(-8,-6,3,1,qt)),a.save(),H(.54*ra+.6*L-.8*te,1.3*(U-E)-24+.66*le(s-.8)+J),e.immortal&&(j(0,-12,8,2,jt),j(0,-12,6,1,"#fff4a4"),Ae(0,-13,qt));const Ai=Nn(G,-.55),Pi=Nn(G,.23),i1=Nn(G,.56),r1=Nn(yn,.24);j(0,-1,10,9,ct),j(0,-1,9,8,mt),j(0,-2,9,7,G),ae(ct,-7,-3,8,-3,9,3,7,7,3,9,-2,8,-6,5),ae(Rn,-6,-3,7,-3,8.5,3,6.5,6.5,3,8.5,-2,7,-5,5),ae(yn,-5,-2,7,-2,8,3,6.5,6.5,3,8,-1,7,-5,5),ae(r1,-3,2,6,1,7,5,4,7,1,7,-2,6),(Qe==="elf"||Be)&&(ae(ct,-6,2,-14,-1,-11,4,-6,6),ae(yn,-6,3,-13,0,-10,4,-6,5),$(-7,4,-11,2,.8,Rn)),Be&&(ve(7,2,12,-1,3,ct),ve(7,2,12,-1,2,yn));for(let q of[-1,1]){let _=q<0?-2.8:4.4,Re=q<0?3.7:2.9,He=1.2+(ue||J>.75?.45:0);$(_-.6,He-1+(q<0?-.6:.25),_+Re,He-1+(q<0?.25:-.6),.7,mt),e.stun>0?($(_,2,_+2,4,1,ct),$(_,4,_+2,2,1,ct)):d?$(_,He+2,_+Re,He+2+.5*q,.85,ct):(At(_,He+.5,Re,3.5,"#fffbf5"),At(_+.75,He+.5,Re-.5,3.9,ct),At(_+1,He+1,Re-1.2,3,Nn(ea,-.5)),At(_+1,He+2.5,Re-1,1.5,Be?jt:ea),At(_+1.5,He+3.5,1.5,.5,Nn(ea,.56)),At(_+1.5,He+1,1,2,ct),At(_-.5,He,Re+1,1,ct),At(_+.5,He+1,1.1,1,qt),At(_+Re-.5,He+2.7,.5,.5,qt),!sa&&ot&&At(_+(q<0?-1:Re),He-.5,1,1,ct)),At(_+(q<0?-1:1),5.5,2.5,.5,Be?"#7dab29":"#ed9286")}At(2.5,6.4,1.6,ue?1.4:.5,ue?ct:"#b5655c"),ue&&At(2.5,7,1,.5,"#f68487"),Be&&(At(0,5,6,3,ct),At(0,4,1,3,qt),At(5,4,1,3,qt));let ad=i%5,id=!ot&&!Be;if(id||pt){for(let q=0;q<5;q++){let _=3*q-7,Re=-5-2*le(.85*q);ae(ct,_-3,Re+2,_-4,Re-3-q%2,_+1,Re-1,_+4,Re+2),ae(G,_-2,Re+2,_-3,Re-2-q%2,_+1,Re,_+3,Re+2)}$(-1,-8,-3+l,-12,1.4,ct),$(-3+l,-12,1+l,-11,1,ct)}for(let q=0;q<7;q++){let _=[0,6,1,5,2,4,3][q],Re=2.6*_-7.4,He=.84*Me(3-_)-8,ht=Re+((_<3?-1:1)*(id?2:1)+.4*L-Number(ie)-.85*U)-(_===3?1.35*(ad-1):0),It=(_===0||_===6?ot?6:3:_===3?2:_===2||_===4?-.25:.5)+.5*le(4*_+ad+.55*s),Gt=dn(Re,ht,.54),Le=dn(He,It,.6);ae(Ai,Re-2.7,He,Re+2.3,He-.5,Gt+2.4,Le,ht,It,Gt-2.4,Le),ae(G,Re-2.4,He,Re+2,He-.5,Gt+2,Le,ht,It-1,Gt-1.9,Le),ae(mt,Gt+.7,Le,Gt+2,Le-.6,ht,It-.5),$(Re-1.5,He+1.4,Gt-.9,Le,.7,Pi),(_!==3||ad%2)&&At(Gt-1,Le-1.6,1.5,.6,nt),_<3&&At(Gt-1,Le-2,.6,.6,i1)}if(id)for(let q=0;q<3;q++){let _=3*q-4;ae(ct,-8,_-2,-12+le(s+q),_+2,-7,_+4),ae(mt,-8,_-1,-11+le(s+q),_+2,-7,_+3)}if((Qe==="armor"||sa&&Vn)&&(ae(ct,-10,-6,-2,-11,8,-8,10,-4,2,-5,-7,-3,-8,4,-11,1),ae(V,-9,-6,-2,-10,7,-7,9,-5,1,-6,-7,-4,-9,2),$(-9,-5,-2,-9,1,yt),$(-7,-4,1,-6,.8,jt),C(-6,-5,1.4,g)),(Qe==="scarf"||sa)&&(C(-7,3,1,g),At(-7,4,.5,1.5,jt)),["cat","wolf","lion","horn"].includes(Qe))for(let q of[-1,1]){let _=7*q,Re=Qe==="cat"&&q<0&&le(1.4*s)>.75?2:0;if(Qe==="horn")ve(_,-6,_+4*q,-11,4,ct),ve(_,-6,_+4*q,-11,2,qt),O(_+4*q-1,-14,2,3,jt);else if(Qe==="lion")j(_,-7,4,4,ct),j(_,-7,3,3,G),j(_,-7,2,2,Rn);else for(let He=0;He<=7;He++){let ht=7-He,It=_+Ve(q*He*.32);O(It-Ve(ht/2),-6-He+Re,ht+1,1,ct),ht>1&&O(It-Ve(ht/2)+1,-6-He+Re,ht-1,1,He<4?"#db8493":G),He===6&&O(It,-13+Re,1,1,qt)}}if(Qe==="king"||Qe==="crown"||Qe==="crystal"||Qe==="fire"||Qe==="leaf"){let q=Qe==="crystal"?"#83eaff":jt;O(-6,-8,13,3,ct),O(-5,-7,11,2,q);for(let _ of[-1,0,1])j(5*_,-9,1,_?2:3,q),O(5*_,-9,1,2,_?qe:"#ff4747");Ae(-2,-7,qt)}if(["beard","king","lion"].includes(Qe)&&i!==47&&(j(1,8,6,3,mt),O(-3,6,10,3,G),O(1,7,4,1,mt),O(0,10,4,2,G)),["sail","witch","cap","pirate","chef","bonnet","veil"].includes(Qe)){let q=Qe==="chef"?qt:qe;j(-1,-8,10,4,ct),j(-1,-8,9,3,q),O(-10,-7,19,1,jt),O(-7,-6,17,1,ct),Qe!=="witch"&&Qe!=="pirate"||(O(-13,-6,26,2,St),ve(-1,-9,-5,-15,5,qe)),Qe==="sail"&&(O(-7,-10,10,1,qt),j(-9,-7,3,3,qt))}if(Qe==="band"&&O(-8,-4,17,2,"#c1323d"),Qe==="glass")for(let q of[-5,2])j(q,-6,3,3,ct),j(q,-6,2,2,jt),j(q,-6,1,1,"#483253"),O(q,-7,2,1,qt);if(Qe!=="mask"&&Qe!=="skull"||(O(-5,4,13,4,Qe==="mask"?St:qt),O(2,4,2,4,jt)),["cat","elf","flower","star","ribbon","moon","bonnet","feather","sail"].includes(Qe)){let q=Qe==="cat"||Qe==="ribbon"?"#e33764":Qe==="bonnet"?"#8c56bd":qt;for(let _ of[-1,1])j(2*_-7,-5,2,2,q),O(-7,2*_-5,2,3,q);Qe!=="feather"&&Qe!=="star"||ve(-7,-5,-13,-10-l,2,qt),Ae(-7,-5,jt),O(-7,-5,1,1,g),O(-9,-2,1,3,jt),O(-9,1,1,2,g)}if(i===196&&e.phase===2&&(ve(1,-6,4,-16,3,qt),Ae(4,-15,"#ff8ee0")),i===219){O(3,-4,5,11,G);for(let q=-3;q<4;q++)O(3*q-1,-10+Me(q),3,3,qt);ve(-7,-3,-3,0,1,"#873a86"),ve(-7,0,-3,-3,1,"#873a86")}if(i===220){O(-4,-3,4,3,"#952433"),O(-10,4,3,6,qt),O(-10,5,3,2,"#e43a3a");for(let q=0;q<6;q++)O(3*q-8,10+q%2*3,3,3,"#191e30")}if(i===221){for(let q of[-1,1])j(2*q-9,-7,2,3,"#c88eff"),O(-9,9,3,7,"#9ceddd");Ae(-9,-7,qt)}if(i===222&&(O(-8,0,18,6,"#181532"),(ue||E)&&Ae(6,3,"#40ebff")),i===223)for(let q=0;q<3;q++)O(11+3*q,-2-l,1,6,qt);if(i===224){for(let q=0;q<4;q++)j(-9-q+l,4+4*q,3,2,G);Ae(-8,-5,"#ffce83"),O(-7,9,11,2,"#a62851")}if(i===225||i===226){let q=i===226?"#29488d":"#3d2733";O(-11,-8,20,3,ct),O(-9,-13,15,6,q),O(-9,-9,15,1,jt),i===225?(O(0,-14,4,7,jt),j(-6,-8,3,2,"#e43154"),Ae(-6,-8,qt)):(ve(-9,-9,-13,-14,2,g),Ae(3,-10,qt))}if(i===227&&(O(-10,9,8,6,ct),j(-6,12,2,2,"#9cefff"),Ae(-6,12,qt)),i===228){ve(-8,-6,8,-5,2,ct);for(let q=0;q<2;q++)ve(-6,-4,-14,5*q-12,2,"#30e6cf");e.burning>oe&&(O(-7,-2,16,9,"#adbcc8"),ve(-4,1,5,4,2,"#15304d"),O(2,2,7,1,"#62ffde"))}if(i===229&&(O(-4,-3,6,11,G),ve(-7,-4,-3,7,3,mt),O(6,4,2,1,"#f21949"),ue&&Ae(7,4,"#fe3c65")),i===196){for(let q=-3;q<4;q++)O(3*q-1,-10+Me(q),3,3,qt);O(-5,-5,4,10,G),Ae(6,-3,"#ffc1f0")}if(i===197){for(let q=0;q<8;q++)O(-10+q,-9-q,19-2*q,2,q===1?jt:qe);O(-14,-7,28,2,jt),Ae(6,-9,"#ff413d")}if(sa&&za){if(b){ae(ct,-11,2,-12,-7,-5,-12,3,-12,9,-6,3,-7,-4,-6,-9,4),ae("#19614d",-10,1,-11,-7,-5,-11,3,-11,8,-7,0,-8,-6,-6);for(let q=0;q<3;q++){let _=-8-2*q,Re=-5-3*q;ae(q%2?g:"#c9ffcd",_+1,Re+1,_-4,Re-1,_-5,Re-5,_-1,Re-3)}$(-8,-4,-15,-14,1,_t),C(-8,-4,1.5,g)}else if(e.w==="书")ae(ct,-11,-5,-8,-10,-10,-16,-3,-14,5,-9,9,-6,13,-5,8,-3,-14,-3),ae("#514184",-10,-5,-7,-10,-9,-15,-3,-13,7,-6),$(-9,-6,7,-6,1.5,Ot),$(-13,-4,12,-4,1,_t),C(-5,-6,2,g),At(-11,-5,.6,6,jt),C(-11,1,1,g);else if(w){$(-10,-3,6,-7,3,Wn);for(let q of[-1,1]){let _=4*q-1,Re=-6-q;j(_,Re,3,3,ct),j(_,Re,2,2,jt),At(_-1.5,Re-1.5,3.5,3.5,"#448895"),At(_-1,Re-1,2,1,qt),At(_+.5,Re+1,1,.5,g)}}else if(e.w==="刃"){ae("#160f2e",-6,4,3,5,9,4,8,7,3,9,-4,7),$(-4,5,3,7,1,Dn),$(3,7,8,5,.8,ga),$(-11,-4,6,-6,2.5,Dn),C(-8,-4,1.5,g);for(let q of[-1,1])$(-8,-4,-17,3*q-2+l,1.2,ga)}else if(e.w==="琴"||e.w==="杖"){let q=e.w==="琴"?"#197951":"#5386bd";ae(ct,-11,-4,-10,-8,-5,-12,5,-10,9,-7,4,-5,-8,-3),ae(q,-10,-5,-9,-8,-4,-11,4,-9,8,-7,-4,-5),$(-9,-4,7,-7,1,_t);for(let _=0;_<3;_++)ae(_===1?g:qt,-8,-4,-13,-5-2*_,2*_-14,-10-2*_,-9,-8);if(C(-8,-4,1.5,g),e.w==="杖")for(let _=0;_<3;_++)C(3*_,-5-2*(_===1),1,_===1?g:yt)}else if(e.w==="枪"){for(let q=0;q<3;q++){let _=-6-2*q;ae(q%2?jt:_t,_,-6,_-3,-11,_-2,3*q-16,_+1,2*q-12)}C(-6,-6,2,g)}else if(e.w==="拳"||e.w==="斧"){$(-10,-4,8,-5,2.5,"#b42c3d"),$(-10,-5,8,-6,.8,jt);for(let q of[-1,1])$(-9,-4,-16,3*q-6+l,1.5,"#cf2843");if(e.w==="斧")for(let q of[-1,1])ae(ct,5*q,-7,12*q,-10,13*q,-15,8*q,-12,5*q,-11),ae(_t,6*q,-8,11*q,-10,12*q,-14,9*q,-11,6*q,-10)}else if(e.w==="伞"){for(let q=0;q<5;q++){let _=2*re(1.26*q)-8,Re=2*le(1.26*q)-6;j(_,Re,2,2,q%2?"#ee98ba":"#ffe9ee")}C(-8,-6,1.4,g),At(-9,-4,.6,6,jt),At(-10,1,2,4,"#ed77a6")}}if(e.phase===2&&Ge(e))for(let q of[-1,1])if(i===64||i===70||i===72)ae(ct,q,-6,11*q,-14,9*q,-4),$(q,-6,10*q,-12,1.1,i===72?g:jt),C(0,-6,1.6,g);else if(i===65||i===67||i===73){let _=i===67?qt:V;ae(ct,0,-3,14*q,-11,10*q,5,5*q,7),ae(_,q,-3,12*q,-9,9*q,4,6*q,6),$(3*q,0,11*q,-4,2,ct),$(4*q,.5,9*q,-2,1,g),C(0,-5,2,g)}else for(let _=0;_<3;_++)$((7-_)*q,1+_,(9-_)*q,3+_,1,g);if(i>=246)if(i<=251){ae(ct,-10,-6,-7,-12,4,-11,10,-4,7,1,0,-2,-8,3),ae(St,-9,-6,-6,-11,4,-10,9,-4,7,-1,1,-4,-8,1);for(let q of[-1,1])ae(ct,3*q,-7,12*q,-14,10*q,-6,6*q,-3),ae(qe,5*q,-7,11*q,-12,9*q,-6,6*q,-4),$(6*q,-5,10*q,-10,.8,g);if(i!==250){At(-7,0,15,6,ct);for(let q of[-1,1])$(1+2*q,2.75,1+6*q,1.5,1.35,g)}C(1,-6,2,g)}else if(i===256||i===257){ae(ct,-8,4,0,5,9,4,6,12,1,15,-5,11),ae(G,-7,5,1,6,8,5,5,11,1,14,-4,11);for(let q of[-4,0,4])$(q,6,q+1,11-.4*Me(q),1,nt),At(q,9,2,1,jt);At(-9,-6,18,2,Ot),C(1,-5,2,_t)}else if(i===258||i===259){At(-7,-3,15,11,"#becbd1"),At(-4,6,9,4,"#c7beb2");for(let q of[-4,5])At(q-2,-1,5,5,ct),At(q,0,1.5,2,g);for(let q=0;q<4;q++)At(2*q-3,7,.7,3,ct);At(-8,-5,17,2,mn),C(0,-4,1.5,g)}else if(i>=260){for(let q of[-1,1])for(let _=0;_<3;_++)ae(_===1?mn:qe,7*q,2*_-3,q*(16-_),4*_-9,9*q,3*_+1);C(1,-3,2,g)}else if(i<254)for(let q of[-1,1])$(7*q,-4,13*q,-10,1,jt),$(9*q,-6,15*q,-6,1.5,g);else for(let q of[-1,1])ae(_t,3*q,6,6*q,6,6*q,2);if(i===43&&!za){j(0,0,10,10,ct),j(0,-1,9,9,"#323b6b"),j(0,2,9,6,jt),j(0,3,9,6,ct),j(0,3,8,5,"#10142d"),Ae(1,-6,jt);for(let q of[-1,1]){let _=1+4*q;ve(_,2,_-q,d?2:3,1,"#55ddff"),d||O(_,2,1,1,qt)}O(-6,7,14,2,"#d62242"),O(-4,7,7,1,"#ff5961")}if(a.restore(),!ie&&!ue&&!E){if(i===90||i===11){let q=-14-Ve(11*n%14);O(-13,q-4,1,5,g),O(-13,q-4,3,1,g),O(-15,q,3,2,g)}if(i===92)for(let q of[-1,1])for(let _=0;_<5;_++){let Re=Ve((8*n+_)%8);O(8+3*q+le(Re),-16-Re,1,1,"#fffadebd")}i===89&&le(s)>.34&&Ae(-12,-16-l,jt),i===43&&le(s)>.3&&Ae(12,-19-3*l,qt),i===91&&Ae(20,-6+l,jt),i===93&&Ae(-14+l,-19-l,g)}let Ps=(e.w==="琴"||b?12:e.w==="锅"?7:9)+En,Ji=-9-l-ia-3*U-1.5*pe+2*te;Ji-=b||e.w==="琴"?4:1.2;let $d=(1-E)*(1-U)*(ie?0:1);if(w&&(Ji+=le(.74*s)*$d*1.6),e.w==="盾"&&(Ps+=2*E,Ji-=2*E),e.w==="琴"){let q=Ps-3;ve(q-5,Ji+3,q+3,Ji+3*le(3*s),2,yn)}if(b&&(Ji+=1.3*$d),Ce&&(Ji+=7*E-4*U),X&&(Ji-=4*E),T&&(Ji=.65*l-10),Ea(4,-13,Ps,Ji),k&&E>.2)for(let q=0;q<5;q++)Ae(11+7*re(1.26*q+6*n),5*le(1.26*q+6*n)-26,q%2?g:qt);return(function(q,_,Re){a.save(),H(_,Re);let He=.32+.16*le(s-.8)+.35*pe+1.46*U-1.51*E+1.05*te;Ce&&(He=.4+2.04*E+.32*U+.74*M-.63*te),X&&(He-=.45*E);const ht=(Le,it,Et,Tt,vn,Mt)=>{ve(Le,it,Et,Tt,vn+2,ct),ve(Le,it,Et,Tt,vn,Mt)},It=(Le,it,Et,Tt)=>ht(0,0,le(it)*Le,-re(it)*Le,Et,Tt);He+={剑:.15*M,刀:.93*U-.7*E,刃:-.81*te-.26*U,斧:1.18*te-.62*E,锤:.37*M-.38*te}[q]||0;let Gt={鞭:.6*M-.44,盾:-.41*E+.31*U,伞:.64*E-.53*U,琴:.15*E-.29*M,书:-.68*E+.44*U,扇:1.35*U-.77*E,锅:-1*E+.58*U,拳:-.82*M,爪:-1.16*E+.73*U,环:3*U,球:.39*E,瓶:-.74*E+1.56*U,链:1.4*-E+2*te,杖:-.45*E,炮:-.18*M,弓:.19*te};if(a.rotate(Gt[q]||0),i===64&&Ge(e)&&e.phase===2){a.rotate(He-.25),ae(g,-3,-3,-4,-19,0,-27,4,-19,3,-3),ae("#120d24",-2,-3,-3,-18,0,-25,3,-18,2,-3),$(0,-8,0,-20,.7,g);for(let Le of[-1,1])$(0,-4,6*Le,-8,2.5,Ot),$(0,-4,7*Le,-9,1,_t);C(0,-4,2,g)}else if(q==="链"){let Le=9+11*U,it=Le*re(1.19*(1-U)),Et=Le*le(1.19*(1-U));for(let Tt=0;Tt<=8;Tt++){let vn=it*Tt/8,Mt=Et*Tt/8+3*le(.39*Tt);j(vn,Mt,1,1,Tt%2?qt:ct)}j(it,Et,5,5,ct),j(it,Et,4,4,"#566595"),Ae(it-1,Et-2,g);for(let Tt=0;Tt<6;Tt++)ve(it+4*re(1.047*Tt),Et+4*le(1.047*Tt),it+7*re(1.047*Tt),Et+7*le(1.047*Tt),1,qt)}else if(q==="瓶"){if(O(-2,-9,4,7,ct),j(0,-2,5,5,ct),j(0,-2,4,4,g),O(-3,-5,1,4,qt),O(-3,-10,6,2,jt),U>.4)for(let Le=0;Le<4;Le++)Ae(2*Le-3,-6-3*Le,g)}else if(q==="鞭")for(let Le=0;Le<23;Le++){let it=Le/22,Et=19*it,Tt=le(8*it+s+5*U)*(7-4*U)+10*it*(1-U);O(Et,Tt,2,2,Le%4?jt:qt)}else if(q==="环"){for(let Le=0;Le<40;Le++)O(7*re(.157*Le),7*le(.157*Le),2,2,Le%8?g:qt);Ae(5,-5,jt)}else if("剑刀刃枪斧锤".includes(q)){let Le="枪斧锤".includes(q),it=q==="枪",Et=Le?it?22:15:q==="刃"?12:17;if((it||T)&&(He=.72+.85*U+.5*E+.25*te),!T&&f>-.11&&f<.37){for(let wn=8;wn>0;wn--){let Zn=He+(Ce?1:-1)*wn*.135;a.globalAlpha=(1-wn/10)*M*.8,ve(8*le(Zn),-8*re(Zn),Et*le(Zn),-Et*re(Zn),2,wn>2?g:qt)}a.globalAlpha=1}let Tt=le(He),vn=-re(He),Mt=Et*Tt,rn=Et*vn;if(It(Et,He,Le?2:3,Le?"#b1602c":"#509bec"),ve(0,-1,Mt,rn,1,Le?jt:qt),It(-5,He,1,jt),Le)if(it){ae(ct,Mt+4*Tt,rn+4*vn,Mt-3*vn-2*Tt,rn+3*Tt-2*vn,Mt-6*Tt,rn-6*vn,Mt+3*vn-2*Tt,rn-3*Tt-2*vn),ae(yt,Mt+3*Tt,rn+3*vn,Mt-2*vn-2*Tt,rn+2*Tt-2*vn,Mt-5*Tt,rn-5*vn,Mt+2*vn-2*Tt,rn-2*Tt-2*vn),$(Mt-4*Tt,rn-4*vn,Mt+3*Tt,rn+3*vn,.9,qt),C(Mt-5*Tt,rn-5*vn,1.4,g);for(let wn of[-1,1])$(Mt-5*Tt,rn-5*vn,Mt-10*Tt-4,rn-10*vn+l+2*wn,1.5,wn<0?"#d94356":jt)}else if(q==="斧"){for(let wn of[-1,1]){let Zn=function(or,Vi){let al=[];for(let[Fd,Gd]of[[-1,-2],[-4+Vi,7-Vi],[-2,9-Vi],[2,9-Vi],[6-Vi,7-Vi],[2,2]])al.push(Mt+Tt*Fd-vn*Gd*wn,rn+vn*Fd+Tt*Gd*wn);ae(or,...al)};Zn(ct,0),Zn(yt,1),Zn(V,2),Zn(St,3)}C(Mt,rn,2,g)}else{let wn=q==="锤"?4:3;O(Mt-6,rn-wn,13,2*wn+1,ct),O(Mt-5,rn-wn+1,11,2*wn-1,"#707c9c"),O(Mt-4,rn-wn+1,9,1,qt),O(Mt-1,rn-wn+1,3,2*wn-1,jt),Ae(Mt,rn,g)}else{let wn=function(Zn,...or){ae(Zn,...or.map((Vi,al)=>al%2?vn*or[al-1]+Tt*Vi:Tt*Vi-vn*or[al+1]))};wn(ct,2,-2.6,Et-3,-2,Et+2,0,Et-3,2,2,2.6),wn(qt,3,-1.9,Et-3,-1.4,Et+1,0,Et-3,1.4,3,1.9),wn(g,3,-1.3,Et-3,-.8,Et,0,Et-3,1,3,1.5),wn(Nn(g,-.5),3,0,Et,0,Et-3,1,3,1.5);for(let Zn of[-1,1])wn(ct,1,0,2,5*Zn,5,6*Zn,3,0),wn(jt,1.5,0,2.5,4.5*Zn,4,5*Zn,3,0);C(2*Tt,2*vn,1.3,g),C(5*-Tt,5*-vn,.9,g)}q==="刃"&&ht(-15,3,10*Tt-15,3+9*vn,2,g)}else if(q==="杖"||q==="伞"||q==="瓶"){let Le=.26+1.05*U-.43*E+.17*pe+.13*y,it=16*le(Le),Et=-16*re(Le);if(It(17,Le,1,jt),It(-6,Le,1,jt),j(it,Et,4,4,ct),j(it,Et,3,3,jt),j(it,Et,2,2,g),Ae(it,Et,qt),q==="杖")for(let Tt=0;Tt<5;Tt++){let vn=1.256*Tt+.5*s;C(it+5*re(vn),Et+5*le(vn),.65,Tt%2?g:qt)}if(q==="伞"){let Tt=Et-5;ae(ct,it-13,Et+1,it-8,Tt,it,Tt-2,it+8,Tt,it+13,Et+1);for(let vn=-3;vn<3;vn++)ae(vn%2?"#815690":"#bd6b9e",it,Tt-1,it+4*vn,Et,it+4*(vn+1),Et);$(it-12,Et,it+12,Et,1,_t),C(it,Tt-1,1.2,g);for(let vn of[-1,1]){let Mt=it+10*vn;$(Mt,Et,Mt+l,Et+5,.6,jt),C(Mt+l,Et+5,.7,g)}}i===89&&(Ae(it-4,Et,jt),Ae(it+4,Et,jt),Ae(it,Et-4,jt))}else if(q==="炮"){let Le=-Ve(5*M-2*E);M>.3&&(Ae(18,Le,jt),ve(15,Le,20,Le-2,2,qt)),ht(0,0,12,Le,5,"#b36e39"),ve(0,-1,12,Le-1,1,jt),O(10,Le-4,4,9,ct),O(11,Le-3,2,7,jt),O(2,2,3,3,"#7f4b27"),Ae(4,0,jt),$(1,-3,12,Le-3,1.5,V),$(1,2,11,Le+2,1.5,St);for(let it of[2,6,9])At(it,Le*it/12-3,1,6,it===6?jt:Ot);At(5,-5,4,2,V),At(6,-5,2,1,g),C(3,0,1.4,g),At(11,Le-2.5,2,5,Wn),At(12,Le-1.5,1.5,3,g),ue&&Ae(16,Le,"#ff9f2e")}else if(q==="琴"||q==="弓"){for(let Le of[-1,1])ht(5,0,1,10*Le,1,jt),ht(1,10*Le,-2,11*Le,1,jt);if(q==="弓"){for(let Le of[-1,1])$(4,0,0,9*Le,.9,g),C(2,8*Le,1,g),$(1,10*Le,4,13*Le,1,jt);for(let Le of[-1,1])ve(-2,11*Le,-2-6*E,0,1,qt);f<0||f>1?ve(-4-6*E,0,8,0,1,g):M>.25&&ve(7,0,18,0,1,qt)}else{for(let Le of[-1,1])$(-3,-9,4*Le,-11,2,jt),$(4*Le,-11,6*Le,-6,1.5,_t),$(6*Le,-6,4*Le,7,2,jt),C(5*Le,-10,1.2,g);for(let Le=-2;Le<=2;Le++)$(1.5*Le,-9,1.2*Le+le(3*s+Le)*E,7,.5,qt);$(-5,7,5,7,3,Ot),C(0,6,2,g)}}else if(q==="锅")j(-3,0,8,6,ct),j(-3,0,7,5,"#43445e"),O(-12,-4,19,2,ct),O(-10,-4,15,1,qt),O(-7,-1,2,3,"#7a8295"),Ae(1,1,jt),O(-4,-9,4,2,jt);else if(q==="盾"){for(let[Le,it]of[ct,jt,"#344463",qe].entries()){let Et=.75*Le;ae(it,-6+Et,-7+Et,1,-10+Et,8-Et,-7+Et,7-Et,5-Et,1,10-Et,-5+Et,5-Et)}ae(V,-4,-6,1,-8,1,7,-3,4),$(1,-7,1,7,.8,_t),$(-5,-3,7,-3,1,jt),C(1,-2,2.5,g);for(let Le of[-1,1])At(1+4*Le,-6,1,1,qt),At(1+3*Le,3,1,1,jt)}else if(q==="书"){let Le=1.3*le(s);for(let it of[-1,1])ae(ct,-it,-7,9*it,-10+Le,9*it,3+Le,-it,6),ae(jt,0,-6,8*it,-9+Le,8*it,2+Le,0,5),ae(qe,0,-5,7*it,-7+Le,7*it,1+Le,0,4),$(0,-6,7.5*it,-8+Le,1,qt),C(4*it,-2+Le,1.5,g);At(-.5,-6,1,10,_t),Ae(0,-10+l,g)}else if(q==="扇"){if(O(-4,-7,12,13,ct),O(-3,-6,10,11,jt),O(-2,-5,8,9,qe),q==="书"&&(O(-2,-6,8,2,qt),O(-2,3,8,1,qt)),q==="扇")for(let Le=-3;Le<=3;Le++)ve(0,2,3*Le,-7+Me(Le),2,Le%2?nt:qt);Ae(2,-1,g)}else if(q==="拳"){let Le=3+5*M;$(-1,-1,Le,-3,6,ct),$(-1,-1,Le,-3,4,"#b73a44"),At(Le-2,-7,6,8,ct),At(Le-1,-6,4,6,Wn);for(let it=0;it<3;it++)At(Le,2*it-6,3,1.5,jt),At(Le+1,2*it-6,2,.5,_t);C(Le-2,-2,1.4,g),ue&&Ae(Le+5,-3,g)}else{let Le=q==="环"||q==="球";if(j(2,-3,5,5,ct),j(2,-3,4,4,Le?g:jt),j(2,-3,3,3,St),Ae(2,-3,g),q==="拳"&&ue&&(ve(4,-3,13,-4,2,qt),Ae(14,-4,g)),q==="鞭")for(let it=0;it<14;it++){let Et=3+it,Tt=3*le(s+.5*it)-2-5*U;O(Et,Tt,2,2,jt)}if(q==="爪")for(let it=0;it<3;it++)ve(4,2*it-5,8+5*U,2*it-8,1,qt)}At(-2,-2,4,4,ct),At(-1.5,-1.5,3,3,Vn?V:Rn),At(-1.5,-1.5,3,1.5,Vn?yt:yn),At(-1,0,2,.5,jt),a.restore()})(e.w,Ps,Ji),pi}const Ad=new WeakMap;function Mr(e,n,o,a,i=e.face,c=Jt,s=!1,l=A){if(e.echo||e.echoLook!=null||e.id===43&&"剑刀杖弓盾刃斧锤".includes(e.w))return $l.draw(e,n,o,a,i,c,s,l);let d;if(l!==A||s||e.wind||e.moving||e.slash||e.hit||e.parryBlink||e.evadeBlink||e.joined13>oe)d=Cd(e,c,s);else{let f=[Math.floor(12*c),e.phase,e.w,e.el,e.ostrich,e.stun>0,za].join(),m=Ad.get(e);if(m&&m.key===f)d=m.buf;else{d=(m==null?void 0:m.buf)||document.createElement("canvas"),m||(d.width=144,d.height=112);let b=d.getContext("2d");b.clearRect(0,0,144,112),b.drawImage(Cd(e,c,s),0,0),Ad.set(e,{key:f,buf:d})}}l.save(),l.imageSmoothingEnabled=!1,l.translate(Ve(n),Ve(o)),l.scale(i*a,l===A?a*_n:a),l.drawImage(d,-26,-49,72,56),l.restore()}const Ol=`格兰托亚|微风与风车之里·橡木镇|0|溪|风车 民居 麦田 水井|95 106 105 104|母河渡口 风车之里 新手村
格兰托亚|圣辉王都·阿瓦隆|1|汇|圣堂 塔楼 喷泉 民居|19 18 15 16 17|双河平原 王都 圣殿
黄金海湾|千帆之都·波尔托斯|1|港|灯塔 帆船 货栈 商铺|29 30 33 32 28|东岸总督府 星坠港
永歌森林|翡翠王庭·伊尔凡诺|2|溪|古树 树屋 花园 精灵塔|41 42 46 40 45|世界古树 翡翠树海
万兽王庭|镜湖王庭·奥格瑞姆|3|湖|王帐 帐篷 兽骨 营火|47 48 49 51 52|风鸣王帐 风蚀峡
赤铁王国|地底熔炉王城·卡拉赞|4|熔|熔炉 铁砧 齿轮 矿洞|38 36 34 55 33|炉心
苍穹龙庭|万米浮空神都·龙眠苍穹城|8|空|龙塔 神殿 水晶 喷泉|59 60 61 62 63|云端圣环
瓦尔哈拉|黑曜铁城·杜兰达尔|6|城|要塞 城墙 熔炉 塔楼|23 24 25 26 27|黑石帝都
遗迹|一层·微风与白垩遗迹|0|泉|断柱 花园 石碑 断柱|104 95 105 106|清风谷 白垩遗迹
遗迹|二层·叹息荧光毒沼|9|沼|毒菇 枯树 发光菇 石碑|107 96 108 109|毒沼
遗迹|三层·千机黑铁回廊|6|廊|齿轮 熔炉 铜塔 齿轮|110 97 111 112 35|黑铁回廊
遗迹|四层·永夜绯红古堡|6|城|魔堡 枯树 石碑 城墙|113 98 114 115 66|绯红古堡
遗迹|五层·地心红莲裂谷|4|熔|熔炉 水晶 火山 兽骨|116 99 117 118|红莲裂谷
遗迹|六层·极光永冬冰原|5|峡|冰塔 冰晶 断柱 石碑|119 100 120 121|冰原
遗迹|七层·梦幻千蕈星海|7|泉|发光菇 树屋 发光菇 水晶|122 101 123 124 41|千蕈星海
遗迹|八层·失落黄金神代都|10|城|神殿 铜塔 喷泉 断柱|125 102 126 127 9|神代都
遗迹|九层·无垠星坠虚空|11|空|星门 水晶 断柱 石碑|128 103 129 130 10|星坠虚空
遗迹|十层·诸神倒影之塔|7|环|星门 神殿 晶塔 喷泉||倒影之塔
遗迹|迷宫都市·阿克夏|10|环|星门 商铺 塔楼 铁砧|95 106 105 104|世界之脐 云端试炼场 百族喧嚣环
格兰托亚|白鸥深水港·温德米尔|1|湾|灯塔 货栈 帆船 民居|183 106 134 148|白鸥港
格兰托亚|晨曦前哨·海姆达尔要塞城|5|关|要塞 营火 塔楼 城墙|135 180 181 139|海姆达尔
格兰托亚|水镜湖都·琉森|1|湖|圣堂 喷泉 花园 民居|21 20 137 140|女神之镜
格兰托亚|赤铜堡·巴尔德|3|矿|要塞 矿洞 铁砧 熔炉|184 185 154 173|赤铜堡
瓦尔哈拉|铁血壁垒·斯卡雷特|6|关|要塞 塔楼 营火 城墙|23 182 25 24|
瓦尔哈拉|霜狼军镇·芬里尔|5|城|要塞 营火 帐篷 民居|162 177 119 182|凛冬雪原
瓦尔哈拉|苍穹之巢·龙脊城|8|峡|龙塔 要塞 兽骨 塔楼|118 192 24 156|巨龙山脉
瓦尔哈拉|黑铁熔炉·奥格瑞玛|4|矿|熔炉 齿轮 铁砧 矿洞|26 173 110 185|黒铁熔炉
瓦尔哈拉|怒涛要塞港·克拉肯|6|港|要塞 帆船 灯塔 塔楼|182 29 183 143|克ラー肯
黄金海湾|开拓与狂野之港·新奥尔良|1|湾|货栈 灯塔 帆船 商铺|28 29 30 183|自由港
黄金海湾|星珠群岛·蒙特卡洛|1|岛|圣堂 商铺 帆船 喷泉|29 33 31 148|
黄金海湾|巨鲸船坞·诺亚|1|岛|帆船 货栈 齿轮 帆船|129 183 167 148|浮城
黄金海湾|翡翠湾·香波地|2|港|树屋 古树 货栈 帆船|107 150 124 165|翡翠湾
黄金海湾|沙金绿洲·卡萨布兰卡|3|泉|商铺 帐篷 营火 货栈|152 153 172 134|沙金绿洲
赤铁王国|铁炉山口·摩瑞亚|3|关|要塞 矿洞 货栈 铁砧|34 185 184 36|
赤铁王国|星辉晶洞·米斯里尔|7|矿|晶塔 水晶 矿洞 水晶|155 154 170 148|
赤铁王国|黑曜深渊堡·安卡赫特|11|关|要塞 城墙 铜塔 矿洞|36 195 184 113|
赤铁王国|麦香云顶·丹莫罗|5|泉|风车 民居 麦田 营火|37 185 119 162|
赤铁王国|巨锤高地·格瑞姆巴托|3|峡|铁砧 兽骨 营火 齿轮|97 154 173 38|
永歌森林|月影星谷·达纳苏斯|7|溪|精灵塔 树屋 发光菇 古树|41 187 45 123|
永歌森林|迷雾花廊·洛丝萝林|2|沼|树屋 花园 古树 石碑|150 151 171 124|
永歌森林|万灵花谷·仙境乡|2|泉|古树 花园 树屋 花园|44 165 123 105|
永歌森林|风吟高塔·林顿|2|峡|精灵塔 树屋 帆船 花园|42 186 156 157|
永歌森林|星辰古殿·艾萨拉|7|环|神殿 断柱 晶塔 古树|45 46 186 122|
万兽王庭|霜月狼堡·凛冬崖|5|关|要塞 王帐 兽骨 营火|48 177 162 189|
万兽王庭|奔雷驿站·塔纳利斯|3|野|王帐 商铺 货栈 营火|153 152 94 188|
万兽王庭|千针石林·雷霆崖|3|峡|龙塔 石碑 帐篷 兽骨|51 190 174 156|
万兽王庭|红叶温泉乡·莫高雷|12|泉|王帐 花园 营火 帐篷|50 145 165 151|
万兽王庭|龙骨荒野·巨牙城|3|野|兽骨 兽骨 营火 王帐|49 191 169 147|
苍穹龙庭|云海阶梯·天际集市|8|空|商铺 龙塔 帆船 货栈|192 193 156 118|
苍穹龙庭|翡翠摇篮·伊瑟拉谷|2|湖|古树 龙塔 花园 精灵塔|62 157 165 144|
苍穹龙庭|赤金龙巢·奥杜尔|4|熔|龙塔 火山 熔炉 兽骨|61 193 99 116|
苍穹龙庭|星辰书库·奥核之眼|7|空|星门 晶塔 神殿 水晶|63 167 128 130|
苍穹龙庭|寂静龙骨圣山·迦拉克隆|8|峡|兽骨 石碑 断柱 冰晶|60 192 157 174|
极北与深渊|抗魔前线·埃癸斯圣盾壁垒|5|关|要塞 城墙 营火 塔楼|143 182 194 195|圣盾壁垒
极北与深渊|极北·叹息碎冰海峡|5|岛|灯塔 冰晶 帆船 冰晶|100 162 163 120|碎冰海峡
极北与深渊|极北·永冻深渊裂谷|11|峡|魔堡 冰晶 枯树 水晶|64 128 166 179|永冻深渊
极北与深渊|黯灭魔城·潘德莫尼姆|11|城|魔堡 铜塔 兽骨 星门|64 65 67 71 72|魔王城
极北与深渊|深渊·叹息枯骨林|6|野|兽骨 枯树 石碑 枯树|67 113 115 195|枯骨林
极北与深渊|深渊·冥河酸蚀水系|9|汇|毒菇 枯树 矿洞 石碑|68 108 109 107|冥河
极北与深渊|深渊·地底暗脉通道网|11|廊|矿洞 水晶 齿轮 断柱|71 73 158 159|暗脉
边境诸国|艾尔米娜·迷雾群峰|8|矿|断柱 矿洞 水晶 石碑|155 157 174 154|迷雾群峰
边境诸国|圣劳伦斯神权公国|10|城|圣堂 喷泉 塔楼 民居|137 21 180 135|圣劳伦斯
边境诸国|洛林玫瑰侯国|12|溪|要塞 花园 风车 民居|139 135 134 146|洛林
边境诸国|莫尔顿黑金自治领|4|矿|矿洞 熔炉 齿轮 货栈|154 173 185 110|莫尔顿
边境诸国|腐水湾联合男爵领|9|湾|货栈 帆船 枯树 断柱|134 153 108 107|腐水湾
边境诸国|荆棘高地伯爵领|6|峡|要塞 毒菇 枯树 石碑|134 109 150 171|荆棘高地`.split(`
`).map((e,n)=>{let[o,a,i,c,s,l,d]=e.split("|");return{group:o,name:a,m:+i,type:c,build:s.split(" "),alias:d}}),td=(Ol.map(e=>e.name),[["#64bfed","#fff1b2","#83bcce","#4e9f9a","#124461","#24785d","#71b45e","#badd69","#44d6c2","#146aa4","#b6ffeb","#c58453","#f4c57b","#bb4439"],["#52b6ee","#ffeebf","#8abccc","#448e9c","#32626c","#499a69","#c0c876","#e0dc88","#4fcecd","#2188bd","#cdfff1","#d5a463","#ffd99e","#df7646"],["#208eac","#b4ffc4","#53a7ae","#327b7d","#103e4d","#116258","#3c9773","#72c774","#33bbbb","#1b6b9b","#aefff7","#9a9460","#d8c481","#965674"],["#ed9272","#ffe0a5","#c88565","#ad6557","#623742","#a24637","#ce7b41","#eca45b","#5ca099","#44728d","#f0e0af","#cc8658","#fccc83","#872f2a"],["#351f3e","#ff7a42","#934455","#632f44","#241e37","#45304a","#685063","#8f6562","#ff9b31","#df4222","#ffee97","#a16c54","#d6945d","#bf2f2b"],["#708fea","#ffefff","#a3bcdd","#7a9dc8","#445680","#6e9abd","#aecfe5","#d4ecfc","#6ccdf6","#4684c2","#f2ffff","#b4aabe","#f5e5dc","#5c6aa1"],["#342856","#e48582","#875882","#5d4970","#242441","#393858","#615273","#8a6981","#9a6198","#4a3978","#ffb8c9","#886466","#cd9c80","#b03553"],["#372878","#ffa1b9","#9463bb","#704ea3","#282960","#424086","#6c58b1","#9a72cf","#55b5e8","#4046b3","#e5e1ff","#a47daa","#e5b1aa","#6146a8"]]);for(let[e,n]of[[5,"6088b5 a7cddd cfe9ee e3fcff 81befd 719ce3 fefaff c59d8c fbe2a1 4975be"],[2,"1c3847 29464f 46685e 668767 8fe875 337277 f5f598 937347 cda45a 7b367c"],[0,"736694 9baa88 d5bc84 f6e0a5 7cd7da 3b92bc c3fcf3 ce9960 fff0c7 3573a0"],[7,"211c48 42416f 635985 725e92 7774ec 302356 c7afff 876791 c9949f 8b3271"],[3,"613841 8f6549 c49245 efaf59 69d3b9 347ca7 d7fce8 dd8b59 fbd69c 9b3429"]])td.push([...td[e].slice(0,4),...n.split(" ").map(o=>"#"+o)]);const Tl=document.createElement("canvas");Tl.width=1e3,Tl.height=535;let Pd=-1,hn={x:500,y:535,z:.59,follow:!1},nl=null;function m1(){hn={x:500,y:535,z:.59,follow:!1},nl=null,Ls()}function Ls(){Fe("view").textContent=Ve(100*hn.z)+"%",Fe("track").classList.toggle("chosen",hn.follow)}const zr=()=>Xe(.357,hn.z*Ie(1,_n));function Nl(){hn.x=st(hn.x,500/hn.z-800,1800-500/hn.z),hn.y=st(hn.y,267.5/zr()-215,1285-267.5/zr())}function t1(e){hn.z=st(Ve(100*e)/100,.39,1.65),Nl(),Ls()}function n1(e=Q){hn.x=e.x,hn.y=e.y-36,Nl(),Ls()}const zo=100,Li=(e,n)=>st(Math.floor((e+800)/100),0,25)+26*st(Math.floor((n+215)/100),0,14);let Ia=[],Id=[];const Va=e=>e>=0&&e<390&&Ia[e]&&!Ia[e].block,nd=e=>Ql(e,!1)&&(!Ia[e].wet||qn.some(n=>n.cell===e)),Ci=e=>Li(e.x,e.y),ir=(e,n=Va)=>Ia.map((o,a)=>a).filter(n).sort((o,a)=>xt(we(e),we(o))-xt(we(e),we(a)))[0];function a1(){(function(){Hd();let e=[];for(let n of jn){let o=n.enemy,a=n.i,i=kt(n),c=o?Z[a]:ke[a],s=f=>Ql(f,o)&&!e.includes(f);if(c!=null&&(c=he(c)),La===1||La===2){let f=o===(La===1)?5.15:1.76,m=(a/i.length+.05)*On;c=Li(500+re(m)*f*112,535+le(m)*f*80)}else if(La===3||La===4){let f=o===(La===3);c=Li(f?a%2?1040:-80:500+112*(a%2?1:-1),200+a%5*154),f?(n.sneak=Ca===4?5.2:3.6,n.buff=2.3):n.gcd+=.74}else La!==5&&c!=null||(c=Li(500+(o?1:-1)*((Na(n)?535:219)+85*Math.floor(a/5)),175+3*a%5*171));let l=Ue===17&&La===0&&o&&qn[a];l&&!s(l.cell+25-l.cell%26*2)&&(l=null);let d=l?l.cell+25-l.cell%26*2:ir(c,f=>s(f)&&!Ia[f].wet&&e.every(m=>xt(we(f),we(m))>136))??ir(c,f=>s(f)&&!Ia[f].wet)??ir(c,s)??ir(c,f=>Va(f)&&!e.includes(f));e.push(d),Object.assign(n,we(d)),o||(n.cell=d),n.face=n.x>500?-1:1}})()}function Cs(e){let n=Ia[Ci(e)],o=Xr(e);return e.immortal?1:echoGround.speed(e)*(n.fast?1.24:n.wet&&e.el!=="水"&&e.el!=="冰"?.56:1)*(Ca===3&&e.el!=="冰"?.84:1)*(o&&Jn===0?1.2:o&&Jn===10&&e.el!=="冰"?.75:1)}function Hd(){let e=ze==null?void 0:ze.encounter,n=String(e==null?void 0:e.fortifications)+"|"+Ue+"|"+vr(ze)+"|"+(e==null?void 0:e.weather)+"|"+(e==null?void 0:e.id)+"|"+JSON.stringify([e==null?void 0:e.obstacles,e==null?void 0:e.echoTerrain]);if(Pd===n)return;let o=(function(a,i=""){let c=document.createElement("canvas");c.width=1e3,c.height=535;let s=c.getContext("2d"),l=Ol[a],d=td[l.m],f=l.type,m=[],b=[],w=77299+21743*a;for(let ae of i)w=Math.imul(w,31)+ae.codePointAt(0)>>>0;if(i){let ae=[[/熔岩|火山|岩浆/,"熔"],[/港口|码头/,"港"],[/城内|街巷|广场/,"城"],[/峡谷|山道|山隘/,"峡"],[/湖畔|湖泊/,"湖"],[/沼泽|泥潭/,"沼"],[/河岸|溪流|小河|木桥|河谷/,"溪"],[/平原|雪原|旷野|草原|沙漠|沙丘/,"野"],[/矿洞|矿坑/,"矿"]].find(([C])=>C.test(i));ae&&(f=ae[1]);let $=["塔楼","风车","灯塔","水井","圣堂","民居","货栈","麦田","商铺","喷泉","帆船"].filter(C=>i.includes(C));$.length&&(l={...l,build:[...$,...l.build].slice(0,4)})}let[k,T,X,F,N,E,U,M,te,J,Ce,ie,B,pe]=d,ue=[3,4,6,11].includes(l.m),y="城廊关环".includes(f),L=()=>(w=Math.imul(1664525,w)+1013904223>>>0)/4294967296,R=ae=>Math.floor(ae*L()),ge=ae=>ae[R(ae.length)],se=(ae,$,C,V,yt)=>{s.fillStyle=yt,s.fillRect(Ve(ae),Ve($),Ve(C),Ve(V))},me=(ae,$,C,V,yt)=>{for(let Ot=-V;Ot<=V;Ot++){let _t=Ve(C*Math.sqrt(1-(Ot/(V+.22))**2));se(ae-_t,$+Ot,2*_t+1,1,yt)}},I=(ae,$,C,V,yt,Ot)=>{let _t=Xe(1,Me(ae-C),Me($-V));for(let Wn=0;Wn<=_t;Wn++)se(ae+(C-ae)*Wn/_t,$+(V-$)*Wn/_t,yt,yt,Ot)};const de="#392744",O="#814436",j="#e39148",ve="#ffe4aa",Ae="#fffad8",H="#ffd047",P=535/11;let K=.83*a,Qe=37*a%101-50,ot=29*a%75-37;i&&(K+=w%163*.022,Qe=w%121-60,ot=(w>>>11)%71-35),a===17&&(Qe=ot=0);let Be=(ae,$)=>{let C=ae-500-Qe,V=$-267-ot,yt=nn(.76*C,V),Ot=57*le(.014*$+K)+18*le(.031*$+a);switch(f){case"溪":return a===3?Ie(nn(.79*C,V)-103+19*le(.038*V),Me(V+.26*C+49*le(.012*C))-17+Xe(0,136-Me(C))):a===38?Ie(Me(V+97*re(.007*C))-28,nn(C-243,V+126)-55):a===62?Ie(nn(C+207,V+85)-82,nn(C-235,V-97)-89):Me(C-Ot)-35-11*re(.021*$+a);case"港":return Ie(382-$+31*re(.009*ae+a),Xe(218-$,Me(C-80)-96),Xe(295-$,Me(C+281)-54));case"湾":return 390-$+88*le(.006*ae+a)+36e-5*C*C;case"岛":return-Ie(nn(.86*(C+275),V+69)-184,nn(.8*(C-258),V-50)-190,nn(C,V)-109);case"空":return Ie(212-Me(V)+31*le(.014*ae+a),Xe(90-Me(V),Me(C)-42-.16*Me(V)),330-yt);case"湖":return Ie(nn(.86*C,V)-147,Me(V+.35*C)-15+Xe(0,250-Me(C)));case"汇":return Ie(Me(V-.29*C+28*le(.011*ae))-33,Me(V+.28*C)-17+Xe(0,-C));case"沼":return 33*(.64+le(.029*ae+K)*re(.034*$)+.6*le(.013*ae+.044*$));case"泉":return Ie(nn(C+210,V+102)-68,nn(C-161,V-139)-82,nn(C-18,V+52)-33);case"矿":return Ie(Me(Me(V+.21*C)-146)-13+Xe(0,Me(C)-290),nn(C,V)-51);case"熔":return Ie(Me(yt-128)-26+Xe(0,73-Me(V)),Me(V+41*le(.013*ae))-17+Xe(0,200-Me(C)));case"峡":return Me(C-.71*V-.46*Ot)-43+Xe(0,57-Me(V));case"环":return Me(yt-175)-20+Xe(0,42-Ie(Me(C),Me(V)));case"城":return Ie(Me(Me(C)-254)-17+Xe(0,66-Me(V)),Me(Me(V)-173)-14+Xe(0,Me(C)-254,50-Me(C)));case"廊":return Me(Me(V)-86)-19+Xe(0,Me(C)-390,70-Me(C));case"关":return Ie(196-Me(V)+23*re(.021*ae),Xe(Me(C)-33,100-Me(V)));case"野":return Ie(nn(C+247,V+156)-66,nn(C-202,V-121)-55);default:return Me(C-Ot)-35-11*re(.021*$+a)}},g=(ae,$)=>{let C=ae-500-Qe,V=$-267-ot,yt=nn(.77*C,V),Ot=Me(C),_t=Me(V);switch(f){case"溪":return a===3?Ie(Me(yt-154)-17,Me(C+1.26*V)-9,Me(C-1.14*V)-9):a===38?Ie(Me(V-105*re(.007*C))-18,Me(C+118*le(.018*V))-11):a===62?Ie(Me(yt-98)-12,_t-18):Ie(Me(V-53*le(.012*C)*Ie(1,Ot/171))-18,Me(yt-207)-9,Me(.46*C+V+83)-9);case"港":case"湾":return Ie(Me(V+75)-17,Me((ae+100+10*a)%210-108)-12,Me(V-34)-9);case"熔":case"矿":return Ie(Me(V+.21*C)-19,Me(.66*C-V)-9,Me(yt-94)-8);case"岛":case"空":case"环":return Ie(Me(yt-119)-14,_t-13,Ot-12);case"峡":case"关":return Ie(Me(V-29*le(.012*C))-26,Me(C+.31*V)-10);case"城":case"廊":return Ie(Me(Xe(.53*Ot,_t)-122)-12,_t-24,Ot-22);case"湖":return Ie(Me(yt-182)-17,Me(.4*C+V)-12);case"野":case"沼":return Ie(Me(V-.35*C+23*le(.02*ae))-15,Me(V+.34*C)-9);case"汇":return Ie(Me(C-73*le(.017*V))-18,Me(V+.34*C+54)-14);default:return Ie(Me(V-53*le(.012*C)*Ie(1,Ot/171))-18,Me(yt-207)-9,Me(.46*C+V+83)-9)}},G=[];if(f==="溪"&&![3,38,62].includes(a)){let ae=267+ot,$=500+Qe+57*le(.014*ae+K)+18*le(.031*ae+a);G.push([Ve($-71),Ve($+71),ae,0])}let qe=(ae,$)=>G.some(([C,V,yt,Ot])=>ae>=C&&ae<=V&&Me(yt-$)<(Ot?14:19)),mt=l.m===4?"热流":l.m===11?"星渊":f==="空"?"云海":l.m===9?"毒沼":"浅水",nt=[[3,3],[6,3],[4,6],[7,7],[12,3],[15,3],[13,7],[16,6],[1,6],[18,3],[7,1],[13,9],[3,9],[16,1]];"城关廊".includes(f)&&(nt=[[2,2],[5,2],[8,2],[11,2],[14,2],[17,2],[2,8],[5,8],[8,8],[11,8],[14,8],[17,8],[9,4],[10,6]]),"环湖空".includes(f)&&(nt=Array.from({length:12},(ae,$)=>[Ve(9.5+7*re($*ln/6)),Ve(5+4*le($*ln/6))])),"港湾岛".includes(f)&&(nt=[[2,2],[4,8],[7,2],[9,4],[11,2],[14,8],[17,3],[15,5],[4,4],[8,9],[17,9],[2,6]]),"峡矿熔".includes(f)&&(nt=[[3,2],[5,3],[7,4],[9,3],[12,2],[16,4],[3,7],[6,8],[9,7],[12,8],[14,7],[17,6]]),i&&(nt=nt.map(([ae,$])=>[st(ae+R(3)-1,1,18),st($+R(3)-1,1,9)]));let St=new Map,mn=[...ke,...Z];for(let[ae,[$,C]]of nt.entries()){let V=l.build[[0,1,2,3,1,0,3,2,1,3,2,0,1,2][ae]];if(a===17&&ae>=6)continue;if(a===17){let Ot=20*(1+[0,2,6,8,0,8][ae])+[3,6,6,3,8,8][ae];St.set(Ot,V),St.set(Ot+19-Ot%20*2,V);continue}let yt=20*C+$;if((i||a)&&ae<8&&f!=="环"){let Ot=(L()<.5?-1:1)*(L()<.5?1:20);mn.includes(yt+Ot)||St.has(yt+Ot)||nt.some(([_t,Wn])=>20*Wn+_t===yt+Ot)||(yt+=Ot)}St.set(yt,V)}if(a!==17&&"溪汇湖环港湾关野峡".includes(f)&&![4,9,11].includes(l.m)){let ae=[];for(let $=2;$<=8;$++){let C=Ve(($+.5)*P);for(let V=90;V<899;V+=5){if(Be(V,C)>=0||Be(V-5,C)<0)continue;let yt=V-17;for(;V<950&&Be(V,C)<0;)V+=3;let Ot=V+16;Ot-yt>161||Ot-yt<61||!Array.from({length:1+Math.floor(Ot/50)-Math.floor(yt/50)},(_t,Wn)=>!St.has(20*$+Math.floor(yt/50)+Wn)).every(Boolean)||ae.push([yt,Ot,C,Me(g(yt,C))+Me(g(Ot,C))])}}for(let[$,C,V]of ae.sort((yt,Ot)=>yt[3]-Ot[3]))G.length<2&&G.every(yt=>Me(yt[2]-V)>130)&&G.push([$,C,V,1])}for(let ae=0;ae<220;ae++){let $=50*(ae%20+.5),C=(Math.floor(ae/20)+.5)*P,V=St.get(ae),yt=qe($,C),Ot=Be($,C)<0&&!yt,_t=yt||!Ot&&g($,C)<=0;b.push({block:!!V,wet:Ot,fast:_t,name:V||(yt?"木桥":Ot?mt:_t?"驿道":y?"石坪":"原野")})}let yn=Nn(E,.24),Rn=Nn(U,-.05),ea=Nn(ie,-.24),Ln=Nn(J,.14),ia=Nn(N,-.27);for(let ae=0;ae<535;ae+=2)for(let $=0;$<1e3;$+=2){let C=.78*L()+.48*le(.08*$+.07*ae),V=Be($,ae)+C,yt=g($,ae)+2.4*C,Ot=le(.03*$+.019*ae)+le(.07*ae)+.7*re(.09*$-.03*ae)+.53*le(.18*$+.13*ae)+.63*C,_t=V<0?V>-2?Ce:V>-7?te:V>-15?Ln:J:V<5?ea:V<8?ie:V<12?B:yt<0?yt<-4?B:ie:yt<3?ie:yt<5?yn:Ot>2.5?M:Ot>-.35?U:Ot>-1.15?Rn:yn;y&&V>12&&yt>6&&($%16<2||ae%10<2)&&(_t=Rn),se($,ae,2,2,_t)}for(let ae=0;ae<5400;ae++){let $=R(1e3),C=R(535),V=Be($,C);V<0?(se($,C,2+R(11),1,L()<.15?Ce:te+"9a"),ae%6==0&&(se($,C-2,8,2,te+"69"),se($+5,C-3,6,1,Ce))):g($,C)<3||V<14?se($,C,2+R(4),1,ge([ve,ie,ea+"81"])):ae%5?se($,C,1+R(3),1,ge([M,E+"96",yn])):(se($,C,3,2,E),se($+2,C-2,1,4,E),se($-1,C-2,1,2,E),se($+3,C+1,2,1,M),ae%3==0&&(se($-1,C-3,2,2,ge([Ae,H,"#ff916b","#f5b2f2"])),se($+3,C-3,2,2,Ae)))}if(!y&&!ue)for(let ae=0;ae<185;ae++){let $=R(1e3),C=R(535);if(Be($,C)<22||g($,C)<15)continue;let V=ge([Ae,"#ff8367","#ffd243","#edacff",M,M]);for(let yt=0;yt<19;yt++){let Ot=$+R(30)-15,_t=C+R(14),Wn=2+R(6);se(Ot-1,_t,5,2,N+"68"),se(Ot,_t-Wn,2,Wn,E),se(Ot+2,_t-Wn-1,2,3,M),yt%3==1&&(se(Ot-1,_t-Wn-1,4,3,V),se(Ot,_t-Wn-2,2,2,Ae))}}for(let[ae,$,C,V]of G){let yt=V?12:17;se(ae-1,C-yt-2,$-ae+3,2*yt+10,ia+"a5"),se(ae,C-yt,$-ae,2*yt,O);for(let Ot=ae;Ot<$-3;Ot+=5)se(Ot,C-yt,4,2*yt,ge([j,"#bd6b35","#ce8046"])),se(Ot,C-yt,1,2*yt,ve+"aa"),se(Ot+2,C+R(yt)-6,1,6,O+"8a");for(let Ot of[ae+2,$-3])V||m.push([Ot,C-yt-1,4]);for(let Ot of[C-yt-2,C+yt-2]){se(ae,Ot,$-ae,4,de),se(ae,Ot,$-ae,2,j);for(let _t=ae;_t<=$;_t+=15)se(_t-2,Ot-4,6,9,O),se(_t-2,Ot-5,6,4,ve),se(_t,Ot-4,3,2,j)}}function ra(ae,$,C=14){let V=l.m===12||l.m===0&&L()<.26,yt=V?"#763254":N,Ot=V?"#cc4c58":ue?"#845349":E,_t=V?"#ffae46":l.m===5?"#f2fbff":ue?"#d78f51":M;me(ae+3,$,1.18*C,Ve(.39*C),ia+"75"),se(ae-3,$-C,7,C+1,"#643943"),se(ae-2,$-C,2,C,j);for(let[Wn,Vn,sa]of[[0,0,1],[-.53,-.32,.56],[.51,-.44,.57],[-.11,-.8,.71]]){let Dn=ae+Ve(C*Wn),da=$-C+Ve(C*Vn)-5,ga=Ve(C*sa);me(Dn,da,ga+1,ga,yt),me(Dn,da-2,ga,ga-2,Ot),me(Dn-2,da-4,ga-2,ga-4,_t),se(Dn-2,da-ga-1,4,2,Ae+"99");for(let rr=0;rr<2*ga;rr++){let pt=Dn+R(1.45*ga)-.76*ga,Nt=da+R(1.22*ga)-.8*ga;se(pt,Nt,5,3,Nt>da?yt+"99":Ot),se(pt-1,Nt-2,3,3,Nt>da?Ot:_t),rr%3==0&&se(pt,Nt-3,2,2,T+"a6")}}}function En(ae,$,C){me(ae,$,C,3,ia+"70"),me(ae,$-C/2,C,C-2,N),me(ae-1,$-C/2-2,C-1,C-4,X),se(ae-.6*C,$-C-1,C,2,T)}for(let ae=0;ae<610;ae++){let $=R(1e3),C=R(535);if(!(Be($,C)<10||g($,C)<9)){if(C<74||C>480||$<115||$>887)ue&&L()<.65?En($,C,7+R(8)):ra($,C,13+R(15));else if(ae%3==0&&C%P<13)if(ae%6)for(let V=0;V<3;V++)ra($+13*V,C+R(9),11+R(7));else En($,C,5+R(4))}}for(let[ae,$]of[...St].sort((C,V)=>C[0]-V[0])){let Vn=function(pt,Nt,kn,Fn,Ea=Ot){se(pt-kn-1,Nt-Fn-1,2*kn+2,Fn+2,de),se(pt-kn,Nt-Fn,2*kn,Fn,Ea),se(pt-kn,Nt-Fn,2*kn,3,O+"99"),se(pt+kn-5,Nt-Fn,5,Fn,O+"66"),se(pt-kn,Nt-Fn,2,Fn,ve),se(pt-kn,Nt-3,2*kn,3,O)},sa=function(pt,Nt){se(pt-3,Nt-5,7,9,de),se(pt-2,Nt-4,5,6,H),se(pt-2,Nt-4,2,4,Ae),se(pt,Nt-4,1,6,O),se(pt-4,Nt+3,9,2,j)},Dn=function(pt,Nt,kn,Fn,Ea=3){for(let Ai=0;Ai<Fn;Ai++){let Pi=Ve(kn-(kn-Ea)*Ai/Fn);se(pt-Pi-1,Nt-Ai,2*Pi+3,1,de),se(pt-Pi,Nt-Ai,2*Pi+1,1,Ai%5?yt:Wn),se(pt-Pi,Nt-Ai,.54*Pi,1,_t),se(pt+.68*Pi,Nt-Ai,.32*Pi,1,Wn),Ai%5==2&&se(pt-Pi+R(Pi),Nt-Ai,4,1,_t)}se(pt-kn-1,Nt,2*kn+3,2,de),se(pt-kn+1,Nt-2,2*kn-2,1,j),se(pt-Ea,Nt-Fn,2*Ea+2,2,ve)},da=function(pt,Nt){se(pt-5,Nt-11,10,11,de),se(pt-4,Nt-10,7,9,O),se(pt-2,Nt-10,1,9,j),se(pt+1,Nt-6,2,2,H),se(pt-7,Nt-1,14,2,ve)},ga=function(pt,Nt){se(pt,Nt-12,2,14,de),se(pt+1,Nt-12,11,6,"#de3c39"),se(pt+2,Nt-12,6,2,Ae),se(pt+1,Nt-14,2,2,H)},rr=function(pt,Nt,kn,Fn){if(Vn(pt,Nt,10,kn,Fn?"#e8caa6":X),sa(pt,Nt-kn+9),Fn)Dn(pt,Nt-kn,14,16,1);else{se(pt-13,Nt-kn,26,6,N);for(let Ea=-12;Ea<12;Ea+=9)se(pt+Ea,Nt-kn-4,6,6,X),se(pt+Ea,Nt-kn-5,6,2,Ae)}},C=50*(ae%20+.5),V=Ve((Math.floor(ae/20)+.5)*P)+13,yt=ge([pe,pe,"#30789a"]),Ot=ue?"#b69c9a":"#ffda8c",_t=Nn(yt,.39),Wn=Nn(yt,-.38);for(let pt=0;pt<33;pt++)se(C-20+.84*pt,V-.35*pt,43,5,ia+"30");if(me(C+4,V,25,8,ia+"88"),Be(C,V)<5&&$!=="帆船"&&(me(C,V-6,29,16,ea),me(C,V-9,29,16,ie),me(C,V-9,26,14,B)),$==="风车")Vn(C,V,13,31),da(C,V),sa(C+7,V-16),Dn(C,V-31,17,15),m.push([C,V-31,0]),se(C-3,V-34,6,6,de);else if($==="古树"||$==="树屋"){if(ra(C,V,23),$==="树屋"){Vn(C,V-9,10,13),Dn(C,V-22,14,12),sa(C,V-15);for(let pt=0;pt<4;pt++)se(C-4,V-9+3*pt,8,2,O)}}else if(/民居|商铺|货栈/.test($))if(Vn(C,V,19,20),Vn(C+11,V-24,3,16,O),Dn(C,V-20,23,15,13),da(C,V),sa(C-11,V-10),sa(C+11,V-10),$==="商铺")for(let pt=-20;pt<20;pt+=5)se(C+pt,V-19,5,6,pt%2?Ae:"#df4735");else if($==="货栈")for(let pt=0;pt<3;pt++){let Nt=C+10+5*pt,kn=V-5*pt;Vn(Nt,kn,4,8,j),I(Nt-4,kn-7,Nt+3,kn,1,de)}else Dn(C-4,V-25,7,7),sa(C-4,V-25),m.push([C+11,V-41,1]);else if(/要塞|城墙|魔堡|圣堂|神殿/.test($)){let pt=!/要塞|城墙/.test($);Vn(C,V,20,26,X),Dn(C,V-26,21,13,3);for(let Nt of[-1,1])rr(C+17*Nt,V,30,pt);da(C,V),sa(C,V-19),ga(C,V-39),pt&&(se(C-4,V-29,9,2,H),se(C,V-32,2,9,H))}else if(/塔/.test($))rr(C,V,34,!0),da(C,V),ga(C,V-50),$==="灯塔"&&(se(C-10,V-22,20,6,"#dc433c"),se(C-12,V-34,24,2,jt),se(C-6,V-32,12,7,Ae));else if(/帐/.test($))Dn(C,V-2,24,32,1),I(C,V-31,C-13,V-3,2,ve),I(C,V-31,C+13,V-3,2,ve),da(C,V),ga(C,V-33);else if($==="帆船"){me(C,V-3,24,8,de),me(C,V-5,23,6,O),se(C-21,V-7,44,3,j),se(C-2,V-40,3,35,O),ga(C-2,V-38);for(let pt=0;pt<22;pt++)se(C-4-.72*pt,V-34+pt,1+.72*pt,1,ve),se(C+2,V-38+pt,1+.81*pt,1,pt%7?Ae:pe)}else if(/麦田|花园/.test($)){Vn(C,V,23,28,$==="麦田"?j:E);for(let pt=0;pt<5;pt++)for(let Nt=0;Nt<13;Nt++){let kn=C-20+3*Nt,Fn=V-5*pt-5;se(kn,Fn,2,5,O),se(kn,Fn-3,2,6,$==="麦田"?H:ge(["#ea566c",Ae,"#f2aaff"])),se(kn+1,Fn-2,1,2,Ae)}for(let pt of[-1,1]){se(C-25,V-9+8*pt,50,2,ve);for(let Nt=-23;Nt<=23;Nt+=9)se(C+Nt,V-13+8*pt,2,10,O)}}else if(/喷泉|水井|星门/.test($))if(me(C,V-4,19,9,de),me(C,V-7,19,9,ve),me(C,V-7,15,6,J),$==="水井"){for(let pt of[-1,1])se(C+12*pt,V-27,3,20,O);Dn(C,V-23,19,11,10)}else if($==="星门"){for(let pt=0;pt<5;pt++)me(C,V-23,18-3*pt,23-3*pt,[de,H,"#423f9d","#7666ed","#b9faff"][pt]);m.push([C,V-20,2])}else Vn(C,V-7,3,17,Ae),me(C,V-19,13,4,ve),me(C,V-20,11,3,te),m.push([C,V-23,2]);else if(/菇/.test($))for(let pt of[-1,1,0]){let Nt=C+13*pt,kn=V-21+10*Me(pt);Vn(Nt,V,4,V-kn,Ae),me(Nt,kn,13,9,de),me(Nt,kn-1,12,8,$==="毒菇"?"#d24f9a":"#57effb"),me(Nt-4,kn-4,3,2,Ae),me(Nt+4,kn,3,2,Ae)}else if(/晶|营火/.test($)){for(let pt of[1,-1,0]){let Nt=C+10*pt,kn=V-6;for(let Fn=0;Fn<27-10*Me(pt);Fn++){let Ea=7-Ve(.24*Fn);se(Nt-Ea+pt*Fn*.22,kn-Fn,2*Ea,1,$==="营火"?"#fb6633":"#528cff"),se(Nt-Ea+pt*Fn*.22,kn-Fn,Ea,1,$==="营火"?H:"#8fffff"),se(Nt-Ea+pt*Fn*.22,kn-Fn,1,1,ve)}}m.push([C,V-28,2])}else if(/熔炉|矿洞|火山/.test($)){for(let pt of[-1,1,0])En(C+11*pt,V,13+(pt?0:9));if(me(C,V-10,13,12,de),me(C,V-9,9,9,$==="矿洞"?N:"#fd6724"),$!=="矿洞")se(C-5,V-11,10,9,H),m.push([C,V-32,1]);else{se(C-16,V-24,32,4,j);for(let pt of[-1,1])se(C+11*pt,V-24,4,24,O)}}else if($==="齿轮")m.push([C,V-14,3]),me(C,V-14,16,16,de),me(C,V-14,13,13,j),me(C,V-14,7,7,O);else if(/枯树|兽骨/.test($)){let pt=$==="兽骨"?ve:O;for(let Nt of[-1,1])I(C,V-2,C+14*Nt,V-18,5,pt),I(C+14*Nt,V-18,C+15*Nt,V-31,4,pt),I(C+14*Nt,V-20,C+22*Nt,V-25,3,pt);me(C,V-7,9,7,pt),se(C-5,V-9,3,3,de),se(C+3,V-9,3,3,de)}else Vn(C,V,16,7,X),Vn(C,V-7,9,18,$==="铁砧"?N:Ot),Vn(C,V-24,14,6,X),sa(C,V-17)}if(!y&&!ue)for(let ae=0;ae<1350;ae++){let $=R(1e3),C=R(535),V=Be($,C);if(!(V<6||V>17||g($,C)<7||qe($,C))){me($+3,C,5,2,ia+"77");for(let yt=-1;yt<=1;yt++){let Ot=4+R(7);I($,C,$+3*yt,C-Ot,2,E),se($+3*yt,C-Ot,1,3,M)}}}let la=s.createLinearGradient(75,0,915,535);if(la.addColorStop(0,"#ffe48648"),la.addColorStop(.42,"#fae09804"),la.addColorStop(1,"#19105287"),se(0,0,1e3,535,la),!ue){s.save(),s.transform(1,0,-.52,1,0,0);for(let ae=0;ae<38;ae++){let $=R(1320),C=3+R(60),V=s.createLinearGradient($,0,$,483);V.addColorStop(0,T+"24"),V.addColorStop(1,T+"00"),se($,0,C,535,V)}s.restore()}let At=s.createRadialGradient(450,226,73,497,268,536);At.addColorStop(0,T+"0e"),At.addColorStop(.58,"#102f5615"),At.addColorStop(1,"#100f4aa9"),se(0,0,1e3,535,At);for(let ae=0;ae<16;ae++){let $=R(1e3),C=R(535),V=40+R(99),yt=s.createRadialGradient($,C,0,$,C,V);yt.addColorStop(0,ae%2?T+"25":N+"2e"),yt.addColorStop(1,"#111e3800"),se($-V,C-V,2*V,2*V,yt)}if(l.m===4||l.m===6||l.m===7||l.m===11)for(let[ae,$]of m){let C=s.createRadialGradient(ae,$,1,ae,$,45);C.addColorStop(0,T+"85"),C.addColorStop(1,T+"00"),se(ae-45,$-45,90,90,C)}if(!ue&&!y)for(let ae=0;ae<87;ae++){let $=R(1e3),C=L()<.5?R(66):548+R(50);($<370||$>650)&&ra($,C,17+R(19))}return{cv:c,list:b,anim:m,bridges:G,type:f}})(Ue,vr(ze));Tl.getContext("2d").drawImage(o.cv,0,0),Id=o.anim,Pd=n,Ia=Array.from({length:390},(a,i)=>{let c=o.list[Math.floor(20*(i%26+.5)/26)+20*Math.floor(11*(Math.floor(i/26)+.5)/15)];return c.block?{name:"原野"}:{...c}}),o.list.forEach((a,i)=>{a.block&&(Ia[Li(130*(i%20+.5)-800,100*(Math.floor(i/20)+.5)*15/11-215)]={...a})}),_a=[],(function(a){if((a==null?void 0:a.fortifications)??/城墙|城门|城防|城垣|城关|关隘|堡垒|攻城|要塞|围城/.test(vr(ze))){let i=[4,5,6,8,9,10].filter(s=>Va(26*s+13)),c=7;!Va(195)&&i.length&&(c=i[i.length>>1]);for(let s=3;s<=11;s++){let l=26*s+13;s===c?Jr(l,"城门",5):[c-1,c+1].includes(s)&&/残破|坍塌|缺口/.test(vr(ze))||Jr(l,"城墙",9)}}if((a==null?void 0:a.fortifications)!==!1&&/路障|落石|巨石|岩堆|滚石|乱石/.test(vr(ze)))for(let i of[117,244,273,169,191,297])Va(i)&&!Ia[i].wet&&Jr(i,"岩障",4)})(e);for(let a of(Array.isArray(e==null?void 0:e.obstacles)?e.obstacles:[116,195,272]).slice(0,12))Number.isInteger(a)&&Va(a)&&!Ia[a].wet&&!_a.some(i=>xt(i,we(a))<150)&&Jr(a,"木栅",2);echoGround.init(e)}function Od(e){let n=on.getBoundingClientRect();return{x:1e3*(e.clientX-n.left)/n.width,y:535*(e.clientY-n.top)/n.height}}function Td(e){let n=Od(e);return{x:hn.x+(n.x-500)/hn.z,y:hn.y+(n.y-267.5)/zr()}}function El(e){let n=Ci(e);return nd(n)&&Me(e.x-we(n).x)<=50&&Me(e.y-we(n).y)<=zo/2?n:-1}function h1(e){if(e.button!==0||!e.isPrimary||!Bt.hidden||Yn)return;let n=e.target.closest("[data-unit]"),o=!!n,a=Td(e);if(!o&&e.target!==on)return;let i=o?qn[+n.dataset.unit]:(function(c){let s=d=>nn(c.x-d.x,(c.y-d.y+27*_n)/_n),l=Xn(jn.filter(et),s);return l&&s(l)<(Sn?Xe(51,48/hn.z):l.boss?51:43)?l:null})(a);!o&&lt==="deploy"&&El(a)>=0&&(i==null?void 0:i.cell)!==El(a)&&!(i!=null&&i.enemy)&&(i=qn.find(c=>c.cell===El(a))),o||!(lt!=="deploy"||!i&&El(a)<0)?lt==="deploy"?(e.preventDefault(),Yn={id:e.pointerId,u:i,from:o,x:e.clientX,y:e.clientY},e.currentTarget.setPointerCapture(e.pointerId)):i&&Kt(i):(function(c,s){let l=Od(c),d=Sn?1.22:1,f=Sn?79:60;if(lt==="fight"&&hn.z>=.76&&l.x>=14&&l.y>=f&&l.x<=14+124*d&&l.y<=f+68*d)return hn.follow=!1,hn.x=2600*((l.x-14)/d-2)/120-800,hn.y=1500*((l.y-f)/d-2)/64-215,Nl(),void Ls();nl={id:c.pointerId,start:l,x:hn.x,y:hn.y,u:s},on.setPointerCapture(c.pointerId)})(e,i)}function u1(e){if(!Yn||Yn.id!==e.pointerId)return;let{u:n,el:o,from:a}=Yn,i=El(Td(e));Yn=null,Xo=Sl=-1,o==null||o.remove(),e.type!=="pointercancel"&&(o?i>=0?Lt(n,i):Wa("请放入青色可用格"):n&&(n.enemy||a||n.cell>=0)?Kt(n):i>=0?Lt(Ye.enemy?qn.find(c=>c.cell<0)||Q:Ye,i):n&&Kt(n))}const $l=(()=>{const e=document.createElement("canvas"),n=new Map;e.width=88,e.height=64;const o=e.getContext("2d"),a="#120f26",i="#fff1bd",c="#7e9cc0",s="#e9a857";function l(M,te,J,Ce,ie){o.fillStyle=ie,o.fillRect(Ve(M),Ve(te),Ve(J),Ve(Ce))}function d(M,te,J,Ce,ie,B=1){const pe=Xe(1,Math.ceil(Xe(Me(J-M),Me(Ce-te))));for(let ue=0;ue<=pe;ue++)l(dn(M,J,ue/pe)-Ve((B-1)/2),dn(te,Ce,ue/pe)-Ve((B-1)/2),B,B,ie)}function f(M,te,J,Ce,ie){for(let B=-Ve(Ce);B<=Ve(Ce);B++){const pe=Ve(J*Math.sqrt(Xe(0,1-B*B/(Ce+.2)**2)));l(M-pe,te+B,2*pe+1,1,ie)}}function m(M,...te){const J=te.filter((Ce,ie)=>ie%2);for(let Ce=Math.floor(Ie(...J));Ce<=Math.ceil(Xe(...J));Ce++){const ie=[];for(let B=0;B<te.length;B+=2){const pe=(B+2)%te.length,ue=te[B+1],y=te[pe+1];ue<=Ce!=y<=Ce&&ie.push(Ve(dn(te[B],te[pe],(Ce-ue)/(y-ue))))}ie.sort((B,pe)=>B-pe);for(let B=0;B+1<ie.length;B+=2)l(ie[B],Ce,ie[B+1]-ie[B]+1,1,M)}}function b(M,te,J,Ce){m(a,M,te-J-2,M+J+1,te,M,te+J+2,M-J-1,te),m(Ce,M,te-J,M+J,te,M,te+J+1,M-J,te),d(M-1,te,M,te-J+1,i),l(M,te,1,1,"#fff")}function w(M,te,J,Ce,ie,B,pe){const ue=M.echoLook??(M.w==="弓"?1:"杖书球扇琴环".includes(M.w)?2:0),y=za==="男"&&M.id===43&&M.echoLook==null,[L,R,ge]=[["#335d9d","#e4edf3","#7bdeff"],["#10675f","#f8bb5a","#9dffe2"],["#923956","#423652","#ff9561"],["#43547b","#c07041","#ffdc7d"],["#467b9e","#a5e4dd","#f9fbff"],["#593e8e","#dac5fe","#71deff"],["#9b3146","#363149","#ffa085"]][ue],se=Nn(L,-.46),me=Nn(R,-.35),I="#ffc18c",de=Ve(1.6*le(te*4)+Ce*3),O=M.w==="弓",j="杖书球扇琴环伞瓶".includes(M.w),ve=M.w==="盾",Ae="锤斧".includes(M.w),H=Ve(2*Ce-2*ie+4*B-3*(M.hit>0)),P=Ve(-18+Me(J)*1.5+ie*1.7+2*(M.stun>0)-pe+le(te*3)*.59);m(a,H-4,P-3,H-10,P+3,H-22-de,P+6-de,H-11,P+14,H+3,P+10),m(L,H-4,P-2,H-11,P+5,H-19-de,P+6-de,H-9,P+12,H+3,P+8),d(H-17-de,P+7-de,H-10,P+10,ge);for(const g of[-1,1]){const G=Ve(g*(3+J*5+B*3)),qe=Ve(-1-Ce*Xe(0,g*J)*3);d(H+g*2,P+6,G,qe-1,a,5),d(H+g*2,P+6,G,qe-1,g<0?se:L,3),l(G-2,qe-2,7,3,a),l(G-1,qe-2,4,1,g<0?c:s),d(G+1,qe-5,G+2,qe-4,i)}m(a,H-6,P-3,H+6,P-3,H+8,P+11,H-9,P+11),m(L,H-5,P-2,H+5,P-2,H+6,P+9,H-7,P+9),m(se,H-4,P,H,P+8,H-6,P+10),l(H-6,P+4,13,2,a),l(H+1,P+4,3,2,s),d(H+3,P+7,H+5,P+9,ge,2),d(H-5,P+2,H-8-ie*3,P+6-B*5,a,5),d(H-5,P+2,H-8-ie*3,P+6-B*5,c,3);for(const g of[-1,1]){const G=H+5*g;f(G,P,3,3,a),f(G,P,2,2,g<0?c:ge),l(G-2,P-2,4,1,i)}y||(m(a,H-7,P-12,H-11-de,P-5,H-16-de,P+4,H-7,P+2,H-2,P-7),m(me,H-7,P-11,H-10-de,P-5,H-14-de,P+2,H-7,P,H-3,P-6),d(H-8,P-7,H-12-de,P-1,R)),f(H,P-10,9,9,a),f(H,P-10,8,8,me),f(H+3,P-8,5,5,I),l(H+2,P-9,6,4,"#ffe4bb");for(const g of[2,7])l(H+g,P-9,2,(te+ue)%3.9<.12||M.stun?1:3,a),M.stun||l(H+g,P-7,1,1,L);l(H+5,P-5,2,1,"#b5564c"),m(R,H-8,P-12,H-5,P-17,H+3,P-18,H+8,P-14,H+8,P-11,H+3,P-14,H+4,P-10,H,P-12,H-3,P-6,H-4,P-11,H-8,P-7),d(H-6,P-14,H-2,P-17,Nn(R,.53),2),l(H-1,P-16,4,1,Nn(R,.6)),j?(m(a,H-13,P-13,H-6,P-22,H-11,P-26,H+2,P-23,H+10,P-13),m(L,H-11,P-14,H-4,P-21,H-8,P-25,H+1,P-22,H+8,P-14),l(H-12,P-14,23,2,s),b(H+5,P-15,2,ge)):(d(H-7,P-11,H-10,P-19,a,3),d(H-7,P-11,H-10,P-18,i,2),b(H-6,P-10,2,ge),ve&&(l(H-8,P-15,16,3,c),l(H-6,P-14,14,1,i)));const K=M.echoRace||"";if((ue===1||/精灵/.test(K))&&(m(a,H-6,P-9,H-16,P-13,H-9,P-5),m(I,H-6,P-9,H-14,P-12,H-9,P-6),l(H-9,P-6,2,3,s)),ue===4){f(H,P-22,9,3,s),f(H,P-22,7,2,ge),l(H-1,P-26,2,8,i),l(H-4,P-24,8,2,i);for(const g of[-1,1])d(H+g*6,P-10,H+g*11,P-14,ge,3)}if(ue===5)for(const g of[0,1,2])d(H-6,P-7,H-10-g*3,P-16+g*3,g===1?i:ge,2);if(ue===6&&(l(H-3,P-6,12,3,a),d(H-8,P+4,H-16-B*6,P-2,ge,2)),/兔|狼|兽|猫|狐|龙|魔族|魅魔|恶魔/.test(K))for(const g of[-1,1]){let G=/兔/.test(K)?13:7;m(a,H+g*2,P-15,H+g*9,P-15-G,H+g*9,P-11),m(/龙|魔/.test(K)?s:R,H+g*3,P-15,H+g*8,P-13-G,H+g*8,P-13)}const Qe=ue===0?"#ee5359":s;d(H-5,P-3,H-17-de,P-5-de,a,4),d(H-5,P-3,H-16-de,P-5-de,Qe,2),l(H-5,P-3,11,3,Qe),l(H,P-3,5,1,i);const ot=H+7+B*5-ie*3,Be=P+3-ie*6-pe*5;if(d(H+4,P+1,ot,Be,a,5),d(H+4,P+1,ot,Be,L,3),O){const g=H+13+ie*2;for(const G of[-1,1])d(g+1,P+1,g-4,P+1+G*11,a,4),d(g+1,P+1,g-4,P+1+G*11,s,2),d(g-4,P+1+G*11,H+7-ie*7,P+1,ge);d(H+5-ie*7,P+1,g+5,P+1,i),b(g+5,P+1,2,ge)}else if(ve)m(a,ot-5,Be-8,ot+7,Be-8,ot+7,Be+5,ot+2,Be+10,ot-5,Be+6),m(c,ot-4,Be-7,ot+5,Be-7,ot+5,Be+5,ot+2,Be+8,ot-4,Be+5),l(ot,Be-7,2,13,s),b(ot+1,Be,4,ge);else{const g=j?-1.31-ie*.39+B*.58:-.96-ie*1.43+B*1.36,G=j?21:Ae?16:M.w==="刃"?13:20,qe=ot+re(g)*G,mt=Be+le(g)*G;if(d(ot-re(g)*5,Be-le(g)*5,qe,mt,a,4),d(ot-re(g)*4,Be-le(g)*4,qe,mt,j?s:c,2),j){for(const nt of[-1,1])d(qe,mt+4,qe+nt*4,mt-2,i,2);b(qe,mt-2,4,ge)}else Ae?(f(qe,mt,6,5,a),f(qe,mt,5,4,c),b(qe,mt,3,ge)):(d(ot+re(g)*3,Be+le(g)*3,qe,mt,ge,3),d(ot+re(g)*4,Be+le(g)*4-1,qe+re(g)*2,mt+le(g)*2-1,"#fff"),d(ot-le(g)*4,Be+re(g)*4,ot+le(g)*4,Be-re(g)*4,s,2));f(ot,Be,2,2,a),l(ot-1,Be-1,3,2,i)}}function k(M,te,J,Ce,ie,B,pe){const{shape:ue,slot:y,color:L}=M.echo,R=Pn[M.el],ge=Nn(R,-.32),se=Nn(R,-.68),me=Nn(L,.48),I=Ve(3*B-2*ie),de=le(te*6+y),O="翼灯眼灵".includes(ue),j=Ve((O?-18:-13)+de*(O?2.4:1)+ie*2-Ce*Me(J)*2),ve=(g,G,qe,mt)=>{f(g,G,qe+1,mt+1,a),f(g,G,qe,mt,se),f(g-1,G-2,qe-1,mt-2,ge),d(g-qe+2,G-2,g-2,G-mt+1,R,2),l(g-3,G-mt+1,4,1,me)};for(let g of[-1,1]){if("龙翼".includes(ue)){const G=I+g*22,qe=j-12+de*7;m(a,I,j-5,G,qe-4,G-g*4,qe+11,I+g*12,j+6,I,j+2),m(ge,I,j-4,G,qe-2,G-g*5,qe+8,I+g*12,j+4,I,j);for(let mt=0;mt<3;mt++)d(I,j-4,G-g*mt*4,qe+mt*6,mt===0?me:se,mt?2:1);b(G-g*4,qe+3,2,R)}if("蛛甲".includes(ue))for(let G=0;G<3;G++){const qe=I+g*(12+G*3),mt=j-5+G*4+le(te*5+G)*2;for(let nt of[4,2])d(I+g*5,j,qe,mt,nt===4?a:ge,nt),d(qe,mt,qe+g*(3+J),-1-G,nt===4?a:R,nt)}if("狼角龙".includes(ue))for(const G of[-1,1]){const qe=I+g*7+G*2+J*g*G*4,mt=-2-3*Ce*Xe(0,g*G*J);d(I+g*6,j,qe,mt,a,5),d(I+g*6,j,qe,mt,G===1?ge:se,3),l(qe-2,mt,6,2,a),l(qe+1,mt,2,1,i)}if("铠像".includes(ue)&&(d(I+g*5,j,I+g*6,-3,a,7),l(I+g*6-3,-5,7,4,ge),l(I+g*6-3,-3,7,1,me),ve(I+g*11,j-4,5,5),ve(I+g*(12+B*4),j+4-ie*7,4,5),b(I+g*12,j-5,2,me)),"灯灵".includes(ue)){for(let G=0;G<3;G++)d(I+g*G*3,j,I+g*(G*4+de*4),j+14-G*2,G===1?me:R,2);f(I+g*12,j-3+de*4,2,3,me)}}let Ae=I,H=j;if("狼角龙".includes(ue)){d(I-6,j,I-17,j-6-de*6,a,6),d(I-7,j,I-17,j-7-de*6,ge,4),ve(I,j,10,6),Ae=I+8,H=j-6,ve(Ae,H,7,7);for(let g of[-1,1]){const G=Ae+g*5;ue==="角"?(d(G,H-5,G+g*5,H-16,s,3),d(G+g*3,H-10,G+g*9,H-13,i,2),d(G+g*4,H-12,G+g*2,H-16,i,2)):(m(a,G-g*3,H-4,G+g*4,H-14,G+g*4,H-4),m(R,G-g,H-4,G+g*3,H-11,G+g*3,H-4))}l(Ae+3,H+2,7,3,me),l(Ae+8,H+1,3,2,a),l(Ae+6,H+5,1,2,i)}else if(ue==="蛇"){for(let g=0;g<8;g++)ve(I-10+g*2+le(g*.7+te*3)*4,-4-g*2,5,3);ve(I+6,j-8,8,6),Ae=I+6,H=j-8,d(Ae+6,H+3,Ae+14+B*3,H+6,"#ff7088")}else if(ue==="蕈"){ve(I,j+4,7,8),H=j+3,ve(I,j-7,14,8),l(I-13,j-5,27,3,me);for(let g=-1;g<=1;g++)f(I+g*7,j-11+Me(g)*3,2,1,i)}else if("像铠".includes(ue)){if(ve(I,j,8,9),b(I,j+2,4,me),H=j-11,ve(I,H,7,6),ue==="铠"){for(let g of[-1,1])d(I+g*4,H,I+g*10,H-8,s,3);d(I+12,j+6,I+17,j-17,a,4),d(I+12,j+5,I+17,j-16,i,2)}}else ve(I,j,ue==="翼"?6:10,ue==="翼"?9:8),(ue==="甲"||ue==="蛛")&&(b(I,j-6,4,me),H+=3),ue==="灵"&&m(R,I-9,j-4,I,j-15,I+10,j-4,I+1,j-6),ue==="灯"&&(l(I-8,j-7,17,3,s),l(I-5,j-10,11,3,se));if(ue==="眼"){f(I,j,7,5,i),f(I+1,j,4,4,a),l(I+1,j-3,2,7,R),l(I-2,j-2,2,2,"#fff");for(let g=0;g<5;g++)b(I+15*re(te+g*On/5),j+13*le(te+g*On/5),2,me)}else{l(Ae-5,H-2,12,4,a);for(let g of[-1,1])l(Ae+g*3,H-1,2,M.stun?1:2,M.phase===2?"#ff6271":i),l(Ae+g*3-g,H,1,1,R)}if(y>=4){for(let g of[-1,1])d(I+g*3,j-12,I+g*12,j-19,a,3),d(I+g*3,j-12,I+g*12,j-19,s,2),y===5&&b(I+g*13,j-19,2,i);b(I,j-16-pe*3,3,y===5?s:R)}const P=M.n||"";if(/鲸骨|沸血/.test(P))for(let g=0;g<7;g++){const G=1.39+g*.58,qe=Ae+10*re(G),mt=H+10*le(G);m(a,qe-4,mt,qe-6,mt-5,qe+3,mt-2,qe+2,mt+5),d(qe-3,mt-2,qe,mt+2,s,3),l(qe,mt,2,2,i)}if(/毒蛾|冰蝶|蝠|隼|蜂|狮鹫/.test(P))for(const g of[-1,1]){if(/蝶|蛾/.test(P)&&(f(I+g*13,j+5,5,5,ge),f(I+g*13,j+5,3,3,me)),/蜂/.test(P))for(const G of[4,7])l(I-3,j+G,7,2,s);if(/隼|狮鹫/.test(P))for(let G=0;G<3;G++)d(I+g*10,j-2+G*3,I+g*(22-G*2),j-7+G*5+de*5,i,2);/蝠/.test(P)&&m(a,I+g*2,j-7,I+g*6,j-14,I+g*6,j-5)}if(/钢|发条|磁极|炉卫|侦蜂|线圈|铁|撞针/.test(P)){for(let g=0;g<8;g++)l(I+11*re(te+g*ln/4),j+11*le(te+g*ln/4),2,2,s);l(I-5,j+5,10,2,a);for(let g=-3;g<=3;g+=3)l(I+g,j+5,1,2,"#ff9b36")}if(/泽母|观测者|棱镜/.test(P))for(let g of[-1,1])d(I+g*5,j+5,I+g*14,j+10+de*2,ge,3),f(I+g*14,j+10+de*2,4,3,a),f(I+g*14,j+10+de*2,3,2,me),l(I+g*14,j+9+de*2,2,3,a);if(/镜皇|赤螭|守门龙/.test(P))for(let g=0;g<5;g++){const G=I-g*3,qe=j-7+le(g)*3;m(a,G-4,qe-7,G+2,qe,G-3,qe+3),d(G-3,qe-5,G,qe,/镜皇/.test(P)?i:R,2)}if(/白鹿|双生/.test(P))for(let g of[-1,1])d(Ae+g*5,H-4,Ae+g*12,H-16,me,2),d(Ae+g*10,H-13,Ae+g*14,H-14,me,2),b(Ae+g*15,H-15,2,/双生/.test(P)&&g>0?s:R);if(/祭|医|贤者|夫人|裁决者|夜侯|琴师|伶人|德鲁伊/.test(P)&&(d(I+13,j+9,I+17,j-13,a,3),d(I+13,j+9,I+17,j-13,s),b(I+17,j-14,4,M.echo.role==="愈"?"#6affc8":me),M.echo.role==="愈"&&(l(I+16,j-17,2,7,"#fff"),l(I+14,j-15,6,2,"#fff"))),/夜侯|裁决者/.test(P))for(const g of[-1,1])for(let G=0;G<3;G++)d(I+g*9,j-7+G*4,I+g*(23-G*3),j-17+G*7+de*4,/夜侯/.test(P)?"#ae1e49":i,3);if(ue==="蛛")for(const g of[-1,1])d(I+g*5,j+5,I+g*(4+B*3),j+10,i,2);if(ue==="蕈")for(let g=0;g<5;g++)l(I-8+g*4,j-19+le(te*2+g)*2,1,2,me);const K=M.id-262,Qe=(g,G,qe,mt=1)=>{m(a,I+g,j+G,I+g+mt*11,j+G-9,I+g+mt*8,j+G+3),m(qe,I+g+mt*2,j+G,I+g+mt*10,j+G-7,I+g+mt*7,j+G+2)},ot=(g,G,qe)=>{d(I+g,j+G,I+g-7,j+G-5,a,4),d(I+g-7,j+G-5,I+g-18-Be,j+G-2,a,4),d(I+g,j+G,I+g-7,j+G-5,qe,2),d(I+g-7,j+G-5,I+g-18-Be,j+G-2,qe,2)},Be=Ve(de*2);if(K===1)for(let g=0;g<7;g++){const G=g*On/7+te*.39;d(I,j-10,I+re(G)*10,j-14+le(G)*7,i),f(I+re(G)*10,j-14+le(G)*7,2,2,"#fdf8df")}if([2,46].includes(K)&&m(s,I+3,j+1,I+11,j+2,I+6,j+5),K===3)for(const g of[-1,1])l(I+g*11-5,j-14,9,6,a),l(I+g*11-4,j-13,7,5,"#c6ad91"),l(I+g*11-1,j-13,1,4,i);if(K===0||K===5){const g=K===5?13:10;for(let G=0;G<8;G++){const qe=1.27+G*.55,mt=Ae+g*re(qe),nt=H+g*le(qe);m(a,mt-8,nt-6,mt+3,nt-4,mt+4,nt+4,mt-2,nt+5),m(G%2?"#cf6037":s,mt-6,nt-5,mt+2,nt-3,mt+3,nt+3,mt-2,nt+4),d(mt-5,nt-5,mt,nt-2,i)}d(I-17,j-6-de*6,I-22,j-9-de*6,s,4),K===5&&(m(a,Ae-8,H-6,Ae-10,H-16,Ae-3,H-11,Ae,H-18,Ae+4,H-11,Ae+9,H-16,Ae+7,H-6),l(Ae-7,H-10,14,4,s),b(Ae,H-9,3,R));for(const G of[-1,1])l(Ae+G*3,H-2,2,2,i)}if(K===4&&Qe(9,-11,i),[6,10,50].includes(K))for(const g of[-1,1]){if(K===10&&d(I+g*16,j-3,I+g*24,j-25+Be,me),K===50)for(let G=0;G<4;G++)b(I+g*(18+G),j-13+G*7,2,me);K===6&&f(I+g*8,j-8,4,4,"#bfee57")}if((K===7||K===34)&&(Qe(-6,-7,me,-1),m(i,I+6,j-5,I+16,j-5,I+13,j+1,I+12,j-4,I+8,j+1),K===34))for(let g=0;g<5;g++)d(I+1-g*3,j-5+g*2,I+3-g*3,j+2+g*2,i,2);if(K===8||K===38||K===41)for(let g=-2;g<=2;g++){const G=K===38?["#ff7f79",s,i,"#8dffd1","#cca0ff"][g+2]:K===41?s:ge;f(I+g*5,j-8+Me(g),2,3,G),K===41&&b(I+g*5,j-20+Me(g)*3+Be,2,i)}if([11,53].includes(K))for(let g of[-1,1])for(let G=0;G<4;G++){const qe=te*.92+G*.66,mt=I+g*(15+G*3),nt=j+le(qe)*13;K===11?(f(mt,nt,4,4,a),f(mt,nt,3,2,i),l(mt-1,nt-2,2,5,R)):(d(I+g*13,j+8,mt,nt,R),b(mt,nt,3,G%2?i:L))}if([13,16,17,19,43,54].includes(K)&&(K!==19&&ot(0,-17,K===54?"#e5ffff":K===43?s:"#ed5252"),K===19&&(f(I,j-11,9,8,a),d(I-4,j-8,I+3,j-8,"#c96cff",2)),K===16||K===17))for(const g of[-1,1]){const G=I+g*14,qe=j-12;if(l(G-4,qe-6,8,11,a),l(G-3,qe-6,6,10,c),l(G-2,qe-6,4,2,"#ff6031"),K===17)for(let mt=0;mt<3;mt++)l(G-2+g*Be,qe-9-3*mt,3,2,mt===1?s:"#ee6554")}if(K===15||K===45||K===55||K===48){if(K===15)for(let g=0;g<12;g++)l(I+16*re(g*ln/6),j+16*le(g*ln/6),2,2,i);if(K===45&&l(I-10,j+9,21,5,s),K===55)for(const g of[-1,1])b(I+g*9,j-9,6,R);K===48&&b(I,j-11,4,me)}if((K===20||K===26||K===39)&&(l(I-5,j-14,10,5,K===20?i:ge),b(I,j-17+Be,5,K===20?"#ffa839":K===26?"#ffef61":"#7efdff")),K===21)for(let g=0;g<5;g++)d(I-11+g*3,j-8-g,I-11+g*3,j+6,g%2?i:s);if(K===22||K===40){for(const g of[-1,1]){m(a,I+g*6,j+1,I+g*17,j+15,I,j+14),m(ge,I+g*6,j+2,I+g*15,j+14,I,j+12);for(let G=0;G<3;G++)f(I+g*(6+3*G),j-9-G*2,3,4,K===22?"#dc3566":"#ed9efb")}b(I,j+6,3,i)}if(K===24||K===27||K===28)for(let g=0;g<4;g++){const G=I-4-g*3,qe=j-3-g;m("#ff5a2f",G-5,qe-8-Be,G+2,qe,G-1,qe+4),l(G-2,qe-2,2,4,s)}if([14,25,42,52].includes(K))for(const g of[-1,1]){const G=I+g*(14+ie*4),qe=j-6+B*7;K===14||K===52?(f(G,qe,6,5,a),f(G,qe,5,4,ge),m(i,G-4,qe,G+3,qe-10,G+4,qe-2,G+8,qe+1,G+2,qe+2)):b(G,qe-4,K===25?4:6,K===25?"#ff522d":s)}if(K===30||K===37)for(let g=0;g<(K===30?1:3);g++){const G=I-20-g*3,qe=j-7-g*6+Be;d(I-8,j,G,qe,a,8),d(I-8,j,G,qe,ge,6),d(G,qe,G-4,qe-4,i,4)}if(K===32||K===51||K===56)for(let g of[-1,1])K===32&&Qe(g*4,-6,i,g),K===51&&b(I+g*15,j-12+Be,4,s),K===56&&ot(5,-9,i);if(K===36&&m(ge,I-10,j-10,I-8,j-23,I+9,j-12),K===44)for(const g of[-1,1])Qe(g*2,-3,i,g);if(K===49)for(let g=0;g<5;g++)b(I-11+g*3,j+8-g*2,2,R);if(K===57&&(f(I-9,j-7,6,6,a),f(I-9,j-7,5,5,i),l(I-10,j-8,5,2,a)),K===59)for(let g=0;g<5;g++)b(I-18+g*8,j-24+le(te*2+g)*3,4,g%2?i:"#74ceff");if(K===29)for(let g=0;g<5;g++)d(I-9-g*3,j+2,I-12-g*3,j-6-Be,g%2?s:"#da3a20",3);if(M.phase===2)for(let g=0;g<4;g++)b(20*re(te*3+ln*g/2),j+15*le(te*3+ln*g/2),2,s)}function T(M,te,J=!1){var R;o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,88,64),o.translate(40,55);const Ce=J?(te%1.14-.44)/.42:M.wind?-M.wind.left/Xe(.001,M.wind.d):M.slash>0?1-M.slash/.29:2,ie=ge=>st(ge)**2*(3-2*st(ge)),B=+!!M.moving,pe=B*le(M.stride||0),ue=Ce<0?ie((Ce+1)*2.1)*(1-ie((Ce+.14)/.14)):0,y=ie((Ce+.14)/.16)*(1-ie((Ce-.19)/.76)),L=(R=M.wind)!=null&&R.s.k?ue:0;return(M.echo?k:w)(M,te,pe,B,ue,y,L),e}function X(M){const te=[M.id,M.echoLook,M.w,za,M.echoRace].join();return n.has(te)||n.set(te,T(M,.7).toDataURL()),'<span class="epFace" style="--c:'+Pn[M.el]+'"><img alt="" src="'+n.get(te)+'"></span>'}function F(M,te,J,Ce,ie,B,pe,ue){ue.save(),ue.translate(Ve(te),Ve(J)),ue.scale(ie*Ce,Ce*(ue===A?_n:1)),ue.imageSmoothingEnabled=!1,ue.drawImage(T(M,B,pe),-40,-55),ue.restore()}function N(){if(location.protocol==="file:"||!Oa("echoAtlas"))return null;const M=Di("echoAtlas");return M.complete&&M.naturalWidth===880&&M.naturalHeight===640?M:null}function E(M,te,J,Ce,ie,B,pe,ue){const y=N(),L=M.echo?M.id-262:60+M.echoLook;if(!y)return F(M,te,J,Ce,ie,B,pe,ue);ue.save(),ue.translate(Ve(te),Ve(J)),ue.scale(ie*Ce,Ce),ue.imageSmoothingEnabled=!1,ue.drawImage(y,L%10*88,Math.floor(L/10)*64,88,64,-40,-55,88,64),ue.restore()}function U(M){if(!n.has(M)){pi.width=144;const te=document.createElement("canvas");te.width=88,te.height=64,Mr(Ut(M,1,!0,null),38,55,1.05,1,.7,!1,te.getContext("2d")),n.set(M,te.toDataURL())}return'<span class="epFace"><img alt="" src="'+n.get(M)+'"></span>'}return{draw:F,face:X,render:T,still:E,atlas:N,classic:U}})(),Sr=(()=>{const e=new Map,n="#bcf5ff",o="#fffbd9",a="#ffcc6a";let i=null,c=null,s=-1,l=110;const d=()=>Ue>=8&&Ue<=17?Ue-8:{0:0,1:7,2:6,3:0,4:4,5:5,6:2,7:3,8:8,9:1,10:7,11:8,12:6}[Jn]??0;function f(ie,B,pe,ue,y,L,R=!1){const ge=m();if(!ge)return!1;const se=B*2+Number(R);if(!e.has(se)){const me=document.createElement("canvas");me.width=768,me.height=201;const I=me.getContext("2d"),de=ge.naturalWidth/2,O=ge.naturalHeight/5;if(I.drawImage(ge,B%2*de+3,Math.floor(B/2)*O+4,de-6,O-8,0,0,768,201),R){const j=I.createLinearGradient(0,0,0,201);j.addColorStop(0,"#050d29"),j.addColorStop(.53,"#050d29"),j.addColorStop(.74,"#050d29bc"),j.addColorStop(1,"#050d2900"),I.globalCompositeOperation="destination-in",I.fillStyle=j,I.fillRect(0,0,768,201)}e.size>=8&&e.delete(e.keys().next().value),e.set(se,me)}return ie.drawImage(e.get(se),pe,ue,y,L),!0}function m(){const ie=Di("panorama");return ie.naturalWidth>=768&&Me(ie.naturalWidth/ie.naturalHeight-1.5)<.04?ie:null}function b(ie=0){const B=m();if(!B||ie===s)return;const pe=Fe("tide");s<0&&pe.style.setProperty("--panorama",'url("'+B.src+'")'),s=ie,pe.style.setProperty("--portrait-land",(ie%2?79:21)+"% "+Math.floor(ie/2)*25+"%"),pe.style.setProperty("--horizon",ie%2*100+"% "+Math.floor(ie/2)*25+"%")}function w(ie){var ue,y,L;if(!Bo)return;const B=(((ue=ie==null?void 0:ie.journal)==null?void 0:ue.地点)||"")+" "+(((L=(y=ie==null?void 0:ie.journal)==null?void 0:y.地理)==null?void 0:L.区域)||""),pe=Vd.findIndex(R=>B.includes(R.title));b(pe>=0?pe:/雪|冰|霜/.test(B)?5:/沼|泽/.test(B)?1:/矿|铁|机炉/.test(B)?2:/龙|熔|火/.test(B)?4:/血|绯红|黑曜/.test(B)?3:/夜|星|虚空/.test(B)?8:/森林|精灵|菌|林地/.test(B)?6:/王都|圣堂|帝国|神殿/.test(B)?7:0)}function k(){function ie(){Xt.hidden?w(Ke):b(d())}for(const B of["panorama","echoAtlas"]){if(B==="echoAtlas"&&location.protocol==="file:")continue;const pe=Di(B);pe.naturalWidth?ie():pe.addEventListener("load",ie,{once:!0})}}function T(){if(lt!=="fight"||!hn.follow||!fn||nl||Fa||!m())return;A.save(),A.setTransform(on.width/1e3,0,0,on.height/535,0,0);const ie=st((hn.z-.48)*3.5),B=Xt.classList.contains("observing");A.globalAlpha=ie*(B?.99:.87),A.imageSmoothingEnabled=!0;const pe=un?0:st((500-hn.x)*.068,-62,62),ue=Ie(...jn.filter(L=>et(L)&&Me(L.x-hn.x)*hn.z<505).map(L=>267.5+(L.y-hn.y)*zr()).filter(L=>L>0)),y=un?106:st(ue-18,63,B?178:138);l+=st((y-l)*.096,-3.4,2.3),f(A,d(),-64+pe,l-184,1128,185,!0),A.restore()}function X(){i=c=null,l=110}function F(ie,B){var pe;un||B.k!==2||(pe=ie.init37)!=null&&pe.hide||i&&oe-i.time<.68&&ie!==Q||(i={time:oe,unit:ie,skill:B},(ie===Q||ie.boss)&&(Il=Xe(.105,Il)))}function N(ie,B,pe){un||!B.k||!pe||B.k===2&&(c={time:oe,col:Pn[B.el]||a})}function E(){if(un||lt!=="fight")return;if(c&&oe-c.time<.47){const I=st(1-(oe-c.time)/.47);A.save(),A.globalAlpha=I*.19;const de=A.createRadialGradient(500,258,40,500,258,590);de.addColorStop(0,c.col+"00"),de.addColorStop(1,c.col),Ct(de,0,0,1e3,535),A.restore()}if(!i)return;const ie=st((oe-i.time)/1.05);if(ie>=1)return;const{unit:B,skill:pe}=i,ue=Pn[pe.el]||n,y=B.enemy?-1:1,L=st(ie*6),R=st((1-ie)*5);A.save(),A.translate(B.enemy?989:11,Sn?327:374),A.scale(Sn?1.12:.89,(Sn?1.12:.89)*_n),A.translate(y*(-83*(1-L)**3+22*(1-R)),0),A.globalAlpha=R*L,A.save(),A.scale(y,1);const ge=A.createLinearGradient(0,0,350,0);ge.addColorStop(0,"#0b1022f7"),ge.addColorStop(.62,"#15152eef"),ge.addColorStop(1,"#1e223600"),Je([0,-34,366,-34,306,37,0,37],ge,1,!0);for(let I=0;I<3;I++)Je([0,-33+I*34,323-I*13,-33+I*34],I===1?ue+"33":ue,I===1?1:1.4);for(let I=0;I<13;I++)Ct(I%3?ue:a,(I*63+ie*144)%316,I%2?-31:33,3,2);A.restore();const se=y*88,me=B.enemy?"right":"left";Mr(B,y*38,29,1.38,y,ie*.82,!0,A),ni(se,-17,U(B.n,8),ue,17,!0,me,"serif",198),ni(se,14,U(pe.n,10),o,29,!0,me,"serif",216),A.restore()}function U(ie,B){return Array.from(String(ie||"")).slice(0,B).join("")}function M(ie){var R;const B=ie.wind;if(!((R=B==null?void 0:B.s)!=null&&R.k)||un||!et(ie))return;const pe=Pn[B.s.el]||n,ue=B.s.k===2,y=st(1-B.left/Xe(.01,B.d)),L=(ue?87:45)*(1.26-.45*y);A.save(),A.translate(ie.x,ie.y-1),A.globalAlpha=st(4*y)*.84,A.save(),A.scale(1,.45),A.rotate(y*1.2+ie.i),ft(0,0,L,pe,2),ft(0,0,L*.87,o,1.5);for(let ge=0;ge<6;ge++)A.rotate(On/6),Je([L*.55,0,L*.91,-6,L*1.16,0,L*.91,6],pe,1,!0),ue&&Je([L*.78,0,-L*.39,L*.68,-L*.39,-L*.68,L*.78,0],pe+"72",1.6);A.restore();for(let ge=0;ge<(ue?12:5);ge++){const se=(y+ge*.27)%1,me=re(ge*7.42+y)*L*(1-se*.6),I=-se*112+le(ge)*16;Ct(pe,me,I,4,8),Ct(o,me,I,2,3)}A.restore()}function te(ie,B,pe,ue,y,L){const R=Xe(1,nn(pe,ue)),ge=-ue/R*y,se=pe/R*y;Je([ie,B,ie+pe*.36+ge,B+ue*.36+se,ie+pe,B+ue,ie+pe*.36-ge,B+ue*.36-se],L,1,!0),Je([ie,B,ie+pe*.36+ge*.83,B+ue*.36+se*.83,ie+pe,B+ue],o,1,!0)}function J(ie,B,pe,ue,y,L,R){const ge=[],se=[];for(let I=0;I<=22;I++){const de=I/22,O=ue+y*de,j=le(de*ln)*R;ge.push(ie+pe*re(O),B+pe*le(O)),se.push(ie+(pe-j)*re(O),B+(pe-j)*le(O))}const me=[];for(let I=se.length-2;I>=0;I-=2)me.push(se[I],se[I+1]);Je([...ge,...me],L,1,!0),Je(ge,o,2.2)}function Ce(ie,B){if(un||ie.look==null)return!1;const pe=ie.look,ue=ie.color||a,y=1-B,L=1-y**3,R=le(B*ln),ge=ie.face||1;A.save(),A.translate(ie.x,ie.y-8),A.scale(ge,_n),A.globalAlpha=st(y*3);const se=ie.r||142;if(ft(0,0,se*L,ue,3,.42,ue+"1d"),ft(0,0,se*L*.87,o,1.4,.42),ma(0,-46,ue,145,R*.59),pe===0||pe===6)for(let me=0;me<5;me++){const I=st(3.35*(B-me*.12));if(I<=0||I>=1)continue;A.save(),A.rotate((me%2?1:-1)*(.2+me*.47)),A.globalAlpha=le(I*ln);const de=-224+400*I;te(de,-47,-233,-14,12,ue),J(-41,-28,90+me*8,-2.36+I*3,-1.93,me%2?o:ue,12),ma(de,-48,ue,64,.7),A.restore()}else if(pe===1||pe===5)for(let me=0;me<8;me++){const I=st((B-.067*me)*3.35),de=140*le(me*13),O=35*re(me*7)-285*(1-I);I<=0||I>=1||(te(de,O,61,-175,6,ue),ma(de,O,ue,39,.87),pe===1?Je([de,O,de+33,O-38,de+19,O-43,de+54,O-78,de+33,O-85,de+85,O-165],o,3):J(de,O,45*I,-I*4,3,ue,6))}else if(pe===2){const me=st(B*2.8),I=(1-me)*171,de=-45-(1-me)*288;me<1&&(te(I,de,149,-238,36,"#ff6834"),ft(I,de,30,null,0,1,o),ma(I,de,"#ff7948",94,.79));for(let O=-4;O<=4;O++){const j=st((B-.27-Me(O)*.06)*2.1),ve=le(j*ln);ve<.01||(te(O*31,9,O*18,-ve*(149+41*re(O*14)),21*ve,"#ff7139"),ma(O*31,-28,ue,68,ve*.74))}}else if(pe===3)for(let me=-3;me<=3;me++){const I=me*.41+B*.65,de=132*le(I),O=47*re(I),j=28*R;Je([de-j,O-102*R,de+j,O-102*R,de+j,O-24*R,de,O,de-j,O-24*R,de-j,O-102*R],a,3),te(de,O-55*R,0,-42*R,8*R,ue)}else if(pe===4){for(const me of[-1,1])for(let I=0;I<6;I++){const de=me*24,O=-25-I*11;te(de,O,me*(123-I*6)*R,-(I*14+4)*R,10,ue)}ma(0,-90,o,87,.52*R),Zt(0,-90,54*R,o)}for(let me=0;me<19;me++){const I=me*7.23,de=re(I)*L*(100+me*5),O=-23+le(I)*L*78-133*R;Ct(me%2?o:ue,de,O,4,6)}return A.restore(),!0}return{location:()=>b(d()),prepare:k,sky:f,journal:w,horizon:T,cast:F,burst:N,charge:M,cinematic:E,finale:Ce,reset:X}})();function Nd(){Fe("folio11").hidden=!!(bi(Ke)||qa()||hr||Ga||ca.hasAttribute("data-wait"))}if(Za.ready(e=>u(e).filter(n=>n.src==="items"&&!n.lock&&n.left>0).map(n=>({...n.v,name:n.name,count:n.left})),(e,n)=>n?yl(n,(Ke==null?void 0:Ke.journal)||{}):Fl(e),(e,n)=>{var o,a;ro=$i=n,as=Bi=e,Ti=!1,Ir.add(e),wi();try{Promise.resolve((a=(o=ut==null?void 0:ut.storage)==null?void 0:o.set)==null?void 0:a.call(o,"tide10.record",{id:e,text:n,brief:n,recent:[...Ir].slice(-50)})).catch(()=>{})}catch{}},()=>wi(),()=>{Za.local&&ha.hidden&&na(0)}),tn("folio11",()=>{Fe("folio11").hidden||Za.album()}),tn("entry",()=>{if(bi(Ke)){if(qa())return Za.prior($i);if(!Qn)return ao();Za.story(Ke)}}),tn("a15fight",()=>$e.click()),Xt.hidden=!!ut,Xt.hidden=!0,Fe("seal").hidden=!1,Fe("mods").hidden=!0,Fe("log").before(Fe("mods")),ca.hidden=!1,$e.hidden=!0,Fe("hide").hidden=!1,un=io,Fe("tide").classList.add("idle"),qs(),wi(),(async()=>{var e,n;try{let o=ut?await((n=(e=ut.storage)==null?void 0:e.get)==null?void 0:n.call(e,Ho)):null;Oo||typeof(o==null?void 0:o.on)!="boolean"||Qi!==null&&!o.pending||(di(o.on,!1),o.pending&&Qi!==o.on||(xi=!1))}catch{}})(),requestAnimationFrame(function e(n){requestAnimationFrame(e);let o=Ie(.09,(n-qd)/1e3);qd=n,!Bt.hidden&&Kr&&Fe("demo")&&n-jd>=19&&((function(a){let i=Fe("demo").getContext("2d"),c=(a-Us)/1e3;if(i.clearRect(0,0,288,224),nr>=4){let s=A,l=_n,d=Kr,f=d.kit.find(w=>nr===5?w.asc:w.k===2&&!w.asc)||d.kit.slice(-1)[0],m=Pn[f.el],b=c%2.7;A=i,_n=1,A.save();try{let w=nr===5?142:f.aid?98:188;if(b<1&&js(72,169,46,m,c),nr===5&&xo(d,72,172,c),d.id===228&&(d.burning=b>.88?oe+1:0),Mr(d,72,172,2.7,1,b<.65?0:Ie(1.13,b-.65),!0,i),b>=.96){let k=st((b-.96)/1.45);if(k<1){let T={x:w,y:134,r:78,color:m,sig:d.id,big:!0,tag:f.tag||f.el,k:2,mode:f.el,el:f.el,face:1};nr===5&&(T.asc=!0),(T.asc||d.id<12||d.id>=64&&d.id<=74||d.id>=196)&&Zl(T,k),T.asc||(T.style=zl(f),T.r=82,ki(T,k))}}ni(144,202,f.n,m,16,!0,"center","serif",251)}finally{i.restore(),A=s,_n=l}return}nr===3&&(c*=.38),Kr.moving=nr===1,Kr.stride=11*c,Mr(Kr,108,194,4,1,c,nr>=2,i)})(n),jd=n),fa.hidden&&!Xt.hidden&&!document.hidden&&Bt.hidden&&Q&&on.clientHeight>0&&on.clientWidth>0}),(async function(){var e,n;try{let o=await((n=(e=ut==null?void 0:ut.storage)==null?void 0:e.get)==null?void 0:n.call(e,"leaf15"));os||typeof o!="string"||(Eo=o,Fe("m15")&&(Fe("m15").value=o))}catch{}})(),(async function(){var e,n;try{let o=ut?await((n=(e=ut.storage)==null?void 0:e.get)==null?void 0:n.call(e,ws)):[];wa=Cn(o).filter(a=>a&&typeof a.key=="string"&&Number.isSafeInteger(a.qty)&&a.qty>0&&a.qty<=a.before&&typeof a.id=="string")}catch{}finally{r=!1,v(Ke),D()}})(),ut||(Ke={}),ut){Promise.resolve().then(Ro);const e=setInterval(()=>fo||!ca.isConnected?clearInterval(e):Ro(),1300);bo();try{Promise.resolve((Ed=(As=ut.storage)==null?void 0:As.get)==null?void 0:Ed.call(As,"tide10.record")).then(n=>{if(!ro&&(n!=null&&n.text)){ro=n.text,as=Bi=n.id,$i=n.brief||n.text;for(let o of Cn(n.recent))Ir.add(o);Ir.add(n.id),ze&&qa()&&ze.encounter.id===n.id&&(Po(),$e.hidden=!0,Xt.hidden||(ut?dr():na(4))),qa()&&($e.hidden=!1,$e.textContent="战果 · 写入聊天"),Er(Ke||{}),wi()}}).catch(()=>{})}catch{}}})(),document.getElementById("tide").setAttribute("data-qy-ready",""),document.body.dataset.gallery&&Za.album()})()});
