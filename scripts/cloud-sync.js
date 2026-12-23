/*
 * Shared access codes (Supabase). Lets a code open on any phone or computer.
 *
 * Stores only the compact share payload, the same scrubbed text the share link and QR
 * already carry (exercise ids, doses, edited instructions, phase, next step, scrubbed notes).
 * No patient fields. See docs/database_plan.md and docs/supabase_setup.sql.
 *
 * The publishable key is meant to be public. It can only call get_program and save_program;
 * the table itself has row level security on and no policies.
 *
 * Works in the browser (window.PWCloud) and in Node (module.exports) for tests.
 */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PWCloud = api;
})(typeof window !== "undefined" ? window : this, function (root) {
  var CONFIG = {
    url: "https://tqxlzokoraybawwkstyy.supabase.co",
    key: "sb_publishable_DrAYfDoW8mop-G8Mzgs51w_QBE9wjjc"
  };
  var TIMEOUT_MS = 8000;
  var CODE_RE = /^PW-[A-Z0-9]{4,8}$/;

  // Off on a local test server (localhost, file:) so automated tests never write to the live
  // database. A developer can turn it on there with localStorage PW_CLOUD_DEV = "1".
  function isLocal() {
    var loc = root && root.location;
    if (!loc) return false;
    return loc.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(loc.hostname || "");
  }

  function enabled() {
    if (!(CONFIG.url && CONFIG.key && typeof fetch === "function")) return false;
    if (isLocal()) {
      try { return !!(root.localStorage && root.localStorage.getItem("PW_CLOUD_DEV") === "1"); } catch (e) { return false; }
    }
    return true;
  }

  function rpc(name, body) {
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, TIMEOUT_MS) : null;
    return fetch(CONFIG.url.replace(/\/$/, "") + "/rest/v1/rpc/" + name, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: CONFIG.key },
      body: JSON.stringify(body),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      if (timer) clearTimeout(timer);
      if (!res.ok) return res.text().then(function (t) { throw new Error("cloud " + res.status + ": " + t.slice(0, 200)); });
      return res.json();
    }, function (err) {
      if (timer) clearTimeout(timer);
      throw err;
    });
  }

  // Random secret per code, kept on the device that made it. Only that device can update the saved copy.
  function editToken(code) {
    var key = "PW_CLOUD_TOKEN_" + code;
    var store = root && root.localStorage;
    var t = store ? store.getItem(key) : "";
    if (t) return t;
    var bytes = new Uint8Array(18);
    if (root && root.crypto && root.crypto.getRandomValues) root.crypto.getRandomValues(bytes);
    else for (var i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    t = Array.prototype.map.call(bytes, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    if (store) { try { store.setItem(key, t); } catch (e) { /* private mode */ } }
    return t;
  }

  // Resolves "saved", "taken" (another device owns this code), or "off". Rejects on network errors.
  function save(code, payload) {
    code = String(code || "").toUpperCase();
    if (!enabled() || !CODE_RE.test(code) || !payload) return Promise.resolve("off");
    return rpc("save_program", { p_code: code, p_payload: String(payload), p_token: editToken(code) })
      .then(function (ok) { return ok === true ? "saved" : "taken"; });
  }

  // Resolves the stored payload string, or "" when the code is not saved online.
  function load(code) {
    code = String(code || "").toUpperCase();
    if (!enabled() || !CODE_RE.test(code)) return Promise.resolve("");
    return rpc("get_program", { p_code: code }).then(function (v) { return typeof v === "string" ? v : ""; });
  }

  // --- Review flags (docs/supabase_review_flags.sql): clinician notes about exercises, never patients ---
  function addFlag(flag) {
    if (!enabled()) return Promise.reject(new Error("offline"));
    return rpc("add_review_flag", {
      p_exercise_id: flag.exerciseId || "", p_exercise_name: flag.exerciseName || "",
      p_note: String(flag.note || "").slice(0, 2000), p_reporter: String(flag.reporter || "").slice(0, 60)
    });
  }

  function listFlags(includeDone) {
    if (!enabled()) return Promise.reject(new Error("offline"));
    return rpc("list_review_flags", { p_include_done: !!includeDone }).then(function (rows) { return Array.isArray(rows) ? rows : []; });
  }

  function setFlagStatus(id, status) {
    if (!enabled()) return Promise.reject(new Error("offline"));
    return rpc("set_review_flag_status", { p_id: Number(id), p_status: status === "done" ? "done" : "open" });
  }

  return { save: save, load: load, enabled: enabled, addFlag: addFlag, listFlags: listFlags, setFlagStatus: setFlagStatus, CONFIG: CONFIG, CODE_RE: CODE_RE };
});
