// ===================================================================
//  Website settings - the only file you may ever need to edit.
// ===================================================================
window.SITE_CONFIG = {
  // Path of the Excel file, relative to this website folder.
  // "../" means "the folder above" (the "Fall 2026" folder).
  excelFile: "Updated_Invigilation_FinalExamTimetable_2026-10_V3.xlsx",

  // Sheet to show first. If it does not exist, the first sheet is used.
  // (A drop-down on the page lets you switch to any other sheet.)
  defaultSheet: "Invigilations",

  // Page title shown at the top. Leave empty ("") to use the title rows
  // found above the table header inside the Excel sheet itself.
  title: "",

  // How often (in seconds) the page re-checks the Excel file for changes.
  // Set to 0 to turn automatic refresh off.
  autoRefreshSeconds: 60
};
