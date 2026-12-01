// Clinic contact details shown in the patient view footer and on the printed handout.
// Public business information only (never patient data). Leave a field empty to hide it.
// Keys match the clinic <select> values in index.html.
(function (root) {
  root.PW_CLINICS = {
    Silverdale: { name: "Silverdale Clinic", address: "", phone: "", hours: "" },
    Kent: { name: "Kent Clinic", address: "", phone: "", hours: "" }
  };

  // Returns { name, lines[] } for a clinic key, with empty fields left out.
  root.pwClinicContact = function (key) {
    var clinic = (root.PW_CLINICS || {})[key] || { name: (key || "PhysioWorks") + " Clinic" };
    var lines = [clinic.address, clinic.phone, clinic.hours].filter(function (v) { return v && String(v).trim(); });
    return { name: clinic.name, lines: lines };
  };
})(window);
