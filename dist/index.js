"use client";
import w, { Fragment as E, createContext as e, forwardRef as t, useCallback as i, useContext as a, useEffect as o, useId as s, useImperativeHandle as c, useInsertionEffect as l, useLayoutEffect as u, useMemo as d, useRef as f, useState as p, useSyncExternalStore as m } from "react";
import { Fragment as h, jsx as g, jsxs as _ } from "react/jsx-runtime";
// \0rolldown/runtime.js
var v = Object.create, y = Object.defineProperty, b = Object.getOwnPropertyDescriptor, x = Object.getOwnPropertyNames, S = Object.getPrototypeOf, C = Object.prototype.hasOwnProperty, n = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), T = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of x(t)) !C.call(e, i) && i !== n && (r = b(t, i), y(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, r = (e, t, n) => (n = e == null ? {} : v(S(e)), T(t || !e || !e.__esModule || !C.call(e, "default") ? y(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), 
// node_modules/.pnpm/dayjs@1.11.23/node_modules/dayjs/dayjs.min.js
D = /* @__PURE__ */ n(((e, t, n) => {
	var r;
	(function(n, i) {
		typeof e == "object" && t !== void 0 ? t.exports = i() : typeof r == "function" && r.amd ? r(i) : (n = typeof globalThis < "u" ? globalThis : n || self).dayjs = i();
	})(n, (function() {
		var e = "millisecond", t = "second", n = "minute", r = "hour", i = "week", a = "month", o = "quarter", s = "year", c = "date", l = "Invalid Date", u = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, d = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, f = {
			name: "en",
			weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
			months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
			ordinal: function(e) {
				var t = [
					"th",
					"st",
					"nd",
					"rd"
				], n = e % 100;
				return "[" + e + (t[(n - 20) % 10] || t[n] || t[0]) + "]";
			}
		}, p = function(e, t, n) {
			var r = String(e);
			return !r || r.length >= t ? e : "" + Array(t + 1 - r.length).join(n) + e;
		}, m = {
			s: p,
			z: function(e) {
				var t = -e.utcOffset(), n = Math.abs(t), r = Math.floor(n / 60), i = n % 60;
				return (t <= 0 ? "+" : "-") + p(r, 2, "0") + ":" + p(i, 2, "0");
			},
			m: function e(t, n) {
				if (t.date() < n.date()) return -e(n, t);
				var r = 12 * (n.year() - t.year()) + (n.month() - t.month()), i = t.clone().add(r, a), o = n - i < 0, s = t.clone().add(r + (o ? -1 : 1), a);
				return +(-(r + (n - i) / (o ? i - s : s - i)) || 0);
			},
			a: function(e) {
				return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
			},
			p: function(l) {
				return {
					M: a,
					y: s,
					w: i,
					d: "day",
					D: c,
					h: r,
					m: n,
					s: t,
					ms: e,
					Q: o
				}[l] || String(l || "").toLowerCase().replace(/s$/, "");
			},
			u: function(e) {
				return e === void 0;
			}
		}, h = "en", g = {};
		g[h] = f;
		var _ = "$isDayjsObject", v = function(e) {
			return e instanceof S || !(!e || !e[_]);
		}, y = function e(t, n, r) {
			var i;
			if (!t) return h;
			if (typeof t == "string") {
				var a = t.toLowerCase();
				g[a] && (i = a), n && (g[a] = n, i = a);
				var o = t.split("-");
				if (!i && o.length > 1) return e(o[0]);
			} else {
				var s = t.name;
				g[s] = t, i = s;
			}
			return !r && i && (h = i), i || !r && h;
		}, b = function(e, t) {
			if (v(e)) return e.clone();
			var n = typeof t == "object" ? t : {};
			return n.date = e, n.args = arguments, new S(n);
		}, x = m;
		x.l = y, x.i = v, x.w = function(e, t) {
			return b(e, {
				locale: t.$L,
				utc: t.$u,
				x: t.$x,
				$offset: t.$offset
			});
		};
		var S = function() {
			function f(e) {
				this.$L = y(e.locale, null, !0), this.parse(e), this.$x = this.$x || e.x || {}, this[_] = !0;
			}
			var p = f.prototype;
			return p.parse = function(e) {
				this.$d = function(e) {
					var t = e.date, n = e.utc;
					if (t === null) return /* @__PURE__ */ new Date(NaN);
					if (x.u(t)) return /* @__PURE__ */ new Date();
					if (t instanceof Date) return new Date(t);
					if (typeof t == "string" && !/Z$/i.test(t)) {
						var r = t.match(u);
						if (r) {
							var i = r[2] - 1 || 0, a = (r[7] || "0").substring(0, 3);
							return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a);
						}
					}
					return new Date(t);
				}(e), this.init();
			}, p.init = function() {
				var e = this.$d;
				this.$y = e.getFullYear(), this.$M = e.getMonth(), this.$D = e.getDate(), this.$W = e.getDay(), this.$H = e.getHours(), this.$m = e.getMinutes(), this.$s = e.getSeconds(), this.$ms = e.getMilliseconds();
			}, p.$utils = function() {
				return x;
			}, p.isValid = function() {
				return this.$d.toString() !== l;
			}, p.isSame = function(e, t) {
				var n = b(e);
				return this.startOf(t) <= n && n <= this.endOf(t);
			}, p.isAfter = function(e, t) {
				return b(e) < this.startOf(t);
			}, p.isBefore = function(e, t) {
				return this.endOf(t) < b(e);
			}, p.$g = function(e, t, n) {
				return x.u(e) ? this[t] : this.set(n, e);
			}, p.unix = function() {
				return Math.floor(this.valueOf() / 1e3);
			}, p.valueOf = function() {
				return this.$d.getTime();
			}, p.startOf = function(e, o) {
				var l = this, u = !!x.u(o) || o, d = x.p(e), f = function(e, t) {
					var n = x.w(l.$u ? Date.UTC(l.$y, t, e) : new Date(l.$y, t, e), l);
					return u ? n : n.endOf("day");
				}, p = function(e, t) {
					return x.w(l.toDate()[e].apply(l.toDate("s"), (u ? [
						0,
						0,
						0,
						0
					] : [
						23,
						59,
						59,
						999
					]).slice(t)), l);
				}, m = this.$W, h = this.$M, g = this.$D, _ = "set" + (this.$u ? "UTC" : "");
				switch (d) {
					case s: return u ? f(1, 0) : f(31, 11);
					case a: return u ? f(1, h) : f(0, h + 1);
					case i:
						var v = this.$locale().weekStart || 0, y = (m < v ? m + 7 : m) - v;
						return f(u ? g - y : g + (6 - y), h);
					case "day":
					case c: return p(_ + "Hours", 0);
					case r: return p(_ + "Minutes", 1);
					case n: return p(_ + "Seconds", 2);
					case t: return p(_ + "Milliseconds", 3);
					default: return this.clone();
				}
			}, p.endOf = function(e) {
				return this.startOf(e, !1);
			}, p.$set = function(i, o) {
				var l, u = x.p(i), d = "set" + (this.$u ? "UTC" : ""), f = (l = {}, l.day = d + "Date", l[c] = d + "Date", l[a] = d + "Month", l[s] = d + "FullYear", l[r] = d + "Hours", l[n] = d + "Minutes", l[t] = d + "Seconds", l[e] = d + "Milliseconds", l)[u], p = u === "day" ? this.$D + (o - this.$W) : o;
				if (u === a || u === s) {
					var m = this.clone().set(c, 1);
					m.$d[f](p), m.init(), this.$d = m.set(c, Math.min(this.$D, m.daysInMonth())).$d;
				} else f && this.$d[f](p);
				return this.init(), this;
			}, p.set = function(e, t) {
				return this.clone().$set(e, t);
			}, p.get = function(e) {
				return this[x.p(e)]();
			}, p.add = function(e, o) {
				var c, l = this;
				e = Number(e);
				var u = x.p(o), d = function(t) {
					var n = b(l);
					return x.w(n.date(n.date() + Math.round(t * e)), l);
				};
				if (u === a) return this.set(a, this.$M + e);
				if (u === s) return this.set(s, this.$y + e);
				if (u === "day") return d(1);
				if (u === i) return d(7);
				var f = (c = {}, c[n] = 6e4, c[r] = 36e5, c[t] = 1e3, c)[u] || 1, p = this.$d.getTime() + e * f;
				return x.w(p, this);
			}, p.subtract = function(e, t) {
				return this.add(-1 * e, t);
			}, p.format = function(e) {
				var t = this, n = this.$locale();
				if (!this.isValid()) return n.invalidDate || l;
				var r = e || "YYYY-MM-DDTHH:mm:ssZ", i = x.z(this), a = this.$H, o = this.$m, s = this.$M, c = n.weekdays, u = n.months, f = n.meridiem, p = function(e, n, i, a) {
					return e && (e[n] || e(t, r)) || i[n].slice(0, a);
				}, m = function(e) {
					return x.s(a % 12 || 12, e, "0");
				}, h = f || function(e, t, n) {
					var r = e < 12 ? "AM" : "PM";
					return n ? r.toLowerCase() : r;
				};
				return r.replace(d, (function(e, r) {
					return r || function(e) {
						switch (e) {
							case "YY": return String(t.$y).slice(-2);
							case "YYYY": return x.s(t.$y, 4, "0");
							case "M": return s + 1;
							case "MM": return x.s(s + 1, 2, "0");
							case "MMM": return p(n.monthsShort, s, u, 3);
							case "MMMM": return p(u, s);
							case "D": return t.$D;
							case "DD": return x.s(t.$D, 2, "0");
							case "d": return String(t.$W);
							case "dd": return p(n.weekdaysMin, t.$W, c, 2);
							case "ddd": return p(n.weekdaysShort, t.$W, c, 3);
							case "dddd": return c[t.$W];
							case "H": return String(a);
							case "HH": return x.s(a, 2, "0");
							case "h": return m(1);
							case "hh": return m(2);
							case "a": return h(a, o, !0);
							case "A": return h(a, o, !1);
							case "m": return String(o);
							case "mm": return x.s(o, 2, "0");
							case "s": return String(t.$s);
							case "ss": return x.s(t.$s, 2, "0");
							case "SSS": return x.s(t.$ms, 3, "0");
							case "Z": return i;
						}
						return null;
					}(e) || i.replace(":", "");
				}));
			}, p.utcOffset = function() {
				return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
			}, p.diff = function(e, c, l) {
				var u, d = this, f = x.p(c), p = b(e), m = (p.utcOffset() - this.utcOffset()) * 6e4, h = this - p, g = function() {
					return x.m(d, p);
				};
				switch (f) {
					case s:
						u = g() / 12;
						break;
					case a:
						u = g();
						break;
					case o:
						u = g() / 3;
						break;
					case i:
						u = (h - m) / 6048e5;
						break;
					case "day":
						u = (h - m) / 864e5;
						break;
					case r:
						u = h / 36e5;
						break;
					case n:
						u = h / 6e4;
						break;
					case t:
						u = h / 1e3;
						break;
					default: u = h;
				}
				return l ? u : x.a(u);
			}, p.daysInMonth = function() {
				return this.endOf(a).$D;
			}, p.$locale = function() {
				return g[this.$L];
			}, p.locale = function(e, t) {
				if (!e) return this.$L;
				var n = this.clone(), r = y(e, t, !0);
				return r && (n.$L = r), n;
			}, p.clone = function() {
				return x.w(this.$d, this);
			}, p.toDate = function() {
				return new Date(this.valueOf());
			}, p.toJSON = function() {
				return this.isValid() ? this.toISOString() : null;
			}, p.toISOString = function() {
				return this.$d.toISOString();
			}, p.toString = function() {
				return this.$d.toUTCString();
			}, f;
		}(), C = S.prototype;
		return b.prototype = C, [
			["$ms", e],
			["$s", t],
			["$m", n],
			["$H", r],
			["$W", "day"],
			["$M", a],
			["$y", s],
			["$D", c]
		].forEach((function(e) {
			C[e[1]] = function(t) {
				return this.$g(t, e[0], e[1]);
			};
		})), b.extend = function(e, t) {
			return e.$i ||= (e(t, S, b), !0), b;
		}, b.locale = y, b.isDayjs = v, b.unix = function(e) {
			return b(1e3 * e);
		}, b.en = g[h], b.Ls = g, b.p = {}, b;
	}));
})), 
// node_modules/.pnpm/dayjs@1.11.23/node_modules/dayjs/plugin/utc.js
O = /* @__PURE__ */ n(((e, t, n) => {
	var r;
	(function(n, i) {
		typeof e == "object" && t !== void 0 ? t.exports = i() : typeof r == "function" && r.amd ? r(i) : (n = typeof globalThis < "u" ? globalThis : n || self).dayjs_plugin_utc = i();
	})(n, (function() {
		var e = "minute", t = /[+-]\d\d(?::?\d\d)?/g, n = /([+-]|\d\d)/g;
		return function(r, i, a) {
			var o = i.prototype;
			a.utc = function(e) {
				return new i({
					date: e,
					utc: !0,
					args: arguments
				});
			}, o.utc = function(t) {
				var n = a(this.toDate(), {
					locale: this.$L,
					utc: !0
				});
				return t ? n.add(this.utcOffset(), e) : n;
			}, o.local = function() {
				return a(this.toDate(), {
					locale: this.$L,
					utc: !1
				});
			};
			var s = o.parse;
			o.parse = function(e) {
				e.utc && (this.$u = !0), this.$utils().u(e.$offset) || (this.$offset = e.$offset), s.call(this, e);
			};
			var c = o.init;
			o.init = function() {
				if (this.$u) {
					var e = this.$d;
					this.$y = e.getUTCFullYear(), this.$M = e.getUTCMonth(), this.$D = e.getUTCDate(), this.$W = e.getUTCDay(), this.$H = e.getUTCHours(), this.$m = e.getUTCMinutes(), this.$s = e.getUTCSeconds(), this.$ms = e.getUTCMilliseconds();
				} else c.call(this);
			};
			var l = o.utcOffset;
			o.utcOffset = function(r, i) {
				var a = this.$utils().u;
				if (a(r)) return this.$u ? 0 : a(this.$offset) ? l.call(this) : this.$offset;
				if (typeof r == "string" && (r = function(e) {
					e === void 0 && (e = "");
					var r = e.match(t);
					if (!r) return null;
					var i = ("" + r[0]).match(n) || [
						"-",
						0,
						0
					], a = i[0], o = 60 * i[1] + +i[2];
					return o === 0 ? 0 : a === "+" ? o : -o;
				}(r)) === null) return this;
				var o = Math.abs(r) <= 16 ? 60 * r : r;
				if (o === 0) return this.utc(i);
				var s = this.clone();
				if (i) return s.$offset = o, s.$u = !1, s;
				var c = this.$u ? this.toDate().getTimezoneOffset() : -1 * this.utcOffset();
				return (s = this.local().add(o + c, e)).$offset = o, s.$x.$localOffset = c, s;
			};
			var u = o.format;
			o.format = function(e) {
				var t = e || (this.$u ? "YYYY-MM-DDTHH:mm:ss[Z]" : "");
				return u.call(this, t);
			}, o.valueOf = function() {
				var e = this.$utils().u(this.$offset) ? 0 : this.$offset + (this.$x.$localOffset || this.$d.getTimezoneOffset());
				return this.$d.valueOf() - 6e4 * e;
			}, o.isUTC = function() {
				return !!this.$u;
			}, o.toISOString = function() {
				return this.toDate().toISOString();
			}, o.toString = function() {
				return this.toDate().toUTCString();
			};
			var d = o.toDate;
			o.toDate = function(e) {
				return e === "s" && this.$offset ? a(this.format("YYYY-MM-DD HH:mm:ss:SSS")).toDate() : d.call(this);
			};
			var f = o.diff;
			o.diff = function(e, t, n) {
				if (e && this.$u === e.$u) return f.call(this, e, t, n);
				var r = this.local(), i = a(e).local();
				return f.call(r, i, t, n);
			};
		};
	}));
})), 
// src/core/dates.ts
k = /* @__PURE__ */ r(D(), 1), A = /* @__PURE__ */ r(O(), 1);
k.default.extend(A.default);
var j = k.default.utc;
function M(e) {
	return Math.floor(e.month() / 3) + 1;
}
function N(e, t = 0) {
	let n = (e.day() - t + 7) % 7;
	return e.startOf("day").subtract(n, "day");
}
// src/shared/constants.ts
var P = 38, ee = 28, te = 18 / 28, F = 4, I = (e, t) => typeof e == "number" && Number.isFinite(e) && e > 0 ? e : t, L = {
	day: "MMM D, YYYY HH:mm [UTC]",
	week: "MMM D, YYYY",
	month: "MMM D, YYYY",
	quarter: "MMM D, YYYY",
	year: "MMM D, YYYY"
}, ne = {
	day: "HH:mm [UTC]",
	week: "MMM D",
	month: "MMM D",
	quarter: "MMM D",
	year: "MMM D"
}, R = {
	day: {
		labelUnit: "day",
		tickUnit: "hour",
		unitPerTick: 6,
		tickAlign: "day",
		dragStepUnit: "hour",
		dragStepAmount: 1,
		basePxPerDragStep: 12,
		formatTickLabel: (e) => e.format("HH"),
		formatHeaderLabel: (e) => e.format("MMM D, YYYY")
	},
	week: {
		labelUnit: "month",
		tickUnit: "day",
		unitPerTick: 1,
		dragStepUnit: "hour",
		dragStepAmount: 6,
		basePxPerDragStep: 18,
		formatTickLabel: (e) => e.format("D"),
		formatHeaderLabel: (e) => e.format("MMM YYYY")
	},
	month: {
		labelUnit: "month",
		tickUnit: "day",
		unitPerTick: 7,
		tickAlign: "week",
		dragStepUnit: "day",
		dragStepAmount: 1,
		basePxPerDragStep: 18,
		formatTickLabel: (e) => e.format("MMM D"),
		formatHeaderLabel: (e) => e.format("MMM YYYY")
	},
	quarter: {
		labelUnit: "quarter",
		tickUnit: "month",
		unitPerTick: 1,
		dragStepUnit: "day",
		dragStepAmount: 7,
		basePxPerDragStep: 28,
		formatTickLabel: (e) => e.format("MMM"),
		formatHeaderLabel: (e) => `Q${M(e)} ${e.format("YYYY")}`
	},
	year: {
		labelUnit: "year",
		tickUnit: "month",
		unitPerTick: 3,
		tickAlign: "quarter",
		dragStepUnit: "day",
		dragStepAmount: 28,
		basePxPerDragStep: 28,
		formatTickLabel: (e) => e.format("MMM"),
		formatHeaderLabel: (e) => e.format("YYYY")
	}
};
// src/core/types.ts
function re(e) {
	return typeof e != "number" || Number.isNaN(e) ? null : Math.min(100, Math.max(0, e));
}
// src/shared/task.ts
function z(e, t = {}) {
	let n = (n, r) => n === void 0 ? e.readOnly === void 0 ? r === void 0 ? !t.readOnly : r : !e.readOnly : n, r = e.allowReorder ?? (e.readOnly === !0 ? !1 : t.allowReorder ?? !1), i = e.isSummary === !0;
	return {
		canMove: n(e.allowMove, t.allowMove),
		canResize: !i && n(e.allowResize, t.allowResize),
		canChangeProgress: !i && n(e.allowProgressChange, t.allowProgressChange),
		canCreateLink: n(e.allowLinkCreate, t.allowLinkCreate),
		canDeleteLink: n(e.allowLinkDelete, t.allowLinkDelete),
		canReorder: r,
		minDate: e.minDate ?? t.minDate,
		maxDate: e.maxDate ?? t.maxDate
	};
}
var ie = (e) => !e.isSummary && e.barWidth <= 1 && j(e.startDate).isSame(j(e.endDate)), ae = (e, t = 0) => Math.max(e.barWidth + t, 24);
function oe(e = {}) {
	return e.allowTaskCreate ?? !e.readOnly;
}
function se(e, t) {
	let n = e?.trim();
	if (!n) return {};
	let r = "clamp(0, (l - 0.5637) * 1e6, 1)", i = `max(0.75, ${r})`, a = t ? `oklab(from ${n} max(l, ${r} * (0.63 + 0.3 * l)) a b)` : n;
	return {
		"--gantt-bar-color": a,
		"--gantt-bar-color-hover": `color-mix(in srgb, ${a} 86%, #000)`,
		"--gantt-progress-color": `oklab(from ${n} calc(l * 0.75 + ${r} * 0.45 * (1 - l)) calc(a * ${i}) calc(b * ${i}))`,
		"--gantt-bar-text-color": `oklab(from ${n} calc(1 - ${r}) 0 0 / 1)`
	};
}
// src/shared/utils/i18n.ts
var B = {
	year: "numeric",
	month: "short",
	day: "numeric"
}, ce = {
	year: "numeric",
	month: "short"
}, le = { year: "numeric" }, ue = {
	hour: "2-digit",
	minute: "2-digit",
	hourCycle: "h23"
}, de = {
	day: {
		hour: "2-digit",
		hourCycle: "h23"
	},
	week: { day: "numeric" },
	month: {
		month: "short",
		day: "numeric"
	},
	quarter: { month: "short" },
	year: { month: "short" }
}, et = {
	day: B,
	week: ce,
	month: ce,
	quarter: le,
	year: le
}, tt = {
	day: {
		...B,
		...ue,
		timeZoneName: "short"
	},
	week: B,
	month: B,
	quarter: B,
	year: B
}, nt = {
	day: {
		...ue,
		timeZoneName: "short"
	},
	week: {
		month: "short",
		day: "numeric"
	},
	month: {
		month: "short",
		day: "numeric"
	},
	quarter: {
		month: "short",
		day: "numeric"
	},
	year: {
		month: "short",
		day: "numeric"
	}
}, rt = " – ", it = /* @__PURE__ */ new Set();
function at(e, t) {
	return t.isValid() ? e.format(t.toDate()) : t.format();
}
function ot(e, t) {
	let n = new Intl.DateTimeFormat(e, {
		timeZone: "UTC",
		...t
	});
	return (e) => at(n, e);
}
function st(e, t) {
	let n = new Intl.DateTimeFormat(e, {
		timeZone: "UTC",
		...t
	});
	return (e, t) => {
		try {
			return n.formatRange(e.toDate(), t.toDate());
		} catch {
			return ct(at(n, e), at(n, t));
		}
	};
}
function ct(e, t) {
	return e === t ? e : `${e}${rt}${t}`;
}
function lt(e) {
	let t = ot(e, le);
	return (e) => {
		let n = t(e), r = `Q${M(e)}`;
		return /\d$/.test(n) ? `${r} ${n}` : `${n} ${r}`;
	};
}
function ut(e, t) {
	return e === "week" && t?.firstDayOfWeek !== void 0 ? "week" : R[e].labelUnit;
}
var dt = (e) => e && ((t) => e(t.toDate()));
function en(e, t) {
	let n = t?.formats?.[e], r = ut(e, t) === "week" ? "day" : e, i = R[e], a = R[r], o = t?.locale ? function(e, t, n) {
		try {
			return {
				tick: ot(e, de[t]),
				header: n === "quarter" ? lt(e) : ot(e, et[n]),
				tooltip: ot(e, tt[t]),
				edge: ot(e, nt[t]),
				range: st(e, nt[t])
			};
		} catch {
			return it.has(e) || (it.add(e), console.warn(`[gantt-chart] Unusable locale "${e}" - falling back to the built-in labels.`)), null;
		}
	}(t.locale, e, r) : null, s = dt(n?.tooltip), c = s ?? o?.edge ?? ((t) => t.format(ne[e]));
	return {
		edge: c,
		range: !s && o?.range ? o.range : (e, t) => ct(c(e), c(t)),
		tick: dt(n?.tick) ?? o?.tick ?? i.formatTickLabel,
		header: dt(n?.header) ?? o?.header ?? a.formatHeaderLabel,
		tooltip: s ?? o?.tooltip ?? ((t) => t.format(L[e]))
	};
}
function tn(e) {
	if (Number.isNaN(e)) return "";
	let t = Math.max(0, Math.round(e / 36e5));
	return t < 24 ? `${t}h` : `${Math.round(t / 24)}d`;
}
// src/features/timeline/utils/viewport.ts
var nn = Object.keys(R), rn = {
	hour: 36e5,
	day: 864e5
};
function an(e) {
	let { basePxPerDragStep: t, dragStepUnit: n, dragStepAmount: r } = R[e];
	return r * rn[n] / t;
}
var on = 24, sn = 120, cn = {
	delta: 0,
	lastEventAt: 0,
	locked: !1
}, V = 48, H = 22;
function ln(e, t, n, r) {
	let i = n - t;
	if (i <= 0) return 0;
	let a = Math.min(V, i / 2);
	return e < t + a && e < r ? -22 * Math.min(1, (t + a - e) / a) : e > n - a && e > r ? H * Math.min(1, (e - (n - a)) / a) : 0;
}
function un(e) {
	let t = e.getBoundingClientRect(), n = e.querySelector(".gantt-grid");
	return {
		left: t.left + (n?.offsetWidth ?? 0),
		right: t.right,
		top: t.top,
		bottom: t.bottom
	};
}
var U = {
	before: 0,
	after: 0
}, W = 2e3, dn = (e) => e / 2;
function er({ current: e, scrollLeft: t, viewportPx: n, totalPx: r, pxPerTick: i, canExtend: a }) {
	if (i <= 0 || n <= 0) return null;
	let o = Math.max(1, Math.ceil(n / i)), s = dn(n);
	return a?.before !== !1 && t <= s && e.before < 2e3 ? {
		...e,
		before: Math.min(W, e.before + o)
	} : a?.after !== !1 && r - (t + n) <= s && e.after < 2e3 ? {
		...e,
		after: Math.min(W, e.after + o)
	} : null;
}
function G(e, t, n) {
	return e < t ? t : e > n ? n : e;
}
// src/features/timeline/utils/tickAxis.ts
function tr(e) {
	return function(e, t) {
		let n = new Float64Array(e + 1);
		for (let r = 0; r < e; r += 1) n[r + 1] = n[r] + Math.max(0, t(r));
		return {
			count: e,
			total: n[e],
			sizeAt: (t) => t >= 0 && t < e ? n[t + 1] - n[t] : 0,
			offsetAt: (t) => n[G(t, 0, e)],
			indexAt: (t) => {
				if (e === 0) return 0;
				let r = 0, i = e - 1;
				for (; r < i;) {
					let e = r + i >> 1;
					n[e + 1] <= t ? r = e + 1 : i = e;
				}
				return r;
			}
		};
	}(e.length, (t) => e[t].widthPx);
}
function K(e, t) {
	if (!e.count) return null;
	let n = e.indexAt(t);
	return {
		index: n,
		left: e.offsetAt(n),
		width: e.sizeAt(n)
	};
}
// src/core/tree.ts
function q(e) {
	let t = new Map(e.map((e) => [e.id, e])), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = [], o = (e) => {
		let n = e.parentId;
		if (!n || n === e.id || !t.has(n)) return null;
		let r = /* @__PURE__ */ new Set([e.id]), i = t.get(n);
		for (; i;) {
			if (r.has(i.id)) return null;
			if (r.add(i.id), !i.parentId) break;
			i = t.get(i.parentId);
		}
		return n;
	};
	for (let t of e) n.set(t.id, o(t));
	for (let t of e) {
		let e = n.get(t.id);
		if (!e) {
			a.push(t.id);
			continue;
		}
		let i = r.get(e);
		i ? i.push(t.id) : r.set(e, [t.id]);
	}
	for (let t of e) {
		let e = 0, r = n.get(t.id) ?? null;
		for (; r;) e++, r = n.get(r) ?? null;
		i.set(t.id, e);
	}
	return {
		childIds: r,
		parentOf: n,
		depthOf: i,
		rootIds: a
	};
}
function J(e, t, n = q(e)) {
	if (!n.parentOf.has(t)) return [];
	let r = [t];
	for (let e = 0; e < r.length; e++) {
		let t = n.childIds.get(r[e]);
		t && r.push(...t);
	}
	return r;
}
function nr(e, t = q(e)) {
	if (!t.childIds.size) return e;
	let n = new Map(e.map((e) => [e.id, e])), r = [...t.childIds.keys()].sort((e, n) => (t.depthOf.get(n) ?? 0) - (t.depthOf.get(e) ?? 0)), i = /* @__PURE__ */ new Map(), a = (e) => i.get(e) ?? n.get(e);
	for (let e of r) {
		let r = n.get(e);
		if (!r) continue;
		let o = (t.childIds.get(e) ?? []).map(a).filter((e) => e !== void 0), s = 1e400, c = -1e400, l = 0, u = 0, d = 0, f = !1;
		for (let e of o) {
			let t = j(e.startDate).valueOf(), n = j(e.endDate).valueOf();
			Number.isNaN(t) || (s = Math.min(s, t)), Number.isNaN(n) || (c = Math.max(c, n));
			let r = re(e.progress);
			r !== null && (f = !0);
			let i = r ?? 0, a = Number.isNaN(t) || Number.isNaN(n) ? 0 : Math.max(0, n - t);
			l += i * a, u += a, d += i;
		}
		if (!Number.isFinite(s) || !Number.isFinite(c)) continue;
		let p = u > 0 ? l / u : d / o.length;
		i.set(e, {
			...r,
			startDate: j(s).toISOString(),
			endDate: j(c).toISOString(),
			progress: r.progress ?? (f ? Math.round(p) : void 0)
		});
	}
	return i.size ? e.map((e) => i.get(e.id) ?? e) : e;
}
// src/core/reorder.ts
function rr(e) {
	return e.split(".").map(Number);
}
function ir(e, t) {
	return Math.min(Math.max(Math.trunc(e) || 0, 0), t);
}
function ar(e) {
	return [...e].sort((e, t) => {
		let n = rr(e.sequence), r = rr(t.sequence), i = Math.max(n.length, r.length);
		for (let e = 0; e < i; e++) {
			let t = n[e] || 0, i = r[e] || 0;
			if (t !== i) return t - i;
		}
		return 0;
	});
}
function or(e, t) {
	let n = ar(e);
	if (t) return q(n);
	let r = /* @__PURE__ */ new Map();
	for (let { id: e, sequence: t } of n) r.has(t) || r.set(t, e);
	return q(n.map(({ id: e, sequence: t }) => {
		let n = t.slice(0, Math.max(0, t.lastIndexOf(".")));
		return {
			id: e,
			parentId: n && r.get(n) || null
		};
	}));
}
var sr = (e, t) => t ? e.childIds.get(t) ?? [] : e.rootIds;
function cr(e, t, n) {
	let r = new Map(e.map((e) => [e.id, e])), i = r.get(t.taskId);
	if (!i) return "unknown-task";
	if (t.toParentId && !r.has(t.toParentId)) return "unknown-parent";
	if (n.canReorder && !n.canReorder(i)) return "read-only";
	let a = or(e, n.hierarchy), o = a.parentOf.get(i.id) ?? null;
	if (!n.hierarchy && t.toParentId !== o) return "reparent-disabled";
	if (n.hierarchy && t.toParentId && J(e, i.id, a).includes(t.toParentId)) return "cycle";
	let s = sr(a, o), c = s.indexOf(i.id);
	return t.toParentId === o && ir(t.toIndex, s.length - 1) === c ? "no-op" : null;
}
function lr(e, t, n) {
	if (cr(e, t, n)) return null;
	let r = or(e, n.hierarchy), i = r.parentOf.get(t.taskId) ?? null, a = sr(r, i), o = a.indexOf(t.taskId);
	a.splice(o, 1);
	let s = sr(r, t.toParentId), c = ir(t.toIndex, s.length);
	s.splice(c, 0, t.taskId), t.toParentId && r.childIds.set(t.toParentId, s);
	let l = /* @__PURE__ */ new Map(), u = (e, t) => e.forEach((e, n) => {
		l.set(e, `${t}${n + 1}`), u(sr(r, e), `${t}${n + 1}.`);
	});
	return u(r.rootIds, ""), {
		tasks: e.map((e) => {
			let r = l.get(e.id) ?? e.sequence, i = n.hierarchy && e.id === t.taskId ? t.toParentId : e.parentId;
			return r === e.sequence && i === e.parentId ? e : {
				...e,
				sequence: r,
				parentId: i
			};
		}),
		change: {
			taskId: t.taskId,
			fromParentId: i,
			fromIndex: o,
			toParentId: t.toParentId,
			toIndex: c,
			afterId: s[c - 1] ?? null,
			beforeId: s[c + 1] ?? null
		}
	};
}
// src/features/timeline/utils/geometry.ts
function ur(e, t, n) {
	return !e.length || !t.length ? 0 : ti(e[0].startDate, t, n) ?? 0 - (ti(t[0].startDate, e, n) ?? 0);
}
function Y(e, t, n) {
	let { dragStepUnit: r, dragStepAmount: i } = R[n];
	return e.add(t * i, r);
}
function dr(e, t, n) {
	return t.diff(e) / an(n);
}
function ei(e, t) {
	return !e && !t ? null : {
		min: e ? j(e) : void 0,
		max: t ? j(t) : void 0
	};
}
function ti(e, t, n) {
	let r = ri(t, n);
	return r && !e.isBefore(r.start) && e.isBefore(r.end) ? dr(r.start, e, n) : null;
}
function ni(e, t, n) {
	let r = ri(t, n);
	if (!r || e < 0) return null;
	let i = r.start.add(e * an(n), "millisecond");
	return i.isBefore(r.end) ? i : null;
}
function ri(e, t) {
	if (!e.length) return null;
	let { tickUnit: n, unitPerTick: r } = R[t], i = e[e.length - 1];
	return {
		start: e[0].startDate,
		end: i.startDate.add(r, n)
	};
}
function ii(e, t, n, r) {
	if (!n.length) return null;
	let { tickUnit: i, unitPerTick: a } = R[r], o = tr(n), s = K(o, Math.min(e, t)), c = K(o, Math.max(e, t));
	return !s || !c ? null : {
		startDate: n[s.index].startDate,
		endDate: n[c.index].startDate.add(a, i),
		leftPx: s.left,
		widthPx: c.left + c.width - s.left
	};
}
function ai(e, t = NaN) {
	let n = 1e400, r = -1e400;
	for (let t of e) for (let e of [t.startDate, t.endDate]) {
		let t = e ? j(e).valueOf() : NaN;
		Number.isNaN(t) || (n = Math.min(n, t), r = Math.max(r, t));
	}
	return n === 1e400 && (n = r = t), {
		minDate: j(n),
		maxDate: j(r)
	};
}
function oi(e, t, n) {
	return t === "quarter" ? e.startOf("month").month(Math.floor(e.month() / 3) * 3) : t === "week" ? N(e, n) : e.startOf(t);
}
function si(e, t, n, r = !1, i = U, a) {
	let o = n?.start, s = n?.end, c = r ? q(e) : void 0, l = c ? nr(e, c) : e, u = o, d = s;
	if (!u || !d) {
		let e = [...l];
		if (a) for (let t of l) {
			let n = a[t.id];
			if (!n) continue;
			let r = j(n.startDate), i = j(n.endDate);
			n.startDate && n.endDate && r.isValid() && i.isValid() && !i.isBefore(r) && e.push(n);
		}
		let n = ai(e, Date.now()), r = s?.isBefore(n.minDate) ? s : n.minDate, c = o?.isAfter(n.maxDate) ? o : n.maxDate, { tickUnit: f, unitPerTick: p } = R[t], m = 5 * p;
		u ??= r.subtract(m + i.before * p, f), d ??= c.add(m + i.after * p, f);
	}
	let f = function(e, t, n) {
		let { tickAlign: r, tickUnit: i, unitPerTick: a } = R[n], o = [], s = r ? oi(e, r) : e.startOf(i);
		for (; s.isBefore(t) && o.length < 12e4;) {
			let e = s.add(a, i);
			o.push({
				startDate: s,
				widthPx: dr(s, e, n)
			}), s = e;
		}
		return o;
	}(u, d, t);
	return {
		bottomCells: f,
		transformedTasks: function(e, t, n, r) {
			let i = ar(e), { depthOf: a } = r ?? or(i, !1);
			return i.map((e, i) => {
				let o = i + 1;
				return {
					...e,
					...(
					// src/features/timeline/utils/transform.ts
					function(e, t, n, r) {
						if (!n.length || !e.isValid() && !t.isValid()) return {
							barLeft: 0,
							barWidth: 0
						};
						let i = an(r), a = n[0].startDate.valueOf(), o = n.reduce((e, t) => e + t.widthPx, 0), s = (e, t) => e.isValid() ? Math.min(o, Math.max(0, (e.valueOf() - a) / i)) : t, c = s(e, 0);
						return {
							barLeft: c,
							barWidth: Math.max(s(t, o) - c, 1)
						};
					})(j(e.startDate), j(e.endDate), t, n),
					depth: a.get(e.id) ?? 0,
					isSummary: (r?.childIds.get(e.id)?.length ?? 0) > 0,
					order: o,
					originalOrder: o
				};
			});
		}(l, f, t, c)
	};
}
// src/features/timeline/components/GanttChartHeader.tsx
function ci({ bottomRowCells: e, selectedScale: t, virtual: n, formatters: r, localeOptions: i }) {
	let { virtualCells: a, leadingCellPx: o } = n, s = d(() => function(e, t, n) {
		let r = ut(t, n), { header: i } = en(t, n), a = [];
		for (let t of e) {
			let e = i(oi(t.startDate, r, n?.firstDayOfWeek)), o = a[a.length - 1];
			o?.label === e ? o.widthPx += t.widthPx : a.push({
				label: e,
				widthPx: t.widthPx
			});
		}
		return a;
	}(e, t, i), [
		e,
		t,
		i
	]);
	return /* @__PURE__ */ _("header", {
		className: "gantt-header",
		children: [/* @__PURE__ */ g("div", {
			className: "gantt-top-header",
			children: s.map((e, t) => /* @__PURE__ */ g("div", {
				className: "gantt-top-group",
				style: { width: `${e.widthPx}px` },
				children: /* @__PURE__ */ g("p", {
					className: "gantt-top-group-label",
					children: e.label
				})
			}, `${e.label}-${t}`))
		}), /* @__PURE__ */ _("div", {
			className: "gantt-bottom-row",
			children: [/* @__PURE__ */ g("div", { style: { width: `${o}px` } }), a.map((t) => {
				let n = e[t.index];
				return n ? /* @__PURE__ */ g("div", {
					className: "gantt-bottom-cell",
					style: { width: `${t.size}px` },
					children: r.tick(n.startDate)
				}, `bottom-${t.index}`) : null;
			})]
		})]
	});
}
// node_modules/.pnpm/zustand@5.1.1_@types+react@19.3.4_react@19.3.1/node_modules/zustand/esm/vanilla.mjs
var li = (e) => {
	let t, n = /* @__PURE__ */ new Set(), r = (e, r) => {
		let i = typeof e == "function" ? e(t) : e;
		if (!Object.is(i, t)) {
			let e = t;
			t = r ?? (typeof i != "object" || !i) ? i : Object.assign({}, t, i), n.forEach((n) => n(t, e));
		}
	}, i = () => t, a = {
		setState: r,
		getState: i,
		getInitialState: () => o,
		subscribe: (e) => (n.add(e), () => n.delete(e))
	}, o = t = e(r, i, a);
	return a;
}, ui = ((e) => e ? li(e) : li), 
// node_modules/.pnpm/zustand@5.1.1_@types+react@19.3.4_react@19.3.1/node_modules/zustand/esm/react.mjs
di = (e) => e;
function ea(e, t = di) {
	let n = w.useSyncExternalStore(e.subscribe, w.useCallback(() => t(e.getState()), [e, t]), () => t(e.getInitialState()));
	return w.useDebugValue(n), n;
}
// src/shared/context.ts
var ta = /* @__PURE__ */ e(null);
function X() {
	let e = a(ta);
	if (!e) throw Error("Gantt store is missing. Render this component inside <ReactGanttChart>.");
	return e;
}
function Z(e) {
	return ea(X(), e);
}
// src/features/dependencies/utils/link.ts
var na = {
	FS: "Finish to start",
	SS: "Start to start",
	FF: "Finish to finish",
	SF: "Start to finish"
};
function ra(e, t) {
	let n = (e) => e === "end" ? "F" : "S";
	return `${n(e)}${n(t)}`;
}
var ia = {
	self: "Cannot link a task to itself",
	duplicate: "These tasks are already linked",
	cycle: "That would create a circular dependency"
}, 
// src/features/dependencies/utils/arrowPath.ts
Q = {
	offsetX: 0,
	offsetWidth: 0
}, aa = 12, oa = 12, sa = 5, ca = /* @__PURE__ */ new Map([
	["FS", ["end", "start"]],
	["SS", ["start", "start"]],
	["FF", ["end", "end"]],
	["SF", ["start", "end"]]
]), la = (e, { rowHeight: t }) => (e.order - 1) * t + t / 2;
function ua(e, t, n, r = Q, i = 0) {
	let a = e.barLeft + r.offsetX, o = ae(e, r.offsetWidth), s = e.isSummary ? n.summaryBarHeight : n.barHeight, c = la(e, n);
	if (ie(e)) {
		if (t === "start") return {
			x: a,
			y: c
		};
		let e = Math.min(16, s * .7) * Math.SQRT1_2, n = Math.min(s / 4, e);
		return {
			x: a + 2 * e - Math.abs(i) * n,
			y: c + i * n
		};
	}
	return {
		x: t === "start" ? a : a + o,
		y: c + i * s / 4
	};
}
function da(e, t, n, r, i, a) {
	let o = ca.get(i);
	if (!o) return null;
	let [s, c] = o, l = Math.sign(t.order - e.order), u = ua(e, s, a, n, l), d = ua(t, c, a, r, -l), { rowHeight: f, barHeight: p } = a, m = (e.order - 1) * f + (f - 1) / 2 + (l < 0 ? -1 : 1) * (f - 1 + p) / 4;
	return {
		fromX: u.x,
		fromY: u.y,
		toX: d.x,
		toY: d.y,
		d: function(e) {
			let t = e.filter((t, n) => {
				let r = e[n - 1], i = e[n + 1];
				return !r || !i || !(r.x === t.x && t.x === i.x || r.y === t.y && t.y === i.y);
			}), n = (e, t) => Math.abs(e.x - t.x) + Math.abs(e.y - t.y), r = (e, t, n) => ({
				x: e.x + Math.sign(t.x - e.x) * n,
				y: e.y + Math.sign(t.y - e.y) * n
			}), i = `M ${t[0].x} ${t[0].y}`;
			for (let e = 1; e < t.length - 1; e++) {
				let [a, o, s] = [
					t[e - 1],
					t[e],
					t[e + 1]
				], c = Math.min(sa, n(a, o) / 2, n(o, s) / 2), l = r(o, a, c), u = r(o, s, c);
				i += ` L ${l.x} ${l.y} Q ${o.x} ${o.y} ${u.x} ${u.y}`;
			}
			let a = t[t.length - 1];
			return `${i} L ${a.x} ${a.y}`;
		}(function(e, t, n, r, i) {
			let a = e.x + t * aa, o = n.x - r * oa, s = e.y === n.y, c = t * (o - a) >= 0 && (!s || t === r) ? o : !s && r * (n.x - a) >= oa ? a : null;
			return c === null ? [
				e,
				{
					x: a,
					y: e.y
				},
				{
					x: a,
					y: i
				},
				{
					x: o,
					y: i
				},
				{
					x: o,
					y: n.y
				},
				n
			] : [
				e,
				{
					x: c,
					y: e.y
				},
				{
					x: c,
					y: n.y
				},
				n
			];
		}(u, s === "end" ? 1 : -1, d, c === "start" ? 1 : -1, m))
	};
}
var eo = 32, 
// src/features/dependencies/components/GanttDependencyArrows.tsx
to = 48, no = 20, ro = 24, io = 12;
function ao({ transformedTasks: e, virtual: t, interaction: n, onTasksChange: r, onDependencyDelete: i, geometry: a }) {
	let c = X(), l = Z((e) => e.dragOffsets), u = Z((e) => e.linkDraft !== null), m = Z((e) => e.selectedDependency), v = Z((e) => e.selectedTaskId), y = Z((e) => e.hoveredTaskId), [b, x] = p(null), S = f(null), C = f(null), w = d(() => new Map(e.map((e) => [e.id, e])), [e]), T = d(() => function(e, t, n) {
		let r = [];
		for (let i of e.values()) {
			let a = t[i.id] ?? Q;
			for (let o of i.dependencies ?? []) {
				let s = e.get(o.targetId);
				if (!s?.barWidth || !i.barWidth) continue;
				let c = da(s, i, t[s.id] ?? Q, a, o.type, n);
				c && r.push({
					...o,
					sourceId: i.id,
					...c
				});
			}
		}
		return r;
	}(w, l, a), [
		w,
		l,
		a
	]), E = (e) => m?.sourceId === e.sourceId && m?.targetId === e.targetId, D = T.find(E), O = D !== void 0, k = [...T.filter((e) => !E(e) && function(e, t) {
		let n = Math.min(e.fromY, e.toY) - eo;
		if (Math.max(e.fromY, e.toY) + eo < t.rowStartPx || n > t.rowEndPx) return !1;
		let r = Math.min(e.fromX, e.toX) - eo, i = Math.max(e.fromX, e.toX) + eo;
		return t.isBarVisible(r, i - r);
	}(e, t)), ...T.filter(E)], A = () => {
		let { rawTasks: e, selectedDependency: t } = c.getState();
		if (!t) return;
		let { sourceId: a, targetId: o } = t, s = e.find((e) => e.id === a), l = s?.dependencies?.find((e) => e.targetId === o);
		if (!s || !l || !z(s, n).canDeleteLink) return;
		let u = {
			predecessorId: o,
			successorId: a,
			type: l.type
		};
		if (i?.(u) === !1) return;
		let d = function(e, t, n) {
			return e.map((e) => e.id === n && e.dependencies ? {
				...e,
				dependencies: e.dependencies.filter((e) => e.targetId !== t)
			} : e);
		}(e, o, a);
		c.setState({
			selectedDependency: null,
			rawTasks: d
		}), r?.(d);
	};
	o(() => {
		if (!O) return;
		let e = (e) => {
			let t = e.composedPath();
			[S.current, C.current].some((e) => e && t.includes(e)) || c.setState({ selectedDependency: null });
		}, t = S.current?.getRootNode() ?? document, n = t instanceof ShadowRoot ? t.host : null, r = (t) => {
			n && !t.composedPath().includes(n) && e(t);
		}, i = (e) => {
			e.key === "Escape" && (e.preventDefault(), c.setState({ selectedDependency: null }));
		};
		return t.addEventListener("pointerdown", e, !0), document.addEventListener("keydown", i, !0), n && document.addEventListener("pointerdown", r, !0), () => {
			t.removeEventListener("pointerdown", e, !0), document.removeEventListener("keydown", i, !0), document.removeEventListener("pointerdown", r, !0);
		};
	}, [O, c]);
	let j = `gantt-arrowhead-${s().replace(/[^a-zA-Z0-9]/g, "")}`;
	return /* @__PURE__ */ _(h, { children: [
		/* @__PURE__ */ _("svg", {
			ref: S,
			className: `gantt-dependency-arrows${u ? " linking" : ""}`,
			style: {
				height: `${t.totalHeight}px`,
				"--gantt-arrowhead-hover": `url(#${j}-selected)`
			},
			children: [/* @__PURE__ */ g("defs", { children: ["", " selected"].map((e) => /* @__PURE__ */ g("marker", {
				id: `${j}${e ? "-selected" : ""}`,
				viewBox: "0 0 5 5",
				markerUnits: "userSpaceOnUse",
				markerWidth: "7.5",
				markerHeight: "7.5",
				refX: "4.5",
				refY: "2.5",
				orient: "auto",
				children: /* @__PURE__ */ g("polygon", {
					className: `gantt-dependency-arrow-head${e}`,
					points: "0 0, 5 2.5, 0 5"
				})
			}, e)) }), k.map((e, t) => {
				let r = E(e), i = w.get(e.sourceId), a = i !== void 0 && z(i, n).canDeleteLink;
				return /* @__PURE__ */ _("g", { children: [a && /* @__PURE__ */ g("path", {
					className: "gantt-dependency-hit",
					d: e.d,
					fill: "none",
					onClick: (t) => {
						let n = t.currentTarget.ownerSVGElement;
						if (!n) return;
						let r = n.getBoundingClientRect(), i = n.closest(".gantt-scroll-container")?.getBoundingClientRect().top ?? r.top;
						x({
							x: t.clientX - r.left,
							y: t.clientY - r.top,
							below: t.clientY - i < 73 + to
						}), c.setState({ selectedDependency: {
							sourceId: e.sourceId,
							targetId: e.targetId
						} });
					}
				}), /* @__PURE__ */ g("path", {
					className: `gantt-dependency-arrow${r ? " selected" : ""}${((e) => [y, v].some((t) => t !== null && (e.sourceId === t || e.targetId === t)))(e) ? " related" : ""}`,
					d: e.d,
					markerEnd: `url(#${j}${r ? "-selected" : ""})`,
					fill: "none"
				})] }, `${e.sourceId}-${e.targetId}-${t}`);
			})]
		}),
		/* @__PURE__ */ g(oo, {
			arrowheadId: j,
			height: t.totalHeight,
			taskById: w,
			geometry: a
		}),
		D && b && /* @__PURE__ */ g("div", {
			ref: C,
			className: `gantt-link-menu${b.below ? " below" : ""}`,
			style: {
				left: b.x,
				top: b.y
			},
			onPointerDown: (e) => e.stopPropagation(),
			children: /* @__PURE__ */ g("button", {
				type: "button",
				className: "gantt-link-menu-delete",
				title: "Delete link",
				"aria-label": "Delete link",
				onClick: A,
				children: "×"
			})
		})
	] });
}
function oo({ arrowheadId: e, height: t, taskById: n, geometry: r }) {
	let i = Z((e) => e.linkDraft);
	if (!i) return null;
	let a = i.hoverAnchor !== null && !i.rejection, o = i.hoverAnchor && ra(i.fromAnchor, i.hoverAnchor), s = i.toX + no, c = i.viewRight - io - s, l = function(e, t, n) {
		let r = t.get(e.fromTaskId), i = e.hoverTaskId !== null && !e.rejection ? t.get(e.hoverTaskId) : void 0, a = r && i && e.hoverAnchor && da(r, i, Q, Q, ra(e.fromAnchor, e.hoverAnchor), n), o = r ? ua(r, e.fromAnchor, n) : {
			x: e.fromX,
			y: e.fromY
		};
		return a || {
			d: `M ${o.x} ${o.y} L ${e.toX} ${e.toY}`,
			fromX: o.x,
			fromY: o.y
		};
	}(i, n, r);
	return /* @__PURE__ */ _(h, { children: [/* @__PURE__ */ _("svg", {
		className: "gantt-link-preview",
		style: { height: `${t}px` },
		children: [/* @__PURE__ */ g("path", {
			className: `gantt-link-preview-line${i.rejection ? " invalid" : ""}${a ? " armed" : ""}`,
			d: l.d,
			fill: "none",
			markerEnd: i.rejection ? void 0 : `url(#${e}-selected)`
		}), /* @__PURE__ */ g("circle", {
			className: "gantt-link-preview-origin",
			cx: l.fromX,
			cy: l.fromY,
			r: "3"
		})]
	}), o && /* @__PURE__ */ g("div", {
		className: `gantt-link-preview-label${i.rejection ? " invalid" : ""}`,
		style: {
			left: s,
			top: Math.min(i.toY + no, t - ro),
			transform: `translateX(min(0px, ${c}px - 100%))`
		},
		children: i.rejection ? ia[i.rejection] : /* @__PURE__ */ _(h, { children: [/* @__PURE__ */ g("b", { children: o }), na[o]] })
	})] });
}
// src/features/bars/components/GanttDragGuides.tsx
function so({ formatters: { edge: e, range: t } }) {
	let n = Z((e) => e.barDrag), r = Z((e) => e.dragOffsets), i = Z((e) => e.bottomRowCells), a = Z((e) => e.transformedTasks), o = d(() => tr(i), [i]), s = n ? r[n.task.id] : void 0;
	if (!n || !s?.offsetStartDate || !s.offsetEndDate) return null;
	let { task: c, mode: l } = n, u = a.find((e) => e.id === c.id) ?? c, f = u.barLeft + s.offsetX, p = f + u.barWidth + s.offsetWidth, m = K(o, f), h = K(o, p);
	if (!m || !h) return null;
	let v = l === "left" ? [{
		cell: m,
		label: e(s.offsetStartDate)
	}] : l === "right" ? [{
		cell: h,
		label: e(s.offsetEndDate)
	}] : m.index === h.index ? [{
		cell: m,
		label: t(s.offsetStartDate, s.offsetEndDate)
	}] : [{
		cell: m,
		label: e(s.offsetStartDate)
	}, {
		cell: h,
		label: e(s.offsetEndDate)
	}];
	return /* @__PURE__ */ _("div", {
		className: "gantt-drag-guides",
		children: [v.map(({ cell: e, label: t }) => /* @__PURE__ */ g("div", {
			className: "gantt-drag-cell",
			style: {
				left: `${e.left}px`,
				width: `${e.width}px`
			},
			children: /* @__PURE__ */ g("span", { children: t })
		}, e.index)), /* @__PURE__ */ g("div", {
			className: "gantt-drag-footprint",
			style: {
				left: `${f}px`,
				width: `${Math.max(p - f, 2)}px`
			}
		})]
	});
}
// src/features/task-list/components/GanttGridSplitter.tsx
var co = 40, lo = 10;
function uo({ width: e, onWidthChange: t }) {
	let n = (e, t = 1e400) => Math.min(800, t - co, Math.max(120, e)), r = (r) => {
		if (!r.isPrimary || r.button !== 0) return;
		let i = r.currentTarget, a = r.clientX, o = i.parentElement?.clientWidth, s = n(e, o);
		i.setPointerCapture(r.pointerId);
		let c = (e) => {
			e.pointerId === r.pointerId && t(n(s + e.clientX - a, o));
		}, l = (e) => {
			e.pointerId === r.pointerId && (i.removeEventListener("pointermove", c), i.removeEventListener("pointerup", l), i.removeEventListener("pointercancel", l));
		};
		i.addEventListener("pointermove", c), i.addEventListener("pointerup", l), i.addEventListener("pointercancel", l);
	}, i = (e) => {
		let r = e.parentElement;
		if (!r) return;
		let i = r.querySelectorAll(".gantt-grid-cell-text");
		if (!i.length) return;
		let a = r.querySelector(".gantt-grid");
		if (!a) return;
		let o = a.getBoundingClientRect().width / a.offsetWidth || 1, s = document.createRange(), c = 0;
		i.forEach((e) => {
			let t = e.closest(".gantt-grid-row");
			if (!t) return;
			s.selectNodeContents(e);
			let n = s.getBoundingClientRect().width, r = e.getBoundingClientRect().left - t.getBoundingClientRect().left + n;
			for (let t = e.nextElementSibling; t; t = t.nextElementSibling) r += t.getBoundingClientRect().width;
			c = Math.max(c, r);
		}), t(n(Math.ceil(c / o + lo) + 1, r.clientWidth));
	};
	return /* @__PURE__ */ g("div", {
		className: "gantt-grid-splitter",
		style: { left: `min(${e - 2}px, 100% - 42px)` },
		onPointerDown: r,
		onDoubleClick: (e) => i(e.currentTarget)
	});
}
// src/features/task-list/components/GanttTaskAddRow.tsx
function es({ width: e, onAdd: t }) {
	return /* @__PURE__ */ g("div", {
		className: "gantt-grid-footer",
		style: { width: `${e}px` },
		children: /* @__PURE__ */ _("button", {
			type: "button",
			className: "gantt-grid-add",
			onClick: t,
			children: [/* @__PURE__ */ g("svg", {
				viewBox: "0 0 12 12",
				children: /* @__PURE__ */ g("path", { d: "M6 2.5 V9.5 M2.5 6 H9.5" })
			}), "Add task"]
		})
	});
}
// src/shared/hooks/useLatestRef.ts
function $(e) {
	let t = f(e);
	return u(() => {
		t.current = e;
	}), t;
}
function ts(e, t, n = document) {
	if (e.pointerType === "mouse") return t(e.clientX, e.clientY), null;
	let r = e.clientX, i = e.clientY, a, o = () => {
		a !== void 0 && clearTimeout(a), a = void 0, n.removeEventListener("pointermove", s), n.removeEventListener("pointerup", c), n.removeEventListener("pointercancel", c);
	};
	function s(t) {
		t.pointerId === e.pointerId && (Math.abs(t.clientX - e.clientX) + Math.abs(t.clientY - e.clientY) > 10 ? o() : (r = t.clientX, i = t.clientY));
	}
	function c(t) {
		t.pointerId === e.pointerId && o();
	}
	return n.addEventListener("pointermove", s), n.addEventListener("pointerup", c), n.addEventListener("pointercancel", c), a = setTimeout(() => {
		o(), t(r, i);
	}, 400), o;
}
function ns(e = document) {
	let t = (e) => e.preventDefault();
	return e.addEventListener("touchmove", t, { passive: !1 }), () => e.removeEventListener("touchmove", t);
}
// src/features/task-list/hooks/useGanttRowDrag.ts
var rs = .25;
function is({ rows: e, rowHeight: t, bodyRef: n, hierarchy: r, move: i }) {
	let a = X(), s = Z((e) => e.reorderDraft), c = $({
		rows: e,
		rowHeight: t,
		move: i
	}), l = f(null), u = f(null), d = f(!1);
	o(() => () => {
		l.current?.(), u.current?.();
	}, []);
	let p = (e, t, i, o, s) => {
		let l = i === "mouse" ? [] : [document, o].map((e) => ns(e)), f = i === "mouse" ? 4 : 10, p = document.body.style.cursor;
		document.body.style.cursor = "grabbing";
		let m = n.current?.closest(".gantt-scroll-container"), h = () => {
			if (!m) return {
				top: -1e400,
				bottom: 1e400
			};
			let { top: e } = m.getBoundingClientRect();
			return {
				top: e + 73,
				bottom: e + m.clientHeight
			};
		}, g = (t) => {
			let i = n.current, o = h();
			if (!i || t < o.top || t >= o.bottom) return null;
			let { rows: s, rowHeight: l, move: u } = c.current, { top: d } = i.getBoundingClientRect(), f = (t - d) / l;
			if (s.length && f >= s.length) {
				let t = {
					taskId: e,
					toParentId: null,
					toIndex: 1e400
				};
				return {
					taskId: e,
					rowIndex: s.length - 1,
					mode: "after",
					depth: 0,
					move: t,
					rejection: u.validate(t)
				};
			}
			let p = Math.floor(f), m = s[p], g = m?.tasks[0];
			if (!m || !g || m.tasks.length > 1) return null;
			let _ = f - p, v = r ? _ < rs ? "before" : _ > .75 ? "after" : "child" : _ < .5 ? "before" : "after", y = function(e, t, n, r) {
				let i = r === "child" ? n : e.parentOf.get(n) ?? null, a = sr(e, i), o = r === "child" ? a.length : a.indexOf(n) + +(r === "after"), s = a.indexOf(t);
				return {
					taskId: t,
					toParentId: i,
					toIndex: s !== -1 && s < o ? o - 1 : o
				};
			}(or(a.getState().rawTasks, r), e, g.id, v);
			if (v === "after") for (; (s[p + 1]?.depth ?? 0) > m.depth && d + (p + 2) * l <= o.bottom;) p++;
			return {
				taskId: e,
				rowIndex: p,
				mode: v,
				depth: v === "child" ? m.depth + 1 : m.depth,
				move: y,
				rejection: g.id === e ? "no-op" : u.validate(y)
			};
		}, _ = null, v = (e) => {
			e.pointerId === t && (_ = e.clientY, a.setState({ reorderDraft: g(e.clientY) }));
		}, y, b = 0, x = () => {
			if (b = requestAnimationFrame(x), !m || _ === null) return;
			let { top: e, bottom: t } = un(m), r = ln(_, e + 73, t, s);
			r !== 0 && Math.abs(_ - s) > f && (m.scrollTop += r);
			let i = n.current?.getBoundingClientRect().top;
			i !== y && (y = i, a.setState({ reorderDraft: g(_) }));
		}, S = () => {
			cancelAnimationFrame(b), l.forEach((e) => e()), document.body.style.cursor = p, document.removeEventListener("pointermove", v), document.removeEventListener("pointerup", T), document.removeEventListener("pointercancel", C), document.removeEventListener("keydown", w, !0), u.current = null, a.setState({ reorderDraft: null });
		}, C = (e) => {
			e.pointerId === t && S();
		};
		function w(e) {
			e.key === "Escape" && (e.preventDefault(), S());
		}
		function T(e) {
			if (e.pointerId !== t) return;
			let n = _ === null ? null : g(_);
			S(), n?.move && !n.rejection && (d.current = !0, setTimeout(() => {
				d.current = !1;
			}), c.current.move.apply(n.move));
		}
		u.current = S, a.setState({ reorderDraft: g(s) }), b = requestAnimationFrame(x), document.addEventListener("pointermove", v), document.addEventListener("pointerup", T), document.addEventListener("pointercancel", C), document.addEventListener("keydown", w, !0);
	};
	return {
		onGripPointerDown: (e, t) => {
			if (!t.isPrimary || t.button !== 0 || u.current) return;
			l.current?.(), l.current = null;
			let n = c.current.rows[e]?.tasks[0];
			if (!n) return;
			let { pointerId: r, pointerType: i, currentTarget: a } = t;
			try {
				a.setPointerCapture(r);
			} catch {}
			l.current = ts({
				pointerType: i,
				pointerId: r,
				clientX: t.clientX,
				clientY: t.clientY
			}, (e, t) => {
				l.current = null, p(n.id, r, i, a, t);
			});
		},
		consumeDragClick: () => d.current ? (d.current = !1, !0) : !1,
		draft: s
	};
}
// src/features/task-list/components/GanttTaskGrid.tsx
function as({ rows: e, virtualItems: t, rowHeight: n, totalHeight: r, width: i, showRowNumbers: a, hierarchy: o, collapsedIds: s, onToggleCollapse: c, reorderEnabled: l, interaction: u, move: d, onRowClick: p, onRowDoubleClick: m }) {
	let h = f(null), v = Z((e) => e.selectedTaskId), { onGripPointerDown: y, consumeDragClick: b, draft: x } = is({
		rows: e,
		rowHeight: n,
		bodyRef: h,
		hierarchy: o,
		move: d
	});
	return /* @__PURE__ */ _("div", {
		className: "gantt-grid",
		style: { width: `${i}px` },
		children: [/* @__PURE__ */ g("div", {
			className: "gantt-grid-header",
			style: { height: "73px" }
		}), /* @__PURE__ */ _("div", {
			ref: h,
			className: "gantt-grid-body",
			style: { height: `${r}px` },
			children: [t.map((t) => {
				let n = e[t.index];
				if (!n) return null;
				let r = n.tasks[0], i = o && !!r.isSummary, d = s.has(r.id), f = {
					height: `${t.size}px`,
					transform: `translateY(${t.start}px)`
				}, h = l && n.tasks.length === 1 && z(r, u).canReorder;
				return /* @__PURE__ */ g("div", {
					"data-row-id": n.id,
					className: [
						"gantt-grid-row",
						r.isSummary ? "summary" : "",
						n.tasks.some(({ id: e }) => e === v) ? "selected" : "",
						r.id === x?.taskId ? "dragging" : "",
						r.className ?? ""
					].filter(Boolean).join(" "),
					style: f,
					onClick: p && ((e) => {
						b() || p(r, e);
					}),
					onDoubleClick: m && ((e) => m(r, e)),
					children: /* @__PURE__ */ _("div", {
						className: "gantt-grid-cell",
						title: r.name,
						children: [
							l && (h ? /* @__PURE__ */ g("button", {
								type: "button",
								tabIndex: -1,
								className: "gantt-grid-grip",
								"aria-label": "Drag to reorder",
								onPointerDown: (e) => {
									e.stopPropagation(), y(t.index, e);
								},
								onClick: (e) => e.stopPropagation(),
								onDoubleClick: (e) => e.stopPropagation(),
								children: /* @__PURE__ */ _("svg", {
									viewBox: "0 0 12 12",
									children: [
										/* @__PURE__ */ g("circle", {
											cx: "4.5",
											cy: "2.5",
											r: "1.1"
										}),
										/* @__PURE__ */ g("circle", {
											cx: "7.5",
											cy: "2.5",
											r: "1.1"
										}),
										/* @__PURE__ */ g("circle", {
											cx: "4.5",
											cy: "6",
											r: "1.1"
										}),
										/* @__PURE__ */ g("circle", {
											cx: "7.5",
											cy: "6",
											r: "1.1"
										}),
										/* @__PURE__ */ g("circle", {
											cx: "4.5",
											cy: "9.5",
											r: "1.1"
										}),
										/* @__PURE__ */ g("circle", {
											cx: "7.5",
											cy: "9.5",
											r: "1.1"
										})
									]
								})
							}) : /* @__PURE__ */ g("span", { className: "gantt-grid-grip-spacer" })),
							a && /* @__PURE__ */ g("span", {
								className: "gantt-grid-no",
								children: r.sequence
							}),
							/* @__PURE__ */ g("span", {
								className: "gantt-grid-indent",
								style: { width: `${n.depth * 16}px` }
							}),
							i ? /* @__PURE__ */ g("button", {
								type: "button",
								className: `gantt-grid-expander${d ? "" : " open"}`,
								"aria-expanded": !d,
								"aria-label": `${d ? "Expand" : "Collapse"} ${r.name}`,
								onClick: (e) => {
									e.stopPropagation(), c(r.id);
								},
								onDoubleClick: (e) => e.stopPropagation(),
								children: /* @__PURE__ */ g("svg", {
									viewBox: "0 0 12 12",
									children: /* @__PURE__ */ g("path", { d: "M4 2.5 L8 6 L4 9.5" })
								})
							}) : /* @__PURE__ */ g("span", { className: "gantt-grid-expander-spacer" }),
							/* @__PURE__ */ g("span", {
								role: p && "button",
								tabIndex: p && 0,
								className: "gantt-grid-cell-text",
								onClick: (e) => {
									e.detail && getSelection()?.isCollapsed && e.currentTarget.blur();
								},
								onKeyDown: (e) => {
									e.key !== "Enter" && e.key !== " " || e.metaKey || e.ctrlKey || (e.preventDefault(), e.currentTarget.click());
								},
								children: r.name
							}),
							n.tasks.length > 1 && /* @__PURE__ */ _("span", {
								className: "gantt-grid-lane-count",
								children: ["+", n.tasks.length - 1]
							})
						]
					})
				}, `grid-row-${n.id}`);
			}), x && x.rejection !== "no-op" && /* @__PURE__ */ g("div", {
				className: [
					"gantt-grid-drop",
					x.mode === "child" ? "child" : "",
					x.rejection ? "blocked" : ""
				].filter(Boolean).join(" "),
				style: x.mode === "child" ? {
					top: x.rowIndex * n,
					height: n
				} : {
					top: (x.rowIndex + +(x.mode === "after")) * n,
					marginLeft: x.depth * 16
				}
			})]
		})]
	});
}
// src/features/bars/components/GanttSecondaryBar.tsx
function os({ id: e, bar: t, origin: n, msPerPixel: r, defaultStepMs: i, timelineWidth: a, top: s, height: c, isVisible: l, onDragChange: u, onChange: d }) {
	let m = {
		start: t.startDate ? j(t.startDate).valueOf() : NaN,
		end: t.endDate ? j(t.endDate).valueOf() : NaN
	}, [h, v] = p(null), y = f(void 0), b = f(null), x = $({
		origin: n,
		onChange: d
	});
	o(() => () => {
		b.current?.(), y.current?.();
	}, [
		t.startDate,
		t.endDate,
		r
	]);
	let S = h ?? m, C = (S.start - n) / r, w = (S.end - n) / r, T = S.end === S.start, E = Math.max(T ? c : 1, w - C), D = T ? C - E / 2 : C;
	if (!Number.isFinite(C) || !Number.isFinite(w) || w < C || !h && (D + E < 0 || D > a || !l(D, E))) return null;
	let O = !!(d && (t.canMove ?? t.editable)), k = !!(d && !T && (t.canResizeStart ?? t.editable)), A = !!(d && !T && (t.canResizeEnd ?? t.editable));
	return /* @__PURE__ */ _("div", {
		className: [
			"gantt-secondary-bar",
			T && "point",
			(O || k || A) && "editable",
			t.className
		].filter(Boolean).join(" "),
		"data-secondary-task-id": e,
		title: t.label,
		"aria-label": t.label,
		onPointerDown: (n) => {
			if (!n.isPrimary || n.button !== 0 || y.current) return;
			let a = n.currentTarget, o = a.parentElement, s = a.ownerDocument, c = s.defaultView;
			if (!o) return;
			let l = n.target.dataset.secondaryResize, d = l === "start" && k ? "start" : l === "end" && A ? "end" : O ? "move" : null;
			if (!d) return;
			n.stopPropagation();
			let { pointerId: f, pointerType: p, clientX: h, clientY: g } = n;
			b.current?.();
			let _ = ts({
				pointerId: f,
				pointerType: p,
				clientX: h,
				clientY: g
			}, (n) => {
				let a = x.current.origin + (n - o.getBoundingClientRect().left) * r, l = t.stepMs ?? i, h = Number.isFinite(l) && l > 0 ? l : i, g = Math.min(m.end - m.start, Math.max(0, t.minimumDurationMs ?? 0)), _ = t.maxEndDate ? j(t.maxEndDate).valueOf() : NaN, b = Number.isFinite(_) ? Math.max(m.end, _) : 1e400, S = p === "mouse" ? void 0 : ns(s), C = m;
				u(e), v(m);
				let w = (e) => {
					let t = x.current.origin + (e - o.getBoundingClientRect().left) * r, n = Math.round((t - a) / h) * h;
					if (d === "move") {
						let e = Math.min(n, b - m.end);
						return {
							start: m.start + e,
							end: m.end + e
						};
					}
					return d === "start" ? {
						start: Math.min(m.start + n, m.end - g),
						end: m.end
					} : {
						start: m.start,
						end: Math.min(b, Math.max(m.start + g, m.end + n))
					};
				};
				function T(e) {
					e.pointerId === f && (C = w(e.clientX), v(C));
				}
				function E(t) {
					t.pointerId === f && (t.type === "pointerup" && (C = w(t.clientX)), O(), t.type === "pointerup" && (C.start !== m.start || C.end !== m.end) && x.current.onChange?.(e, {
						startDate: j(C.start).toISOString(),
						endDate: j(C.end).toISOString()
					}));
				}
				function D(e) {
					e.key === "Escape" && O();
				}
				function O() {
					s.removeEventListener("pointermove", T), s.removeEventListener("pointerup", E), s.removeEventListener("pointercancel", E), s.removeEventListener("keydown", D), c?.removeEventListener("blur", O), S?.(), y.current = void 0, u(null), v(null);
				}
				s.addEventListener("pointermove", T), s.addEventListener("pointerup", E), s.addEventListener("pointercancel", E), s.addEventListener("keydown", D), c?.addEventListener("blur", O), y.current = O;
			}, s);
			b.current = _;
		},
		onClick: (e) => e.stopPropagation(),
		style: {
			left: D,
			top: s,
			width: E,
			height: c,
			backgroundColor: t.color,
			cursor: O ? "grab" : k || A ? "ew-resize" : void 0
		},
		children: [
			/* @__PURE__ */ g("span", {
				className: "gantt-secondary-caption",
				children: t.caption ?? t.label
			}),
			k && /* @__PURE__ */ g("span", {
				className: "gantt-secondary-resize",
				"data-secondary-resize": "start"
			}),
			A && /* @__PURE__ */ g("span", {
				className: "gantt-secondary-resize",
				"data-secondary-resize": "end"
			})
		]
	});
}
// src/features/bars/components/GanttSecondaryBarsLayer.tsx
function ss({ rows: e, virtualItems: t, isBarVisible: n, geometry: r, secondaryBars: i, onSecondaryBarChange: a }) {
	let [o, s] = p(null), c = Z((e) => e.bottomRowCells), l = Z((e) => e.selectedScale), u = c[0]?.startDate.valueOf(), d = c.at(-1);
	if (u === void 0 || !d) return null;
	let f = an(l), m = R[l].basePxPerDragStep * f, h = (d.startDate.valueOf() - u) / f + d.widthPx, _ = new Set(t.map((e) => e.index)), v = o === null ? -1 : e.findIndex((e) => e.tasks.some((e) => e.id === o));
	return v >= 0 && _.add(v), /* @__PURE__ */ g("div", {
		className: "gantt-secondary-bars",
		children: [..._].flatMap((t) => e[t]?.tasks.map((e) => {
			let o = i[e.id];
			if (!o) return null;
			let c = e.isSummary ? r.summaryBarHeight : r.barHeight, l = (r.rowHeight - c) / 2 - 3, d = Math.max(1, Math.min(20, l)), p = Math.max(t * r.rowHeight, (t + 1) * r.rowHeight - d - 3);
			return /* @__PURE__ */ g(os, {
				id: e.id,
				bar: o,
				origin: u,
				msPerPixel: f,
				defaultStepMs: m,
				timelineWidth: h,
				top: p,
				height: d,
				isVisible: n,
				onDragChange: s,
				onChange: a
			}, e.id);
		}) ?? [])
	});
}
// src/features/timeline/hooks/useGanttScrollApi.ts
function cs(e) {
	let t = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
	return e?.smooth === !1 || t ? "auto" : "smooth";
}
function ls({ scrollRef: e, bottomRowCells: t, transformedTasks: n, hierarchy: r, selectedScale: a, viewportInsetPx: o, growsLeft: s, zoomTo: c, geometry: l }) {
	let { rowHeight: p } = l, m = X(), h = i((e, t, n) => s && Math.min(e.scrollLeft, t) <= dn(e.clientWidth - o) ? "auto" : cs(n), [s, o]), g = i((n, r) => {
		let i = e.current, s = ti(j(n), t, a);
		if (!i || s === null) return;
		let c = i.clientWidth - o, l = Math.max(0, r?.align === "start" ? s : s - c / 2);
		i.scrollTo?.({
			left: l,
			behavior: h(i, l, r)
		});
	}, [
		e,
		t,
		a,
		o,
		h
	]), _ = i((t, r) => {
		let i = n.find((e) => e.id === t);
		if (!i) return;
		let a = e.current;
		if (!a) return;
		let s = (i.order - 1) * p, c = a.clientHeight - 73, l = s < a.scrollTop || s + p > a.scrollTop + c, u = a.clientWidth - o, d = i.barWidth ? Math.max(0, r?.align === "start" ? i.barLeft : i.barLeft + (i.barWidth - u) / 2) : a.scrollLeft;
		a.scrollTo?.({
			top: l ? Math.max(0, s - c / 2 + p / 2) : a.scrollTop,
			left: d,
			behavior: h(a, d, r)
		});
	}, [
		n,
		e,
		o,
		p,
		h
	]), v = d(() => ({
		scrollToDate: g,
		scrollToTask: _
	}), [g, _]), y = $({
		selectedScale: a,
		bottomRowCells: t,
		scrollNow: v
	}), b = i(() => {
		let e = m.getState();
		return e.selectedScale === y.current.selectedScale && e.bottomRowCells === y.current.bottomRowCells;
	}, [m, y]), x = f([]), S = (e) => {
		b() && e(y.current.scrollNow), s && requestAnimationFrame(() => e(y.current.scrollNow)), x.current.push(e) > 1 || queueMicrotask(() => {
			b() && (x.current = []);
		});
	};
	u(() => {
		let e = x.current;
		e.length && b() && (x.current = [], e.forEach((e) => e(v)));
	}, [b, v]);
	let C = (e, t) => S((n) => n.scrollToDate(e, t));
	return {
		scrollToDate: C,
		scrollToToday: (e) => C(/* @__PURE__ */ new Date(), e),
		scrollToTask: (e, t) => S((n) => n.scrollToTask(e, t)),
		setScale: (n) => {
			if (!Object.prototype.hasOwnProperty.call(R, n)) return;
			let r = e.current, i = r ? Math.max(0, r.clientWidth - o) / 2 : 0, s = r ? ni(r.scrollLeft + i, t, a) : null;
			s ? c(n, {
				date: s,
				viewportX: i
			}) : m.getState().setSelectedScale(n);
		},
		zoomToFit: () => {
			let t = e.current;
			if (!t?.clientWidth) return;
			let { rawTasks: n } = m.getState(), { minDate: i, maxDate: a } = ai(r ? nr(n) : n);
			i.isValid() && a.isValid() && (c(function(e, t) {
				return nn.find((n) => e / an(n) <= t) ?? nn[nn.length - 1];
			}(a.diff(i), t.clientWidth - o), {
				date: i,
				viewportX: 0
			}), C(i.toDate(), {
				smooth: !1,
				align: "start"
			}));
		},
		getScrollElement: () => e.current
	};
}
// src/features/bars/hooks/useGanttBarDrag.ts
function us(e, t, n) {
	let r = n !== "mouse", i = r ? 44 : 8, a = r ? 132 : 24;
	if (e.width < a) return null;
	let o = t - e.left;
	return o <= i ? "left" : o >= e.width - i ? "right" : null;
}
// src/features/dependencies/hooks/useGanttLinkDrag.ts
var ds = {
	hoverTaskId: null,
	hoverAnchor: null,
	rejection: null
};
function ec({ task: e, interaction: t, onTasksChange: n, onDependencyCreate: r, geometry: i }) {
	let a = X(), s = f(null), c = $({
		onTasksChange: n,
		onDependencyCreate: r
	});
	return o(() => () => s.current?.(), []), { startLink: (n) => (r) => {
		if (!r.isPrimary || r.button !== 0 || s.current) return;
		r.stopPropagation(), r.preventDefault();
		let o = r.currentTarget, l = o.closest(".gantt-content"), u = o.closest(".gantt-scroll-container");
		if (!l) return;
		let d = () => !l.isConnected || !a.getState().rawTasks.some((t) => t.id === e.id), f = r.pointerId;
		try {
			o.setPointerCapture(f);
		} catch {}
		let p = r.clientX, m = r.clientY, h = !1, g = p, _ = m, v = document.body.style.cursor, y = (n, r) => {
			if (u && !function(e, t, n) {
				return e >= n.left && e < n.right && t >= n.top + 73 && t < n.bottom;
			}(n, r, un(u))) return ds;
			let o = l.getBoundingClientRect(), s = function(e, t, n, r) {
				let i = Math.floor(n / r.rowHeight), a = null, o = 1e400;
				for (let n of e) {
					if (n.order - 1 !== i) continue;
					let e = n.barLeft, r = e + ae(n), s = t < e ? e - t : Math.max(0, t - r);
					s < o && (o = s, a = n);
				}
				if (!a || o > 24) return null;
				let s = a.barLeft, c = ae(a), l = Math.min(24, c / 3);
				return {
					task: a,
					anchor: t > s + c - l ? "end" : "start"
				};
			}(a.getState().rowTasks, n - o.left, r - o.top, i);
			if (!s || s.task.id === e.id) return ds;
			let c = a.getState().rawTasks, d = c.find((e) => e.id === s.task.id);
			return !d || !z(d, t).canCreateLink ? ds : {
				hoverTaskId: s.task.id,
				hoverAnchor: s.anchor,
				rejection: function(e, t, n) {
					if (t === n) return "self";
					let r = new Map(e.map((e) => [e.id, e]));
					if ((r.get(n)?.dependencies)?.some((e) => e.targetId === t)) return "duplicate";
					let i = /* @__PURE__ */ new Set([t]), a = [t];
					for (; a.length;) {
						let e = r.get(a.pop());
						for (let t of e?.dependencies ?? []) {
							if (t.targetId === n) return "cycle";
							i.has(t.targetId) || (i.add(t.targetId), a.push(t.targetId));
						}
					}
					return null;
				}(c, e.id, s.task.id)
			};
		}, b = ua(e, n, i), x = (t, r) => {
			let i = l.getBoundingClientRect();
			a.setState({ linkDraft: {
				fromTaskId: e.id,
				fromAnchor: n,
				fromX: b.x,
				fromY: b.y,
				toX: t - i.left,
				toY: r - i.top,
				viewRight: (u ?? l).getBoundingClientRect().right - i.left,
				...y(t, r)
			} });
		}, S = null, C = 0, w = 0, T = () => {
			S !== null && cancelAnimationFrame(S), S = null, C = 0, w = 0;
		}, E = () => {
			if (S = null, !u || C === 0 && w === 0) return;
			let e = u.scrollLeft, t = u.scrollTop;
			u.scrollLeft = e + C, u.scrollTop = t + w, u.scrollLeft === e && u.scrollTop === t ? T() : (x(g, _), S = requestAnimationFrame(E));
		}, D = (e, t) => {
			if (!u) return;
			let n = un(u);
			C = ln(e, n.left, n.right, p), w = ln(t, n.top, n.bottom, m), C === 0 && w === 0 ? T() : S === null && (S = requestAnimationFrame(E));
		}, O = (e) => {
			if (e.pointerId === f) {
				if (g = e.clientX, _ = e.clientY, !h) {
					if (Math.abs(g - p) < 4 && Math.abs(_ - m) < 4) return;
					h = !0, a.setState({ selectedDependency: null }), document.body.style.cursor = "crosshair";
				}
				D(g, _), x(g, _);
			}
		}, k = () => {
			h && x(g, _);
		}, A = () => {
			T(), u?.removeEventListener("scroll", k), document.body.style.cursor = v, document.removeEventListener("pointermove", O), document.removeEventListener("pointerup", P), document.removeEventListener("pointercancel", M), document.removeEventListener("keydown", N, !0);
		}, j = () => {
			A(), s.current = null, a.setState({ linkDraft: null });
		}, M = (e) => {
			e.pointerId === f && j();
		};
		function N(e) {
			e.key === "Escape" && (e.preventDefault(), j());
		}
		function P(t) {
			if (t.pointerId !== f) return;
			let r = h && !d() ? y(t.clientX, t.clientY) : ds;
			if (j(), !r.hoverTaskId || !r.hoverAnchor || r.rejection) return;
			let i = {
				predecessorId: e.id,
				successorId: r.hoverTaskId,
				type: ra(n, r.hoverAnchor)
			};
			if (c.current.onDependencyCreate?.(i) === !1) return;
			let o = function(e, t, n, r) {
				return e.map((e) => e.id === n ? {
					...e,
					dependencies: [...e.dependencies ?? [], {
						targetId: t,
						type: r
					}]
				} : e);
			}(a.getState().rawTasks, i.predecessorId, i.successorId, i.type);
			a.setState({ rawTasks: o }), c.current.onTasksChange?.(o);
		}
		s.current = () => {
			d() && j();
		}, u?.addEventListener("scroll", k, { passive: !0 }), document.addEventListener("pointermove", O), document.addEventListener("pointerup", P), document.addEventListener("pointercancel", M), document.addEventListener("keydown", N, !0);
	} };
}
// src/features/bars/components/GanttHoverCard.tsx
var tc = 8;
function nc({ task: e, formatDate: t, pointerXRef: n }) {
	let r = f(null);
	u(() => {
		let e = r.current;
		if (!e.showPopover) return;
		e.showPopover();
		let t = e.parentElement.getBoundingClientRect(), { clientWidth: i, clientHeight: a } = document.documentElement, o = e.currentCSSZoom ?? 1, s = e.offsetHeight * o, c = i - e.offsetWidth * o - tc, l = t.bottom + tc, u = t.top - tc - s;
		e.style.left = `${Math.max(tc, Math.min(n.current, c)) / o}px`, e.style.top = `${(l + s > a ? Math.max(tc, u) : l) / o}px`;
	}, [n]);
	let i = j(e.startDate), a = j(e.endDate), o = ie(e), s = re(e.progress);
	return /* @__PURE__ */ _("div", {
		ref: r,
		popover: "manual",
		className: "gantt-bar-tooltip",
		children: [
			/* @__PURE__ */ g("span", {
				className: "gantt-tooltip-name",
				children: e.name
			}),
			/* @__PURE__ */ g("span", {
				className: "gantt-tooltip-meta",
				children: o ? t(i) : `${t(i)} → ${t(a)}`
			}),
			!o && /* @__PURE__ */ _("span", {
				className: "gantt-tooltip-meta",
				children: [tn(a.valueOf() - i.valueOf()), s === null ? "" : ` · ${s}%`]
			})
		]
	});
}
// src/features/bars/components/GanttBar.tsx
function rc({ currentTask: e, options: t, interaction: n, calendar: r, autoScrollOnDrag: i, onDependencyCreate: a, geometry: s, gapBefore: c, gapAfter: l }) {
	let { onTasksChange: d, onTaskActivate: m, onTaskDoubleClick: h, showTooltip: v = !0, tooltip: y } = t, { onPointerDown: b, consumeDragClick: x, canResize: S } = function(e, t, n, r) {
		let i = X(), a = f(!1), s = f(null), c = f(null), l = $(t), u = Z((e) => e.selectedScale);
		o(() => () => {
			s.current?.(), c.current?.();
		}, [u]);
		let { basePxPerDragStep: d } = R[u], { canMove: p, minDate: m, maxDate: h, ...g } = z(e, n), _ = g.canResize && !ie(e), v = (e) => {
			if (!e.isPrimary || e.button !== 0 || c.current) return;
			a.current = !1, s.current?.(), s.current = null;
			let t = (_ ? us(e.currentTarget.getBoundingClientRect(), e.clientX, e.pointerType) : null) ?? (p ? "bar" : null);
			if (!t) return;
			let n = e.currentTarget, { pointerId: r, pointerType: i } = e;
			s.current = ts({
				pointerType: i,
				pointerId: r,
				clientX: e.clientX,
				clientY: e.clientY
			}, (e) => {
				s.current = null, y(t, r, i, e, n);
			});
		}, y = (t, o, s, f, p) => {
			let g = p.closest(".gantt-scroll-container"), _ = i.getState().rawTasks, v = e.isSummary ? J(_, e.id) : [e.id], y = new Set(v), b = ei(m, h), x = function(e, t, n, r) {
				return e.flatMap((e) => {
					if (!t.has(e.id)) return [];
					let i = e.id === n.id ? n : e, { minDate: a, maxDate: o } = z(i, r), s = ei(a, o);
					return s ? [{
						start: j(i.startDate),
						end: j(i.endDate),
						bounds: s
					}] : [];
				});
			}(_, y, e, n), S = j(e.startDate), C = j(e.endDate), w = i.getState().bottomRowCells, T = g?.scrollLeft ?? 0, E = ri(w, u), D = E && (!S.isValid() || t === "left" && !S.isAfter(E.start)) ? E.start : S, O = E && (!C.isValid() || t === "right" && !C.isBefore(E.end)) ? E.end : C, k = 0, A = f, M = 0, N = D, P = O;
			i.setState({ barDrag: {
				task: e,
				mode: t
			} });
			try {
				p.setPointerCapture(o);
			} catch {}
			let ee = s === "mouse" ? null : ns(), te = () => {
				let n = A - f;
				if (!a.current && Math.abs(n) < d / 2) return;
				let o = (g?.scrollLeft ?? 0) - T - ur(w, i.getState().bottomRowCells, u), s = Math.round((n + o) / d), c = Math.max(0, Math.floor((e.barWidth - d) / d)), l = s;
				if (t === "left" && (l = Math.min(s, c)), t === "right" && (l = Math.max(s, -c)), t === "left" && D !== S && (l = Math.max(l, 0)), t === "right" && O !== C && (l = Math.min(l, 0)), l === k) return;
				if (k = l, a.current = !0, l === 0) {
					i.getState().clearDragOffsets(v);
					return;
				}
				let p = (e) => Y(e, l, u);
				if (N = t === "right" ? D : p(D), P = t === "left" ? O : p(O), r?.skipsNonWorkingDays) {
					let e = t === "right" ? P.subtract(1, "millisecond") : N, n = j(r.snapForward(e.toDate()));
					t !== "left" && (P = P.add(n.diff(e), "millisecond")), (t === "bar" || t === "left" && n.isBefore(P)) && (N = n), l < 0 && N.isAfter(D) && (N = D), l < 0 && P.isAfter(O) && (P = O);
				}
				if (t === "bar") {
					let e = function(e, t) {
						let n = Math.min(0, t), r = Math.max(0, t), i = t;
						for (let { start: a, end: o, bounds: s } of e) {
							let e = t;
							s.max && s.max.diff(o) < e && (e = s.max.diff(o)), s.min && s.min.diff(a) > e && (e = s.min.diff(a)), e = Math.min(r, Math.max(n, e)), Math.abs(e) < Math.abs(i) && (i = e);
						}
						return i;
					}(x, N.diff(D));
					N = D.add(e, "millisecond"), P = O.add(e, "millisecond");
				} else b && ({startDate: N, endDate: P} = function(e, t, n, r, i) {
					let { min: a, max: o } = r;
					if (e === "left") {
						let e = t;
						a && e.valueOf() < a.valueOf() && (e = a), o && e.valueOf() > o.valueOf() && (e = o);
						let r = Y(n, -1, i);
						return a?.isBefore(n) && a.isAfter(r) && (r = a), e.valueOf() > r.valueOf() && (e = r), {
							startDate: e,
							endDate: n
						};
					}
					let s = n;
					o && s.valueOf() > o.valueOf() && (s = o), a && s.valueOf() < a.valueOf() && (s = a);
					let c = Y(t, 1, i);
					return o?.isAfter(t) && o.isBefore(c) && (c = o), s.valueOf() < c.valueOf() && (s = c), {
						startDate: t,
						endDate: s
					};
				}(t, N, P, b, u));
				let m = dr(D, N, u), h = dr(O, P, u) - m, _ = {};
				for (let t of v) _[t] = t === e.id ? {
					offsetX: m,
					offsetWidth: h,
					offsetStartDate: N,
					offsetEndDate: P
				} : {
					offsetX: m,
					offsetWidth: 0
				};
				i.getState().setDragOffsets(_);
			}, F = null, I = 0, L = () => {
				F !== null && cancelAnimationFrame(F), F = null, I = 0;
			}, ne = () => {
				if (F = null, !g || I === 0) return;
				let e = g.scrollLeft;
				g.scrollLeft = e + I;
				let t = g.scrollLeft - e;
				t !== 0 && (M += t, te()), F = requestAnimationFrame(ne);
			}, R = (e) => {
				if (l.current.autoScroll === !1 || !g) return;
				let { left: t, right: n } = un(g);
				(I = ln(e, t, n, f)) === 0 ? L() : F === null && (F = requestAnimationFrame(ne));
			}, re = (e) => {
				e.pointerId === o && (A = e.clientX, te(), a.current && R(e.clientX));
			}, ie = () => {
				L(), g?.removeEventListener("scroll", te), document.removeEventListener("pointermove", re), document.removeEventListener("pointerup", ce), document.removeEventListener("pointercancel", se), document.removeEventListener("keydown", B, !0), ee?.(), c.current = null;
			}, ae = () => {
				M && g?.scrollBy({
					left: -M,
					behavior: cs()
				}), i.setState({ barDrag: null }), i.getState().clearDragOffsets(v);
			}, oe = () => {
				a.current = !0, ie(), ae();
			}, se = (e) => {
				e.pointerId === o && oe();
			}, B = (e) => {
				e.key === "Escape" && (e.preventDefault(), oe());
			}, ce = (e) => {
				if (e.pointerId !== o) return;
				ie();
				let n = N.isSame(D) && P.isSame(O);
				if (k === 0 || n) {
					ae();
					return;
				}
				let r = N.diff(D), a = (e) => j(e).isValid() ? j(e).add(r, "millisecond").toISOString() : e;
				i.setState({ barDrag: null });
				let s = i.getState().rawTasks.map((e) => {
					if (!y.has(e.id)) return e;
					switch (t) {
						case "bar": return {
							...e,
							startDate: a(e.startDate),
							endDate: a(e.endDate)
						};
						case "left": return {
							...e,
							startDate: N.toISOString()
						};
						case "right": return {
							...e,
							endDate: P.toISOString()
						};
					}
				});
				i.setState({ rawTasks: s }), l.current.onTasksChange?.(s);
			};
			c.current = oe, g?.addEventListener("scroll", te, { passive: !0 }), document.addEventListener("pointermove", re), document.addEventListener("pointerup", ce), document.addEventListener("pointercancel", se), document.addEventListener("keydown", B, !0);
		};
		return {
			canResize: _,
			onPointerDown: v,
			consumeDragClick: () => a.current ? (a.current = !1, !0) : !1
		};
	}(e, {
		onTasksChange: d,
		autoScroll: i
	}, n, r), { canMove: C, canCreateLink: w, canChangeProgress: T } = z(e, n), [E, D] = p(!1), [O, k] = p(!1), A = f(0), M = X(), N = f(void 0);
	o(() => {
		let t = e.id;
		return () => {
			clearTimeout(N.current), M.getState().hoveredTaskId === t && M.setState({ hoveredTaskId: null });
		};
	}, [e.id, M]);
	let { startLink: P } = ec({
		task: e,
		interaction: n,
		onTasksChange: d,
		onDependencyCreate: a,
		geometry: s
	}), ee = Z((t) => {
		let n = t.linkDraft;
		return n ? n.hoverTaskId === e.id ? n.rejection ? " link-invalid" : " link-valid" : n.fromTaskId === e.id ? " link-source" : "" : "";
	}), te = w && ["start", "end"].map((e) => /* @__PURE__ */ g("span", {
		className: `gantt-link-handle ${e}${(e === "start" ? c : l) < 26 ? " crowded" : ""}`,
		onPointerDown: P(e),
		onClick: (e) => e.stopPropagation()
	}, e)), F = Z((t) => t.dragOffsets[e.id]), I = Z((t) => t.barDrag?.task.id === e.id ? t.barDrag.mode : null), L = I !== null, ne = Z((t) => t.selectedTaskId === e.id), oe = Z((t) => t.hoveredTaskId === e.id), B = Z((e) => e.linkDraft !== null), ce = e.barLeft + (F?.offsetX ?? 0), le = ae(e, F?.offsetWidth), ue = le < 56, de = ie(e), { progress: et, handle: tt } = (
	// src/features/bars/hooks/useBarProgress.ts
	function(e, t, n, r) {
		let i = X(), [a, o] = p(null), s = f(null), c = (n ? a : null) ?? t;
		u(() => {
			if (n) return () => {
				s.current && (s.current = null, o(null));
			};
		}, [n]);
		let l = (t) => {
			let n = i.getState().rawTasks, a = n.find((t) => t.id === e.id);
			if (!a || re(a.progress) === t) return;
			let o = n.map((e) => e === a ? {
				...e,
				progress: t
			} : e);
			i.setState({ rawTasks: o }), r?.(o);
		}, d = () => {
			s.current = null, o(null);
		};
		if (!n) return { progress: c };
		let m = c ?? 0, h = (e, t) => {
			let n = s.current, r = e.parentElement?.getBoundingClientRect().width;
			return !n || !r ? null : Math.min(100, Math.max(0, Math.round(n.value + (t - n.initialX) * 100 / r)));
		};
		return {
			progress: c,
			handle: {
				role: "slider",
				tabIndex: 0,
				"aria-label": `Progress for ${e.name}`,
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				"aria-valuenow": m,
				"aria-valuetext": `${m}%`,
				style: { "--gantt-progress-position": `${m}%` },
				onPointerDown(e) {
					e.stopPropagation(), e.isPrimary && e.button === 0 && !s.current && (e.currentTarget.setPointerCapture(e.pointerId), s.current = {
						id: e.pointerId,
						initialX: e.clientX,
						value: m
					});
				},
				onPointerMove(e) {
					e.pointerId === s.current?.id && o(h(e.currentTarget, e.clientX));
				},
				onPointerUp(e) {
					if (e.pointerId !== s.current?.id) return;
					let t = h(e.currentTarget, e.clientX), n = e.clientX !== s.current.initialX;
					d(), n && t !== null && l(t);
				},
				onPointerCancel(e) {
					e.pointerId === s.current?.id && d();
				},
				onLostPointerCapture(e) {
					e.pointerId === s.current?.id && d();
				},
				onClick(e) {
					e.stopPropagation();
				},
				onDoubleClick(e) {
					e.stopPropagation();
				},
				onKeyDown(e) {
					let t = {
						ArrowDown: m - 1,
						ArrowLeft: m - 1,
						ArrowRight: m + 1,
						ArrowUp: m + 1,
						Home: 0,
						End: 100
					};
					if (e.key === "Escape" && s.current) {
						e.stopPropagation(), d();
						return;
					}
					let n = t[e.key];
					Object.prototype.hasOwnProperty.call(t, e.key) && !s.current && (e.preventDefault(), e.stopPropagation(), l(Math.min(100, Math.max(0, Math.round(n)))));
				}
			}
		};
	})(e, de ? null : re(e.progress), !!(t.editProgressOnBar && T && !de), d), nt = (e) => {
		A.current = e.clientX, D(us(e.currentTarget.getBoundingClientRect(), e.clientX, "mouse") !== null);
	}, rt = (t) => {
		x() || (clearTimeout(N.current), k(!1), m?.(e, t));
	}, it = I === "bar" ? "grabbing" : I || E && S ? "ew-resize" : C ? "grab" : "default", at = v && O && !B && !L;
	o(() => {
		if (!O) return;
		let e = (e) => {
			e.key === "Escape" && k(!1);
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [O]);
	let ot = e.isSummary ? s.summaryBarHeight : s.barHeight, st = {
		left: ce,
		width: le,
		height: ot,
		cursor: it,
		"--gantt-bar-height": `${ot}px`,
		"--gantt-label-room": F || l === 1e400 ? void 0 : `${l < 26 ? 0 : l}px`,
		...se(e.color, et !== null)
	};
	return /* @__PURE__ */ _("div", {
		"data-task-id": e.id,
		className: `gantt-task-bar${L ? " dragging" : ""}${oe ? " hovered" : ""}${ue ? " compact" : ""}${e.isSummary ? " summary" : ""}${de ? " gantt-milestone" : ""}${S ? "" : " no-resize"}${ee}${ne ? " selected" : ""}${e.className ? ` ${e.className}` : ""}`,
		onPointerDown: b,
		onClick: rt,
		onDoubleClick: (t) => h?.(e, t),
		onMouseMove: nt,
		onPointerEnter: (t) => {
			t.pointerType === "mouse" && (M.setState({ hoveredTaskId: e.id }), A.current = t.clientX, clearTimeout(N.current), N.current = setTimeout(() => k(!0), 450));
		},
		onPointerLeave: () => {
			M.setState({ hoveredTaskId: null }), D(!1), clearTimeout(N.current), k(!1);
		},
		style: st,
		children: [
			et !== null && /* @__PURE__ */ g("div", {
				className: "gantt-progress-fill",
				style: { width: `${et}%` }
			}),
			/* @__PURE__ */ _("span", {
				className: `gantt-task-name${ue ? " outside" : ""}`,
				children: [t.showProgressLabel && et !== null && /* @__PURE__ */ _("span", {
					className: "gantt-progress-label",
					children: [et, "% "]
				}), e.name]
			}),
			tt && /* @__PURE__ */ g("span", {
				className: "gantt-progress-handle",
				...tt
			}),
			te,
			at && /* @__PURE__ */ g(nc, {
				task: e,
				formatDate: y,
				pointerXRef: A
			})
		]
	});
}
// node_modules/.pnpm/zustand@5.1.1_@types+react@19.3.4_react@19.3.1/node_modules/zustand/esm/vanilla/shallow.mjs
var ic = (e) => Symbol.iterator in e, ac = (e) => "entries" in e, oc = (e, t) => {
	let n = e instanceof Map ? e : new Map(e.entries()), r = t instanceof Map ? t : new Map(t.entries());
	if (n.size !== r.size) return !1;
	for (let [e, t] of n) if (!r.has(e) || !Object.is(t, r.get(e))) return !1;
	return !0;
}, sc = (e, t) => {
	let n = e[Symbol.iterator](), r = t[Symbol.iterator](), i = n.next(), a = r.next();
	for (; !i.done && !a.done;) {
		if (!Object.is(i.value, a.value)) return !1;
		i = n.next(), a = r.next();
	}
	return !!i.done && !!a.done;
}, 
// src/features/bars/components/GanttBarsLayer.tsx
cc = (e, t) => e && t ? t.barLeft - e.barLeft - ae(e) : 1e400;
function lc({ rows: e, virtualItems: t, isBarVisible: n, options: r, interaction: i, calendar: a, autoScrollOnDrag: o, onDependencyCreate: s, geometry: c }) {
	let l = Z((
	// node_modules/.pnpm/zustand@5.1.1_@types+react@19.3.4_react@19.3.1/node_modules/zustand/esm/react/shallow.mjs
	function(e) {
		let t = w.useRef(void 0);
		return (n) => {
			let r = e(n);
			return function(e, t) {
				return Object.is(e, t) ? !0 : typeof e != "object" || !e || typeof t != "object" || !t || Object.getPrototypeOf(e) !== Object.getPrototypeOf(t) ? !1 : ic(e) && ic(t) ? ac(e) && ac(t) ? oc(e, t) : sc(e, t) : oc({ entries: () => Object.entries(e) }, { entries: () => Object.entries(t) });
			}(t.current, r) ? t.current : t.current = r;
		};
	})((e) => Object.keys(e.dragOffsets))), u = Z((e) => e.barDrag?.task), d = (e, t, n, l = 1e400, u = 1e400) => /* @__PURE__ */ g("div", {
		className: "gantt-bar-wrap",
		style: {
			height: `${n - 1}px`,
			transform: `translateY(${t}px)`
		},
		children: /* @__PURE__ */ g(rc, {
			currentTask: e,
			options: r,
			interaction: i,
			calendar: a,
			autoScrollOnDrag: o,
			onDependencyCreate: s,
			geometry: c,
			gapBefore: l,
			gapAfter: u
		})
	}, e.id), f = t.flatMap((t) => {
		let r = e[t.index];
		return r ? r.tasks.map((e, i) => e.barWidth > 0 && (l.includes(e.id) || n(e.barLeft, e.barWidth)) ? d(e, t.start, t.size, cc(r.tasks[i - 1], e), cc(e, r.tasks[i + 1])) : null) : [];
	}), p = u ? u.order - 1 : -1, m = e[p]?.tasks.find((e) => e.id === u?.id), h = t[0]?.index ?? 0, _ = t[t.length - 1]?.index ?? -1;
	if (!m || p >= h && p <= _) return f;
	let v = d(m, p * c.rowHeight, c.rowHeight);
	return p < h ? [v, ...f] : [...f, v];
}
// src/features/timeline/components/GanttHolidayLabels.tsx
function uc({ ranges: e }) {
	let t = Z((e) => e.bottomRowCells), n = d(() => tr(t), [t]), r = d(() => {
		let t = /* @__PURE__ */ new Set();
		return e.flatMap((e) => {
			if (!e.label) return [];
			let r = e.left + e.width - 1, i = K(n, e.left), a = K(n, r);
			if (!i || !a) return [];
			let o = e.width >= 44 && !t.has(i.index);
			return o && t.add(i.index), [{
				label: e.label,
				shown: o,
				left: e.left,
				width: e.width,
				cellLeft: i.left - e.left,
				cellWidth: a.left + a.width - i.left
			}];
		});
	}, [e, n]);
	return r.length ? /* @__PURE__ */ g("div", {
		className: "gantt-holiday-labels",
		children: r.map((e) => /* @__PURE__ */ g("div", {
			className: "gantt-holiday-band",
			style: {
				left: `${e.left}px`,
				width: `${e.width}px`
			},
			children: /* @__PURE__ */ g("div", {
				className: `gantt-holiday-cell${e.shown ? " shown" : ""}`,
				style: {
					left: `${e.cellLeft}px`,
					width: `${e.cellWidth}px`
				},
				children: /* @__PURE__ */ g("span", { children: e.label })
			})
		}, e.left))
	}) : null;
}
// src/features/timeline/components/GanttNonWorkingLayer.tsx
function dc({ ranges: e }) {
	return e.length ? /* @__PURE__ */ g("div", {
		className: "gantt-non-working-layer",
		children: e.map((e) => /* @__PURE__ */ g("div", {
			className: "gantt-non-working-range",
			style: {
				left: `${e.left}px`,
				width: `${e.width}px`,
				...e.color && { background: `color-mix(in srgb, ${e.color} 14%, transparent)` }
			}
		}, e.left))
	}) : null;
}
// src/features/rows/components/GanttRowsLayer.tsx
function el({ rows: e, virtualItems: t }) {
	return /* @__PURE__ */ g("div", {
		className: "gantt-rows",
		children: t.map((t) => {
			let n = e[t.index];
			if (!n) return null;
			let r = {
				height: `${t.size}px`,
				transform: `translateY(${t.start}px)`
			};
			return /* @__PURE__ */ g("div", {
				className: "gantt-task-row",
				style: r
			}, `row-${n.id}`);
		})
	});
}
// src/features/rows/hooks/useGanttCollapse.ts
function tl({ collapsedIds: e, defaultCollapsedIds: t, onCollapsedChange: n }) {
	let [r, i] = p(() => t ?? []), a = e ?? r, o = d(() => new Set(a), [a]), s = (t) => {
		let r = a.includes(t) ? a.filter((e) => e !== t) : [...a, t];
		e === void 0 && i(r), n?.(r);
	};
	return {
		collapsedIds: o,
		toggle: s,
		expand: (e) => {
			a.includes(e) && s(e);
		}
	};
}
// src/features/bars/hooks/useGanttDrawCreate.ts
var nl = 4, rl = (e) => ({
	startDate: e.startDate.toISOString(),
	endDate: e.endDate.toISOString()
});
function il({ enabled: e, rowCount: t, onTaskCreate: n, geometry: r }) {
	let i = X(), [a, s] = p(null), c = f(null), l = f(null), u = f(!1), d = $(n), m = Z((e) => e.selectedScale);
	o(() => () => {
		c.current?.(), l.current?.();
	}, [m]);
	let h = (t) => {
		if (u.current = !1, !e || !t.isPrimary || t.button !== 0 || l.current || t.target !== t.currentTarget) return;
		c.current?.(), c.current = null;
		let n = t.currentTarget, r = t.pointerId;
		c.current = ts({
			pointerType: t.pointerType,
			pointerId: r,
			clientX: t.clientX,
			clientY: t.clientY
		}, (e, i) => {
			c.current = null, g(n, r, t.pointerType, e, i);
		});
	}, g = (e, n, a, o, c) => {
		let f = e.getBoundingClientRect(), p = o - f.left, m = function(e, t, n) {
			let r = t * n.rowHeight;
			return e < r ? null : r;
		}(c - f.top, t, r);
		if (m === null) return;
		try {
			e.setPointerCapture(n);
		} catch {}
		let h = a === "mouse" ? null : ns(), g = (e) => {
			let { bottomRowCells: t, selectedScale: n } = i.getState();
			return ii(p, e, t, n);
		}, _ = (t) => {
			if (t.pointerId !== n) return;
			let r = t.clientX - e.getBoundingClientRect().left;
			if (Math.abs(r - p) < nl) {
				s(null);
				return;
			}
			let i = g(r);
			s(i && {
				leftPx: i.leftPx,
				widthPx: i.widthPx,
				topPx: m
			});
		}, v = () => {
			document.removeEventListener("pointermove", _), document.removeEventListener("pointerup", C), document.removeEventListener("pointercancel", x), document.removeEventListener("keydown", S, !0);
		}, y = () => {
			v(), h?.(), l.current = null, s(null);
		}, b = () => {
			u.current = !0, y();
		}, x = (e) => {
			e.pointerId === n && y();
		}, S = (e) => {
			e.key === "Escape" && (e.preventDefault(), b());
		}, C = (t) => {
			if (t.pointerId !== n) return;
			let r = t.clientX - e.getBoundingClientRect().left;
			u.current = Math.abs(r - p) >= nl;
			let i = u.current ? g(r) : null;
			y(), i && d.current?.(rl(i));
		};
		l.current = b, document.addEventListener("pointermove", _), document.addEventListener("pointerup", C), document.addEventListener("pointercancel", x), document.addEventListener("keydown", S, !0);
	};
	return {
		onDrawPointerDown: h,
		consumeDrawClick: () => u.current ? (u.current = !1, !0) : !1,
		ghost: a
	};
}
// src/features/rows/utils/rows.ts
function al(e) {
	let t = e.map((e) => ({
		task: e,
		start: j(e.startDate).valueOf(),
		end: j(e.endDate).valueOf()
	})).sort((e, t) => Number(Number.isNaN(e.start)) - Number(Number.isNaN(t.start)) || e.start - t.start), n = [], r = [];
	for (let { task: e, start: i, end: a } of t) {
		let t = r.findIndex((e) => e <= i);
		t === -1 ? (n.push([e]), r.push(a)) : (n[t].push(e), r[t] = Math.max(r[t], a));
	}
	return n;
}
// src/features/rows/hooks/useGanttRowModel.ts
function ol({ tasks: e, hierarchy: t, collapsedIds: n }) {
	let r = d(() => t ? function(e, t) {
		if (!t.size) return e;
		let { parentOf: n } = q(e), r = (e) => {
			let r = n.get(e) ?? null;
			for (; r;) {
				if (t.has(r)) return !0;
				r = n.get(r) ?? null;
			}
			return !1;
		};
		return e.filter((e) => !r(e.id));
	}(e, n) : e, [
		t,
		n,
		e
	]);
	return d(() => {
		let e = function(e) {
			return function(e) {
				let t = /* @__PURE__ */ new Map();
				for (let n of e) {
					if (!n.lane) continue;
					let e = t.get(n.lane);
					e ? e.push(n) : t.set(n.lane, [n]);
				}
				let n = [], r = /* @__PURE__ */ new Set();
				for (let i of e) i.lane ? r.has(i.lane) || (r.add(i.lane), n.push(...al(t.get(i.lane) ?? []))) : n.push([i]);
				return n;
			}(e).map((e, t) => {
				let n = t + 1;
				return {
					id: e.map((e) => e.id).join("+"),
					tasks: e.map((e) => e.order === n ? e : {
						...e,
						order: n
					}),
					depth: e[0].depth
				};
			});
		}(r);
		return {
			rows: e,
			tasks: e.flatMap((e) => e.tasks)
		};
	}, [r]);
}
// src/features/selection/hooks/useGanttSelection.ts
function sl({ selectable: e, onTaskSelect: t }) {
	let n = X(), r = e ?? t !== void 0;
	return u(() => {
		r || n.setState({ selectedTaskId: null });
	}, [r, n]), (e) => {
		if (!r) return;
		let i = e?.id ?? null;
		n.getState().selectedTaskId !== i && (n.setState({ selectedTaskId: i }), t?.(e));
	};
}
function cl(e, t) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(t)) return null;
	let n = j(e), r = j(`${t}T${n.isValid() ? n.format("HH:mm:ss.SSS") : "00:00"}`);
	return r.isValid() ? r : null;
}
var ll = (e, t, n) => t && e.isBefore(j(t)) ? j(t) : n && e.isAfter(j(n)) ? j(n) : e;
// src/features/detail/components/GanttDetailPanel.tsx
function ul(e) {
	let [t, n] = p(e), [r, i] = p(e);
	return r !== e && (i(e), n(e)), [t, n];
}
function dl({ value: e, commit: t, ...n }) {
	let [r, i] = ul(e), a = (t) => {
		t.validity.badInput && (t.value = "2000-01-01", t.value = ""), i(e);
	}, o = (n) => {
		a(n), r !== e && t(r);
	};
	return /* @__PURE__ */ g("input", {
		...n,
		value: r,
		onChange: (e) => i(e.target.value),
		onBlur: (e) => o(e.currentTarget),
		onKeyDown: (t) => {
			let n = t.nativeEvent.isComposing || t.keyCode === 229, i = r !== e || t.currentTarget.validity.badInput, s = t.key === "Escape" && (n || t.repeat || i);
			s && t.stopPropagation(), n || (t.key === "Enter" && (t.preventDefault(), o(t.currentTarget)), s && (t.preventDefault(), a(t.currentTarget)));
		}
	});
}
function eu({ value: e, editable: t, colors: n, commit: r }) {
	let [i, a] = ul(e), o = () => {
		i !== e && r(String(i));
	}, s = {
		...n,
		"--gantt-detail-progress": `${i}%`
	};
	return /* @__PURE__ */ _("label", {
		className: "gantt-detail-section",
		children: [/* @__PURE__ */ _("span", {
			className: "gantt-detail-row",
			children: [/* @__PURE__ */ g("span", {
				className: "gantt-detail-label",
				children: "Progress"
			}), /* @__PURE__ */ _("span", {
				className: "gantt-detail-meta",
				children: [i, "%"]
			})]
		}), t ? /* @__PURE__ */ g("input", {
			className: "gantt-detail-progress",
			type: "range",
			min: 0,
			max: 100,
			step: 1,
			value: i,
			style: s,
			onChange: (e) => a(Number(e.target.value)),
			onPointerUp: o,
			onKeyDown: (t) => {
				t.key !== "Escape" || !t.repeat && i === e || (t.preventDefault(), t.stopPropagation(), a(e));
			},
			onKeyUp: o,
			onBlur: o
		}) : /* @__PURE__ */ g("span", {
			className: "gantt-detail-progress",
			style: s
		})]
	});
}
function tu({ task: e, tasks: t, scale: n, tooltip: r, interaction: a, onClose: s, onTasksChange: c, render: d, open: p, onOpened: m }) {
	let h = X(), v = $(s);
	o(() => {
		let e = (e) => {
			e.repeat || e.isComposing || e.keyCode === 229 || e.key === "Escape" && !e.defaultPrevented && v.current();
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [v]);
	let y = f(null), b = f(null), x = () => y.current?.contains(document.activeElement);
	l(() => {
		x() || (b.current = document.querySelector(".gantt-grid-cell-text:focus-visible"));
	}, [e.id]), u(() => {
		b.current && !x() && y.current?.focus({ preventScroll: !0 });
	}, [e.id]), u(() => {
		let e = y.current;
		return () => {
			e?.contains(document.activeElement) && b.current?.focus();
		};
	}, []);
	let S = i((t) => {
		let n = h.getState().rawTasks.map((n) => n.id === e.id ? {
			...n,
			...t
		} : n);
		h.setState({ rawTasks: n }), c?.(n);
	}, [
		h,
		e.id,
		c
	]), C = (t, n) => {
		let r = function(e, t, n, r) {
			switch (t) {
				case "name": return n.trim() === "" ? null : { name: n };
				case "progress": {
					let e = n.trim() === "" ? null : re(Number(n));
					return e === null ? null : { progress: e };
				}
				default: {
					let { minDate: i, maxDate: a } = z(e, r), o = cl(e[t], n);
					if (o === null) return null;
					let s = ll(o, i, a);
					if (j(e.startDate).isSame(j(e.endDate))) return {
						startDate: s.toISOString(),
						endDate: s.toISOString()
					};
					let c = t === "startDate" ? s : j(e.startDate), l = t === "endDate" ? s : j(e.endDate), u = c.isValid() ? c : ll(l.subtract(1, "day"), i, a), d = l.isValid() ? l : ll(c.add(1, "day"), i, a);
					return d.isAfter(u) ? c.isValid() && l.isValid() ? { [t]: s.toISOString() } : {
						startDate: u.toISOString(),
						endDate: d.toISOString()
					} : null;
				}
			}
		}(e, t, n, a);
		r && S(r);
	}, w = (
	// src/features/detail/utils/edit.ts
	function(e, t) {
		let { canResize: n, canChangeProgress: r } = z(e, t);
		return {
			name: !(e.readOnly ?? t?.readOnly ?? !1),
			dates: n,
			progress: r
		};
	})(e, a), T = re(e.progress), D = j(e.startDate), O = j(e.endDate), k = (e.dependencies ?? []).map((e) => ({
		...e,
		name: t.find((t) => t.id === e.targetId)?.name ?? e.targetId
	}));
	return /* @__PURE__ */ g("aside", {
		ref: y,
		tabIndex: -1,
		className: p ? "gantt-detail gantt-detail-open" : "gantt-detail",
		onTransitionEnd: (e) => {
			p && e.target === e.currentTarget && m(e.currentTarget);
		},
		children: d ? d({
			task: e,
			close: s,
			scale: n,
			update: S
		}) : /* @__PURE__ */ _(E, { children: [
			/* @__PURE__ */ _("header", {
				className: "gantt-detail-header",
				children: [w.name ? /* @__PURE__ */ g(dl, {
					className: "gantt-detail-title",
					type: "text",
					"aria-label": "Task name",
					value: e.name,
					commit: (e) => C("name", e)
				}) : /* @__PURE__ */ g("h2", {
					className: "gantt-detail-title",
					children: e.name
				}), /* @__PURE__ */ g("button", {
					type: "button",
					className: "gantt-detail-close",
					title: "Close",
					"aria-label": "Close",
					onClick: s,
					children: /* @__PURE__ */ g("svg", {
						viewBox: "0 0 16 16",
						children: /* @__PURE__ */ g("path", { d: "M4 4l8 8M12 4l-8 8" })
					})
				})]
			}),
			/* @__PURE__ */ _("section", {
				className: "gantt-detail-section",
				children: [/* @__PURE__ */ _("span", {
					className: "gantt-detail-row",
					children: [/* @__PURE__ */ g("span", {
						className: "gantt-detail-label",
						children: "Dates"
					}), /* @__PURE__ */ g("span", {
						className: "gantt-detail-meta",
						children: tn(O.valueOf() - D.valueOf())
					})]
				}), /* @__PURE__ */ g("span", {
					className: "gantt-detail-dates",
					children: [["startDate", D], ["endDate", O]].map(([e, t]) => /* @__PURE__ */ _("label", {
						className: "gantt-detail-field",
						children: [/* @__PURE__ */ g("span", {
							className: "gantt-detail-sublabel",
							children: e === "startDate" ? "Start" : "End"
						}), w.dates ? /* @__PURE__ */ g(dl, {
							className: "gantt-detail-input",
							type: "date",
							value: t.isValid() ? t.format("YYYY-MM-DD") : "",
							commit: (t) => C(e, t)
						}) : /* @__PURE__ */ g("span", {
							className: "gantt-detail-value",
							children: t.isValid() && r(t)
						})]
					}, e))
				})]
			}),
			T !== null && /* @__PURE__ */ g(eu, {
				value: T,
				editable: w.progress,
				colors: se(e.color, !0),
				commit: (e) => C("progress", e)
			}),
			k.length > 0 && /* @__PURE__ */ _("section", {
				className: "gantt-detail-section",
				children: [/* @__PURE__ */ g("span", {
					className: "gantt-detail-label",
					children: "Depends on"
				}), /* @__PURE__ */ g("ul", {
					className: "gantt-detail-deps",
					children: k.map(({ targetId: e, type: t, name: n }) => /* @__PURE__ */ _("li", { children: [/* @__PURE__ */ g("span", {
						className: "gantt-detail-badge",
						title: na[t],
						children: t
					}), /* @__PURE__ */ g("span", {
						className: "gantt-detail-dep-name",
						children: n
					})] }, e))
				})]
			})
		] }, e.id)
	});
}
// src/features/detail/hooks/useGanttDetail.ts
var nu = (e, t) => e.some((e) => e.id === t);
function ru({ enabled: e, tasks: t, detailTaskId: n, onDetailChange: r }) {
	let a = X(), [s, c] = p(null), l = f(null), u = n !== void 0, m = e ? u ? n : s : null, h = d(() => t.find((e) => e.id === m) ?? null, [t, m]), g = $(h?.id ?? null);
	!u && s !== null && h === null && c(null);
	let _ = i((n) => {
		l.current = null, e && n !== g.current && (u || (g.current = n, c(n)), r?.(n ? t.find((e) => e.id === n) ?? null : null));
	}, [
		e,
		g,
		u,
		r,
		t
	]);
	return o(() => {
		let e = l.current;
		e !== null && (nu(t, e) ? _(e) : nu(a.getState().rawTasks, e) || (l.current = null));
	}, [
		t,
		_,
		a
	]), {
		task: h,
		open: (e) => {
			nu(t, e) ? _(e) : nu(a.getState().rawTasks, e) && (l.current = e);
		},
		close: () => _(null)
	};
}
// src/features/detail/hooks/useGanttDetailSlide.ts
var iu = 400;
// src/features/task-list/hooks/useGanttTaskMove.ts
function au({ hierarchy: e, interaction: t, onTasksChange: n, onTaskMove: r, onExpand: i }) {
	let a = X(), o = {
		hierarchy: e,
		canReorder: (e) => z(e, t).canReorder
	};
	return {
		validate: (e) => cr(a.getState().rawTasks, e, o),
		apply: (e) => {
			let t = lr(a.getState().rawTasks, e, o);
			t && r?.(t.change) !== !1 && (a.setState({ rawTasks: t.tasks }), n?.(t.tasks), e.toParentId && i(e.toParentId));
		}
	};
}
function ou(e) {
	return {
		start: 0,
		end: e - 1
	};
}
function su(e, t, n, r = 5, i = 0) {
	if (e.count <= 24 || n <= 0 || e.total <= n) return ou(e.count);
	let a = r + (i < 0 ? r : 0), o = r + (i > 0 ? r : 0), s = Math.max(0, t);
	return {
		start: Math.max(0, e.indexAt(s) - a),
		end: Math.min(e.count - 1, e.indexAt(s + n) + o)
	};
}
function cu(e, t) {
	let n = [];
	for (let r = t.start; r <= t.end; r += 1) n.push({
		index: r,
		start: e.offsetAt(r),
		size: e.sizeAt(r)
	});
	return n;
}
function lu(e, t) {
	return {
		startPx: e.offsetAt(t.start),
		endPx: e.offsetAt(t.end + 1)
	};
}
function uu(e, t) {
	return e.start === t.start && e.end === t.end;
}
// src/shared/virtual/useVirtualWindow.ts
function du({ scrollRef: e, row: t, col: n }) {
	let [r, a] = p(() => ({
		row: ou(t.count),
		col: ou(n.count)
	})), s = f({
		top: 0,
		left: 0
	}), c = f(0), l = f(!1), d = i(() => {
		let r = e.current;
		if (!r) return;
		let { scrollTop: i, scrollLeft: o, clientHeight: c, clientWidth: u } = r;
		if (c === 0 && l.current) return;
		l.current = c > 0;
		let d = ed(i, s.current.top), f = ed(o, s.current.left);
		s.current = {
			top: i,
			left: o
		};
		let p = {
			row: su(t, i, c, 5, d),
			col: su(n, o, u, 5, f)
		};
		a((e) => uu(e.row, p.row) && uu(e.col, p.col) ? e : p);
	}, [
		e,
		t,
		n
	]), m = i(() => {
		c.current === 0 && (c.current = requestAnimationFrame(() => {
			c.current = 0, d();
		}));
	}, [d]);
	return u(() => {
		let t = e.current;
		if (!t) return;
		d(), t.addEventListener("scroll", m, { passive: !0 });
		let n = typeof ResizeObserver > "u" ? null : new ResizeObserver(d);
		return n?.observe(t), () => {
			t.removeEventListener("scroll", m), n?.disconnect();
		};
	}, [
		e,
		m,
		d
	]), o(() => () => {
		c.current !== 0 && cancelAnimationFrame(c.current);
	}, []), {
		...r,
		sync: d
	};
}
function ed(e, t) {
	return e > t ? 1 : e < t ? -1 : 0;
}
// src/features/timeline/hooks/useGanttVirtualization.ts
function td({ rowCount: e, bottomRowCells: t, scrollRef: n, geometry: r }) {
	let { rowHeight: i } = r, a = d(() => (
	// src/shared/virtual/axis.ts
	function(e, t) {
		let n = Math.max(1, t);
		return {
			count: e,
			total: e * n,
			sizeAt: () => n,
			offsetAt: (t) => G(t, 0, e) * n,
			indexAt: (t) => G(Math.floor(t / n), 0, e - 1)
		};
	})(e, i), [e, i]), o = d(() => tr(t), [t]), { row: s, col: c, sync: l } = du({
		scrollRef: n,
		row: a,
		col: o
	}), { startPx: u, endPx: f } = lu(o, c), { startPx: p, endPx: m } = lu(a, s);
	return {
		virtualRows: cu(a, s),
		totalHeight: a.total,
		virtualCells: cu(o, c),
		totalWidth: o.total,
		leadingCellPx: u,
		rowStartPx: p,
		rowEndPx: m,
		isBarVisible: (e, t) => e + t >= u && e <= f,
		syncWindow: l
	};
}
// src/features/timeline/hooks/useGanttRangeExtension.ts
function nd({ enabled: e, scrollRef: t, selectedScale: n, bottomRowCells: r, totalWidth: i, viewportInsetPx: a, pinnedStart: s, pinnedEnd: c }) {
	let l = X(), [u, d] = p({
		scale: n,
		value: U
	});
	u.scale !== n && d({
		scale: n,
		value: U
	});
	let f = u.value, m = $({
		selectedScale: n,
		bottomRowCells: r,
		totalWidth: i,
		viewportInsetPx: a,
		active: f
	});
	return o(() => {
		if (!e) return;
		let n = t.current;
		if (!n) return;
		let r = () => {
			let e = m.current;
			if (l.getState().bottomRowCells !== e.bottomRowCells) return;
			let t = e.bottomRowCells.length;
			if (!t || t >= 12e4 || e.totalWidth <= 0) return;
			let r = er({
				current: e.active,
				scrollLeft: n.scrollLeft,
				viewportPx: n.clientWidth - e.viewportInsetPx,
				totalPx: e.totalWidth,
				pxPerTick: e.totalWidth / t,
				canExtend: {
					before: !s,
					after: !c
				}
			});
			r && (e.active = r, d({
				scale: e.selectedScale,
				value: r
			}));
		};
		return r(), n.addEventListener("scroll", r, { passive: !0 }), () => n.removeEventListener("scroll", r);
	}, [
		e,
		r,
		s,
		c,
		t,
		m,
		l
	]), f;
}
// src/features/timeline/hooks/useGanttTimelineSync.ts
function rd({ rawTasks: e, secondaryBars: t, selectedScale: n, visibleRange: r, hierarchy: a, extension: o, scrollRef: s, bottomRowCells: c, syncWindow: l, initialScrollTo: d, viewportInsetPx: p, createdStartRef: m }) {
	let h = $(n), g = $(c), _ = $(l), v = $({
		initialScrollTo: d,
		viewportInsetPx: p
	}), y = X(), b = f([]), x = f(n), S = f(null), C = f(null), w = f(null), T = !!d;
	return u(() => {
		let { bottomCells: i, transformedTasks: c } = si(e, n, r, a, o, t);
		if (x.current !== n) S.current = null;
		else {
			let e = ur(b.current, i, n);
			e && s.current && (S.current = (S.current ?? s.current.scrollLeft) + e);
		}
		b.current = i, x.current = n;
		let l = !!(r?.start && r.end) || c.some((e) => e.barWidth > 0), u = w.current, d = u?.settled !== l;
		if (i.length && (d || T && !u.hasTarget)) {
			w.current = {
				settled: l,
				hasTarget: T
			}, l || (m.current = void 0);
			let e = m.current;
			if (!(e !== void 0 && c.some((t) => j(t.startDate).isSame(j(e))))) {
				let { initialScrollTo: e, viewportInsetPx: t } = v.current, a = j(e === "today" ? void 0 : e);
				e && ti(a, i, n) !== null ? C.current = {
					date: a,
					viewportX: ((s.current?.clientWidth ?? 0) - t) / 2
				} : d && (C.current = {
					date: r?.start ? i[0].startDate : ai(c, Date.now()).minDate,
					viewportX: 48
				});
			}
		}
		y.setState({
			bottomRowCells: i,
			transformedTasks: c
		}), y.getState().clearAllDragOffsets();
	}, [
		e,
		t,
		n,
		r,
		a,
		o,
		T,
		s,
		v,
		m,
		y
	]), u(() => {
		if (c !== b.current) return;
		let e = s.current, t = C.current;
		if (t && (C.current = null, S.current = null, e && c.length)) {
			let n = t.date.isBefore(c[0].startDate) ? 0 : e.scrollWidth, r = ti(t.date, c, h.current) ?? n;
			e.scrollLeft = Math.max(0, r - t.viewportX), _.current();
			return;
		}
		let n = S.current;
		n !== null && (S.current = null, e && (e.scrollLeft = n, _.current()));
	}, [
		c,
		s,
		h,
		_
	]), i((e, t) => {
		if (e === h.current) {
			y.getState().selectedScale !== e && (C.current = null, y.getState().setSelectedScale(e));
			let n = s.current, r = ti(t.date, g.current, e);
			n && r !== null && (n.scrollLeft = Math.max(0, r - t.viewportX));
		} else C.current = t, y.getState().setSelectedScale(e);
	}, [
		y,
		s,
		h,
		g
	]);
}
// src/features/timeline/hooks/useGanttWheelZoom.ts
function id({ enabled: e, scrollRef: t, selectedScale: n, bottomRowCells: r, viewportInsetPx: i, zoomTo: a }) {
	let s = $({
		selectedScale: n,
		bottomRowCells: r,
		viewportInsetPx: i
	});
	o(() => {
		if (!e) return;
		let n = t.current;
		if (!n) return;
		let r = cn, i = (e) => {
			if (!e.ctrlKey && !e.metaKey) return;
			e.preventDefault();
			let { state: t, step: i } = function(e, t, n) {
				let r = n - e.lastEventAt >= sn;
				if (!r && e.locked) return {
					state: {
						delta: 0,
						lastEventAt: n,
						locked: !0
					},
					step: 0
				};
				let i = (r ? 0 : e.delta) + t;
				return Math.abs(i) < on ? {
					state: {
						delta: i,
						lastEventAt: n,
						locked: !1
					},
					step: 0
				} : {
					state: {
						delta: 0,
						lastEventAt: n,
						locked: !0
					},
					step: Math.sign(i)
				};
			}(r, e.deltaY, e.timeStamp);
			if (r = t, !i) return;
			let { selectedScale: o, bottomRowCells: c, viewportInsetPx: l } = s.current, u = function(e, t) {
				return nn[nn.indexOf(e) + t] ?? e;
			}(o, i);
			if (u === o) return;
			let d = n.getBoundingClientRect(), f = Math.min(Math.max(e.clientX - d.left, l), n.clientWidth) - l, p = ni(n.scrollLeft + f, c, o);
			p && a(u, {
				date: p,
				viewportX: f
			});
		};
		return n.addEventListener("wheel", i, { passive: !1 }), () => n.removeEventListener("wheel", i);
	}, [
		e,
		a,
		t,
		s
	]);
}
// src/shared/hooks/useResolvedTheme.ts
var ad = "(prefers-color-scheme: dark)", od = () => window.matchMedia?.(ad).matches ? "dark" : "light", sd = () => {
	let e = getComputedStyle(document.documentElement).colorScheme, t = e.includes("light"), n = e.includes("dark");
	return t && n ? od() : n ? "dark" : "light";
}, cd = (e) => {
	let t = window.matchMedia?.(ad);
	t?.addEventListener("change", e);
	let n = new MutationObserver(e);
	return n.observe(document.documentElement, { attributes: !0 }), () => {
		t?.removeEventListener("change", e), n.disconnect();
	};
}, ld = () => "light";
// src/shared/store.ts
function ud(e) {
	try {
		return JSON.stringify(e);
	} catch {
		return Symbol();
	}
}
function dd(e = "month", t = []) {
	return ui()((n, r) => ({
		rawTasks: t,
		transformedTasks: [],
		rowTasks: [],
		bottomRowCells: [],
		selectedScale: Object.prototype.hasOwnProperty.call(R, e) ? e : "month",
		barDrag: null,
		dragOffsets: {},
		linkDraft: null,
		reorderDraft: null,
		selectedDependency: null,
		selectedTaskId: null,
		hoveredTaskId: null,
		setSelectedScale: (e) => {
			r().selectedScale !== e && n({
				selectedScale: e,
				selectedDependency: null
			});
		},
		syncTasksFromProps: (e) => n((t) => ud(t.rawTasks) === ud(e) ? t : { rawTasks: e }),
		setDragOffsets: (e) => n((t) => ({ dragOffsets: {
			...t.dragOffsets,
			...e
		} })),
		clearDragOffsets: (e) => n((t) => {
			let n = { ...t.dragOffsets }, r = !1;
			for (let t of e) t in n && (delete n[t], r = !0);
			return r ? { dragOffsets: n } : t;
		}),
		clearAllDragOffsets: () => n((e) => {
			let t = Object.keys(e.dragOffsets);
			if (!t.length) return e;
			let n = e.barDrag?.task, r = n ? n.isSummary ? J(e.rawTasks, n.id) : [n.id] : [], i = {};
			for (let t of r) e.dragOffsets[t] && (i[t] = e.dragOffsets[t]);
			return Object.keys(i).length === t.length ? e : { dragOffsets: i };
		})
	}));
}
// src/core/calendar.ts
var ef = 864e5, tf = 366, nf = 18263, rf = [
	1,
	2,
	3,
	4,
	5
], af = (e, t) => e + t * ef, of = (e) => Math.floor(e / ef) * ef;
function sf(e) {
	let t = e ? (t) => !e(t) : () => !0, n = (e) => t(new Date(e));
	return {
		skipsNonWorkingDays: e !== null,
		isWorkingDay: t,
		addDays: (t, r) => {
			let i = t.getTime();
			if (!r || !e) return new Date(af(i, r));
			let a = r > 0 ? 1 : -1, o = Math.abs(r), s = i, c = o + tf * o;
			for (; o > 0;) if (s = af(s, a), n(s) && o--, c-- <= 0) return new Date(af(i, r));
			return new Date(s);
		},
		daysBetween: (t, r) => {
			let i = of(t.getTime()), a = of(r.getTime()), o = (a - i) / ef;
			if (!e || o === 0 || Math.abs(o) > nf) return o;
			let s = o > 0 ? 1 : -1, c = s > 0 ? i : a, l = s > 0 ? a : i, u = 0;
			for (; c < l;) c = af(c, 1), n(c) && u++;
			return u === 0 ? 0 : u * s;
		},
		snapForward(r) {
			if (!e || t(r)) return r;
			let i = r.getTime();
			for (let e = 0; e < tf; e++) if (i = af(i, 1), n(i)) return new Date(i);
			return r;
		}
	};
}
var cf = sf(null);
function lf(e = {}) {
	let t = new Set(e.workingWeekdays ?? rf), n = new Set(e.holidays ?? []);
	return sf((e) => !t.has(e.getUTCDay()) || n.has(e.toISOString().slice(0, 10)));
}
// src/shared/utils/holidays.ts
var uf = "YYYY-MM-DD", df = {
	byDate: /* @__PURE__ */ new Map(),
	dates: []
}, 
// src/Gantt.tsx
ep = 600, tp = "100%", np = [], rp = /* @__PURE__ */ t(function(e, t) {
	let [n] = p(() => dd(e.defaultScale, e.tasks));
	return /* @__PURE__ */ g(ta.Provider, {
		value: n,
		children: /* @__PURE__ */ g(ip, {
			...e,
			forwardedRef: t
		})
	});
});
function ip(e) {
	let { tasks: t = np, onTasksChange: n, showProgressLabel: r, editProgressOnBar: a, height: s = ep, width: l = tp, rowHeight: h, barHeight: v, theme: y, className: b, style: x, showNonWorkingDays: S = !0, workingWeekdays: C, holidays: w, initialScrollTo: T, visibleStart: E, visibleEnd: D, locale: O, formats: k, firstDayOfWeek: A, showTaskList: M = !1, showRowNumbers: N = !1, hierarchy: L = !1, collapsedIds: ne, defaultCollapsedIds: re, onCollapsedChange: z, workingCalendar: ie = !1, allowReorder: se, onTaskMove: B, onDependencyCreate: ce, onDependencyDelete: le, onTaskCreate: ue, onTaskClick: de, onTaskDoubleClick: et, onTaskSelect: tt, selectable: nt, secondaryBars: rt, onSecondaryBarChange: it, renderDetail: at, showDetail: ot, detailTaskId: st, onDetailChange: ct, showTooltip: lt, zoomOnWheel: ut = !1, infiniteScroll: dt = !1, onRangeChange: tn, onScaleChange: nn, autoScrollOnDrag: rn = !0, forwardedRef: an } = e, on = X(), sn = Z((e) => e.rawTasks), cn = Z((e) => e.transformedTasks), V = Z((e) => e.bottomRowCells), H = Z((e) => e.selectedScale), ln = d(() => ({
		locale: O,
		formats: k,
		firstDayOfWeek: A
	}), [
		O,
		k,
		A
	]), un = d(() => en(H, ln), [H, ln]), U = f(null), W = d(() => function(e, t) {
		let n = I(e, P), r = Math.round(n * ee / P), i = Math.max(1, Math.min(I(t, r), n - F));
		return {
			rowHeight: n,
			barHeight: i,
			summaryBarHeight: Math.max(1, Math.round(i * te))
		};
	}(h, v), [h, v]), [dn, er] = p(220), G = M ? dn : 0, tr = tl({
		collapsedIds: ne,
		defaultCollapsedIds: re,
		onCollapsedChange: z
	}), { rows: K, tasks: q } = ol({
		tasks: cn,
		hierarchy: L,
		collapsedIds: tr.collapsedIds
	});
	u(() => {
		on.setState({ rowTasks: q });
	}, [q, on]);
	let J = td({
		rowCount: K.length,
		bottomRowCells: V,
		scrollRef: U,
		geometry: W
	}), nr = nd({
		enabled: dt,
		scrollRef: U,
		selectedScale: H,
		bottomRowCells: V,
		totalWidth: J.totalWidth,
		viewportInsetPx: G,
		pinnedStart: !!E,
		pinnedEnd: !!D
	}), rr = au({
		hierarchy: L,
		interaction: e,
		onTasksChange: n,
		onTaskMove: B,
		onExpand: tr.expand
	}), ir = d(() => se === !0 || sn.some((e) => e.allowReorder === !0), [se, sn]), ar = d(() => function(e) {
		if (!e?.length) return df;
		let t = /* @__PURE__ */ new Map();
		for (let [n, r] of e.entries()) {
			let e = typeof r == "string" ? { date: r } : r, i = j(e.date);
			if (!i.isValid()) continue;
			let a = e.endDate ? j(e.endDate) : i, o = a.isValid() && !a.isBefore(i, "day") ? Math.min(a.diff(i, "day"), 365) : 0, s = {
				key: `holiday-${n}`,
				label: e.label,
				color: e.color
			};
			for (let e = 0; e <= o; e++) {
				let n = i.add(e, "day").format(uf);
				t.has(n) || t.set(n, s);
			}
		}
		return {
			byDate: t,
			dates: [...t.keys()]
		};
	}(w), [w]), or = d(() => lf({
		workingWeekdays: C,
		holidays: ar.dates
	}), [C, ar]), sr = i((e) => or.isWorkingDay(e.toDate()) ? null : ar.byDate.get(e.format("YYYY-MM-DD")) ?? { key: "off" }, [or, ar]), cr = ie ? or : cf, lr = ot ?? at !== void 0, ur = sl({
		selectable: nt ?? (lr ? !0 : void 0),
		onTaskSelect: tt
	}), Y = ru({
		enabled: lr,
		tasks: cn,
		detailTaskId: st,
		onDetailChange: ct
	}), dr = (e, t) => {
		de?.(e, t), ur(e), Y.open(e.id);
	}, ei = function(e) {
		let [t, n] = p(e), [r, i] = p(!1);
		e !== null && e !== t && n(e);
		let a = e !== null;
		return o(() => {
			let e = requestAnimationFrame(() => {
				a ? e = requestAnimationFrame(() => i(!0)) : i(!1);
			});
			return () => cancelAnimationFrame(e);
		}, [a]), o(() => {
			if (a || t === null) return;
			let e = setTimeout(() => n(null), iu);
			return () => clearTimeout(e);
		}, [a, t]), {
			task: t,
			open: r
		};
	}(Y.task), ni = ue !== void 0 && oe(e), ai = f(void 0), oi = (e) => {
		ai.current = e.startDate, ue?.(e);
	}, { onDrawPointerDown: si, consumeDrawClick: li, ghost: ui } = il({
		enabled: ni,
		rowCount: K.length,
		onTaskCreate: oi,
		geometry: W
	}), di = () => {
		let e = U.current;
		if (!ni || !e) return;
		let t = e.scrollLeft + (e.clientWidth - G) / 2, n = function(e, t, n, r) {
			let i = ti(e, t, n) ?? r, a = ii(i, i, t, n);
			return a ? rl(a) : null;
		}(j(), V, H, t);
		n && oi(n);
	}, ea = function(e) {
		let t = m(cd, e === "system" ? od : sd, ld);
		return e === "light" || e === "dark" ? e : t;
	}(y), ta = f(null);
	o(() => {
		let e = ud(t);
		e !== ta.current && (ta.current = e, on.getState().syncTasksFromProps(t));
	}, [t, on]);
	let na = rd({
		rawTasks: sn,
		secondaryBars: rt,
		selectedScale: H,
		visibleRange: d(() => E || D ? {
			start: E ? j(E) : void 0,
			end: D ? j(D) : void 0
		} : void 0, [E, D]),
		hierarchy: L,
		extension: nr,
		scrollRef: U,
		bottomRowCells: V,
		syncWindow: J.syncWindow,
		initialScrollTo: T,
		viewportInsetPx: G,
		createdStartRef: ai
	});
	id({
		enabled: ut,
		scrollRef: U,
		selectedScale: H,
		bottomRowCells: V,
		viewportInsetPx: G,
		zoomTo: na
	}), (
	// src/features/timeline/hooks/useGanttRangeReport.ts
	function(e, t, n) {
		let r = $(t), i = $(n), a = f("");
		o(() => {
			let t = i.current;
			if (!t) return;
			let n = ri(e, r.current);
			if (!n) return;
			let o = `${n.start.valueOf()}:${n.end.valueOf()}`;
			o !== a.current && (a.current = o, t({
				start: n.start.toDate(),
				end: n.end.toDate()
			}));
		}, [
			e,
			r,
			i
		]);
	})(V, H, tn), (
	// src/features/timeline/hooks/useGanttScaleReport.ts
	function(e, t) {
		let n = $(t), r = f(e);
		o(() => {
			e !== r.current && (r.current = e, n.current?.(e));
		}, [e, n]);
	})(H, nn);
	let ra = d(() => ti(j(), V, H), [V, H]), ia = d(() => S ? function(e, t, n) {
		let { tickUnit: r, unitPerTick: i } = R[t];
		if (r !== "day" && r !== "hour") return [];
		let a = r === "day" ? i : 1, o = [], s = 0, c = null;
		for (let t of e) {
			let e = t.widthPx / a;
			for (let r = 0; r < a; r++) {
				let i = n(t.startDate.add(r, "day"));
				i && (i.key === c ? o[o.length - 1].width += e : o.push({
					left: s + r * e,
					width: e,
					label: i.label,
					color: i.color
				})), c = i?.key ?? null;
			}
			s += t.widthPx;
		}
		return o;
	}(V, H, sr) : [], [
		S,
		sr,
		V,
		H
	]), Q = $({
		...ls({
			scrollRef: U,
			bottomRowCells: V,
			transformedTasks: q,
			hierarchy: L,
			selectedScale: H,
			viewportInsetPx: G,
			growsLeft: dt && !E,
			zoomTo: na,
			geometry: W
		}),
		openDetail: Y.open,
		closeDetail: Y.close,
		addTask: di
	}), [aa] = p(() => ({
		scrollToDate: (...e) => Q.current.scrollToDate(...e),
		scrollToToday: (...e) => Q.current.scrollToToday(...e),
		scrollToTask: (...e) => Q.current.scrollToTask(...e),
		setScale: (...e) => Q.current.setScale(...e),
		zoomToFit: () => Q.current.zoomToFit(),
		getScrollElement: () => Q.current.getScrollElement(),
		openDetail: (...e) => Q.current.openDetail(...e),
		closeDetail: () => Q.current.closeDetail(),
		addTask: () => Q.current.addTask()
	}));
	c(an, () => aa, [aa]);
	let oa = (e) => {
		let t = q.find((e) => e.id === ei.task?.id), n = U.current;
		if (!t || !n) return;
		let r = t.order * W.rowHeight - n.scrollTop, i = r + 73 - n.clientHeight;
		if (getComputedStyle(e.parentElement).flexDirection === "column") {
			i > 0 && i < e.offsetHeight + W.rowHeight && (n.scrollTop += i);
			return;
		}
		if (r <= 0 || i >= W.rowHeight) return;
		let a = t.barLeft - n.scrollLeft - (n.clientWidth - G);
		a >= 0 && a < e.offsetWidth && (n.scrollLeft = t.barLeft - 48);
	}, sa = (e, t) => {
		let n = U.current, r = e.barLeft + ae(e) <= n.scrollLeft || e.barLeft >= n.scrollLeft + n.clientWidth - G;
		e.barWidth && r && (n.scrollLeft = e.barLeft - 48), dr(e, t);
	}, ca = (e) => {
		li() || e.target !== e.currentTarget || (ur(null), Y.close());
	}, la = {
		...x,
		height: x?.height ?? s,
		width: x?.width ?? l,
		"--gantt-pane-inset": `${G}px`,
		"--gantt-row-height": `${W.rowHeight}px`
	};
	return /* @__PURE__ */ g("section", {
		className: b ? `gantt-container ${b}` : "gantt-container",
		"data-theme": ea,
		style: la,
		children: /* @__PURE__ */ _("div", {
			className: "gantt-layout",
			children: [/* @__PURE__ */ _("div", {
				className: "gantt-main",
				children: [
					/* @__PURE__ */ g("div", {
						ref: U,
						className: "gantt-scroll-container",
						children: /* @__PURE__ */ _("div", {
							className: "gantt-body",
							children: [M && /* @__PURE__ */ g(as, {
								rows: K,
								virtualItems: J.virtualRows,
								rowHeight: W.rowHeight,
								totalHeight: J.totalHeight,
								width: dn,
								showRowNumbers: N,
								hierarchy: L,
								collapsedIds: tr.collapsedIds,
								onToggleCollapse: tr.toggle,
								onRowClick: de || (nt ?? tt) || lr ? sa : void 0,
								onRowDoubleClick: et,
								reorderEnabled: ir,
								interaction: e,
								move: rr
							}), /* @__PURE__ */ _("div", {
								className: "gantt-timeline",
								style: { width: `${J.totalWidth}px` },
								children: [/* @__PURE__ */ _("div", {
									className: "gantt-header-wrapper",
									children: [
										/* @__PURE__ */ g(ci, {
											bottomRowCells: V,
											selectedScale: H,
											virtual: J,
											formatters: un,
											localeOptions: ln
										}),
										/* @__PURE__ */ g(uc, { ranges: ia }),
										/* @__PURE__ */ g(so, { formatters: un }),
										ra !== null && /* @__PURE__ */ g("div", {
											className: "gantt-today-dot",
											style: { left: `${ra}px` }
										})
									]
								}), /* @__PURE__ */ _("div", {
									className: `gantt-content${ni ? " drawable" : ""}`,
									style: { height: `${J.totalHeight + (ni ? W.rowHeight : 0)}px` },
									onPointerDown: si,
									onClick: ca,
									children: [
										/* @__PURE__ */ g(dc, { ranges: ia }),
										/* @__PURE__ */ g(el, {
											rows: K,
											virtualItems: J.virtualRows
										}),
										J.virtualCells.map((e) => /* @__PURE__ */ g("div", {
											className: "gantt-tick-line",
											style: { left: `${e.start}px` }
										}, e.index)),
										ra !== null && /* @__PURE__ */ g("div", {
											className: "gantt-today-marker",
											style: { left: `${ra}px` }
										}),
										ui && /* @__PURE__ */ g("div", {
											className: "gantt-draw-ghost",
											style: {
												left: `${ui.leftPx}px`,
												width: `${ui.widthPx}px`,
												height: `${W.barHeight}px`,
												marginTop: `${(W.rowHeight - W.barHeight) / 2}px`,
												transform: `translateY(${ui.topPx}px)`
											}
										}),
										/* @__PURE__ */ g(ao, {
											transformedTasks: q,
											virtual: J,
											interaction: e,
											onTasksChange: n,
											onDependencyDelete: le,
											geometry: W
										}),
										/* @__PURE__ */ g(lc, {
											rows: K,
											virtualItems: J.virtualRows,
											isBarVisible: J.isBarVisible,
											options: {
												onTasksChange: n,
												showProgressLabel: r,
												editProgressOnBar: a,
												onTaskActivate: dr,
												onTaskDoubleClick: et,
												showTooltip: lt,
												tooltip: un.tooltip
											},
											interaction: e,
											calendar: cr,
											autoScrollOnDrag: rn,
											onDependencyCreate: ce,
											geometry: W
										}),
										rt && /* @__PURE__ */ g(ss, {
											rows: K,
											virtualItems: J.virtualRows,
											isBarVisible: J.isBarVisible,
											geometry: W,
											secondaryBars: rt,
											onSecondaryBarChange: it
										})
									]
								})]
							})]
						})
					}),
					M && /* @__PURE__ */ g(uo, {
						width: dn,
						onWidthChange: er
					}),
					M && ni && /* @__PURE__ */ g(es, {
						width: dn,
						onAdd: di
					})
				]
			}), ei.task && /* @__PURE__ */ g(tu, {
				task: ei.task,
				tasks: cn,
				scale: H,
				tooltip: un.tooltip,
				interaction: e,
				onClose: Y.close,
				onTasksChange: n,
				render: at,
				open: ei.open,
				onOpened: oa
			})]
		})
	});
}
export { cf as CALENDAR_DAYS, rp as ReactGanttChart, q as buildTaskTree, J as collectSubtreeIds, lf as createWorkingCalendar, lr as moveTask, nr as rollUpTasks, ar as sortTasksBySequence, cr as validateMove };
