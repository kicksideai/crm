import { openBlock as c, createElementBlock as m, mergeProps as P, createElementVNode as o, renderSlot as R, createTextVNode as A, toDisplayString as j, resolveComponent as vt, resolveDirective as Ut, withDirectives as $, createBlock as U, resolveDynamicComponent as jt, withCtx as G, createCommentVNode as h, normalizeClass as et, computed as q, createVNode as C, Transition as oe, Fragment as Z, defineComponent as ht, reactive as zt, onMounted as Nt, unref as v, withKeys as re, vModelText as O, renderList as tt, vModelSelect as X, vModelCheckbox as yt, ref as H } from "vue";
import { d as at, s as Ht, o as It, D as ae, a9 as ie, aa as le, b as se, e as W, ab as de, ac as ue, ad as ce, ae as be, af as pe } from "./crm-api-CPkGlqUn.js";
import { Icon as S } from "@iconify/vue";
import { loadByTagName as me, host as I } from "@wippy-fe/proxy";
import { s as kt, B as Ct, b as Wt, c as Kt, d as Et, f as dt, R as qt, L as fe, e as rt, v as st, g as ge, U as ye, I as Bt, h as ve, r as Zt, i as he, j as ke, k as Ce, C as we, m as xe, S as $e, _ as Se, x as St, n as je } from "./wc-runtime-Be-ICKk2.js";
var Yt = {
  name: "TimesIcon",
  extends: kt
};
function _e(t) {
  return ze(t) || De(t) || Pe(t) || Le();
}
function Le() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Pe(t, e) {
  if (t) {
    if (typeof t == "string") return _t(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _t(t, e) : void 0;
  }
}
function De(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function ze(t) {
  if (Array.isArray(t)) return _t(t);
}
function _t(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
  return a;
}
function Ee(t, e, n, a, s, i) {
  return c(), m("svg", P({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), _e(e[0] || (e[0] = [o("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Yt.render = Ee;
var Xt = {
  name: "WindowMaximizeIcon",
  extends: kt
};
function Ie(t) {
  return Me(t) || Oe(t) || Ae(t) || Be();
}
function Be() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ae(t, e) {
  if (t) {
    if (typeof t == "string") return Lt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Lt(t, e) : void 0;
  }
}
function Oe(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Me(t) {
  if (Array.isArray(t)) return Lt(t);
}
function Lt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
  return a;
}
function Fe(t, e, n, a, s, i) {
  return c(), m("svg", P({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Ie(e[0] || (e[0] = [o("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xt.render = Fe;
var Gt = {
  name: "WindowMinimizeIcon",
  extends: kt
};
function Te(t) {
  return Ne(t) || Ue(t) || Ve(t) || Re();
}
function Re() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ve(t, e) {
  if (t) {
    if (typeof t == "string") return Pt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Pt(t, e) : void 0;
  }
}
function Ue(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Ne(t) {
  if (Array.isArray(t)) return Pt(t);
}
function Pt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
  return a;
}
function He(t, e, n, a, s, i) {
  return c(), m("svg", P({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Te(e[0] || (e[0] = [o("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Gt.render = He;
var Jt = {
  name: "SpinnerIcon",
  extends: kt
};
function We(t) {
  return Ye(t) || Ze(t) || qe(t) || Ke();
}
function Ke() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function qe(t, e) {
  if (t) {
    if (typeof t == "string") return Dt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Dt(t, e) : void 0;
  }
}
function Ze(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Ye(t) {
  if (Array.isArray(t)) return Dt(t);
}
function Dt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
  return a;
}
function Xe(t, e, n, a, s, i) {
  return c(), m("svg", P({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), We(e[0] || (e[0] = [o("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Jt.render = Xe;
var Ge = `
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }
`, Je = {
  root: function(e) {
    var n = e.props, a = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Kt(n.value) && String(n.value).length === 1,
      "p-badge-dot": Wt(n.value) && !a.$slots.default,
      "p-badge-sm": n.size === "small",
      "p-badge-lg": n.size === "large",
      "p-badge-xl": n.size === "xlarge",
      "p-badge-info": n.severity === "info",
      "p-badge-success": n.severity === "success",
      "p-badge-warn": n.severity === "warn",
      "p-badge-danger": n.severity === "danger",
      "p-badge-secondary": n.severity === "secondary",
      "p-badge-contrast": n.severity === "contrast"
    }];
  }
}, Qe = Ct.extend({
  name: "badge",
  style: Ge,
  classes: Je
}), tn = {
  name: "BaseBadge",
  extends: Et,
  props: {
    value: {
      type: [String, Number],
      default: null
    },
    severity: {
      type: String,
      default: null
    },
    size: {
      type: String,
      default: null
    }
  },
  style: Qe,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function ut(t) {
  "@babel/helpers - typeof";
  return ut = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, ut(t);
}
function At(t, e, n) {
  return (e = en(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function en(t) {
  var e = nn(t, "string");
  return ut(e) == "symbol" ? e : e + "";
}
function nn(t, e) {
  if (ut(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(t, e);
    if (ut(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Qt = {
  name: "Badge",
  extends: tn,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return dt(At(At({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, on = ["data-p"];
function rn(t, e, n, a, s, i) {
  return c(), m("span", P({
    class: t.cx("root"),
    "data-p": i.dataP
  }, t.ptmi("root")), [R(t.$slots, "default", {}, function() {
    return [A(j(t.value), 1)];
  })], 16, on);
}
Qt.render = rn;
var an = `
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: " ";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;
function ct(t) {
  "@babel/helpers - typeof";
  return ct = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, ct(t);
}
function K(t, e, n) {
  return (e = ln(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function ln(t) {
  var e = sn(t, "string");
  return ct(e) == "symbol" ? e : e + "";
}
function sn(t, e) {
  if (ct(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(t, e);
    if (ct(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var dn = {
  root: function(e) {
    var n = e.instance, a = e.props;
    return ["p-button p-component", K(K(K(K(K(K(K(K(K({
      "p-button-icon-only": n.hasIcon && !a.label && !a.badge,
      "p-button-vertical": (a.iconPos === "top" || a.iconPos === "bottom") && a.label,
      "p-button-loading": a.loading,
      "p-button-link": a.link || a.variant === "link"
    }, "p-button-".concat(a.severity), a.severity), "p-button-raised", a.raised), "p-button-rounded", a.rounded), "p-button-text", a.text || a.variant === "text"), "p-button-outlined", a.outlined || a.variant === "outlined"), "p-button-sm", a.size === "small"), "p-button-lg", a.size === "large"), "p-button-plain", a.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", K({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, un = Ct.extend({
  name: "button",
  style: an,
  classes: dn
}), cn = {
  name: "BaseButton",
  extends: Et,
  props: {
    label: {
      type: String,
      default: null
    },
    icon: {
      type: String,
      default: null
    },
    iconPos: {
      type: String,
      default: "left"
    },
    iconClass: {
      type: [String, Object],
      default: null
    },
    badge: {
      type: String,
      default: null
    },
    badgeClass: {
      type: [String, Object],
      default: null
    },
    badgeSeverity: {
      type: String,
      default: "secondary"
    },
    loading: {
      type: Boolean,
      default: !1
    },
    loadingIcon: {
      type: String,
      default: void 0
    },
    as: {
      type: [String, Object],
      default: "BUTTON"
    },
    asChild: {
      type: Boolean,
      default: !1
    },
    link: {
      type: Boolean,
      default: !1
    },
    severity: {
      type: String,
      default: null
    },
    raised: {
      type: Boolean,
      default: !1
    },
    rounded: {
      type: Boolean,
      default: !1
    },
    text: {
      type: Boolean,
      default: !1
    },
    outlined: {
      type: Boolean,
      default: !1
    },
    size: {
      type: String,
      default: null
    },
    variant: {
      type: String,
      default: null
    },
    plain: {
      type: Boolean,
      default: !1
    },
    fluid: {
      type: Boolean,
      default: null
    }
  },
  style: un,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function bt(t) {
  "@babel/helpers - typeof";
  return bt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, bt(t);
}
function T(t, e, n) {
  return (e = bn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function bn(t) {
  var e = pn(t, "string");
  return bt(e) == "symbol" ? e : e + "";
}
function pn(t, e) {
  if (bt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(t, e);
    if (bt(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var te = {
  name: "Button",
  extends: cn,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(e) {
      var n = e === "root" ? this.ptmi : this.ptm;
      return n(e, {
        context: {
          disabled: this.disabled
        }
      });
    }
  },
  computed: {
    disabled: function() {
      return this.$attrs.disabled || this.$attrs.disabled === "" || this.loading;
    },
    defaultAriaLabel: function() {
      return this.label ? this.label + (this.badge ? " " + this.badge : "") : this.$attrs.ariaLabel;
    },
    hasIcon: function() {
      return this.icon || this.$slots.icon;
    },
    attrs: function() {
      return P(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
    },
    asAttrs: function() {
      return this.as === "BUTTON" ? {
        type: "button",
        disabled: this.disabled
      } : void 0;
    },
    a11yAttrs: function() {
      return {
        "aria-label": this.defaultAriaLabel,
        "data-pc-name": "button",
        "data-p-disabled": this.disabled,
        "data-p-severity": this.severity
      };
    },
    hasFluid: function() {
      return Wt(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return dt(T(T(T(T(T(T(T(T(T(T({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return dt(T(T({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return dt(T(T({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Jt,
    Badge: Qt
  },
  directives: {
    ripple: qt
  }
}, mn = ["data-p"], fn = ["data-p"];
function gn(t, e, n, a, s, i) {
  var x = vt("SpinnerIcon"), k = vt("Badge"), g = Ut("ripple");
  return t.asChild ? R(t.$slots, "default", {
    key: 1,
    class: et(t.cx("root")),
    a11yAttrs: i.a11yAttrs
  }) : $((c(), U(jt(t.as), P({
    key: 0,
    class: t.cx("root"),
    "data-p": i.dataP
  }, i.attrs), {
    default: G(function() {
      return [R(t.$slots, "default", {}, function() {
        return [t.loading ? R(t.$slots, "loadingicon", P({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (c(), m("span", P({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (c(), U(x, P({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : R(t.$slots, "icon", P({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (c(), m("span", P({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": i.dataIconP
          }, t.ptm("icon")), null, 16, mn)) : h("", !0)];
        }), t.label ? (c(), m("span", P({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": i.dataLabelP
        }), j(t.label), 17, fn)) : h("", !0), t.badge ? (c(), U(k, {
          key: 3,
          value: t.badge,
          class: et(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : h("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[g]]);
}
te.render = gn;
var yn = Ct.extend({
  name: "focustrap-directive"
}), vn = ge.extend({
  style: yn
});
function pt(t) {
  "@babel/helpers - typeof";
  return pt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, pt(t);
}
function Ot(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(s) {
      return Object.getOwnPropertyDescriptor(t, s).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function Mt(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Ot(Object(n), !0).forEach(function(a) {
      hn(t, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Ot(Object(n)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return t;
}
function hn(t, e, n) {
  return (e = kn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function kn(t) {
  var e = Cn(t, "string");
  return pt(e) == "symbol" ? e : e + "";
}
function Cn(t, e) {
  if (pt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(t, e);
    if (pt(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var wn = vn.extend("focustrap", {
  mounted: function(e, n) {
    var a = n.value || {}, s = a.disabled;
    s || (this.createHiddenFocusableElements(e, n), this.bind(e, n), this.autoElementFocus(e, n)), e.setAttribute("data-pd-focustrap", !0), this.$el = e;
  },
  updated: function(e, n) {
    var a = n.value || {}, s = a.disabled;
    s && this.unbind(e);
  },
  unmounted: function(e) {
    this.unbind(e);
  },
  methods: {
    getComputedSelector: function(e) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(e ?? "");
    },
    bind: function(e, n) {
      var a = this, s = n.value || {}, i = s.onFocusIn, x = s.onFocusOut;
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(k) {
        k.forEach(function(g) {
          if (g.type === "childList" && !e.contains(document.activeElement)) {
            var l = function(y) {
              var w = Bt(y) ? Bt(y, a.getComputedSelector(e.$_pfocustrap_focusableselector)) ? y : st(e, a.getComputedSelector(e.$_pfocustrap_focusableselector)) : st(y);
              return Kt(w) ? w : y.nextSibling && l(y.nextSibling);
            };
            rt(l(g.nextSibling));
          }
        });
      }), e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_mutationobserver.observe(e, {
        childList: !0
      }), e.$_pfocustrap_focusinlistener = function(k) {
        return i && i(k);
      }, e.$_pfocustrap_focusoutlistener = function(k) {
        return x && x(k);
      }, e.addEventListener("focusin", e.$_pfocustrap_focusinlistener), e.addEventListener("focusout", e.$_pfocustrap_focusoutlistener);
    },
    unbind: function(e) {
      e.$_pfocustrap_mutationobserver && e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_focusinlistener && e.removeEventListener("focusin", e.$_pfocustrap_focusinlistener) && (e.$_pfocustrap_focusinlistener = null), e.$_pfocustrap_focusoutlistener && e.removeEventListener("focusout", e.$_pfocustrap_focusoutlistener) && (e.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(e) {
      this.autoElementFocus(this.$el, {
        value: Mt(Mt({}, e), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(e, n) {
      var a = n.value || {}, s = a.autoFocusSelector, i = s === void 0 ? "" : s, x = a.firstFocusableSelector, k = x === void 0 ? "" : x, g = a.autoFocus, l = g === void 0 ? !1 : g, f = st(e, "[autofocus]".concat(this.getComputedSelector(i)));
      l && !f && (f = st(e, this.getComputedSelector(k))), rt(f);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, a = e.currentTarget, s = e.relatedTarget, i = s === a.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? st(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_lasthiddenfocusableelement;
      rt(i);
    },
    onLastHiddenElementFocus: function(e) {
      var n, a = e.currentTarget, s = e.relatedTarget, i = s === a.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? fe(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_firsthiddenfocusableelement;
      rt(i);
    },
    createHiddenFocusableElements: function(e, n) {
      var a = this, s = n.value || {}, i = s.tabIndex, x = i === void 0 ? 0 : i, k = s.firstFocusableSelector, g = k === void 0 ? "" : k, l = s.lastFocusableSelector, f = l === void 0 ? "" : l, y = function(D) {
        return ye("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: x,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: D?.bind(a)
        });
      }, w = y(this.onFirstHiddenElementFocus), L = y(this.onLastHiddenElementFocus);
      w.$_pfocustrap_lasthiddenfocusableelement = L, w.$_pfocustrap_focusableselector = g, w.setAttribute("data-pc-section", "firstfocusableelement"), L.$_pfocustrap_firsthiddenfocusableelement = w, L.$_pfocustrap_focusableselector = f, L.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(w), e.append(L);
    }
  }
});
function Ft() {
  he({
    variableName: Zt("scrollbar.width").name
  });
}
function Tt() {
  ve({
    variableName: Zt("scrollbar.width").name
  });
}
var xn = `
    .p-dialog {
        max-height: 90%;
        transform: scale(1);
        border-radius: dt('dialog.border.radius');
        box-shadow: dt('dialog.shadow');
        background: dt('dialog.background');
        border: 1px solid dt('dialog.border.color');
        color: dt('dialog.color');
        will-change: transform;
    }

    .p-dialog-content {
        overflow-y: auto;
        padding: dt('dialog.content.padding');
        flex-grow: 1;
    }

    .p-dialog-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('dialog.header.padding');
    }

    .p-dialog-title {
        font-weight: dt('dialog.title.font.weight');
        font-size: dt('dialog.title.font.size');
    }

    .p-dialog-footer {
        flex-shrink: 0;
        padding: dt('dialog.footer.padding');
        display: flex;
        justify-content: flex-end;
        gap: dt('dialog.footer.gap');
    }

    .p-dialog-header-actions {
        display: flex;
        align-items: center;
        gap: dt('dialog.header.gap');
    }

    .p-dialog-top .p-dialog,
    .p-dialog-bottom .p-dialog,
    .p-dialog-left .p-dialog,
    .p-dialog-right .p-dialog,
    .p-dialog-topleft .p-dialog,
    .p-dialog-topright .p-dialog,
    .p-dialog-bottomleft .p-dialog,
    .p-dialog-bottomright .p-dialog {
        margin: 1rem;
    }

    .p-dialog-maximized {
        width: 100vw !important;
        height: 100vh !important;
        top: 0px !important;
        left: 0px !important;
        max-height: 100%;
        height: 100%;
        border-radius: 0;
    }

    .p-dialog .p-resizable-handle {
        position: absolute;
        font-size: 0.1px;
        display: block;
        cursor: se-resize;
        width: 12px;
        height: 12px;
        right: 1px;
        bottom: 1px;
    }

    .p-dialog-enter-active {
        animation: p-animate-dialog-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .p-dialog-leave-active {
        animation: p-animate-dialog-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    @keyframes p-animate-dialog-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-dialog-leave {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`, $n = {
  mask: function(e) {
    var n = e.position, a = e.modal;
    return {
      position: "fixed",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      display: "flex",
      justifyContent: n === "left" || n === "topleft" || n === "bottomleft" ? "flex-start" : n === "right" || n === "topright" || n === "bottomright" ? "flex-end" : "center",
      alignItems: n === "top" || n === "topleft" || n === "topright" ? "flex-start" : n === "bottom" || n === "bottomleft" || n === "bottomright" ? "flex-end" : "center",
      pointerEvents: a ? "auto" : "none"
    };
  },
  root: {
    display: "flex",
    flexDirection: "column",
    pointerEvents: "auto"
  }
}, Sn = {
  mask: function(e) {
    var n = e.props, a = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], s = a.find(function(i) {
      return i === n.position;
    });
    return ["p-dialog-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": n.modal
    }, s ? "p-dialog-".concat(s) : ""];
  },
  root: function(e) {
    var n = e.props, a = e.instance;
    return ["p-dialog p-component", {
      "p-dialog-maximized": n.maximizable && a.maximized
    }];
  },
  header: "p-dialog-header",
  title: "p-dialog-title",
  headerActions: "p-dialog-header-actions",
  pcMaximizeButton: "p-dialog-maximize-button",
  pcCloseButton: "p-dialog-close-button",
  content: "p-dialog-content",
  footer: "p-dialog-footer"
}, jn = Ct.extend({
  name: "dialog",
  style: xn,
  classes: Sn,
  inlineStyles: $n
}), _n = {
  name: "BaseDialog",
  extends: Et,
  props: {
    header: {
      type: null,
      default: null
    },
    footer: {
      type: null,
      default: null
    },
    visible: {
      type: Boolean,
      default: !1
    },
    modal: {
      type: Boolean,
      default: null
    },
    contentStyle: {
      type: null,
      default: null
    },
    contentClass: {
      type: String,
      default: null
    },
    contentProps: {
      type: null,
      default: null
    },
    maximizable: {
      type: Boolean,
      default: !1
    },
    dismissableMask: {
      type: Boolean,
      default: !1
    },
    closable: {
      type: Boolean,
      default: !0
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    },
    showHeader: {
      type: Boolean,
      default: !0
    },
    blockScroll: {
      type: Boolean,
      default: !1
    },
    baseZIndex: {
      type: Number,
      default: 0
    },
    autoZIndex: {
      type: Boolean,
      default: !0
    },
    position: {
      type: String,
      default: "center"
    },
    breakpoints: {
      type: Object,
      default: null
    },
    draggable: {
      type: Boolean,
      default: !0
    },
    keepInViewport: {
      type: Boolean,
      default: !0
    },
    minX: {
      type: Number,
      default: 0
    },
    minY: {
      type: Number,
      default: 0
    },
    appendTo: {
      type: [String, Object],
      default: "body"
    },
    closeIcon: {
      type: String,
      default: void 0
    },
    maximizeIcon: {
      type: String,
      default: void 0
    },
    minimizeIcon: {
      type: String,
      default: void 0
    },
    closeButtonProps: {
      type: Object,
      default: function() {
        return {
          severity: "secondary",
          text: !0,
          rounded: !0
        };
      }
    },
    maximizeButtonProps: {
      type: Object,
      default: function() {
        return {
          severity: "secondary",
          text: !0,
          rounded: !0
        };
      }
    },
    _instance: null
  },
  style: jn,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, wt = {
  name: "Dialog",
  extends: _n,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var e = this;
    return {
      dialogRef: q(function() {
        return e._instance;
      })
    };
  },
  data: function() {
    return {
      containerVisible: this.visible,
      maximized: !1,
      focusableMax: null,
      focusableClose: null,
      target: null
    };
  },
  documentKeydownListener: null,
  container: null,
  mask: null,
  content: null,
  headerContainer: null,
  footerContainer: null,
  maximizableButton: null,
  closeButton: null,
  styleElement: null,
  dragging: null,
  documentDragListener: null,
  documentDragEndListener: null,
  lastPageX: null,
  lastPageY: null,
  maskMouseDownTarget: null,
  updated: function() {
    this.visible && (this.containerVisible = this.visible);
  },
  beforeUnmount: function() {
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && St.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && St.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && je(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), rt(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && St.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
    },
    onMaskMouseDown: function(e) {
      this.maskMouseDownTarget = e.target;
    },
    onMaskMouseUp: function() {
      this.dismissableMask && this.modal && this.mask === this.maskMouseDownTarget && this.close();
    },
    focus: function() {
      var e = function(s) {
        return s && s.querySelector("[autofocus]");
      }, n = this.$slots.footer && e(this.footerContainer);
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && rt(n, {
        focusVisible: !0
      });
    },
    maximize: function(e) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", e)) : (this.maximized = !0, this.$emit("maximize", e)), this.modal || (this.maximized ? Ft() : Tt());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ft();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Tt();
    },
    onKeyDown: function(e) {
      e.code === "Escape" && this.closeOnEscape && !e.isComposing && this.close();
    },
    bindDocumentKeyDownListener: function() {
      this.documentKeydownListener || (this.documentKeydownListener = this.onKeyDown.bind(this), window.document.addEventListener("keydown", this.documentKeydownListener));
    },
    unbindDocumentKeyDownListener: function() {
      this.documentKeydownListener && (window.document.removeEventListener("keydown", this.documentKeydownListener), this.documentKeydownListener = null);
    },
    containerRef: function(e) {
      this.container = e;
    },
    maskRef: function(e) {
      this.mask = e;
    },
    contentRef: function(e) {
      this.content = e;
    },
    headerContainerRef: function(e) {
      this.headerContainer = e;
    },
    footerContainerRef: function(e) {
      this.footerContainer = e;
    },
    maximizableRef: function(e) {
      this.maximizableButton = e ? e.$el : void 0;
    },
    closeButtonRef: function(e) {
      this.closeButton = e ? e.$el : void 0;
    },
    createStyle: function() {
      if (!this.styleElement && !this.isUnstyled) {
        var e;
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Se(this.styleElement, "nonce", (e = this.$primevue) === null || e === void 0 || (e = e.config) === null || e === void 0 || (e = e.csp) === null || e === void 0 ? void 0 : e.nonce), document.head.appendChild(this.styleElement);
        var n = "";
        for (var a in this.breakpoints)
          n += `
                        @media screen and (max-width: `.concat(a, `) {
                            .p-dialog[`).concat(this.$attrSelector, `] {
                                width: `).concat(this.breakpoints[a], ` !important;
                            }
                        }
                    `);
        this.styleElement.innerHTML = n;
      }
    },
    destroyStyle: function() {
      this.styleElement && (document.head.removeChild(this.styleElement), this.styleElement = null);
    },
    initDrag: function(e) {
      e.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = e.pageX, this.lastPageY = e.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && $e(document.body, {
        "user-select": "none"
      }), this.$emit("dragstart", e));
    },
    bindGlobalListeners: function() {
      this.draggable && (this.bindDocumentDragListener(), this.bindDocumentDragEndListener()), this.closeOnEscape && this.bindDocumentKeyDownListener();
    },
    unbindGlobalListeners: function() {
      this.unbindDocumentDragListener(), this.unbindDocumentDragEndListener(), this.unbindDocumentKeyDownListener();
    },
    bindDocumentDragListener: function() {
      var e = this;
      this.documentDragListener = function(n) {
        if (e.dragging) {
          var a = Ce(e.container), s = we(e.container), i = n.pageX - e.lastPageX, x = n.pageY - e.lastPageY, k = e.container.getBoundingClientRect(), g = k.left + i, l = k.top + x, f = xe(), y = getComputedStyle(e.container), w = parseFloat(y.marginLeft), L = parseFloat(y.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? (g >= e.minX && g + a < f.width && (e.lastPageX = n.pageX, e.container.style.left = g - w + "px"), l >= e.minY && l + s < f.height && (e.lastPageY = n.pageY, e.container.style.top = l - L + "px")) : (e.lastPageX = n.pageX, e.container.style.left = g - w + "px", e.lastPageY = n.pageY, e.container.style.top = l - L + "px");
        }
      }, window.document.addEventListener("mousemove", this.documentDragListener);
    },
    unbindDocumentDragListener: function() {
      this.documentDragListener && (window.document.removeEventListener("mousemove", this.documentDragListener), this.documentDragListener = null);
    },
    bindDocumentDragEndListener: function() {
      var e = this;
      this.documentDragEndListener = function(n) {
        e.dragging && (e.dragging = !1, document.body.removeAttribute("data-p-unselectable-text"), !e.isUnstyled && (document.body.style["user-select"] = ""), e.$emit("dragend", n));
      }, window.document.addEventListener("mouseup", this.documentDragEndListener);
    },
    unbindDocumentDragEndListener: function() {
      this.documentDragEndListener && (window.document.removeEventListener("mouseup", this.documentDragEndListener), this.documentDragEndListener = null);
    }
  },
  computed: {
    maximizeIconComponent: function() {
      return this.maximized ? this.minimizeIcon ? "span" : "WindowMinimizeIcon" : this.maximizeIcon ? "span" : "WindowMaximizeIcon";
    },
    ariaLabelledById: function() {
      return this.header != null || this.$attrs["aria-labelledby"] !== null ? this.$id + "_header" : null;
    },
    closeAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.close : void 0;
    },
    dataP: function() {
      return dt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: qt,
    focustrap: wn
  },
  components: {
    Button: te,
    Portal: ke,
    WindowMinimizeIcon: Gt,
    WindowMaximizeIcon: Xt,
    TimesIcon: Yt
  }
};
function mt(t) {
  "@babel/helpers - typeof";
  return mt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, mt(t);
}
function Rt(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(s) {
      return Object.getOwnPropertyDescriptor(t, s).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function Vt(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Rt(Object(n), !0).forEach(function(a) {
      Ln(t, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Rt(Object(n)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return t;
}
function Ln(t, e, n) {
  return (e = Pn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Pn(t) {
  var e = Dn(t, "string");
  return mt(e) == "symbol" ? e : e + "";
}
function Dn(t, e) {
  if (mt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(t, e);
    if (mt(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var zn = ["data-p"], En = ["aria-labelledby", "aria-modal", "data-p"], In = ["id"], Bn = ["data-p"];
function An(t, e, n, a, s, i) {
  var x = vt("Button"), k = vt("Portal"), g = Ut("focustrap");
  return c(), U(k, {
    appendTo: t.appendTo
  }, {
    default: G(function() {
      return [s.containerVisible ? (c(), m("div", P({
        key: 0,
        ref: i.maskRef,
        class: t.cx("mask"),
        style: t.sx("mask", !0, {
          position: t.position,
          modal: t.modal
        }),
        onMousedown: e[1] || (e[1] = function() {
          return i.onMaskMouseDown && i.onMaskMouseDown.apply(i, arguments);
        }),
        onMouseup: e[2] || (e[2] = function() {
          return i.onMaskMouseUp && i.onMaskMouseUp.apply(i, arguments);
        }),
        "data-p": i.dataP
      }, t.ptm("mask")), [C(oe, P({
        name: "p-dialog",
        onEnter: i.onEnter,
        onAfterEnter: i.onAfterEnter,
        onBeforeLeave: i.onBeforeLeave,
        onLeave: i.onLeave,
        onAfterLeave: i.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: G(function() {
          return [t.visible ? $((c(), m("div", P({
            key: 0,
            ref: i.containerRef,
            class: t.cx("root"),
            style: t.sx("root"),
            role: "dialog",
            "aria-labelledby": i.ariaLabelledById,
            "aria-modal": t.modal,
            "data-p": i.dataP
          }, t.ptmi("root")), [t.$slots.container ? R(t.$slots, "container", {
            key: 0,
            closeCallback: i.close,
            maximizeCallback: function(f) {
              return i.maximize(f);
            },
            initDragCallback: i.initDrag
          }) : (c(), m(Z, {
            key: 1
          }, [t.showHeader ? (c(), m("div", P({
            key: 0,
            ref: i.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return i.initDrag && i.initDrag.apply(i, arguments);
            })
          }, t.ptm("header")), [R(t.$slots, "header", {
            class: et(t.cx("title"))
          }, function() {
            return [t.header ? (c(), m("span", P({
              key: 0,
              id: i.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), j(t.header), 17, In)) : h("", !0)];
          }), o("div", P({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? R(t.$slots, "maximizebutton", {
            key: 0,
            maximized: s.maximized,
            maximizeCallback: function(f) {
              return i.maximize(f);
            }
          }, function() {
            return [C(x, P({
              ref: i.maximizableRef,
              autofocus: s.focusableMax,
              class: t.cx("pcMaximizeButton"),
              onClick: i.maximize,
              tabindex: t.maximizable ? "0" : "-1",
              unstyled: t.unstyled
            }, t.maximizeButtonProps, {
              pt: t.ptm("pcMaximizeButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: G(function(l) {
                return [R(t.$slots, "maximizeicon", {
                  maximized: s.maximized
                }, function() {
                  return [(c(), U(jt(i.maximizeIconComponent), P({
                    class: [l.class, s.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : h("", !0), t.closable ? R(t.$slots, "closebutton", {
            key: 1,
            closeCallback: i.close
          }, function() {
            return [C(x, P({
              ref: i.closeButtonRef,
              autofocus: s.focusableClose,
              class: t.cx("pcCloseButton"),
              onClick: i.close,
              "aria-label": i.closeAriaLabel,
              unstyled: t.unstyled
            }, t.closeButtonProps, {
              pt: t.ptm("pcCloseButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: G(function(l) {
                return [R(t.$slots, "closeicon", {}, function() {
                  return [(c(), U(jt(t.closeIcon ? "span" : "TimesIcon"), P({
                    class: [t.closeIcon, l.class]
                  }, t.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : h("", !0)], 16)], 16)) : h("", !0), o("div", P({
            ref: i.contentRef,
            class: [t.cx("content"), t.contentClass],
            style: t.contentStyle,
            "data-p": i.dataP
          }, Vt(Vt({}, t.contentProps), t.ptm("content"))), [R(t.$slots, "default")], 16, Bn), t.footer || t.$slots.footer ? (c(), m("div", P({
            key: 1,
            ref: i.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [R(t.$slots, "footer", {}, function() {
            return [A(j(t.footer), 1)];
          })], 16)) : h("", !0)], 64))], 16, En)), [[g, {
            disabled: !t.modal
          }]]) : h("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, zn)) : h("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
wt.render = An;
const On = { class: "crm-dialog-head" }, Mn = { class: "crm-dialog-body crm-form-grid" }, Fn = { class: "crm-field" }, Tn = { class: "crm-field" }, Rn = ["disabled", "placeholder"], Vn = {
  key: 0,
  class: "crm-field full"
}, Un = { class: "crm-field full" }, Nn = ["value"], Hn = { class: "crm-dialog-foot" }, Wn = ["disabled"], Kn = /* @__PURE__ */ ht({
  __name: "SettingsObjectDialog",
  props: {
    object: {},
    busy: { type: Boolean }
  },
  emits: ["close", "save"],
  setup(t, { emit: e }) {
    const n = t, a = e, s = zt({ label: n.object?.label || "", type: n.object?.type || "", icon: n.object?.icon || "tabler:category", titleLabel: "" }), i = () => a("close"), x = { content: { class: "crm-dialog-content" } };
    Nt(() => me("wc-icon-picker", { timeoutMs: 8e3 }));
    function k(l) {
      const f = l.detail;
      typeof f == "string" && (s.icon = f);
    }
    function g() {
      s.label.trim() && (!n.object && !s.titleLabel.trim() || a("save", { label: s.label.trim(), type: s.type.trim(), icon: s.icon.trim() || "tabler:category", titleLabel: s.titleLabel.trim() }));
    }
    return (l, f) => (c(), U(v(wt), {
      visible: !0,
      modal: "",
      "dismissable-mask": !0,
      "show-header": !1,
      class: "crm-dialog",
      pt: x,
      "aria-label": "Object",
      "onUpdate:visible": f[3] || (f[3] = (y) => {
        y || i();
      })
    }, {
      default: G(() => [
        o("header", On, [
          o("div", null, [
            o("h2", null, j(t.object ? "Edit object" : "New object"), 1),
            f[4] || (f[4] = o("p", null, "One reusable record type.", -1))
          ]),
          o("button", {
            type: "button",
            class: "crm-icon-button",
            "aria-label": "Close",
            onClick: i
          }, [
            C(v(S), { icon: "tabler:x" })
          ])
        ]),
        o("div", Mn, [
          o("label", Fn, [
            f[5] || (f[5] = o("span", { class: "crm-field-label" }, "Name", -1)),
            $(o("input", {
              "onUpdate:modelValue": f[0] || (f[0] = (y) => s.label = y),
              class: "crm-input",
              placeholder: "Companies",
              onKeyup: re(g, ["enter"])
            }, null, 544), [
              [O, s.label]
            ])
          ]),
          o("label", Tn, [
            f[6] || (f[6] = o("span", { class: "crm-field-label" }, "API name", -1)),
            $(o("input", {
              "onUpdate:modelValue": f[1] || (f[1] = (y) => s.type = y),
              class: "crm-input",
              disabled: !!t.object,
              placeholder: v(at)(s.label)
            }, null, 8, Rn), [
              [O, s.type]
            ])
          ]),
          t.object ? h("", !0) : (c(), m("label", Vn, [
            f[7] || (f[7] = o("span", { class: "crm-field-label" }, "Record title field", -1)),
            f[8] || (f[8] = o("span", { class: "crm-field-help" }, "The field used to identify records throughout CRM.", -1)),
            $(o("input", {
              "onUpdate:modelValue": f[2] || (f[2] = (y) => s.titleLabel = y),
              class: "crm-input",
              placeholder: "Display name"
            }, null, 512), [
              [O, s.titleLabel]
            ])
          ])),
          o("label", Un, [
            f[9] || (f[9] = o("span", { class: "crm-field-label" }, "Icon", -1)),
            o("wc-icon-picker", {
              value: s.icon,
              fallback: "tabler:category",
              onSelect: k
            }, null, 40, Nn)
          ])
        ]),
        o("footer", Hn, [
          o("button", {
            type: "button",
            class: "crm-button",
            onClick: i
          }, "Cancel"),
          o("button", {
            type: "button",
            class: "crm-button primary",
            disabled: t.busy || !s.label.trim() || !t.object && !s.titleLabel.trim(),
            onClick: g
          }, [
            C(v(S), {
              icon: t.busy ? "tabler:loader-2" : "tabler:check",
              class: et({ spin: t.busy })
            }, null, 8, ["icon", "class"]),
            A(j(t.busy ? "Saving…" : "Save"), 1)
          ], 8, Wn)
        ])
      ]),
      _: 1
    }));
  }
}), qn = { class: "crm-dialog-head" }, Zn = { class: "crm-dialog-body crm-form-grid" }, Yn = { class: "crm-field" }, Xn = { class: "crm-field" }, Gn = ["disabled", "placeholder"], Jn = { class: "crm-field" }, Qn = ["disabled"], to = ["value"], eo = { class: "crm-field" }, no = {
  key: 0,
  class: "crm-field"
}, oo = ["value"], ro = ["value"], ao = {
  key: 0,
  class: "crm-field-help"
}, io = {
  key: 1,
  class: "crm-field full"
}, lo = { class: "crm-field" }, so = {
  key: 0,
  class: "crm-field"
}, uo = ["value"], co = {
  key: 1,
  class: "crm-field"
}, bo = {
  key: 2,
  class: "crm-field"
}, po = {
  key: 3,
  class: "crm-field"
}, mo = {
  key: 4,
  class: "crm-field"
}, fo = { class: "crm-field" }, go = {
  key: 3,
  class: "crm-field"
}, yo = {
  key: 4,
  class: "crm-field"
}, vo = { class: "crm-field" }, ho = { class: "crm-field" }, ko = { class: "crm-field" }, Co = { class: "crm-field" }, wo = { class: "crm-check" }, xo = { class: "crm-check" }, $o = { class: "crm-check" }, So = {
  key: 5,
  class: "crm-check"
}, jo = { class: "crm-dialog-foot" }, _o = ["disabled"], Lo = /* @__PURE__ */ ht({
  __name: "SettingsFieldDialog",
  props: {
    field: {},
    objects: {},
    selected: {},
    attachmentProviders: {},
    busy: { type: Boolean }
  },
  emits: ["close", "save"],
  setup(t, { emit: e }) {
    const n = t, a = e, s = ["text", "email", "phone", "url", "number", "currency", "boolean", "date", "time", "datetime", "select", "multi_select", "relation", "ai"], i = n.field?.config || {}, x = i.ui || {}, k = i.target || {}, g = {
      label: n.field?.label || "",
      attr: n.field?.attr || "",
      data_type: n.field?.data_type || "text",
      help: String(i.help || ""),
      required: i.required === !0,
      unique: i.unique === !0,
      choices: (i.choices || []).join(`
`),
      record_type: String(k.object_type || ""),
      target_kind: String(k.kind || "record"),
      target_class: String(k.class || ""),
      target_contract: String(k.contract || ""),
      target_types: (k.kinds || ["user"]).join(", "),
      target_route: String(k.route || ""),
      cardinality: i.cardinality === "many" ? "many" : "one",
      min: i.min == null ? "" : String(i.min),
      max: i.max == null ? "" : String(i.max),
      attachment_provider: i.attachment?.provider || "",
      sort_order: Number(n.field?.sort_order || 10),
      ui_section: String(x.section || "main"),
      ui_form: x.form !== !1,
      ui_list: x.list !== !1,
      ui_role: String(x.role || ""),
      ui_span: Number(x.span || 2)
    }, l = zt({ ...g }), f = (z) => z === "text" || z === "url", y = q(() => g.attachment_provider && !n.attachmentProviders.includes(g.attachment_provider) ? g.attachment_provider : ""), w = q(() => n.objects), L = q(() => ["select", "multi_select"].includes(l.data_type)), M = q(() => ["number", "currency"].includes(l.data_type)), D = q(() => l.data_type !== "relation"), nt = q(() => l.label.trim() ? l.data_type !== "relation" ? !0 : l.target_kind === "record" ? l.record_type.trim() !== "" : l.target_kind === "component" ? l.target_class.trim() !== "" : l.target_types.split(",").some((z) => z.trim() !== "") : !1), N = () => a("close"), it = { content: { class: "crm-dialog-content" } };
    function Y() {
      return n.field?.attr || at(l.attr || l.label);
    }
    function ot(z, r) {
      const u = {};
      if (r.help.trim() && (u.help = r.help.trim()), r.required && (u.required = !0), r.data_type !== "relation" && r.unique && (u.unique = !0), ["select", "multi_select"].includes(r.data_type) && (u.choices = r.choices.split(/\n|,/).map((F) => F.trim()).filter(Boolean)), r.data_type === "relation") {
        let F;
        r.target_kind === "record" ? F = { kind: "record", object_type: r.record_type } : r.target_kind === "component" ? F = { kind: "component", class: r.target_class.trim(), contract: r.target_contract.trim() || void 0, route: r.target_route.trim() || void 0 } : F = { kind: "principal", kinds: r.target_types.split(",").map((V) => V.trim()).filter(Boolean) }, u.target = F, u.relation = `${n.selected}_${z}`, u.cardinality = r.cardinality;
      }
      return r.min !== "" && (u.min = Number(r.min)), r.max !== "" && (u.max = Number(r.max)), f(r.data_type) && r.attachment_provider && (u.attachment = { provider: r.attachment_provider }), u.ui = {
        section: r.ui_section,
        form: r.ui_form,
        list: r.ui_list,
        span: r.ui_span,
        ...r.ui_role ? { role: r.ui_role } : {}
      }, u;
    }
    function lt(z, r, u) {
      const F = { ...z };
      for (const V of Object.keys({ ...r, ...u }))
        JSON.stringify(r[V]) !== JSON.stringify(u[V]) && (u[V] === void 0 ? delete F[V] : F[V] = u[V]);
      return F;
    }
    function xt(z) {
      const r = ot(z, l);
      if (!n.field) return r;
      const { ui: u, ...F } = ot(z, g), { ui: V, ...$t } = r, ft = lt(i, F, $t), gt = lt(x, u || {}, V || {});
      return (i.ui || Object.keys(gt).length) && (ft.ui = gt), ft;
    }
    function J() {
      if (!nt.value) return;
      const z = Y();
      a("save", { label: l.label.trim(), attr: z, data_type: l.data_type, config: xt(z), sort_order: l.sort_order });
    }
    return (z, r) => (c(), U(v(wt), {
      visible: !0,
      modal: "",
      "dismissable-mask": !0,
      "show-header": !1,
      class: "crm-dialog crm-dialog-wide",
      pt: it,
      "aria-label": "Field",
      "onUpdate:visible": r[23] || (r[23] = (u) => {
        u || N();
      })
    }, {
      default: G(() => [
        o("header", qn, [
          o("div", null, [
            o("h2", null, j(t.field ? "Edit field" : "New field"), 1),
            r[24] || (r[24] = o("p", null, "A schema-backed value on every record.", -1))
          ]),
          o("button", {
            type: "button",
            class: "crm-icon-button",
            "aria-label": "Close",
            onClick: N
          }, [
            C(v(S), { icon: "tabler:x" })
          ])
        ]),
        o("div", Zn, [
          o("label", Yn, [
            r[25] || (r[25] = o("span", { class: "crm-field-label" }, "Field label", -1)),
            $(o("input", {
              "onUpdate:modelValue": r[0] || (r[0] = (u) => l.label = u),
              class: "crm-input"
            }, null, 512), [
              [O, l.label]
            ])
          ]),
          o("label", Xn, [
            r[26] || (r[26] = o("span", { class: "crm-field-label" }, "API name", -1)),
            $(o("input", {
              "onUpdate:modelValue": r[1] || (r[1] = (u) => l.attr = u),
              class: "crm-input",
              disabled: !!t.field,
              placeholder: v(at)(l.label)
            }, null, 8, Gn), [
              [O, l.attr]
            ])
          ]),
          o("label", Jn, [
            r[27] || (r[27] = o("span", { class: "crm-field-label" }, "Type", -1)),
            $(o("select", {
              "onUpdate:modelValue": r[2] || (r[2] = (u) => l.data_type = u),
              class: "crm-input",
              disabled: !!t.field
            }, [
              (c(), m(Z, null, tt(s, (u) => o("option", {
                key: u,
                value: u
              }, j(u.replace("_", " ")), 9, to)), 64))
            ], 8, Qn), [
              [X, l.data_type]
            ])
          ]),
          o("label", eo, [
            r[28] || (r[28] = o("span", { class: "crm-field-label" }, "Help text", -1)),
            $(o("input", {
              "onUpdate:modelValue": r[3] || (r[3] = (u) => l.help = u),
              class: "crm-input"
            }, null, 512), [
              [O, l.help]
            ])
          ]),
          f(l.data_type) ? (c(), m("label", no, [
            r[30] || (r[30] = o("span", { class: "crm-field-label" }, "Holds files from", -1)),
            $(o("select", {
              "onUpdate:modelValue": r[4] || (r[4] = (u) => l.attachment_provider = u),
              class: "crm-input"
            }, [
              r[29] || (r[29] = o("option", { value: "" }, "None", -1)),
              y.value ? (c(), m("option", {
                key: 0,
                value: y.value
              }, j(y.value) + " (unavailable)", 9, oo)) : h("", !0),
              (c(!0), m(Z, null, tt(t.attachmentProviders, (u) => (c(), m("option", {
                key: u,
                value: u
              }, j(u), 9, ro))), 128))
            ], 512), [
              [X, l.attachment_provider]
            ]),
            t.attachmentProviders.length ? h("", !0) : (c(), m("small", ao, "No attachment providers are available."))
          ])) : h("", !0),
          L.value ? (c(), m("label", io, [
            r[31] || (r[31] = o("span", { class: "crm-field-label" }, "Choices", -1)),
            r[32] || (r[32] = o("span", { class: "crm-field-help" }, "One per line.", -1)),
            $(o("textarea", {
              "onUpdate:modelValue": r[5] || (r[5] = (u) => l.choices = u),
              class: "crm-input crm-textarea"
            }, null, 512), [
              [O, l.choices]
            ])
          ])) : h("", !0),
          l.data_type === "relation" ? (c(), m(Z, { key: 2 }, [
            o("label", lo, [
              r[34] || (r[34] = o("span", { class: "crm-field-label" }, "Target kind", -1)),
              $(o("select", {
                "onUpdate:modelValue": r[6] || (r[6] = (u) => l.target_kind = u),
                class: "crm-input"
              }, [...r[33] || (r[33] = [
                o("option", { value: "record" }, "CRM record", -1),
                o("option", { value: "component" }, "Application component", -1),
                o("option", { value: "principal" }, "Person or group directory", -1)
              ])], 512), [
                [X, l.target_kind]
              ])
            ]),
            l.target_kind === "record" ? (c(), m("label", so, [
              r[36] || (r[36] = o("span", { class: "crm-field-label" }, "Related object", -1)),
              $(o("select", {
                "onUpdate:modelValue": r[7] || (r[7] = (u) => l.record_type = u),
                class: "crm-input"
              }, [
                r[35] || (r[35] = o("option", { value: "" }, "Select…", -1)),
                (c(!0), m(Z, null, tt(w.value, (u) => (c(), m("option", {
                  key: u.type,
                  value: u.type
                }, j(u.label), 9, uo))), 128))
              ], 512), [
                [X, l.record_type]
              ])
            ])) : l.target_kind === "component" ? (c(), m("label", co, [
              r[37] || (r[37] = o("span", { class: "crm-field-label" }, "Component class", -1)),
              $(o("input", {
                "onUpdate:modelValue": r[8] || (r[8] = (u) => l.target_class = u),
                class: "crm-input",
                placeholder: "knowledge_base"
              }, null, 512), [
                [O, l.target_class]
              ])
            ])) : (c(), m("label", bo, [
              r[38] || (r[38] = o("span", { class: "crm-field-label" }, "Principal kinds", -1)),
              $(o("input", {
                "onUpdate:modelValue": r[9] || (r[9] = (u) => l.target_types = u),
                class: "crm-input",
                placeholder: "user, group"
              }, null, 512), [
                [O, l.target_types]
              ])
            ])),
            l.target_kind === "component" ? (c(), m("label", po, [
              r[39] || (r[39] = o("span", { class: "crm-field-label" }, "Required contract", -1)),
              $(o("input", {
                "onUpdate:modelValue": r[10] || (r[10] = (u) => l.target_contract = u),
                class: "crm-input",
                placeholder: "module:contract"
              }, null, 512), [
                [O, l.target_contract]
              ])
            ])) : h("", !0),
            l.target_kind === "component" ? (c(), m("label", mo, [
              r[40] || (r[40] = o("span", { class: "crm-field-label" }, "Open route", -1)),
              r[41] || (r[41] = o("span", { class: "crm-field-help" }, "Use {id} for the selected component.", -1)),
              $(o("input", {
                "onUpdate:modelValue": r[11] || (r[11] = (u) => l.target_route = u),
                class: "crm-input",
                placeholder: "knowledge/{id}"
              }, null, 512), [
                [O, l.target_route]
              ])
            ])) : h("", !0),
            o("label", fo, [
              r[43] || (r[43] = o("span", { class: "crm-field-label" }, "Cardinality", -1)),
              $(o("select", {
                "onUpdate:modelValue": r[12] || (r[12] = (u) => l.cardinality = u),
                class: "crm-input"
              }, [...r[42] || (r[42] = [
                o("option", { value: "one" }, "One item", -1),
                o("option", { value: "many" }, "Many items", -1)
              ])], 512), [
                [X, l.cardinality]
              ])
            ])
          ], 64)) : h("", !0),
          M.value ? (c(), m("label", go, [
            r[44] || (r[44] = o("span", { class: "crm-field-label" }, "Minimum", -1)),
            $(o("input", {
              "onUpdate:modelValue": r[13] || (r[13] = (u) => l.min = u),
              class: "crm-input",
              type: "number"
            }, null, 512), [
              [O, l.min]
            ])
          ])) : h("", !0),
          M.value ? (c(), m("label", yo, [
            r[45] || (r[45] = o("span", { class: "crm-field-label" }, "Maximum", -1)),
            $(o("input", {
              "onUpdate:modelValue": r[14] || (r[14] = (u) => l.max = u),
              class: "crm-input",
              type: "number"
            }, null, 512), [
              [O, l.max]
            ])
          ])) : h("", !0),
          r[57] || (r[57] = o("div", { class: "crm-form-section full" }, [
            o("strong", null, "Presentation"),
            o("span", null, "Declarative placement used by every CRM surface.")
          ], -1)),
          o("label", vo, [
            r[47] || (r[47] = o("span", { class: "crm-field-label" }, "Detail section", -1)),
            $(o("select", {
              "onUpdate:modelValue": r[15] || (r[15] = (u) => l.ui_section = u),
              class: "crm-input"
            }, [...r[46] || (r[46] = [
              o("option", { value: "main" }, "Main details", -1),
              o("option", { value: "collapsed" }, "Collapsed details", -1),
              o("option", { value: "hidden" }, "Hidden", -1)
            ])], 512), [
              [X, l.ui_section]
            ])
          ]),
          o("label", ho, [
            r[49] || (r[49] = o("span", { class: "crm-field-label" }, "Width", -1)),
            $(o("select", {
              "onUpdate:modelValue": r[16] || (r[16] = (u) => l.ui_span = u),
              class: "crm-input"
            }, [...r[48] || (r[48] = [
              o("option", { value: 1 }, "Quarter", -1),
              o("option", { value: 2 }, "Half", -1),
              o("option", { value: 3 }, "Three quarters", -1),
              o("option", { value: 4 }, "Full", -1)
            ])], 512), [
              [
                X,
                l.ui_span,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          o("label", ko, [
            r[51] || (r[51] = o("span", { class: "crm-field-label" }, "Semantic role", -1)),
            $(o("select", {
              "onUpdate:modelValue": r[17] || (r[17] = (u) => l.ui_role = u),
              class: "crm-input"
            }, [...r[50] || (r[50] = [
              o("option", { value: "" }, "Standard field", -1),
              o("option", { value: "title" }, "Record title", -1),
              o("option", { value: "subtitle" }, "Record subtitle", -1),
              o("option", { value: "stage" }, "Stage", -1),
              o("option", { value: "amount" }, "Amount", -1),
              o("option", { value: "owner" }, "Owner", -1),
              o("option", { value: "created" }, "Created date", -1),
              o("option", { value: "next_step" }, "Next step", -1),
              o("option", { value: "tech_stack" }, "Tech stack", -1)
            ])], 512), [
              [X, l.ui_role]
            ])
          ]),
          o("label", Co, [
            r[52] || (r[52] = o("span", { class: "crm-field-label" }, "Position", -1)),
            $(o("input", {
              "onUpdate:modelValue": r[18] || (r[18] = (u) => l.sort_order = u),
              class: "crm-input",
              type: "number",
              min: "0",
              step: "10"
            }, null, 512), [
              [
                O,
                l.sort_order,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          o("label", wo, [
            $(o("input", {
              "onUpdate:modelValue": r[19] || (r[19] = (u) => l.ui_form = u),
              type: "checkbox"
            }, null, 512), [
              [yt, l.ui_form]
            ]),
            r[53] || (r[53] = o("span", null, [
              o("strong", null, "Show in forms"),
              o("small", null, "Available while creating or editing a record.")
            ], -1))
          ]),
          o("label", xo, [
            $(o("input", {
              "onUpdate:modelValue": r[20] || (r[20] = (u) => l.ui_list = u),
              type: "checkbox"
            }, null, 512), [
              [yt, l.ui_list]
            ]),
            r[54] || (r[54] = o("span", null, [
              o("strong", null, "Show in default lists"),
              o("small", null, "Eligible for the default table columns.")
            ], -1))
          ]),
          o("label", $o, [
            $(o("input", {
              "onUpdate:modelValue": r[21] || (r[21] = (u) => l.required = u),
              type: "checkbox"
            }, null, 512), [
              [yt, l.required]
            ]),
            r[55] || (r[55] = o("span", null, [
              o("strong", null, "Required"),
              o("small", null, "Records cannot omit this value.")
            ], -1))
          ]),
          D.value ? (c(), m("label", So, [
            $(o("input", {
              "onUpdate:modelValue": r[22] || (r[22] = (u) => l.unique = u),
              type: "checkbox"
            }, null, 512), [
              [yt, l.unique]
            ]),
            r[56] || (r[56] = o("span", null, [
              o("strong", null, "Unique"),
              o("small", null, "No two records may share it.")
            ], -1))
          ])) : h("", !0)
        ]),
        o("footer", jo, [
          o("button", {
            type: "button",
            class: "crm-button",
            onClick: N
          }, "Cancel"),
          o("button", {
            type: "button",
            class: "crm-button primary",
            disabled: t.busy || !nt.value,
            onClick: J
          }, [
            C(v(S), {
              icon: t.busy ? "tabler:loader-2" : "tabler:check",
              class: et({ spin: t.busy })
            }, null, 8, ["icon", "class"]),
            A(j(t.busy ? "Saving…" : "Save"), 1)
          ], 8, _o)
        ])
      ]),
      _: 1
    }));
  }
}), Po = { class: "crm-dialog-head" }, Do = { class: "crm-dialog-body" }, zo = { class: "crm-field" }, Eo = { class: "crm-stage-editor" }, Io = ["onUpdate:modelValue"], Bo = ["disabled", "onClick"], Ao = ["disabled", "onClick"], Oo = ["onClick"], Mo = { class: "crm-dialog-foot" }, Fo = ["disabled"], To = /* @__PURE__ */ ht({
  __name: "SettingsPipelineDialog",
  props: {
    pipeline: {},
    objectLabel: {},
    selected: {},
    busy: { type: Boolean }
  },
  emits: ["close", "save"],
  setup(t, { emit: e }) {
    const n = t, a = e, s = Ht(n.pipeline || void 0), i = zt({
      label: n.pipeline?.label || `${n.objectLabel} Pipeline`,
      collection_id: n.pipeline?.collection_id || `${n.selected}_pipeline`,
      stages: s.length ? s.map((y) => ({ ...y })) : [{ stage_id: "new", label: "New", order: 10 }, { stage_id: "won", label: "Won", order: 20 }, { stage_id: "lost", label: "Lost", order: 30 }]
    }), x = () => a("close"), k = { content: { class: "crm-dialog-content" } };
    function g(y, w) {
      const L = y + w;
      if (L < 0 || L >= i.stages.length) return;
      const [M] = i.stages.splice(y, 1);
      i.stages.splice(L, 0, M);
    }
    function l() {
      i.stages.push({ stage_id: "", label: "", order: (i.stages.length + 1) * 10 });
    }
    function f() {
      i.stages.some((y) => y.label.trim()) && a("save", { label: i.label.trim(), collection_id: i.collection_id, stages: i.stages });
    }
    return (y, w) => (c(), U(v(wt), {
      visible: !0,
      modal: "",
      "dismissable-mask": !0,
      "show-header": !1,
      class: "crm-dialog",
      pt: k,
      "aria-label": "Pipeline stages",
      "onUpdate:visible": w[1] || (w[1] = (L) => {
        L || x();
      })
    }, {
      default: G(() => [
        o("header", Po, [
          w[2] || (w[2] = o("div", null, [
            o("h2", null, "Pipeline stages"),
            o("p", null, "The stages shown in board view.")
          ], -1)),
          o("button", {
            type: "button",
            class: "crm-icon-button",
            "aria-label": "Close",
            onClick: x
          }, [
            C(v(S), { icon: "tabler:x" })
          ])
        ]),
        o("div", Do, [
          o("label", zo, [
            w[3] || (w[3] = o("span", { class: "crm-field-label" }, "Pipeline name", -1)),
            $(o("input", {
              "onUpdate:modelValue": w[0] || (w[0] = (L) => i.label = L),
              class: "crm-input"
            }, null, 512), [
              [O, i.label]
            ])
          ]),
          o("div", Eo, [
            (c(!0), m(Z, null, tt(i.stages, (L, M) => (c(), m("div", { key: M }, [
              C(v(S), { icon: "tabler:grip-vertical" }),
              $(o("input", {
                "onUpdate:modelValue": (D) => L.label = D,
                class: "crm-input",
                placeholder: "Stage name"
              }, null, 8, Io), [
                [O, L.label]
              ]),
              o("button", {
                type: "button",
                class: "crm-icon-button",
                disabled: M === 0,
                "aria-label": "Move up",
                onClick: (D) => g(M, -1)
              }, [
                C(v(S), { icon: "tabler:arrow-up" })
              ], 8, Bo),
              o("button", {
                type: "button",
                class: "crm-icon-button",
                disabled: M === i.stages.length - 1,
                "aria-label": "Move down",
                onClick: (D) => g(M, 1)
              }, [
                C(v(S), { icon: "tabler:arrow-down" })
              ], 8, Ao),
              o("button", {
                type: "button",
                class: "crm-icon-button danger",
                "aria-label": "Remove stage",
                onClick: (D) => i.stages.splice(M, 1)
              }, [
                C(v(S), { icon: "tabler:x" })
              ], 8, Oo)
            ]))), 128)),
            o("button", {
              type: "button",
              class: "crm-button",
              onClick: l
            }, [
              C(v(S), { icon: "tabler:plus" }),
              w[4] || (w[4] = A("Add stage", -1))
            ])
          ])
        ]),
        o("footer", Mo, [
          o("button", {
            type: "button",
            class: "crm-button",
            onClick: x
          }, "Cancel"),
          o("button", {
            type: "button",
            class: "crm-button primary",
            disabled: t.busy,
            onClick: f
          }, [
            C(v(S), {
              icon: t.busy ? "tabler:loader-2" : "tabler:check",
              class: et({ spin: t.busy })
            }, null, 8, ["icon", "class"]),
            A(j(t.busy ? "Saving…" : "Save"), 1)
          ], 8, Fo)
        ])
      ]),
      _: 1
    }));
  }
}), Ro = {
  key: 0,
  class: "crm-state"
}, Vo = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, Uo = {
  key: 2,
  class: "crm-settings"
}, No = { class: "crm-page-head" }, Ho = { class: "crm-page-actions" }, Wo = {
  key: 0,
  class: "crm-pill"
}, Ko = ["disabled"], qo = {
  key: 1,
  class: "crm-button"
}, Zo = { class: "crm-settings-layout" }, Yo = { class: "crm-settings-objects" }, Xo = ["onClick"], Go = { class: "crm-object-icon" }, Jo = {
  key: 0,
  class: "crm-settings-main"
}, Qo = { class: "crm-settings-title" }, tr = { class: "crm-object-icon large" }, er = { class: "crm-card" }, nr = { class: "crm-card-head" }, or = { class: "crm-field-list" }, rr = { key: 0 }, ar = { key: 1 }, ir = { class: "crm-type-badge" }, lr = { key: 0 }, sr = { key: 1 }, dr = { key: 2 }, ur = { class: "crm-type-badge" }, cr = { class: "crm-row-actions" }, br = ["onClick"], pr = ["onClick"], mr = { class: "crm-card" }, fr = { class: "crm-card-head" }, gr = {
  key: 0,
  class: "crm-pipeline-preview"
}, yr = {
  key: 1,
  class: "crm-card-empty"
}, vr = { class: "crm-card" }, hr = { class: "crm-setting-line" }, kr = ["disabled"], Cr = {
  key: 1,
  class: "crm-settings-main crm-settings-empty"
}, wr = { class: "crm-empty-icon" }, Lr = /* @__PURE__ */ ht({
  __name: "CrmSettings",
  props: {
    crmId: {},
    initial: {},
    canWrite: { type: Boolean, default: !0 },
    canDelete: { type: Boolean, default: !1 }
  },
  emits: ["changed", "deleted"],
  setup(t, { emit: e }) {
    const n = t, a = e, s = H(n.initial || null), i = H(""), x = H(!0), k = H(""), g = H(!1), l = H(""), f = H(null), y = H(null), w = H(365), L = H(""), M = H([]), D = q(() => s.value?.objects.find((p) => p.type === i.value)), nt = q(() => It(s.value?.attributes || [], i.value)), N = q(() => D.value ? ae(s.value?.pipelines || [], D.value) : void 0);
    async function it(p = i.value) {
      x.value = !0, k.value = "";
      try {
        const d = n.crmId || s.value?.crm_id || "", [b, _, B] = await Promise.all([ie(d), le(), se(d)]);
        if ("provisioned" in B) throw new Error("No CRM workspace has been created yet.");
        L.value = b.revision, M.value = b.attachmentProviders;
        const E = { success: !0, crm_id: d, workspace_label: B.workspace_label, can_write: n.canWrite, can_delete: n.canDelete, ...b.declaration };
        s.value = E, w.value = Number(_.thread_event_retention_days || 365), i.value = E.objects.some((Q) => Q.type === p) ? p : E.objects[0]?.type || "", a("changed", E);
      } catch (d) {
        k.value = W(d, "CRM settings could not load.");
      } finally {
        x.value = !1;
      }
    }
    function Y() {
      l.value = "", f.value = null, y.value = null;
    }
    function ot(p) {
      f.value = p || null, l.value = "object";
    }
    function lt(p) {
      y.value = p || null, l.value = "field";
    }
    function xt() {
      l.value = "pipeline";
    }
    function J() {
      if (!s.value) return { objects: [], attributes: [], pipelines: [], views: [] };
      const p = s.value;
      return {
        version: p.version,
        objects: p.objects,
        attributes: p.attributes,
        pipelines: p.pipelines,
        views: p.views,
        policies: p.policies,
        merge_config: p.merge_config
      };
    }
    async function z(p) {
      const d = s.value;
      if (!d) throw new Error("CRM settings are not loaded.");
      const b = d.crm_id, _ = await pe(b, L.value, p);
      L.value = _.revision;
      const B = { success: !0, crm_id: b, workspace_label: d.workspace_label, can_write: n.canWrite, ..._.declaration };
      return s.value = B, i.value = B.objects.some((E) => E.type === i.value) ? i.value : B.objects[0]?.type || "", a("changed", B), _;
    }
    async function r(p) {
      const d = f.value?.type || at(p.type || p.label);
      if (d) {
        g.value = !0;
        try {
          const b = J(), _ = { ...f.value || {}, type: d, label: p.label, icon: p.icon || void 0 }, B = [...b.objects.filter((Q) => Q.type !== d), _];
          let E = b.attributes;
          if (!f.value) {
            const Q = at(p.titleLabel);
            E = [...E, { object_type: d, attr: Q, data_type: "text", label: p.titleLabel, sort_order: 10, system: !0, config: { ui: { role: "title", section: "main", span: 4, list: !0, form: !0 } } }];
          }
          await z({ ...b, objects: B, attributes: E }), I.toast({ severity: "success", summary: f.value ? "Object updated" : "Object created", detail: p.label }), Y(), i.value = d;
        } catch (b) {
          I.toast({ severity: "error", summary: "Could not save object", detail: W(b, "CRM write failed.") });
        } finally {
          g.value = !1;
        }
      }
    }
    async function u() {
      const p = D.value;
      if (!(!p || !await I.confirm({ header: `Delete ${p.label}`, message: "Delete this object, all of its fields, pipeline, views, and records? This cannot be undone.", icon: "tabler:trash", acceptLabel: "Delete object", rejectLabel: "Cancel", acceptClass: "p-button-danger" })))
        try {
          const b = J(), _ = [
            ...b.pipelines.filter((B) => B.object_type === p.type).map((B) => ({ kind: "pipeline", id: B.collection_id })),
            ...b.views.filter((B) => B.object_type === p.type).map((B) => ({ kind: "view", id: B.view_id }))
          ];
          await z({ ...b, remove: { objects: [{ object_id: p.id || p.type }], ..._.length ? { declarations: _ } : {} } }), I.toast({ severity: "success", summary: "Object deleted", detail: p.label });
        } catch (b) {
          I.toast({ severity: "error", summary: "Could not delete object", detail: W(b, "CRM write failed.") });
        }
    }
    async function F(p) {
      if (p.attr) {
        g.value = !0;
        try {
          const d = J(), b = { ...y.value || {}, object_type: i.value, attr: p.attr, data_type: p.data_type, label: p.label, config: p.config, sort_order: p.sort_order || (nt.value.length + 1) * 10, system: y.value?.system === !0 };
          await z({ ...d, attributes: [...d.attributes.filter((_) => !(_.object_type === i.value && _.attr === p.attr)), b] }), I.toast({ severity: "success", summary: y.value ? "Field updated" : "Field created", detail: p.label }), Y();
        } catch (d) {
          I.toast({ severity: "error", summary: "Could not save field", detail: W(d, "CRM write failed.") });
        } finally {
          g.value = !1;
        }
      }
    }
    async function V(p) {
      if (!(p.system || !await I.confirm({ header: `Delete ${p.label}`, message: "Delete this field and its stored values? This cannot be undone.", icon: "tabler:trash", acceptLabel: "Delete field", rejectLabel: "Cancel", acceptClass: "p-button-danger" })))
        try {
          const b = J();
          await z({ ...b, remove: { attributes: [{ object_id: D.value?.id || i.value, field_id: p.id || p.attr }] } }), I.toast({ severity: "success", summary: "Field deleted", detail: p.label });
        } catch (b) {
          I.toast({ severity: "error", summary: "Could not delete field", detail: W(b, "CRM write failed.") });
        }
    }
    async function $t(p) {
      g.value = !0;
      try {
        const d = p.stages.filter((E) => E.label.trim()).map((E, Q) => ({ ...E, stage_id: at(E.stage_id || E.label), label: E.label.trim(), order: (Q + 1) * 10 })), b = J(), B = { ...b.pipelines.find((E) => E.collection_id === p.collection_id), collection_id: p.collection_id, object_type: i.value, label: p.label, stages: d };
        await z({ ...b, pipelines: [...b.pipelines.filter((E) => E.collection_id !== p.collection_id), B] }), I.toast({ severity: "success", summary: "Pipeline saved", detail: p.label }), Y();
      } catch (d) {
        I.toast({ severity: "error", summary: "Could not save pipeline", detail: W(d, "CRM write failed.") });
      } finally {
        g.value = !1;
      }
    }
    async function ft() {
      try {
        await de("thread_event_retention_days", w.value), I.toast({ severity: "success", summary: "Retention saved", detail: `${w.value} days` });
      } catch (p) {
        I.toast({ severity: "error", summary: "Could not save retention", detail: W(p, "Setting write failed.") });
      }
    }
    async function gt() {
      if (!(!s.value || !await I.confirm({ header: "Delete this CRM", message: `Delete ${s.value.workspace_label} with all of its objects, fields, and records? This cannot be undone.`, icon: "tabler:trash", acceptLabel: "Delete CRM", rejectLabel: "Cancel", acceptClass: "p-button-danger" })))
        try {
          await ue(s.value.crm_id), I.toast({ severity: "success", summary: "CRM deleted", detail: s.value.workspace_label }), a("deleted");
        } catch (d) {
          I.toast({ severity: "error", summary: "Could not delete CRM", detail: W(d, "The CRM could not be deleted.") });
        }
    }
    async function ee(p) {
      const d = p.target, b = d.files?.[0];
      if (b && s.value)
        try {
          const _ = await ce(s.value.crm_id, L.value, JSON.parse(await b.text()));
          I.toast({ severity: "success", summary: "Configuration imported", detail: _.changed ? "The CRM schema was updated." : "The CRM schema was already current." }), await it(i.value);
        } catch (_) {
          I.toast({ severity: "error", summary: "Import failed", detail: W(_, "Configuration import failed.") });
        }
      d.value = "";
    }
    async function ne() {
      if (s.value) {
        g.value = !0;
        try {
          const p = await be(s.value.crm_id), d = new Blob([JSON.stringify(p, null, 2)], { type: "application/json" }), b = URL.createObjectURL(d), _ = document.createElement("a");
          _.href = b, _.download = `crm-config-${s.value.crm_id}.json`, document.body.appendChild(_), _.click(), _.remove(), URL.revokeObjectURL(b), I.toast({ severity: "success", summary: "Configuration exported", detail: "Downloaded schema JSON" });
        } catch (p) {
          I.toast({ severity: "error", summary: "Export failed", detail: W(p, "Configuration export failed.") });
        } finally {
          g.value = !1;
        }
      }
    }
    return Nt(() => it()), (p, d) => x.value ? (c(), m("div", Ro, [
      C(v(S), {
        icon: "tabler:loader-2",
        class: "spin"
      }),
      d[6] || (d[6] = A(" Loading CRM settings…", -1))
    ])) : k.value ? (c(), m("div", Vo, [
      C(v(S), { icon: "tabler:alert-circle" }),
      o("div", null, [
        d[7] || (d[7] = o("strong", null, "Settings could not load", -1)),
        o("span", null, j(k.value), 1)
      ]),
      o("button", {
        class: "crm-button",
        onClick: d[0] || (d[0] = (b) => it())
      }, "Try again")
    ])) : s.value ? (c(), m("section", Uo, [
      o("header", No, [
        d[13] || (d[13] = o("div", null, [
          o("span", { class: "crm-eyebrow" }, "CRM control"),
          o("h1", null, "Data model"),
          o("p", null, "Objects, fields, relationships, and pipelines.")
        ], -1)),
        o("div", Ho, [
          t.canWrite ? h("", !0) : (c(), m("span", Wo, [
            C(v(S), { icon: "tabler:eye" }),
            d[8] || (d[8] = A("Read-only", -1))
          ])),
          o("button", {
            class: "crm-button",
            disabled: g.value,
            onClick: ne
          }, [
            C(v(S), { icon: "tabler:download" }),
            d[9] || (d[9] = A("Export JSON", -1))
          ], 8, Ko),
          t.canWrite ? (c(), m("label", qo, [
            C(v(S), { icon: "tabler:upload" }),
            d[10] || (d[10] = A("Import JSON", -1)),
            o("input", {
              class: "crm-file-input",
              type: "file",
              accept: "application/json,.json",
              onChange: ee
            }, null, 32)
          ])) : h("", !0),
          t.canWrite ? (c(), m("button", {
            key: 2,
            class: "crm-button primary",
            onClick: d[1] || (d[1] = (b) => ot())
          }, [
            C(v(S), { icon: "tabler:plus" }),
            d[11] || (d[11] = A("New object", -1))
          ])) : h("", !0),
          t.canDelete ? (c(), m("button", {
            key: 3,
            class: "crm-button danger-text",
            onClick: gt
          }, [
            C(v(S), { icon: "tabler:trash" }),
            d[12] || (d[12] = A("Delete CRM", -1))
          ])) : h("", !0)
        ])
      ]),
      o("div", Zo, [
        o("aside", Yo, [
          (c(!0), m(Z, null, tt(s.value.objects, (b) => (c(), m("button", {
            key: b.type,
            class: et({ active: i.value === b.type }),
            onClick: (_) => i.value = b.type
          }, [
            o("span", Go, [
              C(v(S), {
                icon: b.icon || "tabler:category"
              }, null, 8, ["icon"])
            ]),
            o("span", null, [
              o("strong", null, j(b.label), 1),
              o("small", null, j(v(It)(s.value.attributes, b.type).length) + " fields", 1)
            ]),
            C(v(S), { icon: "tabler:chevron-right" })
          ], 10, Xo))), 128))
        ]),
        D.value ? (c(), m("main", Jo, [
          o("section", Qo, [
            o("span", tr, [
              C(v(S), {
                icon: D.value.icon || "tabler:category"
              }, null, 8, ["icon"])
            ]),
            o("div", null, [
              d[14] || (d[14] = o("span", null, "Object", -1)),
              o("h2", null, j(D.value.label), 1),
              o("code", null, j(D.value.type), 1)
            ]),
            t.canWrite ? (c(), m(Z, { key: 0 }, [
              o("button", {
                class: "crm-button",
                onClick: d[2] || (d[2] = (b) => ot(D.value))
              }, [
                C(v(S), { icon: "tabler:edit" }),
                d[15] || (d[15] = A("Edit", -1))
              ]),
              o("button", {
                class: "crm-button danger-text",
                onClick: u
              }, [
                C(v(S), { icon: "tabler:trash" }),
                d[16] || (d[16] = A("Delete", -1))
              ])
            ], 64)) : h("", !0)
          ]),
          o("section", er, [
            o("header", nr, [
              o("div", null, [
                d[17] || (d[17] = o("h2", null, "Fields and relationships", -1)),
                o("p", null, j(nt.value.length) + " fields define records of this type.", 1)
              ]),
              t.canWrite ? (c(), m("button", {
                key: 0,
                class: "crm-button primary",
                onClick: d[3] || (d[3] = (b) => lt())
              }, [
                C(v(S), { icon: "tabler:plus" }),
                d[18] || (d[18] = A("New field", -1))
              ])) : h("", !0)
            ]),
            o("div", or, [
              d[19] || (d[19] = o("div", { class: "crm-field-row header" }, [
                o("span", null, "Field"),
                o("span", null, "API name"),
                o("span", null, "Type"),
                o("span", null, "Placement"),
                o("span")
              ], -1)),
              (c(!0), m(Z, null, tt(nt.value, (b) => (c(), m("div", {
                key: b.attr,
                class: "crm-field-row"
              }, [
                o("span", null, [
                  o("strong", null, j(b.label), 1),
                  b.config?.required ? (c(), m("small", rr, "Required")) : h("", !0),
                  b.system ? (c(), m("small", ar, "System")) : h("", !0)
                ]),
                o("code", null, j(b.attr), 1),
                o("span", ir, [
                  A(j(b.data_type.replace("_", " ")), 1),
                  b.config?.target?.kind === "record" ? (c(), m("small", lr, "→ " + j(b.config.target.object_type), 1)) : b.config?.target?.kind === "component" ? (c(), m("small", sr, "→ " + j(b.config.target.class), 1)) : b.config?.target?.kind === "principal" ? (c(), m("small", dr, "→ directory")) : h("", !0)
                ]),
                o("span", ur, [
                  A(j(b.config?.ui?.section || "main"), 1),
                  o("small", null, j(b.config?.ui?.span || 2) + "/4", 1)
                ]),
                o("span", cr, [
                  t.canWrite ? (c(), m("button", {
                    key: 0,
                    class: "crm-icon-button",
                    "aria-label": "Edit field",
                    onClick: (_) => lt(b)
                  }, [
                    C(v(S), { icon: "tabler:edit" })
                  ], 8, br)) : h("", !0),
                  t.canWrite && !b.system ? (c(), m("button", {
                    key: 1,
                    class: "crm-icon-button danger",
                    "aria-label": "Delete field",
                    onClick: (_) => V(b)
                  }, [
                    C(v(S), { icon: "tabler:trash" })
                  ], 8, pr)) : h("", !0)
                ])
              ]))), 128))
            ])
          ]),
          o("section", mr, [
            o("header", fr, [
              o("div", null, [
                d[20] || (d[20] = o("h2", null, "Pipeline", -1)),
                o("p", null, j(N.value ? N.value.label : "Optional stages for a board view."), 1)
              ]),
              t.canWrite ? (c(), m("button", {
                key: 0,
                class: "crm-button",
                onClick: xt
              }, [
                C(v(S), {
                  icon: N.value ? "tabler:edit" : "tabler:plus"
                }, null, 8, ["icon"]),
                A(j(N.value ? "Edit stages" : "Add pipeline"), 1)
              ])) : h("", !0)
            ]),
            N.value ? (c(), m("div", gr, [
              (c(!0), m(Z, null, tt(v(Ht)(N.value), (b) => (c(), m("span", {
                key: b.stage_id
              }, j(b.label), 1))), 128))
            ])) : (c(), m("div", yr, [
              C(v(S), { icon: "tabler:layout-kanban" }),
              d[21] || (d[21] = o("span", null, "No pipeline is configured for this object.", -1))
            ]))
          ]),
          o("section", vr, [
            d[24] || (d[24] = o("header", { class: "crm-card-head" }, [
              o("div", null, [
                o("h2", null, "Retention"),
                o("p", null, "How long CRM thread events remain available.")
              ])
            ], -1)),
            o("div", hr, [
              d[22] || (d[22] = o("label", null, "Event retention", -1)),
              $(o("input", {
                "onUpdate:modelValue": d[4] || (d[4] = (b) => w.value = b),
                class: "crm-input short",
                type: "number",
                min: "1",
                disabled: !t.canWrite
              }, null, 8, kr), [
                [
                  O,
                  w.value,
                  void 0,
                  { number: !0 }
                ]
              ]),
              d[23] || (d[23] = o("span", null, "days", -1)),
              t.canWrite ? (c(), m("button", {
                key: 0,
                class: "crm-button",
                onClick: ft
              }, "Save")) : h("", !0)
            ])
          ])
        ])) : (c(), m("main", Cr, [
          o("span", wr, [
            C(v(S), { icon: "tabler:database-plus" })
          ]),
          d[26] || (d[26] = o("h2", null, "No objects yet", -1)),
          d[27] || (d[27] = o("p", null, "Define a record type and its title field to begin building this CRM.", -1)),
          t.canWrite ? (c(), m("button", {
            key: 0,
            class: "crm-button primary",
            onClick: d[5] || (d[5] = (b) => ot())
          }, [
            C(v(S), { icon: "tabler:plus" }),
            d[25] || (d[25] = A("New object", -1))
          ])) : h("", !0)
        ]))
      ]),
      l.value === "object" ? (c(), U(Kn, {
        key: 0,
        object: f.value,
        busy: g.value,
        onClose: Y,
        onSave: r
      }, null, 8, ["object", "busy"])) : l.value === "field" ? (c(), U(Lo, {
        key: 1,
        field: y.value,
        objects: s.value.objects,
        selected: i.value,
        "attachment-providers": M.value,
        busy: g.value,
        onClose: Y,
        onSave: F
      }, null, 8, ["field", "objects", "selected", "attachment-providers", "busy"])) : l.value === "pipeline" ? (c(), U(To, {
        key: 2,
        pipeline: N.value,
        "object-label": D.value?.label || "CRM",
        selected: i.value,
        busy: g.value,
        onClose: Y,
        onSave: $t
      }, null, 8, ["pipeline", "object-label", "selected", "busy"])) : h("", !0)
    ])) : h("", !0);
  }
});
export {
  Lr as _,
  wt as a,
  te as s
};
//# sourceMappingURL=CrmSettings.vue_vue_type_script_setup_true_lang-CtdB8E4R.js.map
