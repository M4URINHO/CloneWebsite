var St = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Jt(N) {
  return N && N.__esModule && Object.prototype.hasOwnProperty.call(N, "default") ? N.default : N;
}
function Ct(N) {
  throw new Error('Could not dynamically require "' + N + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var Ot = { exports: {} };
/*!

JSZip v3.10.2 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/
var Lt;
function qt() {
  return Lt || (Lt = 1, (function(N, H) {
    (function(c) {
      N.exports = c();
    })(function() {
      return (function c(S, p, o) {
        function a(g, x) {
          if (!p[g]) {
            if (!S[g]) {
              var _ = typeof Ct == "function" && Ct;
              if (!x && _) return _(g, !0);
              if (r) return r(g, !0);
              var b = new Error("Cannot find module '" + g + "'");
              throw b.code = "MODULE_NOT_FOUND", b;
            }
            var s = p[g] = { exports: {} };
            S[g][0].call(s.exports, function(h) {
              var n = S[g][1][h];
              return a(n || h);
            }, s, s.exports, c, S, p, o);
          }
          return p[g].exports;
        }
        for (var r = typeof Ct == "function" && Ct, l = 0; l < o.length; l++) a(o[l]);
        return a;
      })({ 1: [function(c, S, p) {
        var o = c("./utils"), a = c("./support"), r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        p.encode = function(l) {
          for (var g, x, _, b, s, h, n, u = [], i = 0, f = l.length, v = f, w = o.getTypeOf(l) !== "string"; i < l.length; ) v = f - i, _ = w ? (g = l[i++], x = i < f ? l[i++] : 0, i < f ? l[i++] : 0) : (g = l.charCodeAt(i++), x = i < f ? l.charCodeAt(i++) : 0, i < f ? l.charCodeAt(i++) : 0), b = g >> 2, s = (3 & g) << 4 | x >> 4, h = 1 < v ? (15 & x) << 2 | _ >> 6 : 64, n = 2 < v ? 63 & _ : 64, u.push(r.charAt(b) + r.charAt(s) + r.charAt(h) + r.charAt(n));
          return u.join("");
        }, p.decode = function(l) {
          var g, x, _, b, s, h, n = 0, u = 0, i = "data:";
          if (l.substr(0, i.length) === i) throw new Error("Invalid base64 input, it looks like a data url.");
          var f, v = 3 * (l = l.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
          if (l.charAt(l.length - 1) === r.charAt(64) && v--, l.charAt(l.length - 2) === r.charAt(64) && v--, v % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
          for (f = a.uint8array ? new Uint8Array(0 | v) : new Array(0 | v); n < l.length; ) g = r.indexOf(l.charAt(n++)) << 2 | (b = r.indexOf(l.charAt(n++))) >> 4, x = (15 & b) << 4 | (s = r.indexOf(l.charAt(n++))) >> 2, _ = (3 & s) << 6 | (h = r.indexOf(l.charAt(n++))), f[u++] = g, s !== 64 && (f[u++] = x), h !== 64 && (f[u++] = _);
          return f;
        };
      }, { "./support": 30, "./utils": 32 }], 2: [function(c, S, p) {
        var o = c("./external"), a = c("./stream/DataWorker"), r = c("./stream/Crc32Probe"), l = c("./stream/DataLengthProbe");
        function g(x, _, b, s, h) {
          this.compressedSize = x, this.uncompressedSize = _, this.crc32 = b, this.compression = s, this.compressedContent = h;
        }
        g.prototype = { getContentWorker: function() {
          var x = new a(o.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new l("data_length")), _ = this;
          return x.on("end", function() {
            if (this.streamInfo.data_length !== _.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
          }), x;
        }, getCompressedWorker: function() {
          return new a(o.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
        } }, g.createWorkerFrom = function(x, _, b) {
          return x.pipe(new r()).pipe(new l("uncompressedSize")).pipe(_.compressWorker(b)).pipe(new l("compressedSize")).withStreamInfo("compression", _);
        }, S.exports = g;
      }, { "./external": 6, "./stream/Crc32Probe": 25, "./stream/DataLengthProbe": 26, "./stream/DataWorker": 27 }], 3: [function(c, S, p) {
        var o = c("./stream/GenericWorker");
        p.STORE = { magic: "\0\0", compressWorker: function() {
          return new o("STORE compression");
        }, uncompressWorker: function() {
          return new o("STORE decompression");
        } }, p.DEFLATE = c("./flate");
      }, { "./flate": 7, "./stream/GenericWorker": 28 }], 4: [function(c, S, p) {
        var o = c("./utils"), a = (function() {
          for (var r, l = [], g = 0; g < 256; g++) {
            r = g;
            for (var x = 0; x < 8; x++) r = 1 & r ? 3988292384 ^ r >>> 1 : r >>> 1;
            l[g] = r;
          }
          return l;
        })();
        S.exports = function(r, l) {
          return r !== void 0 && r.length ? o.getTypeOf(r) !== "string" ? (function(g, x, _, b) {
            var s = a, h = b + _;
            g ^= -1;
            for (var n = b; n < h; n++) g = g >>> 8 ^ s[255 & (g ^ x[n])];
            return -1 ^ g;
          })(0 | l, r, r.length, 0) : (function(g, x, _, b) {
            var s = a, h = b + _;
            g ^= -1;
            for (var n = b; n < h; n++) g = g >>> 8 ^ s[255 & (g ^ x.charCodeAt(n))];
            return -1 ^ g;
          })(0 | l, r, r.length, 0) : 0;
        };
      }, { "./utils": 32 }], 5: [function(c, S, p) {
        p.base64 = !1, p.binary = !1, p.dir = !1, p.createFolders = !0, p.date = null, p.compression = null, p.compressionOptions = null, p.comment = null, p.unixPermissions = null, p.dosPermissions = null;
      }, {}], 6: [function(c, S, p) {
        var o = null;
        o = typeof Promise < "u" ? Promise : c("lie"), S.exports = { Promise: o };
      }, { lie: 37 }], 7: [function(c, S, p) {
        var o = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Uint32Array < "u", a = c("pako"), r = c("./utils"), l = c("./stream/GenericWorker"), g = o ? "uint8array" : "array";
        function x(_, b) {
          l.call(this, "FlateWorker/" + _), this._pako = null, this._pakoAction = _, this._pakoOptions = b, this.meta = {};
        }
        p.magic = "\b\0", r.inherits(x, l), x.prototype.processChunk = function(_) {
          this.meta = _.meta, this._pako === null && this._createPako(), this._pako.push(r.transformTo(g, _.data), !1);
        }, x.prototype.flush = function() {
          l.prototype.flush.call(this), this._pako === null && this._createPako(), this._pako.push([], !0);
        }, x.prototype.cleanUp = function() {
          l.prototype.cleanUp.call(this), this._pako = null;
        }, x.prototype._createPako = function() {
          this._pako = new a[this._pakoAction]({ raw: !0, level: this._pakoOptions.level || -1 });
          var _ = this;
          this._pako.onData = function(b) {
            _.push({ data: b, meta: _.meta });
          };
        }, p.compressWorker = function(_) {
          return new x("Deflate", _);
        }, p.uncompressWorker = function() {
          return new x("Inflate", {});
        };
      }, { "./stream/GenericWorker": 28, "./utils": 32, pako: 38 }], 8: [function(c, S, p) {
        function o(s, h) {
          var n, u = "";
          for (n = 0; n < h; n++) u += String.fromCharCode(255 & s), s >>>= 8;
          return u;
        }
        function a(s, h, n, u, i, f) {
          var v, w, k = s.file, B = s.compression, z = f !== g.utf8encode, P = r.transformTo("string", f(k.name)), I = r.transformTo("string", g.utf8encode(k.name)), M = k.comment, Y = r.transformTo("string", f(M)), y = r.transformTo("string", g.utf8encode(M)), R = I.length !== k.name.length, e = y.length !== M.length, U = "", V = "", j = "", tt = k.dir, W = k.date, Q = { crc32: 0, compressedSize: 0, uncompressedSize: 0 };
          h && !n || (Q.crc32 = s.crc32, Q.compressedSize = s.compressedSize, Q.uncompressedSize = s.uncompressedSize);
          var T = 0;
          h && (T |= 8), z || !R && !e || (T |= 2048);
          var A = 0, X = 0;
          tt && (A |= 16), i === "UNIX" ? (X = 798, A |= (function(G, at) {
            var ct = G;
            return G || (ct = at ? 16893 : 33204), (65535 & ct) << 16;
          })(k.unixPermissions, tt)) : (X = 20, A |= (function(G) {
            return 63 & (G || 0);
          })(k.dosPermissions)), v = W.getUTCHours(), v <<= 6, v |= W.getUTCMinutes(), v <<= 5, v |= W.getUTCSeconds() / 2, w = W.getUTCFullYear() - 1980, w <<= 4, w |= W.getUTCMonth() + 1, w <<= 5, w |= W.getUTCDate(), R && (V = o(1, 1) + o(x(P), 4) + I, U += "up" + o(V.length, 2) + V), e && (j = o(1, 1) + o(x(Y), 4) + y, U += "uc" + o(j.length, 2) + j);
          var K = "";
          return K += `
\0`, K += o(T, 2), K += B.magic, K += o(v, 2), K += o(w, 2), K += o(Q.crc32, 4), K += o(Q.compressedSize, 4), K += o(Q.uncompressedSize, 4), K += o(P.length, 2), K += o(U.length, 2), { fileRecord: _.LOCAL_FILE_HEADER + K + P + U, dirRecord: _.CENTRAL_FILE_HEADER + o(X, 2) + K + o(Y.length, 2) + "\0\0\0\0" + o(A, 4) + o(u, 4) + P + U + Y };
        }
        var r = c("../utils"), l = c("../stream/GenericWorker"), g = c("../utf8"), x = c("../crc32"), _ = c("../signature");
        function b(s, h, n, u) {
          l.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = h, this.zipPlatform = n, this.encodeFileName = u, this.streamFiles = s, this.accumulate = !1, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
        }
        r.inherits(b, l), b.prototype.push = function(s) {
          var h = s.meta.percent || 0, n = this.entriesCount, u = this._sources.length;
          this.accumulate ? this.contentBuffer.push(s) : (this.bytesWritten += s.data.length, l.prototype.push.call(this, { data: s.data, meta: { currentFile: this.currentFile, percent: n ? (h + 100 * (n - u - 1)) / n : 100 } }));
        }, b.prototype.openedSource = function(s) {
          this.currentSourceOffset = this.bytesWritten, this.currentFile = s.file.name;
          var h = this.streamFiles && !s.file.dir;
          if (h) {
            var n = a(s, h, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
            this.push({ data: n.fileRecord, meta: { percent: 0 } });
          } else this.accumulate = !0;
        }, b.prototype.closedSource = function(s) {
          this.accumulate = !1;
          var h = this.streamFiles && !s.file.dir, n = a(s, h, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
          if (this.dirRecords.push(n.dirRecord), h) this.push({ data: (function(u) {
            return _.DATA_DESCRIPTOR + o(u.crc32, 4) + o(u.compressedSize, 4) + o(u.uncompressedSize, 4);
          })(s), meta: { percent: 100 } });
          else for (this.push({ data: n.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
          this.currentFile = null;
        }, b.prototype.flush = function() {
          for (var s = this.bytesWritten, h = 0; h < this.dirRecords.length; h++) this.push({ data: this.dirRecords[h], meta: { percent: 100 } });
          var n = this.bytesWritten - s, u = (function(i, f, v, w, k) {
            var B = r.transformTo("string", k(w));
            return _.CENTRAL_DIRECTORY_END + "\0\0\0\0" + o(i, 2) + o(i, 2) + o(f, 4) + o(v, 4) + o(B.length, 2) + B;
          })(this.dirRecords.length, n, s, this.zipComment, this.encodeFileName);
          this.push({ data: u, meta: { percent: 100 } });
        }, b.prototype.prepareNextSource = function() {
          this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
        }, b.prototype.registerPrevious = function(s) {
          this._sources.push(s);
          var h = this;
          return s.on("data", function(n) {
            h.processChunk(n);
          }), s.on("end", function() {
            h.closedSource(h.previous.streamInfo), h._sources.length ? h.prepareNextSource() : h.end();
          }), s.on("error", function(n) {
            h.error(n);
          }), this;
        }, b.prototype.resume = function() {
          return !!l.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), !0) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), !0));
        }, b.prototype.error = function(s) {
          var h = this._sources;
          if (!l.prototype.error.call(this, s)) return !1;
          for (var n = 0; n < h.length; n++) try {
            h[n].error(s);
          } catch {
          }
          return !0;
        }, b.prototype.lock = function() {
          l.prototype.lock.call(this);
          for (var s = this._sources, h = 0; h < s.length; h++) s[h].lock();
        }, S.exports = b;
      }, { "../crc32": 4, "../signature": 23, "../stream/GenericWorker": 28, "../utf8": 31, "../utils": 32 }], 9: [function(c, S, p) {
        var o = c("../compressions"), a = c("./ZipFileWorker");
        p.generateWorker = function(r, l, g) {
          var x = new a(l.streamFiles, g, l.platform, l.encodeFileName), _ = 0;
          try {
            r.forEach(function(b, s) {
              _++;
              var h = (function(f, v) {
                var w = f || v, k = o[w];
                if (!k) throw new Error(w + " is not a valid compression method !");
                return k;
              })(s.options.compression, l.compression), n = s.options.compressionOptions || l.compressionOptions || {}, u = s.dir, i = s.date;
              s._compressWorker(h, n).withStreamInfo("file", { name: b, dir: u, date: i, comment: s.comment || "", unixPermissions: s.unixPermissions, dosPermissions: s.dosPermissions }).pipe(x);
            }), x.entriesCount = _;
          } catch (b) {
            x.error(b);
          }
          return x;
        };
      }, { "../compressions": 3, "./ZipFileWorker": 8 }], 10: [function(c, S, p) {
        function o() {
          if (!(this instanceof o)) return new o();
          if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
          this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
            var a = new o();
            for (var r in this) typeof this[r] != "function" && (a[r] = this[r]);
            return a;
          };
        }
        (o.prototype = c("./object")).loadAsync = c("./load"), o.support = c("./support"), o.defaults = c("./defaults"), o.version = "3.10.2", o.loadAsync = function(a, r) {
          return new o().loadAsync(a, r);
        }, o.external = c("./external"), S.exports = o;
      }, { "./defaults": 5, "./external": 6, "./load": 11, "./object": 15, "./support": 30 }], 11: [function(c, S, p) {
        var o = c("./utils"), a = c("./external"), r = c("./utf8"), l = c("./zipEntries"), g = c("./stream/Crc32Probe"), x = c("./nodejsUtils");
        function _(b) {
          return new a.Promise(function(s, h) {
            var n = b.decompressed.getContentWorker().pipe(new g());
            n.on("error", function(u) {
              h(u);
            }).on("end", function() {
              n.streamInfo.crc32 !== b.decompressed.crc32 ? h(new Error("Corrupted zip : CRC32 mismatch")) : s();
            }).resume();
          });
        }
        S.exports = function(b, s) {
          var h = this;
          return s = o.extend(s || {}, { base64: !1, checkCRC32: !1, optimizedBinaryString: !1, createFolders: !1, decodeFileName: r.utf8decode }), x.isNode && x.isStream(b) ? a.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")) : o.prepareContent("the loaded zip file", b, !0, s.optimizedBinaryString, s.base64).then(function(n) {
            var u = new l(s);
            return u.load(n), u;
          }).then(function(n) {
            var u = [a.Promise.resolve(n)], i = n.files;
            if (s.checkCRC32) for (var f = 0; f < i.length; f++) u.push(_(i[f]));
            return a.Promise.all(u);
          }).then(function(n) {
            for (var u = n.shift(), i = u.files, f = 0; f < i.length; f++) {
              var v = i[f], w = v.fileNameStr, k = o.resolve(v.fileNameStr);
              h.file(k, v.decompressed, { binary: !0, optimizedBinaryString: !0, date: v.date, dir: v.dir, comment: v.fileCommentStr.length ? v.fileCommentStr : null, unixPermissions: v.unixPermissions, dosPermissions: v.dosPermissions, createFolders: s.createFolders }), v.dir || (h.file(k).unsafeOriginalName = w);
            }
            return u.zipComment.length && (h.comment = u.zipComment), h;
          });
        };
      }, { "./external": 6, "./nodejsUtils": 14, "./stream/Crc32Probe": 25, "./utf8": 31, "./utils": 32, "./zipEntries": 33 }], 12: [function(c, S, p) {
        var o = c("../utils"), a = c("../stream/GenericWorker");
        function r(l, g) {
          a.call(this, "Nodejs stream input adapter for " + l), this._upstreamEnded = !1, this._bindStream(g);
        }
        o.inherits(r, a), r.prototype._bindStream = function(l) {
          var g = this;
          (this._stream = l).pause(), l.on("data", function(x) {
            g.push({ data: x, meta: { percent: 0 } });
          }).on("error", function(x) {
            g.isPaused ? this.generatedError = x : g.error(x);
          }).on("end", function() {
            g.isPaused ? g._upstreamEnded = !0 : g.end();
          });
        }, r.prototype.pause = function() {
          return !!a.prototype.pause.call(this) && (this._stream.pause(), !0);
        }, r.prototype.resume = function() {
          return !!a.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0);
        }, S.exports = r;
      }, { "../stream/GenericWorker": 28, "../utils": 32 }], 13: [function(c, S, p) {
        var o = c("readable-stream").Readable;
        function a(r, l, g) {
          o.call(this, l), this._helper = r;
          var x = this;
          r.on("data", function(_, b) {
            x.push(_) || x._helper.pause(), g && g(b);
          }).on("error", function(_) {
            x.emit("error", _);
          }).on("end", function() {
            x.push(null);
          });
        }
        c("../utils").inherits(a, o), a.prototype._read = function() {
          this._helper.resume();
        }, S.exports = a;
      }, { "../utils": 32, "readable-stream": 16 }], 14: [function(c, S, p) {
        S.exports = { isNode: typeof Buffer < "u", newBufferFrom: function(o, a) {
          if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(o, a);
          if (typeof o == "number") throw new Error('The "data" argument must not be a number');
          return new Buffer(o, a);
        }, allocBuffer: function(o) {
          if (Buffer.alloc) return Buffer.alloc(o);
          var a = new Buffer(o);
          return a.fill(0), a;
        }, isBuffer: function(o) {
          return Buffer.isBuffer(o);
        }, isStream: function(o) {
          return o && typeof o.on == "function" && typeof o.pause == "function" && typeof o.resume == "function";
        } };
      }, {}], 15: [function(c, S, p) {
        function o(k, B, z) {
          var P, I = r.getTypeOf(B), M = r.extend(z || {}, x);
          M.date = M.date || /* @__PURE__ */ new Date(), M.compression !== null && (M.compression = M.compression.toUpperCase()), typeof M.unixPermissions == "string" && (M.unixPermissions = parseInt(M.unixPermissions, 8)), M.unixPermissions && 16384 & M.unixPermissions && (M.dir = !0), M.dosPermissions && 16 & M.dosPermissions && (M.dir = !0), M.dir && (k = i(k)), M.createFolders && (P = u(k)) && f.call(this, P, !0);
          var Y = I === "string" && M.binary === !1 && M.base64 === !1;
          z && z.binary !== void 0 || (M.binary = !Y), (B instanceof _ && B.uncompressedSize === 0 || M.dir || !B || B.length === 0) && (M.base64 = !1, M.binary = !0, B = "", M.compression = "STORE", I = "string");
          var y = null;
          y = B instanceof _ || B instanceof l ? B : h.isNode && h.isStream(B) ? new n(k, B) : r.prepareContent(k, B, M.binary, M.optimizedBinaryString, M.base64);
          var R = new b(k, y, M);
          this.files[k] = R;
        }
        var a = c("./utf8"), r = c("./utils"), l = c("./stream/GenericWorker"), g = c("./stream/StreamHelper"), x = c("./defaults"), _ = c("./compressedObject"), b = c("./zipObject"), s = c("./generate"), h = c("./nodejsUtils"), n = c("./nodejs/NodejsStreamInputAdapter"), u = function(k) {
          k.slice(-1) === "/" && (k = k.substring(0, k.length - 1));
          var B = k.lastIndexOf("/");
          return 0 < B ? k.substring(0, B) : "";
        }, i = function(k) {
          return k.slice(-1) !== "/" && (k += "/"), k;
        }, f = function(k, B) {
          return B = B !== void 0 ? B : x.createFolders, k = i(k), this.files[k] || o.call(this, k, null, { dir: !0, createFolders: B }), this.files[k];
        };
        function v(k) {
          return Object.prototype.toString.call(k) === "[object RegExp]";
        }
        var w = { load: function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, forEach: function(k) {
          var B, z, P;
          for (B in this.files) P = this.files[B], (z = B.slice(this.root.length, B.length)) && B.slice(0, this.root.length) === this.root && k(z, P);
        }, filter: function(k) {
          var B = [];
          return this.forEach(function(z, P) {
            k(z, P) && B.push(P);
          }), B;
        }, file: function(k, B, z) {
          if (arguments.length !== 1) return k = this.root + k, o.call(this, k, B, z), this;
          if (v(k)) {
            var P = k;
            return this.filter(function(M, Y) {
              return !Y.dir && P.test(M);
            });
          }
          var I = this.files[this.root + k];
          return I && !I.dir ? I : null;
        }, folder: function(k) {
          if (!k) return this;
          if (v(k)) return this.filter(function(I, M) {
            return M.dir && k.test(I);
          });
          var B = this.root + k, z = f.call(this, B), P = this.clone();
          return P.root = z.name, P;
        }, remove: function(k) {
          k = this.root + k;
          var B = this.files[k];
          if (B || (k.slice(-1) !== "/" && (k += "/"), B = this.files[k]), B && !B.dir) delete this.files[k];
          else for (var z = this.filter(function(I, M) {
            return M.name.slice(0, k.length) === k;
          }), P = 0; P < z.length; P++) delete this.files[z[P].name];
          return this;
        }, generate: function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, generateInternalStream: function(k) {
          var B, z = {};
          try {
            if ((z = r.extend(k || {}, { streamFiles: !1, compression: "STORE", compressionOptions: null, type: "", platform: "DOS", comment: null, mimeType: "application/zip", encodeFileName: a.utf8encode })).type = z.type.toLowerCase(), z.compression = z.compression.toUpperCase(), z.type === "binarystring" && (z.type = "string"), !z.type) throw new Error("No output type specified.");
            r.checkSupport(z.type), z.platform !== "darwin" && z.platform !== "freebsd" && z.platform !== "linux" && z.platform !== "sunos" || (z.platform = "UNIX"), z.platform === "win32" && (z.platform = "DOS");
            var P = z.comment || this.comment || "";
            B = s.generateWorker(this, z, P);
          } catch (I) {
            (B = new l("error")).error(I);
          }
          return new g(B, z.type || "string", z.mimeType);
        }, generateAsync: function(k, B) {
          return this.generateInternalStream(k).accumulate(B);
        }, generateNodeStream: function(k, B) {
          return (k = k || {}).type || (k.type = "nodebuffer"), this.generateInternalStream(k).toNodejsStream(B);
        } };
        S.exports = w;
      }, { "./compressedObject": 2, "./defaults": 5, "./generate": 9, "./nodejs/NodejsStreamInputAdapter": 12, "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31, "./utils": 32, "./zipObject": 35 }], 16: [function(c, S, p) {
        S.exports = c("stream");
      }, { stream: void 0 }], 17: [function(c, S, p) {
        var o = c("./DataReader");
        function a(r) {
          o.call(this, r);
          for (var l = 0; l < this.data.length; l++) r[l] = 255 & r[l];
        }
        c("../utils").inherits(a, o), a.prototype.byteAt = function(r) {
          return this.data[this.zero + r];
        }, a.prototype.lastIndexOfSignature = function(r) {
          for (var l = r.charCodeAt(0), g = r.charCodeAt(1), x = r.charCodeAt(2), _ = r.charCodeAt(3), b = this.length - 4; 0 <= b; --b) if (this.data[b] === l && this.data[b + 1] === g && this.data[b + 2] === x && this.data[b + 3] === _) return b - this.zero;
          return -1;
        }, a.prototype.readAndCheckSignature = function(r) {
          var l = r.charCodeAt(0), g = r.charCodeAt(1), x = r.charCodeAt(2), _ = r.charCodeAt(3), b = this.readData(4);
          return l === b[0] && g === b[1] && x === b[2] && _ === b[3];
        }, a.prototype.readData = function(r) {
          if (this.checkOffset(r), r === 0) return [];
          var l = this.data.slice(this.zero + this.index, this.zero + this.index + r);
          return this.index += r, l;
        }, S.exports = a;
      }, { "../utils": 32, "./DataReader": 18 }], 18: [function(c, S, p) {
        var o = c("../utils");
        function a(r) {
          this.data = r, this.length = r.length, this.index = 0, this.zero = 0;
        }
        a.prototype = { checkOffset: function(r) {
          this.checkIndex(this.index + r);
        }, checkIndex: function(r) {
          if (this.length < this.zero + r || r < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + r + "). Corrupted zip ?");
        }, setIndex: function(r) {
          this.checkIndex(r), this.index = r;
        }, skip: function(r) {
          this.setIndex(this.index + r);
        }, byteAt: function() {
        }, readInt: function(r) {
          var l, g = 0;
          for (this.checkOffset(r), l = this.index + r - 1; l >= this.index; l--) g = (g << 8) + this.byteAt(l);
          return this.index += r, g;
        }, readString: function(r) {
          return o.transformTo("string", this.readData(r));
        }, readData: function() {
        }, lastIndexOfSignature: function() {
        }, readAndCheckSignature: function() {
        }, readDate: function() {
          var r = this.readInt(4);
          return new Date(Date.UTC(1980 + (r >> 25 & 127), (r >> 21 & 15) - 1, r >> 16 & 31, r >> 11 & 31, r >> 5 & 63, (31 & r) << 1));
        } }, S.exports = a;
      }, { "../utils": 32 }], 19: [function(c, S, p) {
        var o = c("./Uint8ArrayReader");
        function a(r) {
          o.call(this, r);
        }
        c("../utils").inherits(a, o), a.prototype.readData = function(r) {
          this.checkOffset(r);
          var l = this.data.slice(this.zero + this.index, this.zero + this.index + r);
          return this.index += r, l;
        }, S.exports = a;
      }, { "../utils": 32, "./Uint8ArrayReader": 21 }], 20: [function(c, S, p) {
        var o = c("./DataReader");
        function a(r) {
          o.call(this, r);
        }
        c("../utils").inherits(a, o), a.prototype.byteAt = function(r) {
          return this.data.charCodeAt(this.zero + r);
        }, a.prototype.lastIndexOfSignature = function(r) {
          return this.data.lastIndexOf(r) - this.zero;
        }, a.prototype.readAndCheckSignature = function(r) {
          return r === this.readData(4);
        }, a.prototype.readData = function(r) {
          this.checkOffset(r);
          var l = this.data.slice(this.zero + this.index, this.zero + this.index + r);
          return this.index += r, l;
        }, S.exports = a;
      }, { "../utils": 32, "./DataReader": 18 }], 21: [function(c, S, p) {
        var o = c("./ArrayReader");
        function a(r) {
          o.call(this, r);
        }
        c("../utils").inherits(a, o), a.prototype.readData = function(r) {
          if (this.checkOffset(r), r === 0) return new Uint8Array(0);
          var l = this.data.subarray(this.zero + this.index, this.zero + this.index + r);
          return this.index += r, l;
        }, S.exports = a;
      }, { "../utils": 32, "./ArrayReader": 17 }], 22: [function(c, S, p) {
        var o = c("../utils"), a = c("../support"), r = c("./ArrayReader"), l = c("./StringReader"), g = c("./NodeBufferReader"), x = c("./Uint8ArrayReader");
        S.exports = function(_) {
          var b = o.getTypeOf(_);
          return o.checkSupport(b), b !== "string" || a.uint8array ? b === "nodebuffer" ? new g(_) : a.uint8array ? new x(o.transformTo("uint8array", _)) : new r(o.transformTo("array", _)) : new l(_);
        };
      }, { "../support": 30, "../utils": 32, "./ArrayReader": 17, "./NodeBufferReader": 19, "./StringReader": 20, "./Uint8ArrayReader": 21 }], 23: [function(c, S, p) {
        p.LOCAL_FILE_HEADER = "PK", p.CENTRAL_FILE_HEADER = "PK", p.CENTRAL_DIRECTORY_END = "PK", p.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", p.ZIP64_CENTRAL_DIRECTORY_END = "PK", p.DATA_DESCRIPTOR = "PK\x07\b";
      }, {}], 24: [function(c, S, p) {
        var o = c("./GenericWorker"), a = c("../utils");
        function r(l) {
          o.call(this, "ConvertWorker to " + l), this.destType = l;
        }
        a.inherits(r, o), r.prototype.processChunk = function(l) {
          this.push({ data: a.transformTo(this.destType, l.data), meta: l.meta });
        }, S.exports = r;
      }, { "../utils": 32, "./GenericWorker": 28 }], 25: [function(c, S, p) {
        var o = c("./GenericWorker"), a = c("../crc32");
        function r() {
          o.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
        }
        c("../utils").inherits(r, o), r.prototype.processChunk = function(l) {
          this.streamInfo.crc32 = a(l.data, this.streamInfo.crc32 || 0), this.push(l);
        }, S.exports = r;
      }, { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 }], 26: [function(c, S, p) {
        var o = c("../utils"), a = c("./GenericWorker");
        function r(l) {
          a.call(this, "DataLengthProbe for " + l), this.propName = l, this.withStreamInfo(l, 0);
        }
        o.inherits(r, a), r.prototype.processChunk = function(l) {
          if (l) {
            var g = this.streamInfo[this.propName] || 0;
            this.streamInfo[this.propName] = g + l.data.length;
          }
          a.prototype.processChunk.call(this, l);
        }, S.exports = r;
      }, { "../utils": 32, "./GenericWorker": 28 }], 27: [function(c, S, p) {
        var o = c("../utils"), a = c("./GenericWorker");
        function r(l) {
          a.call(this, "DataWorker");
          var g = this;
          this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, l.then(function(x) {
            g.dataIsReady = !0, g.data = x, g.max = x && x.length || 0, g.type = o.getTypeOf(x), g.isPaused || g._tickAndRepeat();
          }, function(x) {
            g.error(x);
          });
        }
        o.inherits(r, a), r.prototype.cleanUp = function() {
          a.prototype.cleanUp.call(this), this.data = null;
        }, r.prototype.resume = function() {
          return !!a.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, o.delay(this._tickAndRepeat, [], this)), !0);
        }, r.prototype._tickAndRepeat = function() {
          this._tickScheduled = !1, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (o.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0));
        }, r.prototype._tick = function() {
          if (this.isPaused || this.isFinished) return !1;
          var l = null, g = Math.min(this.max, this.index + 16384);
          if (this.index >= this.max) return this.end();
          switch (this.type) {
            case "string":
              l = this.data.substring(this.index, g);
              break;
            case "uint8array":
              l = this.data.subarray(this.index, g);
              break;
            case "array":
            case "nodebuffer":
              l = this.data.slice(this.index, g);
          }
          return this.index = g, this.push({ data: l, meta: { percent: this.max ? this.index / this.max * 100 : 0 } });
        }, S.exports = r;
      }, { "../utils": 32, "./GenericWorker": 28 }], 28: [function(c, S, p) {
        function o(a) {
          this.name = a || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = !0, this.isFinished = !1, this.isLocked = !1, this._listeners = { data: [], end: [], error: [] }, this.previous = null;
        }
        o.prototype = { push: function(a) {
          this.emit("data", a);
        }, end: function() {
          if (this.isFinished) return !1;
          this.flush();
          try {
            this.emit("end"), this.cleanUp(), this.isFinished = !0;
          } catch (a) {
            this.emit("error", a);
          }
          return !0;
        }, error: function(a) {
          return !this.isFinished && (this.isPaused ? this.generatedError = a : (this.isFinished = !0, this.emit("error", a), this.previous && this.previous.error(a), this.cleanUp()), !0);
        }, on: function(a, r) {
          return this._listeners[a].push(r), this;
        }, cleanUp: function() {
          this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
        }, emit: function(a, r) {
          if (this._listeners[a]) for (var l = 0; l < this._listeners[a].length; l++) this._listeners[a][l].call(this, r);
        }, pipe: function(a) {
          return a.registerPrevious(this);
        }, registerPrevious: function(a) {
          if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
          this.streamInfo = a.streamInfo, this.mergeStreamInfo(), this.previous = a;
          var r = this;
          return a.on("data", function(l) {
            r.processChunk(l);
          }), a.on("end", function() {
            r.end();
          }), a.on("error", function(l) {
            r.error(l);
          }), this;
        }, pause: function() {
          return !this.isPaused && !this.isFinished && (this.isPaused = !0, this.previous && this.previous.pause(), !0);
        }, resume: function() {
          if (!this.isPaused || this.isFinished) return !1;
          var a = this.isPaused = !1;
          return this.generatedError && (this.error(this.generatedError), a = !0), this.previous && this.previous.resume(), !a;
        }, flush: function() {
        }, processChunk: function(a) {
          this.push(a);
        }, withStreamInfo: function(a, r) {
          return this.extraStreamInfo[a] = r, this.mergeStreamInfo(), this;
        }, mergeStreamInfo: function() {
          for (var a in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, a) && (this.streamInfo[a] = this.extraStreamInfo[a]);
        }, lock: function() {
          if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
          this.isLocked = !0, this.previous && this.previous.lock();
        }, toString: function() {
          var a = "Worker " + this.name;
          return this.previous ? this.previous + " -> " + a : a;
        } }, S.exports = o;
      }, {}], 29: [function(c, S, p) {
        var o = c("../utils"), a = c("./ConvertWorker"), r = c("./GenericWorker"), l = c("../base64"), g = c("../support"), x = c("../external"), _ = null;
        if (g.nodestream) try {
          _ = c("../nodejs/NodejsStreamOutputAdapter");
        } catch {
        }
        function b(h, n) {
          return new x.Promise(function(u, i) {
            var f = [], v = h._internalType, w = h._outputType, k = h._mimeType;
            h.on("data", function(B, z) {
              f.push(B), n && n(z);
            }).on("error", function(B) {
              f = [], i(B);
            }).on("end", function() {
              try {
                var B = (function(z, P, I) {
                  switch (z) {
                    case "blob":
                      return o.newBlob(o.transformTo("arraybuffer", P), I);
                    case "base64":
                      return l.encode(P);
                    default:
                      return o.transformTo(z, P);
                  }
                })(w, (function(z, P) {
                  var I, M = 0, Y = null, y = 0;
                  for (I = 0; I < P.length; I++) y += P[I].length;
                  switch (z) {
                    case "string":
                      return P.join("");
                    case "array":
                      return Array.prototype.concat.apply([], P);
                    case "uint8array":
                      for (Y = new Uint8Array(y), I = 0; I < P.length; I++) Y.set(P[I], M), M += P[I].length;
                      return Y;
                    case "nodebuffer":
                      return Buffer.concat(P);
                    default:
                      throw new Error("concat : unsupported type '" + z + "'");
                  }
                })(v, f), k);
                u(B);
              } catch (z) {
                i(z);
              }
              f = [];
            }).resume();
          });
        }
        function s(h, n, u) {
          var i = n;
          switch (n) {
            case "blob":
            case "arraybuffer":
              i = "uint8array";
              break;
            case "base64":
              i = "string";
          }
          try {
            this._internalType = i, this._outputType = n, this._mimeType = u, o.checkSupport(i), this._worker = h.pipe(new a(i)), h.lock();
          } catch (f) {
            this._worker = new r("error"), this._worker.error(f);
          }
        }
        s.prototype = { accumulate: function(h) {
          return b(this, h);
        }, on: function(h, n) {
          var u = this;
          return h === "data" ? this._worker.on(h, function(i) {
            n.call(u, i.data, i.meta);
          }) : this._worker.on(h, function() {
            o.delay(n, arguments, u);
          }), this;
        }, resume: function() {
          return o.delay(this._worker.resume, [], this._worker), this;
        }, pause: function() {
          return this._worker.pause(), this;
        }, toNodejsStream: function(h) {
          if (o.checkSupport("nodestream"), this._outputType !== "nodebuffer") throw new Error(this._outputType + " is not supported by this method");
          return new _(this, { objectMode: this._outputType !== "nodebuffer" }, h);
        } }, S.exports = s;
      }, { "../base64": 1, "../external": 6, "../nodejs/NodejsStreamOutputAdapter": 13, "../support": 30, "../utils": 32, "./ConvertWorker": 24, "./GenericWorker": 28 }], 30: [function(c, S, p) {
        if (p.base64 = !0, p.array = !0, p.string = !0, p.arraybuffer = typeof ArrayBuffer < "u" && typeof Uint8Array < "u", p.nodebuffer = typeof Buffer < "u", p.uint8array = typeof Uint8Array < "u", typeof ArrayBuffer > "u") p.blob = !1;
        else {
          var o = new ArrayBuffer(0);
          try {
            p.blob = new Blob([o], { type: "application/zip" }).size === 0;
          } catch {
            try {
              var a = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              a.append(o), p.blob = a.getBlob("application/zip").size === 0;
            } catch {
              p.blob = !1;
            }
          }
        }
        try {
          p.nodestream = !!c("readable-stream").Readable;
        } catch {
          p.nodestream = !1;
        }
      }, { "readable-stream": 16 }], 31: [function(c, S, p) {
        for (var o = c("./utils"), a = c("./support"), r = c("./nodejsUtils"), l = c("./stream/GenericWorker"), g = new Array(256), x = 0; x < 256; x++) g[x] = 252 <= x ? 6 : 248 <= x ? 5 : 240 <= x ? 4 : 224 <= x ? 3 : 192 <= x ? 2 : 1;
        g[254] = g[254] = 1;
        function _() {
          l.call(this, "utf-8 decode"), this.leftOver = null;
        }
        function b() {
          l.call(this, "utf-8 encode");
        }
        p.utf8encode = function(s) {
          return a.nodebuffer ? r.newBufferFrom(s, "utf-8") : (function(h) {
            var n, u, i, f, v, w = h.length, k = 0;
            for (f = 0; f < w; f++) (64512 & (u = h.charCodeAt(f))) == 55296 && f + 1 < w && (64512 & (i = h.charCodeAt(f + 1))) == 56320 && (u = 65536 + (u - 55296 << 10) + (i - 56320), f++), k += u < 128 ? 1 : u < 2048 ? 2 : u < 65536 ? 3 : 4;
            for (n = a.uint8array ? new Uint8Array(k) : new Array(k), f = v = 0; v < k; f++) (64512 & (u = h.charCodeAt(f))) == 55296 && f + 1 < w && (64512 & (i = h.charCodeAt(f + 1))) == 56320 && (u = 65536 + (u - 55296 << 10) + (i - 56320), f++), u < 128 ? n[v++] = u : (u < 2048 ? n[v++] = 192 | u >>> 6 : (u < 65536 ? n[v++] = 224 | u >>> 12 : (n[v++] = 240 | u >>> 18, n[v++] = 128 | u >>> 12 & 63), n[v++] = 128 | u >>> 6 & 63), n[v++] = 128 | 63 & u);
            return n;
          })(s);
        }, p.utf8decode = function(s) {
          return a.nodebuffer ? o.transformTo("nodebuffer", s).toString("utf-8") : (function(h) {
            var n, u, i, f, v = h.length, w = new Array(2 * v);
            for (n = u = 0; n < v; ) if ((i = h[n++]) < 128) w[u++] = i;
            else if (4 < (f = g[i])) w[u++] = 65533, n += f - 1;
            else {
              for (i &= f === 2 ? 31 : f === 3 ? 15 : 7; 1 < f && n < v; ) i = i << 6 | 63 & h[n++], f--;
              1 < f ? w[u++] = 65533 : i < 65536 ? w[u++] = i : (i -= 65536, w[u++] = 55296 | i >> 10 & 1023, w[u++] = 56320 | 1023 & i);
            }
            return w.length !== u && (w.subarray ? w = w.subarray(0, u) : w.length = u), o.applyFromCharCode(w);
          })(s = o.transformTo(a.uint8array ? "uint8array" : "array", s));
        }, o.inherits(_, l), _.prototype.processChunk = function(s) {
          var h = o.transformTo(a.uint8array ? "uint8array" : "array", s.data);
          if (this.leftOver && this.leftOver.length) {
            if (a.uint8array) {
              var n = h;
              (h = new Uint8Array(n.length + this.leftOver.length)).set(this.leftOver, 0), h.set(n, this.leftOver.length);
            } else h = this.leftOver.concat(h);
            this.leftOver = null;
          }
          var u = (function(f, v) {
            var w;
            for ((v = v || f.length) > f.length && (v = f.length), w = v - 1; 0 <= w && (192 & f[w]) == 128; ) w--;
            return w < 0 || w === 0 ? v : w + g[f[w]] > v ? w : v;
          })(h), i = h;
          u !== h.length && (a.uint8array ? (i = h.subarray(0, u), this.leftOver = h.subarray(u, h.length)) : (i = h.slice(0, u), this.leftOver = h.slice(u, h.length))), this.push({ data: p.utf8decode(i), meta: s.meta });
        }, _.prototype.flush = function() {
          this.leftOver && this.leftOver.length && (this.push({ data: p.utf8decode(this.leftOver), meta: {} }), this.leftOver = null);
        }, p.Utf8DecodeWorker = _, o.inherits(b, l), b.prototype.processChunk = function(s) {
          this.push({ data: p.utf8encode(s.data), meta: s.meta });
        }, p.Utf8EncodeWorker = b;
      }, { "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./support": 30, "./utils": 32 }], 32: [function(c, S, p) {
        var o = c("./support"), a = c("./base64"), r = c("./nodejsUtils"), l = c("./external");
        function g(n) {
          return n;
        }
        function x(n, u) {
          for (var i = 0; i < n.length; ++i) u[i] = 255 & n.charCodeAt(i);
          return u;
        }
        c("setimmediate"), p.newBlob = function(n, u) {
          p.checkSupport("blob");
          try {
            return new Blob([n], { type: u });
          } catch {
            try {
              var i = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              return i.append(n), i.getBlob(u);
            } catch {
              throw new Error("Bug : can't construct the Blob.");
            }
          }
        };
        var _ = { stringifyByChunk: function(n, u, i) {
          var f = [], v = 0, w = n.length;
          if (w <= i) return String.fromCharCode.apply(null, n);
          for (; v < w; ) u === "array" || u === "nodebuffer" ? f.push(String.fromCharCode.apply(null, n.slice(v, Math.min(v + i, w)))) : f.push(String.fromCharCode.apply(null, n.subarray(v, Math.min(v + i, w)))), v += i;
          return f.join("");
        }, stringifyByChar: function(n) {
          for (var u = "", i = 0; i < n.length; i++) u += String.fromCharCode(n[i]);
          return u;
        }, applyCanBeUsed: { uint8array: (function() {
          try {
            return o.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
          } catch {
            return !1;
          }
        })(), nodebuffer: (function() {
          try {
            return o.nodebuffer && String.fromCharCode.apply(null, r.allocBuffer(1)).length === 1;
          } catch {
            return !1;
          }
        })() } };
        function b(n) {
          var u = 65536, i = p.getTypeOf(n), f = !0;
          if (i === "uint8array" ? f = _.applyCanBeUsed.uint8array : i === "nodebuffer" && (f = _.applyCanBeUsed.nodebuffer), f) for (; 1 < u; ) try {
            return _.stringifyByChunk(n, i, u);
          } catch {
            u = Math.floor(u / 2);
          }
          return _.stringifyByChar(n);
        }
        function s(n, u) {
          for (var i = 0; i < n.length; i++) u[i] = n[i];
          return u;
        }
        p.applyFromCharCode = b;
        var h = {};
        h.string = { string: g, array: function(n) {
          return x(n, new Array(n.length));
        }, arraybuffer: function(n) {
          return h.string.uint8array(n).buffer;
        }, uint8array: function(n) {
          return x(n, new Uint8Array(n.length));
        }, nodebuffer: function(n) {
          return x(n, r.allocBuffer(n.length));
        } }, h.array = { string: b, array: g, arraybuffer: function(n) {
          return new Uint8Array(n).buffer;
        }, uint8array: function(n) {
          return new Uint8Array(n);
        }, nodebuffer: function(n) {
          return r.newBufferFrom(n);
        } }, h.arraybuffer = { string: function(n) {
          return b(new Uint8Array(n));
        }, array: function(n) {
          return s(new Uint8Array(n), new Array(n.byteLength));
        }, arraybuffer: g, uint8array: function(n) {
          return new Uint8Array(n);
        }, nodebuffer: function(n) {
          return r.newBufferFrom(new Uint8Array(n));
        } }, h.uint8array = { string: b, array: function(n) {
          return s(n, new Array(n.length));
        }, arraybuffer: function(n) {
          return n.buffer;
        }, uint8array: g, nodebuffer: function(n) {
          return r.newBufferFrom(n);
        } }, h.nodebuffer = { string: b, array: function(n) {
          return s(n, new Array(n.length));
        }, arraybuffer: function(n) {
          return h.nodebuffer.uint8array(n).buffer;
        }, uint8array: function(n) {
          return s(n, new Uint8Array(n.length));
        }, nodebuffer: g }, p.transformTo = function(n, u) {
          if (u = u || "", !n) return u;
          p.checkSupport(n);
          var i = p.getTypeOf(u);
          return h[i][n](u);
        }, p.resolve = function(n) {
          for (var u = n.split("/"), i = [], f = 0; f < u.length; f++) {
            var v = u[f];
            v === "." || v === "" && f !== 0 && f !== u.length - 1 || (v === ".." ? i.pop() : i.push(v));
          }
          return i.join("/");
        }, p.getTypeOf = function(n) {
          if (typeof n == "string") return "string";
          var u = Object.prototype.toString.call(n);
          return u === "[object Array]" ? "array" : o.nodebuffer && r.isBuffer(n) ? "nodebuffer" : o.uint8array && u === "[object Uint8Array]" ? "uint8array" : o.arraybuffer && u === "[object ArrayBuffer]" ? "arraybuffer" : void 0;
        }, p.checkSupport = function(n) {
          if (!o[n.toLowerCase()]) throw new Error(n + " is not supported by this platform");
        }, p.MAX_VALUE_16BITS = 65535, p.MAX_VALUE_32BITS = -1, p.pretty = function(n) {
          var u, i, f = "";
          for (i = 0; i < (n || "").length; i++) f += "\\x" + ((u = n.charCodeAt(i)) < 16 ? "0" : "") + u.toString(16).toUpperCase();
          return f;
        }, p.delay = function(n, u, i) {
          setImmediate(function() {
            n.apply(i || null, u || []);
          });
        }, p.inherits = function(n, u) {
          function i() {
          }
          i.prototype = u.prototype, n.prototype = new i();
        }, p.extend = function() {
          var n, u, i = {};
          for (n = 0; n < arguments.length; n++) for (u in arguments[n]) Object.prototype.hasOwnProperty.call(arguments[n], u) && i[u] === void 0 && (i[u] = arguments[n][u]);
          return i;
        }, p.prepareContent = function(n, u, i, f, v) {
          return l.Promise.resolve(u).then(function(w) {
            return o.blob && (w instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(w)) !== -1) ? Blob.prototype.arrayBuffer !== void 0 ? w.arrayBuffer() : typeof FileReader < "u" ? new l.Promise(function(k, B) {
              var z = new FileReader();
              z.onload = function(P) {
                k(P.target.result);
              }, z.onerror = function(P) {
                B(P.target.error);
              }, z.readAsArrayBuffer(w);
            }) : l.Promise.reject(new Error(n + " is a Blob, but we have no way of reading it.")) : w;
          }).then(function(w) {
            var k = p.getTypeOf(w);
            return k ? (k === "arraybuffer" ? w = p.transformTo("uint8array", w) : k === "string" && (v ? w = a.decode(w) : i && f !== !0 && (w = (function(B) {
              return x(B, o.uint8array ? new Uint8Array(B.length) : new Array(B.length));
            })(w))), w) : l.Promise.reject(new Error("Can't read the data of '" + n + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
          });
        };
      }, { "./base64": 1, "./external": 6, "./nodejsUtils": 14, "./support": 30, setimmediate: 54 }], 33: [function(c, S, p) {
        var o = c("./reader/readerFor"), a = c("./utils"), r = c("./signature"), l = c("./zipEntry"), g = c("./support");
        function x(_) {
          this.files = [], this.loadOptions = _;
        }
        x.prototype = { checkSignature: function(_) {
          if (!this.reader.readAndCheckSignature(_)) {
            this.reader.index -= 4;
            var b = this.reader.readString(4);
            throw new Error("Corrupted zip or bug: unexpected signature (" + a.pretty(b) + ", expected " + a.pretty(_) + ")");
          }
        }, isSignature: function(_, b) {
          var s = this.reader.index;
          this.reader.setIndex(_);
          var h = this.reader.readString(4) === b;
          return this.reader.setIndex(s), h;
        }, readBlockEndOfCentral: function() {
          this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
          var _ = this.reader.readData(this.zipCommentLength), b = g.uint8array ? "uint8array" : "array", s = a.transformTo(b, _);
          this.zipComment = this.loadOptions.decodeFileName(s);
        }, readBlockZip64EndOfCentral: function() {
          this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
          for (var _, b, s, h = this.zip64EndOfCentralSize - 44; 0 < h; ) _ = this.reader.readInt(2), b = this.reader.readInt(4), s = this.reader.readData(b), this.zip64ExtensibleData[_] = { id: _, length: b, value: s };
        }, readBlockZip64EndOfCentralLocator: function() {
          if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
        }, readLocalFiles: function() {
          var _, b;
          for (_ = 0; _ < this.files.length; _++) b = this.files[_], this.reader.setIndex(b.localHeaderOffset), this.checkSignature(r.LOCAL_FILE_HEADER), b.readLocalPart(this.reader), b.handleUTF8(), b.processAttributes();
        }, readCentralDir: function() {
          var _;
          for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(r.CENTRAL_FILE_HEADER); ) (_ = new l({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(_);
          if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
        }, readEndOfCentral: function() {
          var _ = this.reader.lastIndexOfSignature(r.CENTRAL_DIRECTORY_END);
          if (_ < 0) throw this.isSignature(0, r.LOCAL_FILE_HEADER) ? new Error("Corrupted zip: can't find end of central directory") : new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
          this.reader.setIndex(_);
          var b = _;
          if (this.checkSignature(r.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === a.MAX_VALUE_16BITS || this.diskWithCentralDirStart === a.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === a.MAX_VALUE_16BITS || this.centralDirRecords === a.MAX_VALUE_16BITS || this.centralDirSize === a.MAX_VALUE_32BITS || this.centralDirOffset === a.MAX_VALUE_32BITS) {
            if (this.zip64 = !0, (_ = this.reader.lastIndexOfSignature(r.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
            if (this.reader.setIndex(_), this.checkSignature(r.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, r.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(r.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
            this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(r.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
          }
          var s = this.centralDirOffset + this.centralDirSize;
          this.zip64 && (s += 20, s += 12 + this.zip64EndOfCentralSize);
          var h = b - s;
          if (0 < h) this.isSignature(b, r.CENTRAL_FILE_HEADER) || (this.reader.zero = h);
          else if (h < 0) throw new Error("Corrupted zip: missing " + Math.abs(h) + " bytes.");
        }, prepareReader: function(_) {
          this.reader = o(_);
        }, load: function(_) {
          this.prepareReader(_), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
        } }, S.exports = x;
      }, { "./reader/readerFor": 22, "./signature": 23, "./support": 30, "./utils": 32, "./zipEntry": 34 }], 34: [function(c, S, p) {
        var o = c("./reader/readerFor"), a = c("./utils"), r = c("./compressedObject"), l = c("./crc32"), g = c("./utf8"), x = c("./compressions"), _ = c("./support");
        function b(s, h) {
          this.options = s, this.loadOptions = h;
        }
        b.prototype = { isEncrypted: function() {
          return (1 & this.bitFlag) == 1;
        }, useUTF8: function() {
          return (2048 & this.bitFlag) == 2048;
        }, readLocalPart: function(s) {
          var h, n;
          if (s.skip(22), this.fileNameLength = s.readInt(2), n = s.readInt(2), this.fileName = s.readData(this.fileNameLength), s.skip(n), this.compressedSize === -1 || this.uncompressedSize === -1) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
          if ((h = (function(u) {
            for (var i in x) if (Object.prototype.hasOwnProperty.call(x, i) && x[i].magic === u) return x[i];
            return null;
          })(this.compressionMethod)) === null) throw new Error("Corrupted zip : compression " + a.pretty(this.compressionMethod) + " unknown (inner file : " + a.transformTo("string", this.fileName) + ")");
          this.decompressed = new r(this.compressedSize, this.uncompressedSize, this.crc32, h, s.readData(this.compressedSize));
        }, readCentralPart: function(s) {
          this.versionMadeBy = s.readInt(2), s.skip(2), this.bitFlag = s.readInt(2), this.compressionMethod = s.readString(2), this.date = s.readDate(), this.crc32 = s.readInt(4), this.compressedSize = s.readInt(4), this.uncompressedSize = s.readInt(4);
          var h = s.readInt(2);
          if (this.extraFieldsLength = s.readInt(2), this.fileCommentLength = s.readInt(2), this.diskNumberStart = s.readInt(2), this.internalFileAttributes = s.readInt(2), this.externalFileAttributes = s.readInt(4), this.localHeaderOffset = s.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
          s.skip(h), this.readExtraFields(s), this.parseZIP64ExtraField(s), this.fileComment = s.readData(this.fileCommentLength);
        }, processAttributes: function() {
          this.unixPermissions = null, this.dosPermissions = null;
          var s = this.versionMadeBy >> 8;
          this.dir = !!(16 & this.externalFileAttributes), s == 0 && (this.dosPermissions = 63 & this.externalFileAttributes), s == 3 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || this.fileNameStr.slice(-1) !== "/" || (this.dir = !0);
        }, parseZIP64ExtraField: function() {
          if (this.extraFields[1]) {
            var s = o(this.extraFields[1].value);
            this.uncompressedSize === a.MAX_VALUE_32BITS && (this.uncompressedSize = s.readInt(8)), this.compressedSize === a.MAX_VALUE_32BITS && (this.compressedSize = s.readInt(8)), this.localHeaderOffset === a.MAX_VALUE_32BITS && (this.localHeaderOffset = s.readInt(8)), this.diskNumberStart === a.MAX_VALUE_32BITS && (this.diskNumberStart = s.readInt(4));
          }
        }, readExtraFields: function(s) {
          var h, n, u, i = s.index + this.extraFieldsLength;
          for (this.extraFields || (this.extraFields = {}); s.index + 4 < i; ) h = s.readInt(2), n = s.readInt(2), u = s.readData(n), this.extraFields[h] = { id: h, length: n, value: u };
          s.setIndex(i);
        }, handleUTF8: function() {
          var s = _.uint8array ? "uint8array" : "array";
          if (this.useUTF8()) this.fileNameStr = g.utf8decode(this.fileName), this.fileCommentStr = g.utf8decode(this.fileComment);
          else {
            var h = this.findExtraFieldUnicodePath();
            if (h !== null) this.fileNameStr = h;
            else {
              var n = a.transformTo(s, this.fileName);
              this.fileNameStr = this.loadOptions.decodeFileName(n);
            }
            var u = this.findExtraFieldUnicodeComment();
            if (u !== null) this.fileCommentStr = u;
            else {
              var i = a.transformTo(s, this.fileComment);
              this.fileCommentStr = this.loadOptions.decodeFileName(i);
            }
          }
        }, findExtraFieldUnicodePath: function() {
          var s = this.extraFields[28789];
          if (s) {
            var h = o(s.value);
            return h.readInt(1) !== 1 || l(this.fileName) !== h.readInt(4) ? null : g.utf8decode(h.readData(s.length - 5));
          }
          return null;
        }, findExtraFieldUnicodeComment: function() {
          var s = this.extraFields[25461];
          if (s) {
            var h = o(s.value);
            return h.readInt(1) !== 1 || l(this.fileComment) !== h.readInt(4) ? null : g.utf8decode(h.readData(s.length - 5));
          }
          return null;
        } }, S.exports = b;
      }, { "./compressedObject": 2, "./compressions": 3, "./crc32": 4, "./reader/readerFor": 22, "./support": 30, "./utf8": 31, "./utils": 32 }], 35: [function(c, S, p) {
        function o(h, n, u) {
          this.name = h, this.dir = u.dir, this.date = u.date, this.comment = u.comment, this.unixPermissions = u.unixPermissions, this.dosPermissions = u.dosPermissions, this._data = n, this._dataBinary = u.binary, this.options = { compression: u.compression, compressionOptions: u.compressionOptions };
        }
        var a = c("./stream/StreamHelper"), r = c("./stream/DataWorker"), l = c("./utf8"), g = c("./compressedObject"), x = c("./stream/GenericWorker");
        o.prototype = { internalStream: function(h) {
          var n = null, u = "string";
          try {
            if (!h) throw new Error("No output type specified.");
            var i = (u = h.toLowerCase()) === "string" || u === "text";
            u !== "binarystring" && u !== "text" || (u = "string"), n = this._decompressWorker();
            var f = !this._dataBinary;
            f && !i && (n = n.pipe(new l.Utf8EncodeWorker())), !f && i && (n = n.pipe(new l.Utf8DecodeWorker()));
          } catch (v) {
            (n = new x("error")).error(v);
          }
          return new a(n, u, "");
        }, async: function(h, n) {
          return this.internalStream(h).accumulate(n);
        }, nodeStream: function(h, n) {
          return this.internalStream(h || "nodebuffer").toNodejsStream(n);
        }, _compressWorker: function(h, n) {
          if (this._data instanceof g && this._data.compression.magic === h.magic) return this._data.getCompressedWorker();
          var u = this._decompressWorker();
          return this._dataBinary || (u = u.pipe(new l.Utf8EncodeWorker())), g.createWorkerFrom(u, h, n);
        }, _decompressWorker: function() {
          return this._data instanceof g ? this._data.getContentWorker() : this._data instanceof x ? this._data : new r(this._data);
        } };
        for (var _ = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], b = function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, s = 0; s < _.length; s++) o.prototype[_[s]] = b;
        S.exports = o;
      }, { "./compressedObject": 2, "./stream/DataWorker": 27, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31 }], 36: [function(c, S, p) {
        (function(o) {
          var a, r, l = o.MutationObserver || o.WebKitMutationObserver;
          if (l) {
            var g = 0, x = new l(h), _ = o.document.createTextNode("");
            x.observe(_, { characterData: !0 }), a = function() {
              _.data = g = ++g % 2;
            };
          } else if (o.setImmediate || o.MessageChannel === void 0) a = "document" in o && "onreadystatechange" in o.document.createElement("script") ? function() {
            var n = o.document.createElement("script");
            n.onreadystatechange = function() {
              h(), n.onreadystatechange = null, n.parentNode.removeChild(n), n = null;
            }, o.document.documentElement.appendChild(n);
          } : function() {
            setTimeout(h, 0);
          };
          else {
            var b = new o.MessageChannel();
            b.port1.onmessage = h, a = function() {
              b.port2.postMessage(0);
            };
          }
          var s = [];
          function h() {
            var n, u;
            r = !0;
            for (var i = s.length; i; ) {
              for (u = s, s = [], n = -1; ++n < i; ) u[n]();
              i = s.length;
            }
            r = !1;
          }
          S.exports = function(n) {
            s.push(n) !== 1 || r || a();
          };
        }).call(this, typeof St < "u" ? St : typeof self < "u" ? self : typeof window < "u" ? window : {});
      }, {}], 37: [function(c, S, p) {
        var o = c("immediate");
        function a() {
        }
        var r = {}, l = ["REJECTED"], g = ["FULFILLED"], x = ["PENDING"];
        function _(i) {
          if (typeof i != "function") throw new TypeError("resolver must be a function");
          this.state = x, this.queue = [], this.outcome = void 0, i !== a && n(this, i);
        }
        function b(i, f, v) {
          this.promise = i, typeof f == "function" && (this.onFulfilled = f, this.callFulfilled = this.otherCallFulfilled), typeof v == "function" && (this.onRejected = v, this.callRejected = this.otherCallRejected);
        }
        function s(i, f, v) {
          o(function() {
            var w;
            try {
              w = f(v);
            } catch (k) {
              return r.reject(i, k);
            }
            w === i ? r.reject(i, new TypeError("Cannot resolve promise with itself")) : r.resolve(i, w);
          });
        }
        function h(i) {
          var f = i && i.then;
          if (i && (typeof i == "object" || typeof i == "function") && typeof f == "function") return function() {
            f.apply(i, arguments);
          };
        }
        function n(i, f) {
          var v = !1;
          function w(z) {
            v || (v = !0, r.reject(i, z));
          }
          function k(z) {
            v || (v = !0, r.resolve(i, z));
          }
          var B = u(function() {
            f(k, w);
          });
          B.status === "error" && w(B.value);
        }
        function u(i, f) {
          var v = {};
          try {
            v.value = i(f), v.status = "success";
          } catch (w) {
            v.status = "error", v.value = w;
          }
          return v;
        }
        (S.exports = _).prototype.finally = function(i) {
          if (typeof i != "function") return this;
          var f = this.constructor;
          return this.then(function(v) {
            return f.resolve(i()).then(function() {
              return v;
            });
          }, function(v) {
            return f.resolve(i()).then(function() {
              throw v;
            });
          });
        }, _.prototype.catch = function(i) {
          return this.then(null, i);
        }, _.prototype.then = function(i, f) {
          if (typeof i != "function" && this.state === g || typeof f != "function" && this.state === l) return this;
          var v = new this.constructor(a);
          return this.state !== x ? s(v, this.state === g ? i : f, this.outcome) : this.queue.push(new b(v, i, f)), v;
        }, b.prototype.callFulfilled = function(i) {
          r.resolve(this.promise, i);
        }, b.prototype.otherCallFulfilled = function(i) {
          s(this.promise, this.onFulfilled, i);
        }, b.prototype.callRejected = function(i) {
          r.reject(this.promise, i);
        }, b.prototype.otherCallRejected = function(i) {
          s(this.promise, this.onRejected, i);
        }, r.resolve = function(i, f) {
          var v = u(h, f);
          if (v.status === "error") return r.reject(i, v.value);
          var w = v.value;
          if (w) n(i, w);
          else {
            i.state = g, i.outcome = f;
            for (var k = -1, B = i.queue.length; ++k < B; ) i.queue[k].callFulfilled(f);
          }
          return i;
        }, r.reject = function(i, f) {
          i.state = l, i.outcome = f;
          for (var v = -1, w = i.queue.length; ++v < w; ) i.queue[v].callRejected(f);
          return i;
        }, _.resolve = function(i) {
          return i instanceof this ? i : r.resolve(new this(a), i);
        }, _.reject = function(i) {
          var f = new this(a);
          return r.reject(f, i);
        }, _.all = function(i) {
          var f = this;
          if (Object.prototype.toString.call(i) !== "[object Array]") return this.reject(new TypeError("must be an array"));
          var v = i.length, w = !1;
          if (!v) return this.resolve([]);
          for (var k = new Array(v), B = 0, z = -1, P = new this(a); ++z < v; ) I(i[z], z);
          return P;
          function I(M, Y) {
            f.resolve(M).then(function(y) {
              k[Y] = y, ++B !== v || w || (w = !0, r.resolve(P, k));
            }, function(y) {
              w || (w = !0, r.reject(P, y));
            });
          }
        }, _.race = function(i) {
          var f = this;
          if (Object.prototype.toString.call(i) !== "[object Array]") return this.reject(new TypeError("must be an array"));
          var v = i.length, w = !1;
          if (!v) return this.resolve([]);
          for (var k = -1, B = new this(a); ++k < v; ) z = i[k], f.resolve(z).then(function(P) {
            w || (w = !0, r.resolve(B, P));
          }, function(P) {
            w || (w = !0, r.reject(B, P));
          });
          var z;
          return B;
        };
      }, { immediate: 36 }], 38: [function(c, S, p) {
        var o = {};
        (0, c("./lib/utils/common").assign)(o, c("./lib/deflate"), c("./lib/inflate"), c("./lib/zlib/constants")), S.exports = o;
      }, { "./lib/deflate": 39, "./lib/inflate": 40, "./lib/utils/common": 41, "./lib/zlib/constants": 44 }], 39: [function(c, S, p) {
        var o = c("./zlib/deflate"), a = c("./utils/common"), r = c("./utils/strings"), l = c("./zlib/messages"), g = c("./zlib/zstream"), x = Object.prototype.toString, _ = 0, b = -1, s = 0, h = 8;
        function n(i) {
          if (!(this instanceof n)) return new n(i);
          this.options = a.assign({ level: b, method: h, chunkSize: 16384, windowBits: 15, memLevel: 8, strategy: s, to: "" }, i || {});
          var f = this.options;
          f.raw && 0 < f.windowBits ? f.windowBits = -f.windowBits : f.gzip && 0 < f.windowBits && f.windowBits < 16 && (f.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new g(), this.strm.avail_out = 0;
          var v = o.deflateInit2(this.strm, f.level, f.method, f.windowBits, f.memLevel, f.strategy);
          if (v !== _) throw new Error(l[v]);
          if (f.header && o.deflateSetHeader(this.strm, f.header), f.dictionary) {
            var w;
            if (w = typeof f.dictionary == "string" ? r.string2buf(f.dictionary) : x.call(f.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(f.dictionary) : f.dictionary, (v = o.deflateSetDictionary(this.strm, w)) !== _) throw new Error(l[v]);
            this._dict_set = !0;
          }
        }
        function u(i, f) {
          var v = new n(f);
          if (v.push(i, !0), v.err) throw v.msg || l[v.err];
          return v.result;
        }
        n.prototype.push = function(i, f) {
          var v, w, k = this.strm, B = this.options.chunkSize;
          if (this.ended) return !1;
          w = f === ~~f ? f : f === !0 ? 4 : 0, typeof i == "string" ? k.input = r.string2buf(i) : x.call(i) === "[object ArrayBuffer]" ? k.input = new Uint8Array(i) : k.input = i, k.next_in = 0, k.avail_in = k.input.length;
          do {
            if (k.avail_out === 0 && (k.output = new a.Buf8(B), k.next_out = 0, k.avail_out = B), (v = o.deflate(k, w)) !== 1 && v !== _) return this.onEnd(v), !(this.ended = !0);
            k.avail_out !== 0 && (k.avail_in !== 0 || w !== 4 && w !== 2) || (this.options.to === "string" ? this.onData(r.buf2binstring(a.shrinkBuf(k.output, k.next_out))) : this.onData(a.shrinkBuf(k.output, k.next_out)));
          } while ((0 < k.avail_in || k.avail_out === 0) && v !== 1);
          return w === 4 ? (v = o.deflateEnd(this.strm), this.onEnd(v), this.ended = !0, v === _) : w !== 2 || (this.onEnd(_), !(k.avail_out = 0));
        }, n.prototype.onData = function(i) {
          this.chunks.push(i);
        }, n.prototype.onEnd = function(i) {
          i === _ && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = a.flattenChunks(this.chunks)), this.chunks = [], this.err = i, this.msg = this.strm.msg;
        }, p.Deflate = n, p.deflate = u, p.deflateRaw = function(i, f) {
          return (f = f || {}).raw = !0, u(i, f);
        }, p.gzip = function(i, f) {
          return (f = f || {}).gzip = !0, u(i, f);
        };
      }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/deflate": 46, "./zlib/messages": 51, "./zlib/zstream": 53 }], 40: [function(c, S, p) {
        var o = c("./zlib/inflate"), a = c("./utils/common"), r = c("./utils/strings"), l = c("./zlib/constants"), g = c("./zlib/messages"), x = c("./zlib/zstream"), _ = c("./zlib/gzheader"), b = Object.prototype.toString;
        function s(n) {
          if (!(this instanceof s)) return new s(n);
          this.options = a.assign({ chunkSize: 16384, windowBits: 0, to: "" }, n || {});
          var u = this.options;
          u.raw && 0 <= u.windowBits && u.windowBits < 16 && (u.windowBits = -u.windowBits, u.windowBits === 0 && (u.windowBits = -15)), !(0 <= u.windowBits && u.windowBits < 16) || n && n.windowBits || (u.windowBits += 32), 15 < u.windowBits && u.windowBits < 48 && (15 & u.windowBits) == 0 && (u.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new x(), this.strm.avail_out = 0;
          var i = o.inflateInit2(this.strm, u.windowBits);
          if (i !== l.Z_OK) throw new Error(g[i]);
          this.header = new _(), o.inflateGetHeader(this.strm, this.header);
        }
        function h(n, u) {
          var i = new s(u);
          if (i.push(n, !0), i.err) throw i.msg || g[i.err];
          return i.result;
        }
        s.prototype.push = function(n, u) {
          var i, f, v, w, k, B, z = this.strm, P = this.options.chunkSize, I = this.options.dictionary, M = !1;
          if (this.ended) return !1;
          f = u === ~~u ? u : u === !0 ? l.Z_FINISH : l.Z_NO_FLUSH, typeof n == "string" ? z.input = r.binstring2buf(n) : b.call(n) === "[object ArrayBuffer]" ? z.input = new Uint8Array(n) : z.input = n, z.next_in = 0, z.avail_in = z.input.length;
          do {
            if (z.avail_out === 0 && (z.output = new a.Buf8(P), z.next_out = 0, z.avail_out = P), (i = o.inflate(z, l.Z_NO_FLUSH)) === l.Z_NEED_DICT && I && (B = typeof I == "string" ? r.string2buf(I) : b.call(I) === "[object ArrayBuffer]" ? new Uint8Array(I) : I, i = o.inflateSetDictionary(this.strm, B)), i === l.Z_BUF_ERROR && M === !0 && (i = l.Z_OK, M = !1), i !== l.Z_STREAM_END && i !== l.Z_OK) return this.onEnd(i), !(this.ended = !0);
            z.next_out && (z.avail_out !== 0 && i !== l.Z_STREAM_END && (z.avail_in !== 0 || f !== l.Z_FINISH && f !== l.Z_SYNC_FLUSH) || (this.options.to === "string" ? (v = r.utf8border(z.output, z.next_out), w = z.next_out - v, k = r.buf2string(z.output, v), z.next_out = w, z.avail_out = P - w, w && a.arraySet(z.output, z.output, v, w, 0), this.onData(k)) : this.onData(a.shrinkBuf(z.output, z.next_out)))), z.avail_in === 0 && z.avail_out === 0 && (M = !0);
          } while ((0 < z.avail_in || z.avail_out === 0) && i !== l.Z_STREAM_END);
          return i === l.Z_STREAM_END && (f = l.Z_FINISH), f === l.Z_FINISH ? (i = o.inflateEnd(this.strm), this.onEnd(i), this.ended = !0, i === l.Z_OK) : f !== l.Z_SYNC_FLUSH || (this.onEnd(l.Z_OK), !(z.avail_out = 0));
        }, s.prototype.onData = function(n) {
          this.chunks.push(n);
        }, s.prototype.onEnd = function(n) {
          n === l.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = a.flattenChunks(this.chunks)), this.chunks = [], this.err = n, this.msg = this.strm.msg;
        }, p.Inflate = s, p.inflate = h, p.inflateRaw = function(n, u) {
          return (u = u || {}).raw = !0, h(n, u);
        }, p.ungzip = h;
      }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/constants": 44, "./zlib/gzheader": 47, "./zlib/inflate": 49, "./zlib/messages": 51, "./zlib/zstream": 53 }], 41: [function(c, S, p) {
        var o = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
        p.assign = function(l) {
          for (var g = Array.prototype.slice.call(arguments, 1); g.length; ) {
            var x = g.shift();
            if (x) {
              if (typeof x != "object") throw new TypeError(x + "must be non-object");
              for (var _ in x) x.hasOwnProperty(_) && (l[_] = x[_]);
            }
          }
          return l;
        }, p.shrinkBuf = function(l, g) {
          return l.length === g ? l : l.subarray ? l.subarray(0, g) : (l.length = g, l);
        };
        var a = { arraySet: function(l, g, x, _, b) {
          if (g.subarray && l.subarray) l.set(g.subarray(x, x + _), b);
          else for (var s = 0; s < _; s++) l[b + s] = g[x + s];
        }, flattenChunks: function(l) {
          var g, x, _, b, s, h;
          for (g = _ = 0, x = l.length; g < x; g++) _ += l[g].length;
          for (h = new Uint8Array(_), g = b = 0, x = l.length; g < x; g++) s = l[g], h.set(s, b), b += s.length;
          return h;
        } }, r = { arraySet: function(l, g, x, _, b) {
          for (var s = 0; s < _; s++) l[b + s] = g[x + s];
        }, flattenChunks: function(l) {
          return [].concat.apply([], l);
        } };
        p.setTyped = function(l) {
          l ? (p.Buf8 = Uint8Array, p.Buf16 = Uint16Array, p.Buf32 = Int32Array, p.assign(p, a)) : (p.Buf8 = Array, p.Buf16 = Array, p.Buf32 = Array, p.assign(p, r));
        }, p.setTyped(o);
      }, {}], 42: [function(c, S, p) {
        var o = c("./common"), a = !0, r = !0;
        try {
          String.fromCharCode.apply(null, [0]);
        } catch {
          a = !1;
        }
        try {
          String.fromCharCode.apply(null, new Uint8Array(1));
        } catch {
          r = !1;
        }
        for (var l = new o.Buf8(256), g = 0; g < 256; g++) l[g] = 252 <= g ? 6 : 248 <= g ? 5 : 240 <= g ? 4 : 224 <= g ? 3 : 192 <= g ? 2 : 1;
        function x(_, b) {
          if (b < 65537 && (_.subarray && r || !_.subarray && a)) return String.fromCharCode.apply(null, o.shrinkBuf(_, b));
          for (var s = "", h = 0; h < b; h++) s += String.fromCharCode(_[h]);
          return s;
        }
        l[254] = l[254] = 1, p.string2buf = function(_) {
          var b, s, h, n, u, i = _.length, f = 0;
          for (n = 0; n < i; n++) (64512 & (s = _.charCodeAt(n))) == 55296 && n + 1 < i && (64512 & (h = _.charCodeAt(n + 1))) == 56320 && (s = 65536 + (s - 55296 << 10) + (h - 56320), n++), f += s < 128 ? 1 : s < 2048 ? 2 : s < 65536 ? 3 : 4;
          for (b = new o.Buf8(f), n = u = 0; u < f; n++) (64512 & (s = _.charCodeAt(n))) == 55296 && n + 1 < i && (64512 & (h = _.charCodeAt(n + 1))) == 56320 && (s = 65536 + (s - 55296 << 10) + (h - 56320), n++), s < 128 ? b[u++] = s : (s < 2048 ? b[u++] = 192 | s >>> 6 : (s < 65536 ? b[u++] = 224 | s >>> 12 : (b[u++] = 240 | s >>> 18, b[u++] = 128 | s >>> 12 & 63), b[u++] = 128 | s >>> 6 & 63), b[u++] = 128 | 63 & s);
          return b;
        }, p.buf2binstring = function(_) {
          return x(_, _.length);
        }, p.binstring2buf = function(_) {
          for (var b = new o.Buf8(_.length), s = 0, h = b.length; s < h; s++) b[s] = _.charCodeAt(s);
          return b;
        }, p.buf2string = function(_, b) {
          var s, h, n, u, i = b || _.length, f = new Array(2 * i);
          for (s = h = 0; s < i; ) if ((n = _[s++]) < 128) f[h++] = n;
          else if (4 < (u = l[n])) f[h++] = 65533, s += u - 1;
          else {
            for (n &= u === 2 ? 31 : u === 3 ? 15 : 7; 1 < u && s < i; ) n = n << 6 | 63 & _[s++], u--;
            1 < u ? f[h++] = 65533 : n < 65536 ? f[h++] = n : (n -= 65536, f[h++] = 55296 | n >> 10 & 1023, f[h++] = 56320 | 1023 & n);
          }
          return x(f, h);
        }, p.utf8border = function(_, b) {
          var s;
          for ((b = b || _.length) > _.length && (b = _.length), s = b - 1; 0 <= s && (192 & _[s]) == 128; ) s--;
          return s < 0 || s === 0 ? b : s + l[_[s]] > b ? s : b;
        };
      }, { "./common": 41 }], 43: [function(c, S, p) {
        S.exports = function(o, a, r, l) {
          for (var g = 65535 & o | 0, x = o >>> 16 & 65535 | 0, _ = 0; r !== 0; ) {
            for (r -= _ = 2e3 < r ? 2e3 : r; x = x + (g = g + a[l++] | 0) | 0, --_; ) ;
            g %= 65521, x %= 65521;
          }
          return g | x << 16 | 0;
        };
      }, {}], 44: [function(c, S, p) {
        S.exports = { Z_NO_FLUSH: 0, Z_PARTIAL_FLUSH: 1, Z_SYNC_FLUSH: 2, Z_FULL_FLUSH: 3, Z_FINISH: 4, Z_BLOCK: 5, Z_TREES: 6, Z_OK: 0, Z_STREAM_END: 1, Z_NEED_DICT: 2, Z_ERRNO: -1, Z_STREAM_ERROR: -2, Z_DATA_ERROR: -3, Z_BUF_ERROR: -5, Z_NO_COMPRESSION: 0, Z_BEST_SPEED: 1, Z_BEST_COMPRESSION: 9, Z_DEFAULT_COMPRESSION: -1, Z_FILTERED: 1, Z_HUFFMAN_ONLY: 2, Z_RLE: 3, Z_FIXED: 4, Z_DEFAULT_STRATEGY: 0, Z_BINARY: 0, Z_TEXT: 1, Z_UNKNOWN: 2, Z_DEFLATED: 8 };
      }, {}], 45: [function(c, S, p) {
        var o = (function() {
          for (var a, r = [], l = 0; l < 256; l++) {
            a = l;
            for (var g = 0; g < 8; g++) a = 1 & a ? 3988292384 ^ a >>> 1 : a >>> 1;
            r[l] = a;
          }
          return r;
        })();
        S.exports = function(a, r, l, g) {
          var x = o, _ = g + l;
          a ^= -1;
          for (var b = g; b < _; b++) a = a >>> 8 ^ x[255 & (a ^ r[b])];
          return -1 ^ a;
        };
      }, {}], 46: [function(c, S, p) {
        var o, a = c("../utils/common"), r = c("./trees"), l = c("./adler32"), g = c("./crc32"), x = c("./messages"), _ = 0, b = 4, s = 0, h = -2, n = -1, u = 4, i = 2, f = 8, v = 9, w = 286, k = 30, B = 19, z = 2 * w + 1, P = 15, I = 3, M = 258, Y = M + I + 1, y = 42, R = 113, e = 1, U = 2, V = 3, j = 4;
        function tt(t, D) {
          return t.msg = x[D], D;
        }
        function W(t) {
          return (t << 1) - (4 < t ? 9 : 0);
        }
        function Q(t) {
          for (var D = t.length; 0 <= --D; ) t[D] = 0;
        }
        function T(t) {
          var D = t.state, O = D.pending;
          O > t.avail_out && (O = t.avail_out), O !== 0 && (a.arraySet(t.output, D.pending_buf, D.pending_out, O, t.next_out), t.next_out += O, D.pending_out += O, t.total_out += O, t.avail_out -= O, D.pending -= O, D.pending === 0 && (D.pending_out = 0));
        }
        function A(t, D) {
          r._tr_flush_block(t, 0 <= t.block_start ? t.block_start : -1, t.strstart - t.block_start, D), t.block_start = t.strstart, T(t.strm);
        }
        function X(t, D) {
          t.pending_buf[t.pending++] = D;
        }
        function K(t, D) {
          t.pending_buf[t.pending++] = D >>> 8 & 255, t.pending_buf[t.pending++] = 255 & D;
        }
        function G(t, D) {
          var O, m, d = t.max_chain_length, C = t.strstart, L = t.prev_length, F = t.nice_match, E = t.strstart > t.w_size - Y ? t.strstart - (t.w_size - Y) : 0, $ = t.window, J = t.w_mask, Z = t.prev, q = t.strstart + M, it = $[C + L - 1], rt = $[C + L];
          t.prev_length >= t.good_match && (d >>= 2), F > t.lookahead && (F = t.lookahead);
          do
            if ($[(O = D) + L] === rt && $[O + L - 1] === it && $[O] === $[C] && $[++O] === $[C + 1]) {
              C += 2, O++;
              do
                ;
              while ($[++C] === $[++O] && $[++C] === $[++O] && $[++C] === $[++O] && $[++C] === $[++O] && $[++C] === $[++O] && $[++C] === $[++O] && $[++C] === $[++O] && $[++C] === $[++O] && C < q);
              if (m = M - (q - C), C = q - M, L < m) {
                if (t.match_start = D, F <= (L = m)) break;
                it = $[C + L - 1], rt = $[C + L];
              }
            }
          while ((D = Z[D & J]) > E && --d != 0);
          return L <= t.lookahead ? L : t.lookahead;
        }
        function at(t) {
          var D, O, m, d, C, L, F, E, $, J, Z = t.w_size;
          do {
            if (d = t.window_size - t.lookahead - t.strstart, t.strstart >= Z + (Z - Y)) {
              for (a.arraySet(t.window, t.window, Z, Z, 0), t.match_start -= Z, t.strstart -= Z, t.block_start -= Z, D = O = t.hash_size; m = t.head[--D], t.head[D] = Z <= m ? m - Z : 0, --O; ) ;
              for (D = O = Z; m = t.prev[--D], t.prev[D] = Z <= m ? m - Z : 0, --O; ) ;
              d += Z;
            }
            if (t.strm.avail_in === 0) break;
            if (L = t.strm, F = t.window, E = t.strstart + t.lookahead, $ = d, J = void 0, J = L.avail_in, $ < J && (J = $), O = J === 0 ? 0 : (L.avail_in -= J, a.arraySet(F, L.input, L.next_in, J, E), L.state.wrap === 1 ? L.adler = l(L.adler, F, J, E) : L.state.wrap === 2 && (L.adler = g(L.adler, F, J, E)), L.next_in += J, L.total_in += J, J), t.lookahead += O, t.lookahead + t.insert >= I) for (C = t.strstart - t.insert, t.ins_h = t.window[C], t.ins_h = (t.ins_h << t.hash_shift ^ t.window[C + 1]) & t.hash_mask; t.insert && (t.ins_h = (t.ins_h << t.hash_shift ^ t.window[C + I - 1]) & t.hash_mask, t.prev[C & t.w_mask] = t.head[t.ins_h], t.head[t.ins_h] = C, C++, t.insert--, !(t.lookahead + t.insert < I)); ) ;
          } while (t.lookahead < Y && t.strm.avail_in !== 0);
        }
        function ct(t, D) {
          for (var O, m; ; ) {
            if (t.lookahead < Y) {
              if (at(t), t.lookahead < Y && D === _) return e;
              if (t.lookahead === 0) break;
            }
            if (O = 0, t.lookahead >= I && (t.ins_h = (t.ins_h << t.hash_shift ^ t.window[t.strstart + I - 1]) & t.hash_mask, O = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h], t.head[t.ins_h] = t.strstart), O !== 0 && t.strstart - O <= t.w_size - Y && (t.match_length = G(t, O)), t.match_length >= I) if (m = r._tr_tally(t, t.strstart - t.match_start, t.match_length - I), t.lookahead -= t.match_length, t.match_length <= t.max_lazy_match && t.lookahead >= I) {
              for (t.match_length--; t.strstart++, t.ins_h = (t.ins_h << t.hash_shift ^ t.window[t.strstart + I - 1]) & t.hash_mask, O = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h], t.head[t.ins_h] = t.strstart, --t.match_length != 0; ) ;
              t.strstart++;
            } else t.strstart += t.match_length, t.match_length = 0, t.ins_h = t.window[t.strstart], t.ins_h = (t.ins_h << t.hash_shift ^ t.window[t.strstart + 1]) & t.hash_mask;
            else m = r._tr_tally(t, 0, t.window[t.strstart]), t.lookahead--, t.strstart++;
            if (m && (A(t, !1), t.strm.avail_out === 0)) return e;
          }
          return t.insert = t.strstart < I - 1 ? t.strstart : I - 1, D === b ? (A(t, !0), t.strm.avail_out === 0 ? V : j) : t.last_lit && (A(t, !1), t.strm.avail_out === 0) ? e : U;
        }
        function et(t, D) {
          for (var O, m, d; ; ) {
            if (t.lookahead < Y) {
              if (at(t), t.lookahead < Y && D === _) return e;
              if (t.lookahead === 0) break;
            }
            if (O = 0, t.lookahead >= I && (t.ins_h = (t.ins_h << t.hash_shift ^ t.window[t.strstart + I - 1]) & t.hash_mask, O = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h], t.head[t.ins_h] = t.strstart), t.prev_length = t.match_length, t.prev_match = t.match_start, t.match_length = I - 1, O !== 0 && t.prev_length < t.max_lazy_match && t.strstart - O <= t.w_size - Y && (t.match_length = G(t, O), t.match_length <= 5 && (t.strategy === 1 || t.match_length === I && 4096 < t.strstart - t.match_start) && (t.match_length = I - 1)), t.prev_length >= I && t.match_length <= t.prev_length) {
              for (d = t.strstart + t.lookahead - I, m = r._tr_tally(t, t.strstart - 1 - t.prev_match, t.prev_length - I), t.lookahead -= t.prev_length - 1, t.prev_length -= 2; ++t.strstart <= d && (t.ins_h = (t.ins_h << t.hash_shift ^ t.window[t.strstart + I - 1]) & t.hash_mask, O = t.prev[t.strstart & t.w_mask] = t.head[t.ins_h], t.head[t.ins_h] = t.strstart), --t.prev_length != 0; ) ;
              if (t.match_available = 0, t.match_length = I - 1, t.strstart++, m && (A(t, !1), t.strm.avail_out === 0)) return e;
            } else if (t.match_available) {
              if ((m = r._tr_tally(t, 0, t.window[t.strstart - 1])) && A(t, !1), t.strstart++, t.lookahead--, t.strm.avail_out === 0) return e;
            } else t.match_available = 1, t.strstart++, t.lookahead--;
          }
          return t.match_available && (m = r._tr_tally(t, 0, t.window[t.strstart - 1]), t.match_available = 0), t.insert = t.strstart < I - 1 ? t.strstart : I - 1, D === b ? (A(t, !0), t.strm.avail_out === 0 ? V : j) : t.last_lit && (A(t, !1), t.strm.avail_out === 0) ? e : U;
        }
        function nt(t, D, O, m, d) {
          this.good_length = t, this.max_lazy = D, this.nice_length = O, this.max_chain = m, this.func = d;
        }
        function lt() {
          this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = f, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new a.Buf16(2 * z), this.dyn_dtree = new a.Buf16(2 * (2 * k + 1)), this.bl_tree = new a.Buf16(2 * (2 * B + 1)), Q(this.dyn_ltree), Q(this.dyn_dtree), Q(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new a.Buf16(P + 1), this.heap = new a.Buf16(2 * w + 1), Q(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new a.Buf16(2 * w + 1), Q(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
        }
        function st(t) {
          var D;
          return t && t.state ? (t.total_in = t.total_out = 0, t.data_type = i, (D = t.state).pending = 0, D.pending_out = 0, D.wrap < 0 && (D.wrap = -D.wrap), D.status = D.wrap ? y : R, t.adler = D.wrap === 2 ? 0 : 1, D.last_flush = _, r._tr_init(D), s) : tt(t, h);
        }
        function ht(t) {
          var D = st(t);
          return D === s && (function(O) {
            O.window_size = 2 * O.w_size, Q(O.head), O.max_lazy_match = o[O.level].max_lazy, O.good_match = o[O.level].good_length, O.nice_match = o[O.level].nice_length, O.max_chain_length = o[O.level].max_chain, O.strstart = 0, O.block_start = 0, O.lookahead = 0, O.insert = 0, O.match_length = O.prev_length = I - 1, O.match_available = 0, O.ins_h = 0;
          })(t.state), D;
        }
        function ft(t, D, O, m, d, C) {
          if (!t) return h;
          var L = 1;
          if (D === n && (D = 6), m < 0 ? (L = 0, m = -m) : 15 < m && (L = 2, m -= 16), d < 1 || v < d || O !== f || m < 8 || 15 < m || D < 0 || 9 < D || C < 0 || u < C) return tt(t, h);
          m === 8 && (m = 9);
          var F = new lt();
          return (t.state = F).strm = t, F.wrap = L, F.gzhead = null, F.w_bits = m, F.w_size = 1 << F.w_bits, F.w_mask = F.w_size - 1, F.hash_bits = d + 7, F.hash_size = 1 << F.hash_bits, F.hash_mask = F.hash_size - 1, F.hash_shift = ~~((F.hash_bits + I - 1) / I), F.window = new a.Buf8(2 * F.w_size), F.head = new a.Buf16(F.hash_size), F.prev = new a.Buf16(F.w_size), F.lit_bufsize = 1 << d + 6, F.pending_buf_size = 4 * F.lit_bufsize, F.pending_buf = new a.Buf8(F.pending_buf_size), F.d_buf = 1 * F.lit_bufsize, F.l_buf = 3 * F.lit_bufsize, F.level = D, F.strategy = C, F.method = O, ht(t);
        }
        o = [new nt(0, 0, 0, 0, function(t, D) {
          var O = 65535;
          for (O > t.pending_buf_size - 5 && (O = t.pending_buf_size - 5); ; ) {
            if (t.lookahead <= 1) {
              if (at(t), t.lookahead === 0 && D === _) return e;
              if (t.lookahead === 0) break;
            }
            t.strstart += t.lookahead, t.lookahead = 0;
            var m = t.block_start + O;
            if ((t.strstart === 0 || t.strstart >= m) && (t.lookahead = t.strstart - m, t.strstart = m, A(t, !1), t.strm.avail_out === 0) || t.strstart - t.block_start >= t.w_size - Y && (A(t, !1), t.strm.avail_out === 0)) return e;
          }
          return t.insert = 0, D === b ? (A(t, !0), t.strm.avail_out === 0 ? V : j) : (t.strstart > t.block_start && (A(t, !1), t.strm.avail_out), e);
        }), new nt(4, 4, 8, 4, ct), new nt(4, 5, 16, 8, ct), new nt(4, 6, 32, 32, ct), new nt(4, 4, 16, 16, et), new nt(8, 16, 32, 32, et), new nt(8, 16, 128, 128, et), new nt(8, 32, 128, 256, et), new nt(32, 128, 258, 1024, et), new nt(32, 258, 258, 4096, et)], p.deflateInit = function(t, D) {
          return ft(t, D, f, 15, 8, 0);
        }, p.deflateInit2 = ft, p.deflateReset = ht, p.deflateResetKeep = st, p.deflateSetHeader = function(t, D) {
          return t && t.state ? t.state.wrap !== 2 ? h : (t.state.gzhead = D, s) : h;
        }, p.deflate = function(t, D) {
          var O, m, d, C;
          if (!t || !t.state || 5 < D || D < 0) return t ? tt(t, h) : h;
          if (m = t.state, !t.output || !t.input && t.avail_in !== 0 || m.status === 666 && D !== b) return tt(t, t.avail_out === 0 ? -5 : h);
          if (m.strm = t, O = m.last_flush, m.last_flush = D, m.status === y) if (m.wrap === 2) t.adler = 0, X(m, 31), X(m, 139), X(m, 8), m.gzhead ? (X(m, (m.gzhead.text ? 1 : 0) + (m.gzhead.hcrc ? 2 : 0) + (m.gzhead.extra ? 4 : 0) + (m.gzhead.name ? 8 : 0) + (m.gzhead.comment ? 16 : 0)), X(m, 255 & m.gzhead.time), X(m, m.gzhead.time >> 8 & 255), X(m, m.gzhead.time >> 16 & 255), X(m, m.gzhead.time >> 24 & 255), X(m, m.level === 9 ? 2 : 2 <= m.strategy || m.level < 2 ? 4 : 0), X(m, 255 & m.gzhead.os), m.gzhead.extra && m.gzhead.extra.length && (X(m, 255 & m.gzhead.extra.length), X(m, m.gzhead.extra.length >> 8 & 255)), m.gzhead.hcrc && (t.adler = g(t.adler, m.pending_buf, m.pending, 0)), m.gzindex = 0, m.status = 69) : (X(m, 0), X(m, 0), X(m, 0), X(m, 0), X(m, 0), X(m, m.level === 9 ? 2 : 2 <= m.strategy || m.level < 2 ? 4 : 0), X(m, 3), m.status = R);
          else {
            var L = f + (m.w_bits - 8 << 4) << 8;
            L |= (2 <= m.strategy || m.level < 2 ? 0 : m.level < 6 ? 1 : m.level === 6 ? 2 : 3) << 6, m.strstart !== 0 && (L |= 32), L += 31 - L % 31, m.status = R, K(m, L), m.strstart !== 0 && (K(m, t.adler >>> 16), K(m, 65535 & t.adler)), t.adler = 1;
          }
          if (m.status === 69) if (m.gzhead.extra) {
            for (d = m.pending; m.gzindex < (65535 & m.gzhead.extra.length) && (m.pending !== m.pending_buf_size || (m.gzhead.hcrc && m.pending > d && (t.adler = g(t.adler, m.pending_buf, m.pending - d, d)), T(t), d = m.pending, m.pending !== m.pending_buf_size)); ) X(m, 255 & m.gzhead.extra[m.gzindex]), m.gzindex++;
            m.gzhead.hcrc && m.pending > d && (t.adler = g(t.adler, m.pending_buf, m.pending - d, d)), m.gzindex === m.gzhead.extra.length && (m.gzindex = 0, m.status = 73);
          } else m.status = 73;
          if (m.status === 73) if (m.gzhead.name) {
            d = m.pending;
            do {
              if (m.pending === m.pending_buf_size && (m.gzhead.hcrc && m.pending > d && (t.adler = g(t.adler, m.pending_buf, m.pending - d, d)), T(t), d = m.pending, m.pending === m.pending_buf_size)) {
                C = 1;
                break;
              }
              C = m.gzindex < m.gzhead.name.length ? 255 & m.gzhead.name.charCodeAt(m.gzindex++) : 0, X(m, C);
            } while (C !== 0);
            m.gzhead.hcrc && m.pending > d && (t.adler = g(t.adler, m.pending_buf, m.pending - d, d)), C === 0 && (m.gzindex = 0, m.status = 91);
          } else m.status = 91;
          if (m.status === 91) if (m.gzhead.comment) {
            d = m.pending;
            do {
              if (m.pending === m.pending_buf_size && (m.gzhead.hcrc && m.pending > d && (t.adler = g(t.adler, m.pending_buf, m.pending - d, d)), T(t), d = m.pending, m.pending === m.pending_buf_size)) {
                C = 1;
                break;
              }
              C = m.gzindex < m.gzhead.comment.length ? 255 & m.gzhead.comment.charCodeAt(m.gzindex++) : 0, X(m, C);
            } while (C !== 0);
            m.gzhead.hcrc && m.pending > d && (t.adler = g(t.adler, m.pending_buf, m.pending - d, d)), C === 0 && (m.status = 103);
          } else m.status = 103;
          if (m.status === 103 && (m.gzhead.hcrc ? (m.pending + 2 > m.pending_buf_size && T(t), m.pending + 2 <= m.pending_buf_size && (X(m, 255 & t.adler), X(m, t.adler >> 8 & 255), t.adler = 0, m.status = R)) : m.status = R), m.pending !== 0) {
            if (T(t), t.avail_out === 0) return m.last_flush = -1, s;
          } else if (t.avail_in === 0 && W(D) <= W(O) && D !== b) return tt(t, -5);
          if (m.status === 666 && t.avail_in !== 0) return tt(t, -5);
          if (t.avail_in !== 0 || m.lookahead !== 0 || D !== _ && m.status !== 666) {
            var F = m.strategy === 2 ? (function(E, $) {
              for (var J; ; ) {
                if (E.lookahead === 0 && (at(E), E.lookahead === 0)) {
                  if ($ === _) return e;
                  break;
                }
                if (E.match_length = 0, J = r._tr_tally(E, 0, E.window[E.strstart]), E.lookahead--, E.strstart++, J && (A(E, !1), E.strm.avail_out === 0)) return e;
              }
              return E.insert = 0, $ === b ? (A(E, !0), E.strm.avail_out === 0 ? V : j) : E.last_lit && (A(E, !1), E.strm.avail_out === 0) ? e : U;
            })(m, D) : m.strategy === 3 ? (function(E, $) {
              for (var J, Z, q, it, rt = E.window; ; ) {
                if (E.lookahead <= M) {
                  if (at(E), E.lookahead <= M && $ === _) return e;
                  if (E.lookahead === 0) break;
                }
                if (E.match_length = 0, E.lookahead >= I && 0 < E.strstart && (Z = rt[q = E.strstart - 1]) === rt[++q] && Z === rt[++q] && Z === rt[++q]) {
                  it = E.strstart + M;
                  do
                    ;
                  while (Z === rt[++q] && Z === rt[++q] && Z === rt[++q] && Z === rt[++q] && Z === rt[++q] && Z === rt[++q] && Z === rt[++q] && Z === rt[++q] && q < it);
                  E.match_length = M - (it - q), E.match_length > E.lookahead && (E.match_length = E.lookahead);
                }
                if (E.match_length >= I ? (J = r._tr_tally(E, 1, E.match_length - I), E.lookahead -= E.match_length, E.strstart += E.match_length, E.match_length = 0) : (J = r._tr_tally(E, 0, E.window[E.strstart]), E.lookahead--, E.strstart++), J && (A(E, !1), E.strm.avail_out === 0)) return e;
              }
              return E.insert = 0, $ === b ? (A(E, !0), E.strm.avail_out === 0 ? V : j) : E.last_lit && (A(E, !1), E.strm.avail_out === 0) ? e : U;
            })(m, D) : o[m.level].func(m, D);
            if (F !== V && F !== j || (m.status = 666), F === e || F === V) return t.avail_out === 0 && (m.last_flush = -1), s;
            if (F === U && (D === 1 ? r._tr_align(m) : D !== 5 && (r._tr_stored_block(m, 0, 0, !1), D === 3 && (Q(m.head), m.lookahead === 0 && (m.strstart = 0, m.block_start = 0, m.insert = 0))), T(t), t.avail_out === 0)) return m.last_flush = -1, s;
          }
          return D !== b ? s : m.wrap <= 0 ? 1 : (m.wrap === 2 ? (X(m, 255 & t.adler), X(m, t.adler >> 8 & 255), X(m, t.adler >> 16 & 255), X(m, t.adler >> 24 & 255), X(m, 255 & t.total_in), X(m, t.total_in >> 8 & 255), X(m, t.total_in >> 16 & 255), X(m, t.total_in >> 24 & 255)) : (K(m, t.adler >>> 16), K(m, 65535 & t.adler)), T(t), 0 < m.wrap && (m.wrap = -m.wrap), m.pending !== 0 ? s : 1);
        }, p.deflateEnd = function(t) {
          var D;
          return t && t.state ? (D = t.state.status) !== y && D !== 69 && D !== 73 && D !== 91 && D !== 103 && D !== R && D !== 666 ? tt(t, h) : (t.state = null, D === R ? tt(t, -3) : s) : h;
        }, p.deflateSetDictionary = function(t, D) {
          var O, m, d, C, L, F, E, $, J = D.length;
          if (!t || !t.state || (C = (O = t.state).wrap) === 2 || C === 1 && O.status !== y || O.lookahead) return h;
          for (C === 1 && (t.adler = l(t.adler, D, J, 0)), O.wrap = 0, J >= O.w_size && (C === 0 && (Q(O.head), O.strstart = 0, O.block_start = 0, O.insert = 0), $ = new a.Buf8(O.w_size), a.arraySet($, D, J - O.w_size, O.w_size, 0), D = $, J = O.w_size), L = t.avail_in, F = t.next_in, E = t.input, t.avail_in = J, t.next_in = 0, t.input = D, at(O); O.lookahead >= I; ) {
            for (m = O.strstart, d = O.lookahead - (I - 1); O.ins_h = (O.ins_h << O.hash_shift ^ O.window[m + I - 1]) & O.hash_mask, O.prev[m & O.w_mask] = O.head[O.ins_h], O.head[O.ins_h] = m, m++, --d; ) ;
            O.strstart = m, O.lookahead = I - 1, at(O);
          }
          return O.strstart += O.lookahead, O.block_start = O.strstart, O.insert = O.lookahead, O.lookahead = 0, O.match_length = O.prev_length = I - 1, O.match_available = 0, t.next_in = F, t.input = E, t.avail_in = L, O.wrap = C, s;
        }, p.deflateInfo = "pako deflate (from Nodeca project)";
      }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./messages": 51, "./trees": 52 }], 47: [function(c, S, p) {
        S.exports = function() {
          this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
        };
      }, {}], 48: [function(c, S, p) {
        S.exports = function(o, a) {
          var r, l, g, x, _, b, s, h, n, u, i, f, v, w, k, B, z, P, I, M, Y, y, R, e, U;
          r = o.state, l = o.next_in, e = o.input, g = l + (o.avail_in - 5), x = o.next_out, U = o.output, _ = x - (a - o.avail_out), b = x + (o.avail_out - 257), s = r.dmax, h = r.wsize, n = r.whave, u = r.wnext, i = r.window, f = r.hold, v = r.bits, w = r.lencode, k = r.distcode, B = (1 << r.lenbits) - 1, z = (1 << r.distbits) - 1;
          t: do {
            v < 15 && (f += e[l++] << v, v += 8, f += e[l++] << v, v += 8), P = w[f & B];
            e: for (; ; ) {
              if (f >>>= I = P >>> 24, v -= I, (I = P >>> 16 & 255) === 0) U[x++] = 65535 & P;
              else {
                if (!(16 & I)) {
                  if ((64 & I) == 0) {
                    P = w[(65535 & P) + (f & (1 << I) - 1)];
                    continue e;
                  }
                  if (32 & I) {
                    r.mode = 12;
                    break t;
                  }
                  o.msg = "invalid literal/length code", r.mode = 30;
                  break t;
                }
                M = 65535 & P, (I &= 15) && (v < I && (f += e[l++] << v, v += 8), M += f & (1 << I) - 1, f >>>= I, v -= I), v < 15 && (f += e[l++] << v, v += 8, f += e[l++] << v, v += 8), P = k[f & z];
                r: for (; ; ) {
                  if (f >>>= I = P >>> 24, v -= I, !(16 & (I = P >>> 16 & 255))) {
                    if ((64 & I) == 0) {
                      P = k[(65535 & P) + (f & (1 << I) - 1)];
                      continue r;
                    }
                    o.msg = "invalid distance code", r.mode = 30;
                    break t;
                  }
                  if (Y = 65535 & P, v < (I &= 15) && (f += e[l++] << v, (v += 8) < I && (f += e[l++] << v, v += 8)), s < (Y += f & (1 << I) - 1)) {
                    o.msg = "invalid distance too far back", r.mode = 30;
                    break t;
                  }
                  if (f >>>= I, v -= I, (I = x - _) < Y) {
                    if (n < (I = Y - I) && r.sane) {
                      o.msg = "invalid distance too far back", r.mode = 30;
                      break t;
                    }
                    if (R = i, (y = 0) === u) {
                      if (y += h - I, I < M) {
                        for (M -= I; U[x++] = i[y++], --I; ) ;
                        y = x - Y, R = U;
                      }
                    } else if (u < I) {
                      if (y += h + u - I, (I -= u) < M) {
                        for (M -= I; U[x++] = i[y++], --I; ) ;
                        if (y = 0, u < M) {
                          for (M -= I = u; U[x++] = i[y++], --I; ) ;
                          y = x - Y, R = U;
                        }
                      }
                    } else if (y += u - I, I < M) {
                      for (M -= I; U[x++] = i[y++], --I; ) ;
                      y = x - Y, R = U;
                    }
                    for (; 2 < M; ) U[x++] = R[y++], U[x++] = R[y++], U[x++] = R[y++], M -= 3;
                    M && (U[x++] = R[y++], 1 < M && (U[x++] = R[y++]));
                  } else {
                    for (y = x - Y; U[x++] = U[y++], U[x++] = U[y++], U[x++] = U[y++], 2 < (M -= 3); ) ;
                    M && (U[x++] = U[y++], 1 < M && (U[x++] = U[y++]));
                  }
                  break;
                }
              }
              break;
            }
          } while (l < g && x < b);
          l -= M = v >> 3, f &= (1 << (v -= M << 3)) - 1, o.next_in = l, o.next_out = x, o.avail_in = l < g ? g - l + 5 : 5 - (l - g), o.avail_out = x < b ? b - x + 257 : 257 - (x - b), r.hold = f, r.bits = v;
        };
      }, {}], 49: [function(c, S, p) {
        var o = c("../utils/common"), a = c("./adler32"), r = c("./crc32"), l = c("./inffast"), g = c("./inftrees"), x = 1, _ = 2, b = 0, s = -2, h = 1, n = 852, u = 592;
        function i(y) {
          return (y >>> 24 & 255) + (y >>> 8 & 65280) + ((65280 & y) << 8) + ((255 & y) << 24);
        }
        function f() {
          this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new o.Buf16(320), this.work = new o.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
        }
        function v(y) {
          var R;
          return y && y.state ? (R = y.state, y.total_in = y.total_out = R.total = 0, y.msg = "", R.wrap && (y.adler = 1 & R.wrap), R.mode = h, R.last = 0, R.havedict = 0, R.dmax = 32768, R.head = null, R.hold = 0, R.bits = 0, R.lencode = R.lendyn = new o.Buf32(n), R.distcode = R.distdyn = new o.Buf32(u), R.sane = 1, R.back = -1, b) : s;
        }
        function w(y) {
          var R;
          return y && y.state ? ((R = y.state).wsize = 0, R.whave = 0, R.wnext = 0, v(y)) : s;
        }
        function k(y, R) {
          var e, U;
          return y && y.state ? (U = y.state, R < 0 ? (e = 0, R = -R) : (e = 1 + (R >> 4), R < 48 && (R &= 15)), R && (R < 8 || 15 < R) ? s : (U.window !== null && U.wbits !== R && (U.window = null), U.wrap = e, U.wbits = R, w(y))) : s;
        }
        function B(y, R) {
          var e, U;
          return y ? (U = new f(), (y.state = U).window = null, (e = k(y, R)) !== b && (y.state = null), e) : s;
        }
        var z, P, I = !0;
        function M(y) {
          if (I) {
            var R;
            for (z = new o.Buf32(512), P = new o.Buf32(32), R = 0; R < 144; ) y.lens[R++] = 8;
            for (; R < 256; ) y.lens[R++] = 9;
            for (; R < 280; ) y.lens[R++] = 7;
            for (; R < 288; ) y.lens[R++] = 8;
            for (g(x, y.lens, 0, 288, z, 0, y.work, { bits: 9 }), R = 0; R < 32; ) y.lens[R++] = 5;
            g(_, y.lens, 0, 32, P, 0, y.work, { bits: 5 }), I = !1;
          }
          y.lencode = z, y.lenbits = 9, y.distcode = P, y.distbits = 5;
        }
        function Y(y, R, e, U) {
          var V, j = y.state;
          return j.window === null && (j.wsize = 1 << j.wbits, j.wnext = 0, j.whave = 0, j.window = new o.Buf8(j.wsize)), U >= j.wsize ? (o.arraySet(j.window, R, e - j.wsize, j.wsize, 0), j.wnext = 0, j.whave = j.wsize) : (U < (V = j.wsize - j.wnext) && (V = U), o.arraySet(j.window, R, e - U, V, j.wnext), (U -= V) ? (o.arraySet(j.window, R, e - U, U, 0), j.wnext = U, j.whave = j.wsize) : (j.wnext += V, j.wnext === j.wsize && (j.wnext = 0), j.whave < j.wsize && (j.whave += V))), 0;
        }
        p.inflateReset = w, p.inflateReset2 = k, p.inflateResetKeep = v, p.inflateInit = function(y) {
          return B(y, 15);
        }, p.inflateInit2 = B, p.inflate = function(y, R) {
          var e, U, V, j, tt, W, Q, T, A, X, K, G, at, ct, et, nt, lt, st, ht, ft, t, D, O, m, d = 0, C = new o.Buf8(4), L = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
          if (!y || !y.state || !y.output || !y.input && y.avail_in !== 0) return s;
          (e = y.state).mode === 12 && (e.mode = 13), tt = y.next_out, V = y.output, Q = y.avail_out, j = y.next_in, U = y.input, W = y.avail_in, T = e.hold, A = e.bits, X = W, K = Q, D = b;
          t: for (; ; ) switch (e.mode) {
            case h:
              if (e.wrap === 0) {
                e.mode = 13;
                break;
              }
              for (; A < 16; ) {
                if (W === 0) break t;
                W--, T += U[j++] << A, A += 8;
              }
              if (2 & e.wrap && T === 35615) {
                C[e.check = 0] = 255 & T, C[1] = T >>> 8 & 255, e.check = r(e.check, C, 2, 0), A = T = 0, e.mode = 2;
                break;
              }
              if (e.flags = 0, e.head && (e.head.done = !1), !(1 & e.wrap) || (((255 & T) << 8) + (T >> 8)) % 31) {
                y.msg = "incorrect header check", e.mode = 30;
                break;
              }
              if ((15 & T) != 8) {
                y.msg = "unknown compression method", e.mode = 30;
                break;
              }
              if (A -= 4, t = 8 + (15 & (T >>>= 4)), e.wbits === 0) e.wbits = t;
              else if (t > e.wbits) {
                y.msg = "invalid window size", e.mode = 30;
                break;
              }
              e.dmax = 1 << t, y.adler = e.check = 1, e.mode = 512 & T ? 10 : 12, A = T = 0;
              break;
            case 2:
              for (; A < 16; ) {
                if (W === 0) break t;
                W--, T += U[j++] << A, A += 8;
              }
              if (e.flags = T, (255 & e.flags) != 8) {
                y.msg = "unknown compression method", e.mode = 30;
                break;
              }
              if (57344 & e.flags) {
                y.msg = "unknown header flags set", e.mode = 30;
                break;
              }
              e.head && (e.head.text = T >> 8 & 1), 512 & e.flags && (C[0] = 255 & T, C[1] = T >>> 8 & 255, e.check = r(e.check, C, 2, 0)), A = T = 0, e.mode = 3;
            case 3:
              for (; A < 32; ) {
                if (W === 0) break t;
                W--, T += U[j++] << A, A += 8;
              }
              e.head && (e.head.time = T), 512 & e.flags && (C[0] = 255 & T, C[1] = T >>> 8 & 255, C[2] = T >>> 16 & 255, C[3] = T >>> 24 & 255, e.check = r(e.check, C, 4, 0)), A = T = 0, e.mode = 4;
            case 4:
              for (; A < 16; ) {
                if (W === 0) break t;
                W--, T += U[j++] << A, A += 8;
              }
              e.head && (e.head.xflags = 255 & T, e.head.os = T >> 8), 512 & e.flags && (C[0] = 255 & T, C[1] = T >>> 8 & 255, e.check = r(e.check, C, 2, 0)), A = T = 0, e.mode = 5;
            case 5:
              if (1024 & e.flags) {
                for (; A < 16; ) {
                  if (W === 0) break t;
                  W--, T += U[j++] << A, A += 8;
                }
                e.length = T, e.head && (e.head.extra_len = T), 512 & e.flags && (C[0] = 255 & T, C[1] = T >>> 8 & 255, e.check = r(e.check, C, 2, 0)), A = T = 0;
              } else e.head && (e.head.extra = null);
              e.mode = 6;
            case 6:
              if (1024 & e.flags && (W < (G = e.length) && (G = W), G && (e.head && (t = e.head.extra_len - e.length, e.head.extra || (e.head.extra = new Array(e.head.extra_len)), o.arraySet(e.head.extra, U, j, G, t)), 512 & e.flags && (e.check = r(e.check, U, G, j)), W -= G, j += G, e.length -= G), e.length)) break t;
              e.length = 0, e.mode = 7;
            case 7:
              if (2048 & e.flags) {
                if (W === 0) break t;
                for (G = 0; t = U[j + G++], e.head && t && e.length < 65536 && (e.head.name += String.fromCharCode(t)), t && G < W; ) ;
                if (512 & e.flags && (e.check = r(e.check, U, G, j)), W -= G, j += G, t) break t;
              } else e.head && (e.head.name = null);
              e.length = 0, e.mode = 8;
            case 8:
              if (4096 & e.flags) {
                if (W === 0) break t;
                for (G = 0; t = U[j + G++], e.head && t && e.length < 65536 && (e.head.comment += String.fromCharCode(t)), t && G < W; ) ;
                if (512 & e.flags && (e.check = r(e.check, U, G, j)), W -= G, j += G, t) break t;
              } else e.head && (e.head.comment = null);
              e.mode = 9;
            case 9:
              if (512 & e.flags) {
                for (; A < 16; ) {
                  if (W === 0) break t;
                  W--, T += U[j++] << A, A += 8;
                }
                if (T !== (65535 & e.check)) {
                  y.msg = "header crc mismatch", e.mode = 30;
                  break;
                }
                A = T = 0;
              }
              e.head && (e.head.hcrc = e.flags >> 9 & 1, e.head.done = !0), y.adler = e.check = 0, e.mode = 12;
              break;
            case 10:
              for (; A < 32; ) {
                if (W === 0) break t;
                W--, T += U[j++] << A, A += 8;
              }
              y.adler = e.check = i(T), A = T = 0, e.mode = 11;
            case 11:
              if (e.havedict === 0) return y.next_out = tt, y.avail_out = Q, y.next_in = j, y.avail_in = W, e.hold = T, e.bits = A, 2;
              y.adler = e.check = 1, e.mode = 12;
            case 12:
              if (R === 5 || R === 6) break t;
            case 13:
              if (e.last) {
                T >>>= 7 & A, A -= 7 & A, e.mode = 27;
                break;
              }
              for (; A < 3; ) {
                if (W === 0) break t;
                W--, T += U[j++] << A, A += 8;
              }
              switch (e.last = 1 & T, A -= 1, 3 & (T >>>= 1)) {
                case 0:
                  e.mode = 14;
                  break;
                case 1:
                  if (M(e), e.mode = 20, R !== 6) break;
                  T >>>= 2, A -= 2;
                  break t;
                case 2:
                  e.mode = 17;
                  break;
                case 3:
                  y.msg = "invalid block type", e.mode = 30;
              }
              T >>>= 2, A -= 2;
              break;
            case 14:
              for (T >>>= 7 & A, A -= 7 & A; A < 32; ) {
                if (W === 0) break t;
                W--, T += U[j++] << A, A += 8;
              }
              if ((65535 & T) != (T >>> 16 ^ 65535)) {
                y.msg = "invalid stored block lengths", e.mode = 30;
                break;
              }
              if (e.length = 65535 & T, A = T = 0, e.mode = 15, R === 6) break t;
            case 15:
              e.mode = 16;
            case 16:
              if (G = e.length) {
                if (W < G && (G = W), Q < G && (G = Q), G === 0) break t;
                o.arraySet(V, U, j, G, tt), W -= G, j += G, Q -= G, tt += G, e.length -= G;
                break;
              }
              e.mode = 12;
              break;
            case 17:
              for (; A < 14; ) {
                if (W === 0) break t;
                W--, T += U[j++] << A, A += 8;
              }
              if (e.nlen = 257 + (31 & T), T >>>= 5, A -= 5, e.ndist = 1 + (31 & T), T >>>= 5, A -= 5, e.ncode = 4 + (15 & T), T >>>= 4, A -= 4, 286 < e.nlen || 30 < e.ndist) {
                y.msg = "too many length or distance symbols", e.mode = 30;
                break;
              }
              e.have = 0, e.mode = 18;
            case 18:
              for (; e.have < e.ncode; ) {
                for (; A < 3; ) {
                  if (W === 0) break t;
                  W--, T += U[j++] << A, A += 8;
                }
                e.lens[L[e.have++]] = 7 & T, T >>>= 3, A -= 3;
              }
              for (; e.have < 19; ) e.lens[L[e.have++]] = 0;
              if (e.lencode = e.lendyn, e.lenbits = 7, O = { bits: e.lenbits }, D = g(0, e.lens, 0, 19, e.lencode, 0, e.work, O), e.lenbits = O.bits, D) {
                y.msg = "invalid code lengths set", e.mode = 30;
                break;
              }
              e.have = 0, e.mode = 19;
            case 19:
              for (; e.have < e.nlen + e.ndist; ) {
                for (; nt = (d = e.lencode[T & (1 << e.lenbits) - 1]) >>> 16 & 255, lt = 65535 & d, !((et = d >>> 24) <= A); ) {
                  if (W === 0) break t;
                  W--, T += U[j++] << A, A += 8;
                }
                if (lt < 16) T >>>= et, A -= et, e.lens[e.have++] = lt;
                else {
                  if (lt === 16) {
                    for (m = et + 2; A < m; ) {
                      if (W === 0) break t;
                      W--, T += U[j++] << A, A += 8;
                    }
                    if (T >>>= et, A -= et, e.have === 0) {
                      y.msg = "invalid bit length repeat", e.mode = 30;
                      break;
                    }
                    t = e.lens[e.have - 1], G = 3 + (3 & T), T >>>= 2, A -= 2;
                  } else if (lt === 17) {
                    for (m = et + 3; A < m; ) {
                      if (W === 0) break t;
                      W--, T += U[j++] << A, A += 8;
                    }
                    A -= et, t = 0, G = 3 + (7 & (T >>>= et)), T >>>= 3, A -= 3;
                  } else {
                    for (m = et + 7; A < m; ) {
                      if (W === 0) break t;
                      W--, T += U[j++] << A, A += 8;
                    }
                    A -= et, t = 0, G = 11 + (127 & (T >>>= et)), T >>>= 7, A -= 7;
                  }
                  if (e.have + G > e.nlen + e.ndist) {
                    y.msg = "invalid bit length repeat", e.mode = 30;
                    break;
                  }
                  for (; G--; ) e.lens[e.have++] = t;
                }
              }
              if (e.mode === 30) break;
              if (e.lens[256] === 0) {
                y.msg = "invalid code -- missing end-of-block", e.mode = 30;
                break;
              }
              if (e.lenbits = 9, O = { bits: e.lenbits }, D = g(x, e.lens, 0, e.nlen, e.lencode, 0, e.work, O), e.lenbits = O.bits, D) {
                y.msg = "invalid literal/lengths set", e.mode = 30;
                break;
              }
              if (e.distbits = 6, e.distcode = e.distdyn, O = { bits: e.distbits }, D = g(_, e.lens, e.nlen, e.ndist, e.distcode, 0, e.work, O), e.distbits = O.bits, D) {
                y.msg = "invalid distances set", e.mode = 30;
                break;
              }
              if (e.mode = 20, R === 6) break t;
            case 20:
              e.mode = 21;
            case 21:
              if (6 <= W && 258 <= Q) {
                y.next_out = tt, y.avail_out = Q, y.next_in = j, y.avail_in = W, e.hold = T, e.bits = A, l(y, K), tt = y.next_out, V = y.output, Q = y.avail_out, j = y.next_in, U = y.input, W = y.avail_in, T = e.hold, A = e.bits, e.mode === 12 && (e.back = -1);
                break;
              }
              for (e.back = 0; nt = (d = e.lencode[T & (1 << e.lenbits) - 1]) >>> 16 & 255, lt = 65535 & d, !((et = d >>> 24) <= A); ) {
                if (W === 0) break t;
                W--, T += U[j++] << A, A += 8;
              }
              if (nt && (240 & nt) == 0) {
                for (st = et, ht = nt, ft = lt; nt = (d = e.lencode[ft + ((T & (1 << st + ht) - 1) >> st)]) >>> 16 & 255, lt = 65535 & d, !(st + (et = d >>> 24) <= A); ) {
                  if (W === 0) break t;
                  W--, T += U[j++] << A, A += 8;
                }
                T >>>= st, A -= st, e.back += st;
              }
              if (T >>>= et, A -= et, e.back += et, e.length = lt, nt === 0) {
                e.mode = 26;
                break;
              }
              if (32 & nt) {
                e.back = -1, e.mode = 12;
                break;
              }
              if (64 & nt) {
                y.msg = "invalid literal/length code", e.mode = 30;
                break;
              }
              e.extra = 15 & nt, e.mode = 22;
            case 22:
              if (e.extra) {
                for (m = e.extra; A < m; ) {
                  if (W === 0) break t;
                  W--, T += U[j++] << A, A += 8;
                }
                e.length += T & (1 << e.extra) - 1, T >>>= e.extra, A -= e.extra, e.back += e.extra;
              }
              e.was = e.length, e.mode = 23;
            case 23:
              for (; nt = (d = e.distcode[T & (1 << e.distbits) - 1]) >>> 16 & 255, lt = 65535 & d, !((et = d >>> 24) <= A); ) {
                if (W === 0) break t;
                W--, T += U[j++] << A, A += 8;
              }
              if ((240 & nt) == 0) {
                for (st = et, ht = nt, ft = lt; nt = (d = e.distcode[ft + ((T & (1 << st + ht) - 1) >> st)]) >>> 16 & 255, lt = 65535 & d, !(st + (et = d >>> 24) <= A); ) {
                  if (W === 0) break t;
                  W--, T += U[j++] << A, A += 8;
                }
                T >>>= st, A -= st, e.back += st;
              }
              if (T >>>= et, A -= et, e.back += et, 64 & nt) {
                y.msg = "invalid distance code", e.mode = 30;
                break;
              }
              e.offset = lt, e.extra = 15 & nt, e.mode = 24;
            case 24:
              if (e.extra) {
                for (m = e.extra; A < m; ) {
                  if (W === 0) break t;
                  W--, T += U[j++] << A, A += 8;
                }
                e.offset += T & (1 << e.extra) - 1, T >>>= e.extra, A -= e.extra, e.back += e.extra;
              }
              if (e.offset > e.dmax) {
                y.msg = "invalid distance too far back", e.mode = 30;
                break;
              }
              e.mode = 25;
            case 25:
              if (Q === 0) break t;
              if (G = K - Q, e.offset > G) {
                if ((G = e.offset - G) > e.whave && e.sane) {
                  y.msg = "invalid distance too far back", e.mode = 30;
                  break;
                }
                at = G > e.wnext ? (G -= e.wnext, e.wsize - G) : e.wnext - G, G > e.length && (G = e.length), ct = e.window;
              } else ct = V, at = tt - e.offset, G = e.length;
              for (Q < G && (G = Q), Q -= G, e.length -= G; V[tt++] = ct[at++], --G; ) ;
              e.length === 0 && (e.mode = 21);
              break;
            case 26:
              if (Q === 0) break t;
              V[tt++] = e.length, Q--, e.mode = 21;
              break;
            case 27:
              if (e.wrap) {
                for (; A < 32; ) {
                  if (W === 0) break t;
                  W--, T |= U[j++] << A, A += 8;
                }
                if (K -= Q, y.total_out += K, e.total += K, K && (y.adler = e.check = e.flags ? r(e.check, V, K, tt - K) : a(e.check, V, K, tt - K)), K = Q, (e.flags ? T : i(T)) !== e.check) {
                  y.msg = "incorrect data check", e.mode = 30;
                  break;
                }
                A = T = 0;
              }
              e.mode = 28;
            case 28:
              if (e.wrap && e.flags) {
                for (; A < 32; ) {
                  if (W === 0) break t;
                  W--, T += U[j++] << A, A += 8;
                }
                if (T !== (4294967295 & e.total)) {
                  y.msg = "incorrect length check", e.mode = 30;
                  break;
                }
                A = T = 0;
              }
              e.mode = 29;
            case 29:
              D = 1;
              break t;
            case 30:
              D = -3;
              break t;
            case 31:
              return -4;
            case 32:
            default:
              return s;
          }
          return y.next_out = tt, y.avail_out = Q, y.next_in = j, y.avail_in = W, e.hold = T, e.bits = A, (e.wsize || K !== y.avail_out && e.mode < 30 && (e.mode < 27 || R !== 4)) && Y(y, y.output, y.next_out, K - y.avail_out) ? (e.mode = 31, -4) : (X -= y.avail_in, K -= y.avail_out, y.total_in += X, y.total_out += K, e.total += K, e.wrap && K && (y.adler = e.check = e.flags ? r(e.check, V, K, y.next_out - K) : a(e.check, V, K, y.next_out - K)), y.data_type = e.bits + (e.last ? 64 : 0) + (e.mode === 12 ? 128 : 0) + (e.mode === 20 || e.mode === 15 ? 256 : 0), (X == 0 && K === 0 || R === 4) && D === b && (D = -5), D);
        }, p.inflateEnd = function(y) {
          if (!y || !y.state) return s;
          var R = y.state;
          return R.window && (R.window = null), y.state = null, b;
        }, p.inflateGetHeader = function(y, R) {
          var e;
          return y && y.state ? (2 & (e = y.state).wrap) == 0 ? s : ((e.head = R).done = !1, b) : s;
        }, p.inflateSetDictionary = function(y, R) {
          var e, U = R.length;
          return y && y.state ? (e = y.state).wrap !== 0 && e.mode !== 11 ? s : e.mode === 11 && a(1, R, U, 0) !== e.check ? -3 : Y(y, R, U, U) ? (e.mode = 31, -4) : (e.havedict = 1, b) : s;
        }, p.inflateInfo = "pako inflate (from Nodeca project)";
      }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./inffast": 48, "./inftrees": 50 }], 50: [function(c, S, p) {
        var o = c("../utils/common"), a = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0], r = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78], l = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0], g = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
        S.exports = function(x, _, b, s, h, n, u, i) {
          var f, v, w, k, B, z, P, I, M, Y = i.bits, y = 0, R = 0, e = 0, U = 0, V = 0, j = 0, tt = 0, W = 0, Q = 0, T = 0, A = null, X = 0, K = new o.Buf16(16), G = new o.Buf16(16), at = null, ct = 0;
          for (y = 0; y <= 15; y++) K[y] = 0;
          for (R = 0; R < s; R++) K[_[b + R]]++;
          for (V = Y, U = 15; 1 <= U && K[U] === 0; U--) ;
          if (U < V && (V = U), U === 0) return h[n++] = 20971520, h[n++] = 20971520, i.bits = 1, 0;
          for (e = 1; e < U && K[e] === 0; e++) ;
          for (V < e && (V = e), y = W = 1; y <= 15; y++) if (W <<= 1, (W -= K[y]) < 0) return -1;
          if (0 < W && (x === 0 || U !== 1)) return -1;
          for (G[1] = 0, y = 1; y < 15; y++) G[y + 1] = G[y] + K[y];
          for (R = 0; R < s; R++) _[b + R] !== 0 && (u[G[_[b + R]]++] = R);
          if (z = x === 0 ? (A = at = u, 19) : x === 1 ? (A = a, X -= 257, at = r, ct -= 257, 256) : (A = l, at = g, -1), y = e, B = n, tt = R = T = 0, w = -1, k = (Q = 1 << (j = V)) - 1, x === 1 && 852 < Q || x === 2 && 592 < Q) return 1;
          for (; ; ) {
            for (P = y - tt, M = u[R] < z ? (I = 0, u[R]) : u[R] > z ? (I = at[ct + u[R]], A[X + u[R]]) : (I = 96, 0), f = 1 << y - tt, e = v = 1 << j; h[B + (T >> tt) + (v -= f)] = P << 24 | I << 16 | M | 0, v !== 0; ) ;
            for (f = 1 << y - 1; T & f; ) f >>= 1;
            if (f !== 0 ? (T &= f - 1, T += f) : T = 0, R++, --K[y] == 0) {
              if (y === U) break;
              y = _[b + u[R]];
            }
            if (V < y && (T & k) !== w) {
              for (tt === 0 && (tt = V), B += e, W = 1 << (j = y - tt); j + tt < U && !((W -= K[j + tt]) <= 0); ) j++, W <<= 1;
              if (Q += 1 << j, x === 1 && 852 < Q || x === 2 && 592 < Q) return 1;
              h[w = T & k] = V << 24 | j << 16 | B - n | 0;
            }
          }
          return T !== 0 && (h[B + T] = y - tt << 24 | 64 << 16 | 0), i.bits = V, 0;
        };
      }, { "../utils/common": 41 }], 51: [function(c, S, p) {
        S.exports = { 2: "need dictionary", 1: "stream end", 0: "", "-1": "file error", "-2": "stream error", "-3": "data error", "-4": "insufficient memory", "-5": "buffer error", "-6": "incompatible version" };
      }, {}], 52: [function(c, S, p) {
        var o = c("../utils/common"), a = 0, r = 1;
        function l(d) {
          for (var C = d.length; 0 <= --C; ) d[C] = 0;
        }
        var g = 0, x = 29, _ = 256, b = _ + 1 + x, s = 30, h = 19, n = 2 * b + 1, u = 15, i = 16, f = 7, v = 256, w = 16, k = 17, B = 18, z = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], P = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], I = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7], M = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], Y = new Array(2 * (b + 2));
        l(Y);
        var y = new Array(2 * s);
        l(y);
        var R = new Array(512);
        l(R);
        var e = new Array(256);
        l(e);
        var U = new Array(x);
        l(U);
        var V, j, tt, W = new Array(s);
        function Q(d, C, L, F, E) {
          this.static_tree = d, this.extra_bits = C, this.extra_base = L, this.elems = F, this.max_length = E, this.has_stree = d && d.length;
        }
        function T(d, C) {
          this.dyn_tree = d, this.max_code = 0, this.stat_desc = C;
        }
        function A(d) {
          return d < 256 ? R[d] : R[256 + (d >>> 7)];
        }
        function X(d, C) {
          d.pending_buf[d.pending++] = 255 & C, d.pending_buf[d.pending++] = C >>> 8 & 255;
        }
        function K(d, C, L) {
          d.bi_valid > i - L ? (d.bi_buf |= C << d.bi_valid & 65535, X(d, d.bi_buf), d.bi_buf = C >> i - d.bi_valid, d.bi_valid += L - i) : (d.bi_buf |= C << d.bi_valid & 65535, d.bi_valid += L);
        }
        function G(d, C, L) {
          K(d, L[2 * C], L[2 * C + 1]);
        }
        function at(d, C) {
          for (var L = 0; L |= 1 & d, d >>>= 1, L <<= 1, 0 < --C; ) ;
          return L >>> 1;
        }
        function ct(d, C, L) {
          var F, E, $ = new Array(u + 1), J = 0;
          for (F = 1; F <= u; F++) $[F] = J = J + L[F - 1] << 1;
          for (E = 0; E <= C; E++) {
            var Z = d[2 * E + 1];
            Z !== 0 && (d[2 * E] = at($[Z]++, Z));
          }
        }
        function et(d) {
          var C;
          for (C = 0; C < b; C++) d.dyn_ltree[2 * C] = 0;
          for (C = 0; C < s; C++) d.dyn_dtree[2 * C] = 0;
          for (C = 0; C < h; C++) d.bl_tree[2 * C] = 0;
          d.dyn_ltree[2 * v] = 1, d.opt_len = d.static_len = 0, d.last_lit = d.matches = 0;
        }
        function nt(d) {
          8 < d.bi_valid ? X(d, d.bi_buf) : 0 < d.bi_valid && (d.pending_buf[d.pending++] = d.bi_buf), d.bi_buf = 0, d.bi_valid = 0;
        }
        function lt(d, C, L, F) {
          var E = 2 * C, $ = 2 * L;
          return d[E] < d[$] || d[E] === d[$] && F[C] <= F[L];
        }
        function st(d, C, L) {
          for (var F = d.heap[L], E = L << 1; E <= d.heap_len && (E < d.heap_len && lt(C, d.heap[E + 1], d.heap[E], d.depth) && E++, !lt(C, F, d.heap[E], d.depth)); ) d.heap[L] = d.heap[E], L = E, E <<= 1;
          d.heap[L] = F;
        }
        function ht(d, C, L) {
          var F, E, $, J, Z = 0;
          if (d.last_lit !== 0) for (; F = d.pending_buf[d.d_buf + 2 * Z] << 8 | d.pending_buf[d.d_buf + 2 * Z + 1], E = d.pending_buf[d.l_buf + Z], Z++, F === 0 ? G(d, E, C) : (G(d, ($ = e[E]) + _ + 1, C), (J = z[$]) !== 0 && K(d, E -= U[$], J), G(d, $ = A(--F), L), (J = P[$]) !== 0 && K(d, F -= W[$], J)), Z < d.last_lit; ) ;
          G(d, v, C);
        }
        function ft(d, C) {
          var L, F, E, $ = C.dyn_tree, J = C.stat_desc.static_tree, Z = C.stat_desc.has_stree, q = C.stat_desc.elems, it = -1;
          for (d.heap_len = 0, d.heap_max = n, L = 0; L < q; L++) $[2 * L] !== 0 ? (d.heap[++d.heap_len] = it = L, d.depth[L] = 0) : $[2 * L + 1] = 0;
          for (; d.heap_len < 2; ) $[2 * (E = d.heap[++d.heap_len] = it < 2 ? ++it : 0)] = 1, d.depth[E] = 0, d.opt_len--, Z && (d.static_len -= J[2 * E + 1]);
          for (C.max_code = it, L = d.heap_len >> 1; 1 <= L; L--) st(d, $, L);
          for (E = q; L = d.heap[1], d.heap[1] = d.heap[d.heap_len--], st(d, $, 1), F = d.heap[1], d.heap[--d.heap_max] = L, d.heap[--d.heap_max] = F, $[2 * E] = $[2 * L] + $[2 * F], d.depth[E] = (d.depth[L] >= d.depth[F] ? d.depth[L] : d.depth[F]) + 1, $[2 * L + 1] = $[2 * F + 1] = E, d.heap[1] = E++, st(d, $, 1), 2 <= d.heap_len; ) ;
          d.heap[--d.heap_max] = d.heap[1], (function(rt, dt) {
            var bt, pt, wt, ot, kt, It, mt = dt.dyn_tree, Dt = dt.max_code, Ht = dt.stat_desc.static_tree, Gt = dt.stat_desc.has_stree, Kt = dt.stat_desc.extra_bits, Pt = dt.stat_desc.extra_base, vt = dt.stat_desc.max_length, xt = 0;
            for (ot = 0; ot <= u; ot++) rt.bl_count[ot] = 0;
            for (mt[2 * rt.heap[rt.heap_max] + 1] = 0, bt = rt.heap_max + 1; bt < n; bt++) vt < (ot = mt[2 * mt[2 * (pt = rt.heap[bt]) + 1] + 1] + 1) && (ot = vt, xt++), mt[2 * pt + 1] = ot, Dt < pt || (rt.bl_count[ot]++, kt = 0, Pt <= pt && (kt = Kt[pt - Pt]), It = mt[2 * pt], rt.opt_len += It * (ot + kt), Gt && (rt.static_len += It * (Ht[2 * pt + 1] + kt)));
            if (xt !== 0) {
              do {
                for (ot = vt - 1; rt.bl_count[ot] === 0; ) ot--;
                rt.bl_count[ot]--, rt.bl_count[ot + 1] += 2, rt.bl_count[vt]--, xt -= 2;
              } while (0 < xt);
              for (ot = vt; ot !== 0; ot--) for (pt = rt.bl_count[ot]; pt !== 0; ) Dt < (wt = rt.heap[--bt]) || (mt[2 * wt + 1] !== ot && (rt.opt_len += (ot - mt[2 * wt + 1]) * mt[2 * wt], mt[2 * wt + 1] = ot), pt--);
            }
          })(d, C), ct($, it, d.bl_count);
        }
        function t(d, C, L) {
          var F, E, $ = -1, J = C[1], Z = 0, q = 7, it = 4;
          for (J === 0 && (q = 138, it = 3), C[2 * (L + 1) + 1] = 65535, F = 0; F <= L; F++) E = J, J = C[2 * (F + 1) + 1], ++Z < q && E === J || (Z < it ? d.bl_tree[2 * E] += Z : E !== 0 ? (E !== $ && d.bl_tree[2 * E]++, d.bl_tree[2 * w]++) : Z <= 10 ? d.bl_tree[2 * k]++ : d.bl_tree[2 * B]++, $ = E, it = (Z = 0) === J ? (q = 138, 3) : E === J ? (q = 6, 3) : (q = 7, 4));
        }
        function D(d, C, L) {
          var F, E, $ = -1, J = C[1], Z = 0, q = 7, it = 4;
          for (J === 0 && (q = 138, it = 3), F = 0; F <= L; F++) if (E = J, J = C[2 * (F + 1) + 1], !(++Z < q && E === J)) {
            if (Z < it) for (; G(d, E, d.bl_tree), --Z != 0; ) ;
            else E !== 0 ? (E !== $ && (G(d, E, d.bl_tree), Z--), G(d, w, d.bl_tree), K(d, Z - 3, 2)) : Z <= 10 ? (G(d, k, d.bl_tree), K(d, Z - 3, 3)) : (G(d, B, d.bl_tree), K(d, Z - 11, 7));
            $ = E, it = (Z = 0) === J ? (q = 138, 3) : E === J ? (q = 6, 3) : (q = 7, 4);
          }
        }
        l(W);
        var O = !1;
        function m(d, C, L, F) {
          K(d, (g << 1) + (F ? 1 : 0), 3), (function(E, $, J, Z) {
            nt(E), X(E, J), X(E, ~J), o.arraySet(E.pending_buf, E.window, $, J, E.pending), E.pending += J;
          })(d, C, L);
        }
        p._tr_init = function(d) {
          O || ((function() {
            var C, L, F, E, $, J = new Array(u + 1);
            for (E = F = 0; E < x - 1; E++) for (U[E] = F, C = 0; C < 1 << z[E]; C++) e[F++] = E;
            for (e[F - 1] = E, E = $ = 0; E < 16; E++) for (W[E] = $, C = 0; C < 1 << P[E]; C++) R[$++] = E;
            for ($ >>= 7; E < s; E++) for (W[E] = $ << 7, C = 0; C < 1 << P[E] - 7; C++) R[256 + $++] = E;
            for (L = 0; L <= u; L++) J[L] = 0;
            for (C = 0; C <= 143; ) Y[2 * C + 1] = 8, C++, J[8]++;
            for (; C <= 255; ) Y[2 * C + 1] = 9, C++, J[9]++;
            for (; C <= 279; ) Y[2 * C + 1] = 7, C++, J[7]++;
            for (; C <= 287; ) Y[2 * C + 1] = 8, C++, J[8]++;
            for (ct(Y, b + 1, J), C = 0; C < s; C++) y[2 * C + 1] = 5, y[2 * C] = at(C, 5);
            V = new Q(Y, z, _ + 1, b, u), j = new Q(y, P, 0, s, u), tt = new Q(new Array(0), I, 0, h, f);
          })(), O = !0), d.l_desc = new T(d.dyn_ltree, V), d.d_desc = new T(d.dyn_dtree, j), d.bl_desc = new T(d.bl_tree, tt), d.bi_buf = 0, d.bi_valid = 0, et(d);
        }, p._tr_stored_block = m, p._tr_flush_block = function(d, C, L, F) {
          var E, $, J = 0;
          0 < d.level ? (d.strm.data_type === 2 && (d.strm.data_type = (function(Z) {
            var q, it = 4093624447;
            for (q = 0; q <= 31; q++, it >>>= 1) if (1 & it && Z.dyn_ltree[2 * q] !== 0) return a;
            if (Z.dyn_ltree[18] !== 0 || Z.dyn_ltree[20] !== 0 || Z.dyn_ltree[26] !== 0) return r;
            for (q = 32; q < _; q++) if (Z.dyn_ltree[2 * q] !== 0) return r;
            return a;
          })(d)), ft(d, d.l_desc), ft(d, d.d_desc), J = (function(Z) {
            var q;
            for (t(Z, Z.dyn_ltree, Z.l_desc.max_code), t(Z, Z.dyn_dtree, Z.d_desc.max_code), ft(Z, Z.bl_desc), q = h - 1; 3 <= q && Z.bl_tree[2 * M[q] + 1] === 0; q--) ;
            return Z.opt_len += 3 * (q + 1) + 5 + 5 + 4, q;
          })(d), E = d.opt_len + 3 + 7 >>> 3, ($ = d.static_len + 3 + 7 >>> 3) <= E && (E = $)) : E = $ = L + 5, L + 4 <= E && C !== -1 ? m(d, C, L, F) : d.strategy === 4 || $ === E ? (K(d, 2 + (F ? 1 : 0), 3), ht(d, Y, y)) : (K(d, 4 + (F ? 1 : 0), 3), (function(Z, q, it, rt) {
            var dt;
            for (K(Z, q - 257, 5), K(Z, it - 1, 5), K(Z, rt - 4, 4), dt = 0; dt < rt; dt++) K(Z, Z.bl_tree[2 * M[dt] + 1], 3);
            D(Z, Z.dyn_ltree, q - 1), D(Z, Z.dyn_dtree, it - 1);
          })(d, d.l_desc.max_code + 1, d.d_desc.max_code + 1, J + 1), ht(d, d.dyn_ltree, d.dyn_dtree)), et(d), F && nt(d);
        }, p._tr_tally = function(d, C, L) {
          return d.pending_buf[d.d_buf + 2 * d.last_lit] = C >>> 8 & 255, d.pending_buf[d.d_buf + 2 * d.last_lit + 1] = 255 & C, d.pending_buf[d.l_buf + d.last_lit] = 255 & L, d.last_lit++, C === 0 ? d.dyn_ltree[2 * L]++ : (d.matches++, C--, d.dyn_ltree[2 * (e[L] + _ + 1)]++, d.dyn_dtree[2 * A(C)]++), d.last_lit === d.lit_bufsize - 1;
        }, p._tr_align = function(d) {
          K(d, 2, 3), G(d, v, Y), (function(C) {
            C.bi_valid === 16 ? (X(C, C.bi_buf), C.bi_buf = 0, C.bi_valid = 0) : 8 <= C.bi_valid && (C.pending_buf[C.pending++] = 255 & C.bi_buf, C.bi_buf >>= 8, C.bi_valid -= 8);
          })(d);
        };
      }, { "../utils/common": 41 }], 53: [function(c, S, p) {
        S.exports = function() {
          this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
        };
      }, {}], 54: [function(c, S, p) {
        (function(o) {
          (function(a, r) {
            if (!a.setImmediate) {
              var l, g, x, _, b = 1, s = {}, h = !1, n = a.document, u = Object.getPrototypeOf && Object.getPrototypeOf(a);
              u = u && u.setTimeout ? u : a, l = {}.toString.call(a.process) === "[object process]" ? function(w) {
                process.nextTick(function() {
                  f(w);
                });
              } : (function() {
                if (a.postMessage && !a.importScripts) {
                  var w = !0, k = a.onmessage;
                  return a.onmessage = function() {
                    w = !1;
                  }, a.postMessage("", "*"), a.onmessage = k, w;
                }
              })() ? (_ = "setImmediate$" + Math.random() + "$", a.addEventListener ? a.addEventListener("message", v, !1) : a.attachEvent("onmessage", v), function(w) {
                a.postMessage(_ + w, "*");
              }) : a.MessageChannel ? ((x = new MessageChannel()).port1.onmessage = function(w) {
                f(w.data);
              }, function(w) {
                x.port2.postMessage(w);
              }) : n && "onreadystatechange" in n.createElement("script") ? (g = n.documentElement, function(w) {
                var k = n.createElement("script");
                k.onreadystatechange = function() {
                  f(w), k.onreadystatechange = null, g.removeChild(k), k = null;
                }, g.appendChild(k);
              }) : function(w) {
                setTimeout(f, 0, w);
              }, u.setImmediate = function(w) {
                typeof w != "function" && (w = new Function("" + w));
                for (var k = new Array(arguments.length - 1), B = 0; B < k.length; B++) k[B] = arguments[B + 1];
                var z = { callback: w, args: k };
                return s[b] = z, l(b), b++;
              }, u.clearImmediate = i;
            }
            function i(w) {
              delete s[w];
            }
            function f(w) {
              if (h) setTimeout(f, 0, w);
              else {
                var k = s[w];
                if (k) {
                  h = !0;
                  try {
                    (function(B) {
                      var z = B.callback, P = B.args;
                      switch (P.length) {
                        case 0:
                          z();
                          break;
                        case 1:
                          z(P[0]);
                          break;
                        case 2:
                          z(P[0], P[1]);
                          break;
                        case 3:
                          z(P[0], P[1], P[2]);
                          break;
                        default:
                          z.apply(r, P);
                      }
                    })(k);
                  } finally {
                    i(w), h = !1;
                  }
                }
              }
            }
            function v(w) {
              w.source === a && typeof w.data == "string" && w.data.indexOf(_) === 0 && f(+w.data.slice(_.length));
            }
          })(typeof self > "u" ? o === void 0 ? this : o : self);
        }).call(this, typeof St < "u" ? St : typeof self < "u" ? self : typeof window < "u" ? window : {});
      }, {}] }, {}, [10])(10);
    });
  })(Ot)), Ot.exports;
}
var Yt = qt();
const Xt = /* @__PURE__ */ Jt(Yt), Vt = ["data:", "blob:", "javascript:", "mailto:", "tel:", "about:", "chrome:", "chrome-extension:"];
function Rt(N, H) {
  if (!N) return null;
  const c = N.trim();
  if (!c || c.startsWith("#")) return null;
  const S = c.toLowerCase();
  if (Vt.some((p) => S.startsWith(p)))
    return null;
  try {
    const p = new URL(c, H);
    return p.protocol !== "http:" && p.protocol !== "https:" ? null : (p.hash = "", p.toString());
  } catch {
    return null;
  }
}
function zt(N, H) {
  const c = Rt(N, H);
  if (!c) return null;
  try {
    const S = new URL(c);
    return S.pathname.length > 1 && S.pathname.endsWith("/") && (S.pathname = S.pathname.slice(0, -1)), S.toString();
  } catch {
    return null;
  }
}
function yt(N, H = "asset") {
  return N.toLowerCase().replace(/[^a-z0-9-_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 42) || H;
}
function Qt(N, H) {
  const c = N.split(";")[0].trim().toLowerCase(), S = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/svg+xml": "svg",
    "image/avif": "avif",
    "image/x-icon": "ico",
    "image/vnd.microsoft.icon": "ico",
    "image/bmp": "bmp",
    "font/woff2": "woff2",
    "font/woff": "woff",
    "font/ttf": "ttf",
    "font/otf": "otf",
    "application/font-woff2": "woff2",
    "application/font-woff": "woff",
    "application/x-font-woff": "woff",
    "application/x-font-ttf": "ttf",
    "application/vnd.ms-fontobject": "eot",
    "text/css": "css",
    "application/javascript": "js",
    "text/javascript": "js",
    "application/x-javascript": "js",
    "video/mp4": "mp4",
    "video/webm": "webm",
    "audio/mpeg": "mp3",
    "audio/ogg": "ogg",
    "audio/wav": "wav",
    "application/json": "json",
    "application/manifest+json": "webmanifest"
  };
  if (S[c])
    return S[c];
  switch (H) {
    case "image":
      return "png";
    case "icon":
      return "ico";
    case "font":
      return "woff2";
    case "media":
      return "mp4";
    case "css":
      return "css";
    case "js":
      return "js";
    default:
      return "bin";
  }
}
function te(N) {
  try {
    const c = new URL(N).pathname.split("/").pop() ?? "", S = c.lastIndexOf(".");
    if (S <= 0 || S === c.length - 1) return null;
    const p = c.slice(S + 1).toLowerCase();
    return /^[a-z0-9]{1,10}$/.test(p) ? p : null;
  } catch {
    return null;
  }
}
function ee(N, H) {
  const c = H.toLowerCase();
  return N === "font" || ["woff2", "woff", "ttf", "otf", "eot"].includes(c) ? "assets/fonts" : N === "css" || c === "css" ? "css" : N === "js" || c === "js" || c === "mjs" ? "js" : N === "media" || ["mp4", "webm", "ogg", "mp3", "wav", "m4a", "mov"].includes(c) ? "assets/media" : N === "image" || N === "icon" || ["png", "jpg", "jpeg", "webp", "gif", "svg", "avif", "ico", "bmp"].includes(c) ? "assets/images" : "assets/media";
}
function re(N, H, c, S) {
  let p = "asset";
  try {
    const _ = new URL(N).pathname.split("/").filter(Boolean).pop() ?? "asset", b = _.lastIndexOf(".");
    p = yt(b > 0 ? _.slice(0, b) : _, S);
  } catch {
    p = yt(S, "asset");
  }
  const o = te(N), a = Qt(c, S), r = c && c !== "application/octet-stream" ? a : o ?? a, l = ee(S, r), g = H.slice(0, 8);
  return {
    localPath: `${l}/${p}-${g}.${r}`,
    extension: r
  };
}
function Ft(N, H) {
  const c = zt(N, H) ?? N, S = zt(H, H) ?? H;
  if (c === S)
    return "index.html";
  try {
    const p = new URL(c), o = p.pathname.split("/").filter(Boolean).map((l) => yt(l.replace(/\.html?$/i, ""), "page")), a = o.length > 0 ? o.join("-") : "page", r = p.search ? `-${yt(p.searchParams.toString(), "q")}` : "";
    return `pages/${a}${r}.html`;
  } catch {
    return "pages/subpage.html";
  }
}
function _t(N, H) {
  const c = N.split("/").slice(0, -1), S = H.split("/");
  let p = 0;
  for (; p < c.length && p < S.length && c[p] === S[p]; )
    p++;
  const o = new Array(c.length - p).fill(".."), a = S.slice(p), r = [...o, ...a].join("/");
  return r ? r.startsWith(".") ? r : `./${r}` : "./";
}
const ne = /url\(\s*(?:'([^']*)'|"([^"]*)"|([^)'"\s]+))\s*\)/gi, ie = /@import\s+(?:url\(\s*(?:'([^']*)'|"([^"]*)"|([^)'"\s]+))\s*\)|'([^']*)'|"([^"]*)")([^;]*);/gi;
function ae(N, H) {
  const c = N.toLowerCase(), S = H.toLowerCase();
  return c.includes("@font-face") || /\.(woff2?|ttf|otf|eot)(\?.*)?$/i.test(S) ? "font" : /\.(css)(\?.*)?$/i.test(S) ? "css" : "image";
}
function se(N, H, c) {
  const S = [], p = [], o = /* @__PURE__ */ new Set();
  let a = N.replace(
    ie,
    (_, b, s, h, n, u, i) => {
      const f = (b || s || h || n || u || "").trim(), v = Rt(f, H);
      if (!v)
        return _;
      p.push(v), o.has(v) || (o.add(v), S.push({
        url: v,
        kind: "css",
        referrerUrl: c
      }));
      const w = (i || "").trim();
      return w ? `@import url("${v}") ${w};` : `@import url("${v}");`;
    }
  );
  const r = [], l = /@font-face\s*\{[^}]*\}/gi;
  let g;
  for (; (g = l.exec(a)) !== null; )
    r.push([g.index, g.index + g[0].length]);
  const x = (_) => r.some(([b, s]) => _ >= b && _ <= s);
  return a = a.replace(
    ne,
    (_, b, s, h, n) => {
      const u = (b ?? s ?? h ?? "").trim();
      if (!u || u.startsWith("#") || u.toLowerCase().startsWith("data:"))
        return _;
      const i = Rt(u, H);
      if (!i)
        return _;
      const f = x(n) ? "@font-face" : "rule", v = ae(f, i);
      return o.has(i) || (o.add(i), S.push({
        url: i,
        kind: v,
        referrerUrl: c
      })), `url("${i}")`;
    }
  ), {
    rewrittenCss: a,
    assets: S,
    importedUrls: p
  };
}
const Wt = `(function () {
  if (window.__siteCloneMicroInitialized) return;
  window.__siteCloneMicroInitialized = true;

  function toggleTarget(el, forceState) {
    if (!el) return;
    var isHidden = el.hasAttribute('hidden') || el.getAttribute('aria-hidden') === 'true' || getComputedStyle(el).display === 'none';
    var shouldOpen = typeof forceState === 'boolean' ? forceState : isHidden;
    if (shouldOpen) {
      el.removeAttribute('hidden');
      el.setAttribute('aria-hidden', 'false');
      if (getComputedStyle(el).display === 'none') {
        el.style.display = el.dataset.scPrevDisplay || 'block';
      }
      el.classList.add('is-open', 'open', 'active', 'show');
    } else {
      if (!el.dataset.scPrevDisplay && getComputedStyle(el).display !== 'none') {
        el.dataset.scPrevDisplay = getComputedStyle(el).display;
      }
      el.setAttribute('aria-hidden', 'true');
      el.classList.remove('is-open', 'open', 'active', 'show');
      if (!el.hasAttribute('hidden')) {
        el.style.display = 'none';
      }
    }
  }

  document.addEventListener('click', function (event) {
    var target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    // 1. Tabs ([role="tab"])
    var tab = target.closest('[role="tab"]');
    if (tab) {
      var tabList = tab.closest('[role="tablist"]') || tab.parentElement;
      if (tabList) {
        var tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
        tabs.forEach(function (t) {
          var selected = t === tab;
          t.setAttribute('aria-selected', selected ? 'true' : 'false');
          t.classList.toggle('active', selected);
          var panelId = t.getAttribute('aria-controls');
          if (panelId) {
            var panel = document.getElementById(panelId);
            if (panel) toggleTarget(panel, selected);
          }
        });
      }
      return;
    }

    // 2. Accordions, Mobile Nav Toggles e Dropdowns ([aria-controls] ou [aria-expanded])
    var trigger = target.closest('[aria-controls], [data-collapse-toggle], [data-accordion-target], .navbar-toggler, .menu-toggle, .hamburger');
    if (trigger) {
      var controlledId = trigger.getAttribute('aria-controls') || trigger.getAttribute('data-collapse-toggle') || trigger.getAttribute('data-accordion-target');
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      var nextState = !expanded;
      trigger.setAttribute('aria-expanded', String(nextState));

      if (controlledId) {
        var cleanId = controlledId.replace(/^#/, '');
        var panelEl = document.getElementById(cleanId) || document.querySelector(controlledId);
        if (panelEl) {
          toggleTarget(panelEl, nextState);
        }
      } else {
        var navMenu = trigger.closest('header, nav')?.querySelector('ul, .nav-menu, .mobile-menu, .navbar-collapse');
        if (navMenu) {
          toggleTarget(navMenu, nextState);
        }
      }
      return;
    }

    // 3. Fechar modais/banners ([data-dismiss], [data-close])
    var dismissBtn = target.closest('[data-dismiss], [data-close], [data-modal-hide]');
    if (dismissBtn) {
      var modalTarget = dismissBtn.getAttribute('data-modal-hide') || dismissBtn.getAttribute('data-target');
      var container = modalTarget ? document.getElementById(modalTarget.replace(/^#/, '')) : dismissBtn.closest('[role="dialog"], .modal, .banner, .toast');
      if (container) {
        toggleTarget(container, false);
      }
    }
  });
})();`;
function Bt(N) {
  return N.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function gt(N) {
  return N.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function $t(N, H, c, S) {
  return N ? N.replace(
    /url\(\s*(?:'([^']*)'|"([^"]*)"|([^)'"\s]+))\s*\)/gi,
    (p, o, a, r) => {
      const l = (o ?? a ?? r ?? "").trim();
      if (!l || l.startsWith("#") || l.toLowerCase().startsWith("data:"))
        return p;
      const g = c.get(l);
      return g ? S === "singlefile" && g.dataUri ? `url("${g.dataUri}")` : `url("${_t(H, g.localPath)}")` : p;
    }
  ) : "";
}
function Ut(N) {
  const {
    pageHtmlPath: H,
    pageUrl: c,
    rawHtml: S,
    extractedCss: p,
    externalStylesheetUrls: o,
    iframeSnapshots: a,
    assetRecords: r,
    pageUrlToLocalHtml: l,
    exportMode: g,
    scriptMode: x,
    bundleCssFilePath: _,
    microScriptPath: b
  } = N, h = $t(
    p,
    g === "zip" && _ ? _ : H,
    r,
    g
  );
  let n = S;
  for (const i of o) {
    const f = r.get(i), v = i.replace(/&/g, "&amp;"), w = new RegExp(
      `<link[^>]*data-siteclone-external-css="(?:${Bt(i)}|${Bt(v)})"[^>]*>`,
      "gi"
    );
    if (!f) {
      n = n.replace(w, "");
      continue;
    }
    if (g === "singlefile") {
      const k = f.rewrittenText ?? "";
      n = n.replace(
        w,
        `<style data-siteclone-source="${gt(i)}">
${k}
</style>`
      );
    } else {
      const k = _t(H, f.localPath);
      n = n.replace(
        w,
        `<link rel="stylesheet" href="${gt(k)}" />`
      );
    }
  }
  const u = Array.from(r.keys()).sort((i, f) => f.length - i.length);
  for (const i of u) {
    const f = r.get(i);
    if (!f) continue;
    const v = g === "singlefile" && f.dataUri ? f.dataUri : _t(H, f.localPath), w = i.replace(/&/g, "&amp;");
    w !== i && n.includes(w) && (n = n.split(w).join(gt(v))), n.includes(i) && (n = n.split(i).join(v));
  }
  if (l.size > 1 && (n = n.replace(
    /(<a\b[^>]*\bhref\s*=\s*)(?:"([^"]*)"|'([^']*)')/gi,
    (i, f, v, w) => {
      const k = v ?? w ?? "";
      if (!k || k.startsWith("#") || k.startsWith("mailto:") || k.startsWith("tel:"))
        return i;
      const B = zt(k, c);
      if (!B) return i;
      const z = l.get(B);
      if (!z) return i;
      const P = _t(H, z), I = v !== void 0 ? '"' : "'";
      return `${f}${I}${P}${I}`;
    }
  )), g === "singlefile")
    n = n.replace(
      "<!--SITECLONE_CSS_BUNDLE_MOUNT-->",
      h.trim() ? `<style data-siteclone-cssom="true">
${h}
</style>` : ""
    );
  else {
    const i = _ ? _t(H, _) : "./css/styles.css";
    n = n.replace(
      "<!--SITECLONE_CSS_BUNDLE_MOUNT-->",
      h.trim() ? `<link rel="stylesheet" href="${gt(i)}" />` : ""
    );
  }
  if (x === "static-snapshot") {
    const i = g === "singlefile" || !b ? `<script data-siteclone-micro="true">
${Wt}
<\/script>` : `<script src="${gt(_t(H, b))}" defer><\/script>`;
    n = n.replace("<!--SITECLONE_MICRO_SCRIPT_MOUNT-->", i);
  } else
    n = n.replace("<!--SITECLONE_MICRO_SCRIPT_MOUNT-->", "");
  for (const i of a) {
    const f = Ut({
      pageHtmlPath: H,
      pageUrl: i.url,
      rawHtml: i.rawHtml,
      extractedCss: i.extractedCss,
      externalStylesheetUrls: i.externalStylesheetUrls,
      iframeSnapshots: [],
      assetRecords: r,
      pageUrlToLocalHtml: l,
      exportMode: "singlefile",
      // Iframe srcdoc works most reliably offline as self-contained inline CSS
      scriptMode: x
    }), v = new RegExp(
      `(<iframe\\b[^>]*?)\\bdata-siteclone-iframe-target="${Bt(i.markerId)}"([^>]*>)`,
      "gi"
    );
    n = n.replace(
      v,
      (w, k, B) => `${k}srcdoc="${gt(f.finalHtml)}"${B}`
    );
  }
  return {
    finalHtml: n,
    rewrittenCssFileContent: h
  };
}
const oe = 6, Nt = 3, le = 15e3;
function Tt(N) {
  const c = [];
  for (let S = 0; S < N.length; S += 32768) {
    const p = N.subarray(S, Math.min(S + 32768, N.length));
    c.push(String.fromCharCode(...p));
  }
  return btoa(c.join(""));
}
async function ce(N) {
  const H = await crypto.subtle.digest("SHA-256", N), c = new Uint8Array(H);
  let S = "";
  for (let p = 0; p < c.length; p++)
    S += c[p].toString(16).padStart(2, "0");
  return S;
}
function ue(N) {
  return new Promise((H) => setTimeout(H, N));
}
async function de(N, H) {
  let c;
  for (let S = 1; S <= Nt; S++) {
    if (H?.aborted)
      throw new Error("Job cancelado pelo usuário.");
    const p = new AbortController(), o = setTimeout(() => p.abort(), le), a = () => p.abort();
    H?.addEventListener("abort", a, { once: !0 });
    try {
      const r = await fetch(N, {
        method: "GET",
        credentials: "omit",
        redirect: "follow",
        signal: p.signal
      });
      if (!r.ok)
        throw new Error(`HTTP ${r.status} ao baixar ${N}`);
      const l = r.headers.get("content-type")?.split(";")[0].trim().toLowerCase() ?? "application/octet-stream";
      return { buffer: await r.arrayBuffer(), contentType: l };
    } catch (r) {
      if (c = r, H?.aborted)
        throw new Error("Job cancelado pelo usuário.");
      S < Nt && await ue(300 * S * S);
    } finally {
      clearTimeout(o), H?.removeEventListener("abort", a);
    }
  }
  throw c instanceof Error ? c : new Error(String(c));
}
async function fe(N, H, c) {
  const S = [], p = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), g = {
    discovered: 0,
    downloaded: 0,
    deduplicated: 0,
    failed: 0,
    totalBytes: 0
  }, x = (b) => {
    !b.url || p.has(b.url) || (p.add(b.url), S.push(b), g.discovered++);
  };
  for (const b of N)
    x(b);
  let _ = 0;
  await new Promise((b, s) => {
    let h = !1;
    const n = () => {
      h || S.length === 0 && _ === 0 && (h = !0, b());
    }, u = () => {
      if (!h) {
        if (c?.signal?.aborted) {
          h = !0, s(new Error("Job cancelado pelo usuário."));
          return;
        }
        for (; _ < oe && S.length > 0; ) {
          const f = S.shift();
          _++, i(f).catch((v) => {
            g.failed++;
            const w = v instanceof Error ? v.message : String(v);
            c?.onWarning?.(`Falha no download (${f.url}): ${w}`);
          }).finally(() => {
            if (_--, c?.onProgress?.({ ...g, lastAssetUrl: f.url }), c?.signal?.aborted && !h) {
              h = !0, s(new Error("Job cancelado pelo usuário."));
              return;
            }
            u(), n();
          });
        }
        n();
      }
    }, i = async (f) => {
      const { buffer: v, contentType: w } = await de(
        f.url,
        c?.signal
      ), k = new Uint8Array(v), B = await ce(v), z = f.kind === "css" || w === "text/css" || f.url.toLowerCase().split("?")[0].endsWith(".css");
      if (z) {
        const U = new TextDecoder("utf-8").decode(k), { rewrittenCss: V, assets: j } = se(
          U,
          f.url,
          f.referrerUrl
        );
        l.set(f.url, V);
        for (const tt of j)
          x(tt);
      }
      const P = a.get(B);
      if (P && !z) {
        g.deduplicated++, o.set(f.url, P);
        return;
      }
      const I = z && w === "application/octet-stream" ? "text/css" : w, { localPath: M, extension: Y } = re(
        f.url,
        B,
        I,
        z ? "css" : f.kind
      );
      let y = M;
      if (r.has(y)) {
        const U = M.lastIndexOf("."), V = U > 0 ? M.slice(0, U) : M, j = U > 0 ? M.slice(U) : "";
        y = `${V}-${B.slice(8, 12)}${j}`;
      }
      const R = H === "singlefile" && !z ? `data:${I};base64,${Tt(k)}` : void 0, e = {
        originalUrl: f.url,
        hash: B,
        mimeType: I,
        extension: Y,
        kind: z ? "css" : f.kind,
        localPath: y,
        dataUri: R,
        bytes: k
      };
      a.set(B, e), o.set(f.url, e), r.set(y, e), g.downloaded++, g.totalBytes += k.byteLength;
    };
    u();
  });
  for (const [b, s] of l.entries()) {
    const h = o.get(b);
    if (!h) continue;
    const n = $t(
      s,
      h.localPath,
      o,
      H
    );
    h.rewrittenText = n, h.bytes = new TextEncoder().encode(n), H === "singlefile" && (h.dataUri = `data:text/css;base64,${Tt(h.bytes)}`);
  }
  return {
    urlToRecord: o,
    uniqueFilesByPath: r,
    stats: g
  };
}
const Et = /* @__PURE__ */ new Map();
chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: !0 }).catch((N) => console.error("Erro ao configurar sidePanel:", N));
});
function he() {
  return (/* @__PURE__ */ new Date()).toLocaleTimeString("pt-BR", { hour12: !1 });
}
function ut(N, H) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: he(),
    level: N,
    text: H
  };
}
function At(N) {
  chrome.runtime.sendMessage(N).catch(() => {
  });
}
function jt(N) {
  return new Promise((H) => setTimeout(H, N));
}
async function pe(N, H) {
  if ((await chrome.tabs.get(N)).status === "complete") {
    await jt(1100);
    return;
  }
  await new Promise((S, p) => {
    let o = !1;
    const a = () => {
      clearTimeout(g), chrome.tabs.onUpdated.removeListener(l), H.removeEventListener("abort", r);
    }, r = () => {
      o || (o = !0, a(), p(new Error("Job cancelado durante carregamento da aba.")));
    }, l = (x, _) => {
      x === N && _.status === "complete" && !o && (o = !0, a(), S());
    }, g = setTimeout(() => {
      o || (o = !0, a(), S());
    }, 25e3);
    H.addEventListener("abort", r, { once: !0 }), chrome.tabs.onUpdated.addListener(l);
  }), await jt(1200);
}
async function Zt(N, H, c) {
  await chrome.scripting.executeScript({
    target: { tabId: N },
    files: ["content/clone-engine.js"]
  });
  const S = await chrome.tabs.sendMessage(N, {
    type: "PREPARE_AND_EXTRACT_PAGE",
    payload: {
      scriptMode: c.scriptMode,
      jobId: H
    }
  });
  if (!S)
    throw new Error("Sem resposta do Content Script. Verifique se a página permite scripts.");
  if (!S.ok)
    throw new Error(S.error);
  return S.snapshot;
}
async function Mt(N, H, c, S) {
  const o = (await chrome.tabs.create({ url: N, active: !1 })).id;
  if (typeof o != "number")
    throw new Error(`Falha ao abrir aba em segundo plano para ${N}`);
  try {
    if (await pe(o, S), S.aborted)
      throw new Error("Job cancelado pelo usuário.");
    return await Zt(o, H, c);
  } finally {
    await chrome.tabs.remove(o).catch(() => {
    });
  }
}
function me(N) {
  const H = /* @__PURE__ */ new Map(), c = (S) => {
    for (const p of S)
      H.has(p.url) || H.set(p.url, p);
  };
  for (const S of N) {
    c(S.assetUrls);
    for (const p of S.iframeSnapshots)
      c(p.assetUrls);
  }
  return Array.from(H.values());
}
async function ge(N, H, c) {
  const S = {
    pagesCaptured: 0,
    pagesTotal: 1,
    assetsDiscovered: 0,
    assetsDownloaded: 0,
    assetsDeduplicated: 0,
    failedAssets: 0,
    totalBytes: 0
  }, p = (a, r, l, g) => {
    const x = {
      jobId: N,
      stage: a,
      percent: Math.min(100, Math.max(0, Math.round(r))),
      message: l,
      stats: { ...S },
      logEntry: g
    };
    At({ type: "CLONE_PROGRESS", payload: x });
  }, o = (a) => {
    if (a.type === "CONTENT_STAGE_PROGRESS" && a.payload.jobId === N) {
      const r = a.payload.stage === "rendering_dom" ? 18 : a.payload.stage === "lazy_loading" ? 28 : 38;
      p(
        a.payload.stage,
        r,
        a.payload.detail,
        ut("info", a.payload.detail)
      );
    }
  };
  chrome.runtime.onMessage.addListener(o);
  try {
    let a;
    if (H.source.type === "current-tab") {
      p(
        "opening_tab",
        8,
        "Conectando à aba ativa...",
        ut("info", "Iniciando captura na aba ativa do navegador.")
      );
      const [w] = await chrome.tabs.query({ active: !0, currentWindow: !0 });
      if (!w?.id || !w.url)
        throw new Error("Nenhuma aba ativa válida encontrada.");
      if (!/^https?:/i.test(w.url))
        throw new Error("Apenas páginas HTTP/HTTPS públicas podem ser clonadas.");
      a = await Zt(w.id, N, H);
    } else {
      const w = H.source.url.trim();
      if (!/^https?:\/\//i.test(w))
        throw new Error("URL inválida. Informe uma URL iniciando com http:// ou https://.");
      p(
        "opening_tab",
        8,
        `Abrindo ${w} em segundo plano...`,
        ut("info", `Abrindo aba controlada em segundo plano: ${w}`)
      ), a = await Mt(w, N, H, c);
    }
    S.pagesCaptured = 1;
    const r = [a];
    if (p(
      "extracting_cssom",
      42,
      "Página principal extraída com sucesso.",
      ut(
        "success",
        `DOM capturado (${a.domStats.canvasesConverted} canvas, ${a.domStats.svgSymbolsInlined} SVGs, ${a.domStats.shadowRootsPierced} Shadow DOMs, ${a.domStats.iframesPierced} iframes).`
      )
    ), H.crawlDepth === "crawl-1" && H.exportMode === "zip") {
      const w = Math.max(0, H.maxCrawlPages - 1), k = a.internalLinks.slice(0, w);
      S.pagesTotal = 1 + k.length, k.length > 0 && p(
        "rendering_dom",
        44,
        `Varredura nível 1: ${k.length} subpágina(s) interna(s) encontrada(s).`,
        ut("info", `Iniciando crawl nível 1 (${k.length} links internos).`)
      );
      for (let B = 0; B < k.length; B++) {
        if (c.aborted) throw new Error("Job cancelado pelo usuário.");
        const z = k[B];
        p(
          "rendering_dom",
          44 + Math.round((B + 1) / k.length * 12),
          `Capturando subpágina (${B + 1}/${k.length}): ${z}`,
          ut("info", `Capturando rota interna: ${z}`)
        );
        try {
          const P = await Mt(z, N, H, c);
          r.push(P), S.pagesCaptured++;
        } catch (P) {
          const I = P instanceof Error ? P.message : String(P);
          p(
            "rendering_dom",
            44 + Math.round((B + 1) / k.length * 12),
            `Aviso ao capturar ${z}`,
            ut("warn", `Ignorando subpágina ${z}: ${I}`)
          );
        }
      }
    }
    const l = me(r);
    S.assetsDiscovered = l.length, p(
      "downloading_assets",
      58,
      `Baixando ${l.length} recursos (6 conexões paralelas)...`,
      ut(
        "info",
        `Enfileirados ${l.length} assets externos (imagens, fontes, CSS e mídias).`
      )
    );
    const g = await fe(
      l,
      H.exportMode,
      {
        signal: c,
        onProgress: (w) => {
          S.assetsDiscovered = w.discovered, S.assetsDownloaded = w.downloaded, S.assetsDeduplicated = w.deduplicated, S.failedAssets = w.failed, S.totalBytes = w.totalBytes;
          const B = 58 + (w.discovered > 0 ? (w.downloaded + w.deduplicated + w.failed) / w.discovered : 1) * 24;
          p(
            "downloading_assets",
            B,
            `Baixados ${w.downloaded} arquivos (${w.deduplicated} deduplicados)...`
          );
        },
        onWarning: (w) => {
          p("downloading_assets", 70, w, ut("warn", w));
        }
      }
    );
    p(
      "rewriting_paths",
      85,
      "Reescrevendo caminhos determinísticos no HTML e CSS...",
      ut(
        "info",
        `Download concluído: ${g.stats.downloaded} únicos, ${g.stats.deduplicated} deduplicados por SHA-256.`
      )
    );
    const x = a.pageUrl, _ = /* @__PURE__ */ new Map();
    for (const w of r) {
      const k = zt(w.pageUrl, x) ?? w.pageUrl;
      _.set(k, Ft(w.pageUrl, x));
    }
    const b = new URL(x), s = yt(b.hostname.replace(/^www\./, ""), "siteclone");
    if (H.exportMode === "singlefile") {
      p(
        "generating_bundle",
        93,
        "Empacotando arquivo único self-contained (.HTML)...",
        ut("info", "Gerando snapshot HTML único com assets embutidos via Data URI.")
      );
      const { finalHtml: w } = Ut({
        pageHtmlPath: "index.html",
        pageUrl: a.pageUrl,
        rawHtml: a.rawHtml,
        extractedCss: a.extractedCss,
        externalStylesheetUrls: a.externalStylesheetUrls,
        iframeSnapshots: a.iframeSnapshots,
        assetRecords: g.urlToRecord,
        pageUrlToLocalHtml: _,
        exportMode: "singlefile",
        scriptMode: H.scriptMode
      }), k = new TextEncoder().encode(w);
      S.totalBytes = k.byteLength;
      const B = Tt(k), z = `${s}-selfcontained.html`;
      let P;
      try {
        P = await chrome.downloads.download({
          url: `data:text/html;charset=utf-8;base64,${B}`,
          filename: z,
          saveAs: !1
        });
      } catch {
      }
      p(
        "completed",
        100,
        "Snapshot HTML único concluído!",
        ut("success", `Pacote gerado: ${z} (${(k.byteLength / 1024).toFixed(1)} KB).`)
      ), At({
        type: "CLONE_COMPLETED",
        payload: {
          jobId: N,
          fileName: z,
          mimeType: "text/html",
          sizeBytes: k.byteLength,
          downloadId: P,
          base64Payload: B,
          stats: { ...S }
        }
      });
      return;
    }
    p(
      "generating_bundle",
      92,
      "Gerando estrutura de pastas e compactando projeto .ZIP...",
      ut("info", "Montando estrutura /assets/images, /assets/fonts, /assets/media, /css e /js.")
    );
    const h = new Xt(), n = H.scriptMode === "static-snapshot" ? "js/micro-interactions.js" : void 0;
    n && h.file(n, Wt);
    for (const [w, k] of g.uniqueFilesByPath.entries())
      h.file(w, k.bytes);
    for (let w = 0; w < r.length; w++) {
      const k = r[w], B = Ft(k.pageUrl, x), z = w === 0 ? "css/styles.css" : `css/styles-page-${w + 1}.css`, { finalHtml: P, rewrittenCssFileContent: I } = Ut({
        pageHtmlPath: B,
        pageUrl: k.pageUrl,
        rawHtml: k.rawHtml,
        extractedCss: k.extractedCss,
        externalStylesheetUrls: k.externalStylesheetUrls,
        iframeSnapshots: k.iframeSnapshots,
        assetRecords: g.urlToRecord,
        pageUrlToLocalHtml: _,
        exportMode: "zip",
        scriptMode: H.scriptMode,
        bundleCssFilePath: z,
        microScriptPath: n
      });
      h.file(B, P), I.trim() && h.file(z, I);
    }
    const u = await h.generateAsync({
      type: "uint8array",
      compression: "DEFLATE",
      compressionOptions: { level: 6 }
    });
    S.totalBytes = u.byteLength;
    const i = Tt(u), f = `${s}-siteclone.zip`;
    let v;
    try {
      v = await chrome.downloads.download({
        url: `data:application/zip;base64,${i}`,
        filename: f,
        saveAs: !1
      });
    } catch {
    }
    p(
      "completed",
      100,
      "Projeto .ZIP gerado com sucesso!",
      ut(
        "success",
        `Arquivo ${f} pronto (${(u.byteLength / 1024).toFixed(1)} KB).`
      )
    ), At({
      type: "CLONE_COMPLETED",
      payload: {
        jobId: N,
        fileName: f,
        mimeType: "application/zip",
        sizeBytes: u.byteLength,
        downloadId: v,
        base64Payload: i,
        stats: { ...S }
      }
    });
  } finally {
    chrome.runtime.onMessage.removeListener(o);
  }
}
chrome.runtime.onMessage.addListener((N, H, c) => {
  if (N.type === "GET_ACTIVE_TAB_INFO")
    return chrome.tabs.query({ active: !0, currentWindow: !0 }).then(([S]) => {
      S?.url && /^https?:/i.test(S.url) ? c({ url: S.url, title: S.title ?? S.url }) : c(null);
    }).catch(() => c(null)), !0;
  if (N.type === "CANCEL_CLONE_JOB") {
    const S = Et.get(N.jobId);
    return S && (S.abort(), Et.delete(N.jobId)), c({ cancelled: !0 }), !1;
  }
  if (N.type === "START_CLONE_JOB") {
    const S = `job-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, p = new AbortController();
    return Et.set(S, p), c({ jobId: S }), ge(S, N.options, p.signal).catch((o) => {
      const a = o instanceof Error ? o.message : String(o);
      At({
        type: "CLONE_ERROR",
        payload: { jobId: S, error: a }
      });
    }).finally(() => {
      Et.delete(S);
    }), !1;
  }
  return !1;
});
