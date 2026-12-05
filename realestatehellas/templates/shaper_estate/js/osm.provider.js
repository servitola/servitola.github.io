var _markers = [];
var A = {
    _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
    decode: function (e) {
        var t = "";
        var n, r, i;
        var s, o, u, a;
        var f = 0;
        e = e.replace(/[^A-Za-z0-9+/=]/g, "");
        while (f < e.length) {
            s = this._keyStr.indexOf(e.charAt(f++));
            o = this._keyStr.indexOf(e.charAt(f++));
            u = this._keyStr.indexOf(e.charAt(f++));
            a = this._keyStr.indexOf(e.charAt(f++));
            n = s << 2 | o >> 4;
            r = (o & 15) << 4 | u >> 2;
            i = (u & 3) << 6 | a;
            t = t + String.fromCharCode(n);
            if (u != 64) {
                t = t + String.fromCharCode(r)
            }
            if (a != 64) {
                t = t + String.fromCharCode(i)
            }
        }
        t = A._utf8_decode(t);
        return t
    },
    _utf8_decode: function (e) {
        var t = "";
        var n = 0;
        var r = c1 = c2 = 0;
        while (n < e.length) {
            r = e.charCodeAt(n);
            if (r < 128) {
                t += String.fromCharCode(r);
                n++
            } else if (r > 191 && r < 224) {
                c2 = e.charCodeAt(n + 1);
                t += String.fromCharCode((r & 31) << 6 | c2 & 63);
                n += 2
            } else {
                c2 = e.charCodeAt(n + 1);
                c3 = e.charCodeAt(n + 2);
                t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63);
                n += 3
            }
        }
        return t
    }
};
function initOpenStreetMap(t) {
    var d;
    jQuery(".sppb-addon-openstreetmap", t).each(function (t) {
        var a, o = jQuery(this).attr("id"),
            r = jQuery(this).attr("data-mapzoom"),
            i = 1 === Number(jQuery(this).attr("data-zoomcontrol")),
            e = 1 === Number(jQuery(this).attr("data-dragging")),
            n = Number(jQuery(this).attr("data-mousescroll")),
            p = jQuery(this).attr("data-mapstyle"),
            mb = jQuery(this).attr("data-mapbox"),
            m = jQuery(this).attr("data-location");
        var baseurl = jQuery(this).attr('baseurl');
        
        
        m = JSON.parse(A.decode(m));
        
        let _markers = [];
        if (m.length) {
            m.forEach(function (v) {
                let obj     = {};
                obj.text    = v.address;
                obj.lat     = v.latitude;
                obj.lon     = v.longitude;
                obj.price   = v.price;
                obj.curr    = v.currency + v.currency + v.currency;
                _markers.push(obj);
            });
        }
        
        jQuery(document).spleaflet({
            map: o,
            view: p,
            token: mb,
            markers: _markers,
            scrollWheelZoom: !n,
            baseUrl: A.decode(baseurl)
        });
            
    });

}! function (t, a) {
    "function" == typeof define && define.amd ? define(["leaflet"], a) : "object" == typeof modules && module.exports ? module.exports = a(require("leaflet")) : a(L)
}(0, function (l) {
    "use strict";
    return l.TileLayer.Provider = l.TileLayer.extend({
        initialize: function (t, a) {
            var o = l.TileLayer.Provider.providers,
                r = t.split("."),
                i = r[0],
                e = r[1];
            if (!o[i]) throw "No such provider (" + i + ")";
            var n = {
                url: o[i].url,
                options: o[i].options
            };
            if (e && "variants" in o[i]) {
                if (!(e in o[i].variants)) throw "No such variant of " + i + " (" + e + ")";
                var s, p = o[i].variants[e];
                s = "string" == typeof p ? {
                    variant: p
                } : p.options, n = {
                    url: p.url || n.url,
                    options: l.Util.extend({}, n.options, s)
                }
            }
            var m = function (t) {
                return -1 === t.indexOf("{attribution.") ? t : t.replace(/\{attribution.(\w*)\}/, function (t, a) {
                    return m(o[a].options.attribution)
                })
            };
            n.options.attribution = m(n.options.attribution);
            var u = l.Util.extend({}, n.options, a);
            l.TileLayer.prototype.initialize.call(this, n.url, u)
        }
    }), l
}), jQuery(window).on("load", function () {
    initOpenStreetMap(document);
});
