// ============================================================
// Unshaped Video1 - spoken-word captions (shorts style)
// Font: Luckiest Guy | max 3 words | ALL CAPS | zone-filled
// Times are on the 1-FINAL5.mp4 clock (30 fps, 1080x1920).
// Re-runnable: deletes its own previous layers (prefix TXT_) first.
// ============================================================

// ---- tweakables -------------------------------------------------
var FONT        = "LuckiestGuy-Regular";
var FILL        = [1, 1, 1];        // white
var STROKE      = [0, 0, 0];        // black outline
var STROKE_PCT  = 0.10;            // stroke width as fraction of font size
var FADE_FRAMES = 2;                // snappy in/out
var POP         = 0.90;             // entry scale (1 = no pop)
var PREFIX      = "TXT_";
// -----------------------------------------------------------------

// [inSec, outSec, x, y, fontSize, zone, text]
var DATA = [
  [3.42, 4.32, 540, 1320, 169, "ARENA", "USTA\rSELAM"],
  [4.34, 5.14, 540, 1320, 158, "ARENA", "BEN VIRTUAL\rMIRROR"],
  [5.16, 6.36, 540, 1320, 169, "ARENA", "GAMES'DEN\rG\u00DCVEN"],
  [6.50, 7.10, 540, 1320, 169, "ARENA", "\u0130LK\rOYUNUMUZ"],
  [7.12, 7.72, 540, 1320, 170, "ARENA", "UNSHAPED'\u0130"],
  [7.74, 9.20, 540, 1320, 147, "ARENA", "GEL\u0130\u015ET\u0130RMEYE\rBA\u015ELADIK"],
  [9.33, 10.38, 540, 1495, 186, "WHEEL", "ATE\u015E\u0130 ATE\u015E"],
  [10.40, 11.14, 540, 1495, 122, "WHEEL", "SUYU SU OLARAK"],
  [11.16, 11.92, 540, 1495, 119, "WHEEL", "KULLANACA\u011EINIZ"],
  [11.94, 12.44, 540, 1495, 174, "WHEEL", "BU OYUNDA"],
  [12.46, 13.80, 540, 1495, 116, "WHEEL", "MANTIK \u00D6N\rPLANDA"],
  [13.82, 14.40, 540, 1495, 200, "WHEEL", "OLACAK"],
  [14.82, 15.78, 539, 1593, 125, "BOTBOX", "HATTA\rSTATLAR B\u0130LE"],
  [15.80, 17.52, 539, 1593, 131, "BOTBOX", "AYNI F\u0130K\u0130RLE\rHAZIRLANDI"],
  [17.58, 19.02, 539, 1593, 146, "BOTBOX", "BEL\u0130RLED\u0130\u011E\u0130N\u0130Z\rHIZ"],
  [19.12, 19.58, 539, 1593, 200, "BOTBOX", "G\u00DC\u00C7"],
  [19.70, 20.24, 539, 1593, 120, "BOTBOX", "DAYANIKLILIK"],
  [20.26, 21.78, 539, 1593, 169, "BOTBOX", "VE B\u00DCY\u00DC\rSEV\u0130YES\u0130"],
  [21.80, 22.84, 539, 1593, 153, "BOTBOX", "OYUNUN\rG\u0130D\u0130\u015EATINI"],
  [22.86, 24.05, 539, 1593, 145, "BOTBOX", "TAMAMEN\rDE\u011E\u0130\u015ET\u0130REB\u0130L\u0130R"],
  [24.96, 25.86, 531, 373, 138, "TOPBOX", "GER\u00C7EK\u00C7\u0130L\u0130\u011E\u0130"],
  [25.88, 26.90, 531, 373, 160, "TOPBOX", "FANTAST\u0130K\r\u00D6GELERLE"],
  [26.92, 27.70, 531, 373, 109, "TOPBOX", "BULU\u015ETURDU\u011EUMUZ"],
  [27.72, 28.20, 531, 373, 200, "TOPBOX", "BU\rOYUNUN"],
  [28.22, 29.16, 531, 373, 189, "TOPBOX", "TEK\rL\u0130M\u0130T\u0130 \u0130SE"],
  [29.18, 30.36, 531, 373, 188, "TOPBOX", "HAYAL\rG\u00DCC\u00DCN\u00DCZ"],
  [30.82, 31.46, 540, 1470, 169, "OUTRO", "DEVAMI\r\u0130\u00C7\u0130N"],
  [31.48, 32.20, 540, 1470, 197, "OUTRO", "B\u0130Z\u0130 TAK\u0130P"],
  [32.22, 33.32, 540, 1470, 164, "OUTRO", "ETMEY\u0130\rUNUTMAYIN"],
  [33.48, 34.54, 540, 1470, 169, "OUTRO", "G\u00D6R\u00DC\u015E\u00DCR\u00DCZ"]
];

function findComp() {
    var it = app.project.activeItem;
    if (it && it instanceof CompItem) return it;
    for (var i = 1; i <= app.project.numItems; i++) {
        if (app.project.item(i) instanceof CompItem) return app.project.item(i);
    }
    return null;
}

function findVideoStart(comp) {
    for (var i = 1; i <= comp.numLayers; i++) {
        var L = comp.layer(i);
        if (L.source && L.source.name && L.source.name.toUpperCase().indexOf("NAL5") !== -1) {
            return L.inPoint;
        }
    }
    return 0;
}

// Easing without caring how many dimensions AE wants for this property.
function easeKey(prop, keyIndex) {
    var e = new KeyframeEase(0, 75);
    var sets = [[e], [e, e], [e, e, e]];
    for (var k = 0; k < sets.length; k++) {
        try { prop.setTemporalEaseAtKey(keyIndex, sets[k], sets[k]); return true; }
        catch (err) {}
    }
    return false;
}

function clearOld(comp) {
    for (var i = comp.numLayers; i >= 1; i--) {
        if (comp.layer(i).name.indexOf(PREFIX) === 0) comp.layer(i).remove();
    }
}

function build() {
    var comp = findComp();
    if (!comp) { alert("Komp bulunamadi."); return; }

    var S  = comp.width / 1080.0;
    var t0 = findVideoStart(comp);
    var fd = FADE_FRAMES * comp.frameDuration;

    app.beginUndoGroup("Build captions");
    var made = 0, failed = [], noFont = false;
    try {
        clearOld(comp);

        for (var i = 0; i < DATA.length; i++) {
          try {
            var d    = DATA[i];
            var tIn  = t0 + d[0];
            var tOut = t0 + d[1];
            var px   = d[2] * S;
            var py   = d[3] * S;
            var fs   = d[4] * S;
            var zone = d[5];
            var txt  = d[6];

            var L = comp.layers.addText(txt);
            var n = (i + 1 < 10 ? "0" : "") + (i + 1);
            L.name = PREFIX + n + "_" + zone;

            var tp = L.property("ADBE Text Properties").property("ADBE Text Document");
            var td = tp.value;
            td.font = FONT;
            td.fontSize      = fs;
            td.justification = ParagraphJustification.CENTER_JUSTIFY;
            td.applyFill     = true;  td.fillColor   = FILL;
            td.applyStroke   = true;  td.strokeColor = STROKE;
            td.strokeWidth   = fs * STROKE_PCT;
            td.strokeOverFill = false;      // fill drawn over stroke
            td.autoLeading   = false;
            td.leading       = fs * 1.02;
            tp.setValue(td);
            if (tp.value.font !== FONT) noFont = true;

            // centre the text block on (px, py)
            var r = L.sourceRectAtTime(tIn + 0.001, false);
            L.property("ADBE Transform Group").property("ADBE Anchor Point")
             .setValue([r.left + r.width / 2, r.top + r.height / 2, 0]);
            L.property("ADBE Transform Group").property("ADBE Position")
             .setValue([px, py, 0]);

            // pop in
            if (POP !== 1) {
                var sc = L.property("ADBE Transform Group").property("ADBE Scale");
                sc.setValueAtTime(tIn,      [POP * 100, POP * 100, 100]);
                sc.setValueAtTime(tIn + fd, [100, 100, 100]);
                easeKey(sc, 2);
            }

            var op = L.property("ADBE Transform Group").property("ADBE Opacity");
            op.setValueAtTime(tIn,       0);
            op.setValueAtTime(tIn + fd,  100);
            op.setValueAtTime(tOut - fd, 100);
            op.setValueAtTime(tOut,      0);

            L.inPoint  = tIn;
            L.outPoint = tOut;
            made++;
          } catch (err) {
            failed.push((i + 1) + ": " + err.toString());
          }
        }
    } finally {
        app.endUndoGroup();
    }

    var msg = made + " / " + DATA.length + " yazi katmani kuruldu." +
              "\rKomp: " + comp.name +
              "\rVideo baslangici: " + t0.toFixed(2) + "s";
    if (noFont) msg += "\r\rUYARI: \"" + FONT + "\" fontu uygulanamadi.";
    if (failed.length) msg += "\r\rHATA:\r" + failed.join("\r");
    alert(msg);
}

build();
