const INQUIRY_TAB = "Inquiries"
// At most this many new inquiries a day (in the script's time zone) are
// saved and emailed, so a flood cannot use up the daily email quota.
const DAILY_CAP = 20
const HEADERS = ["Received at", "Submission ID", "Name", "Email", "Message", "Plan", "Notification", "Package ID"]
const PACKAGE_IDS = ["logo-and-brand", "website", "website-and-brand"]

function doPost(event) {
  let request
  try {
    request = JSON.parse(event.postData.contents)
  } catch {
    return contactResult(false)
  }

  const settings = PropertiesService.getScriptProperties()
  const secret = settings.getProperty("CONTACT_SHARED_SECRET")
  if (!secret || request?.secret !== secret) return contactResult(false)

  const { id, name, email, message, plan, packageId = "" } = request
  if (
    typeof id !== "string" || !/^[a-f0-9-]{36}$/.test(id) ||
    typeof name !== "string" || !name.trim() || name.length > 150 ||
    typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof message !== "string" || !message.trim() || message.length > 5000 ||
    typeof plan !== "string" || plan.length > 150 ||
    (packageId !== "" && !PACKAGE_IDS.includes(packageId))
  ) return contactResult(false)

  const lock = LockService.getScriptLock()
  if (!lock.tryLock(5000)) return contactResult(false)
  try {
    const book = SpreadsheetApp.openById(settings.getProperty("CONTACT_SHEET_ID"))
    const sheet = book.getSheetByName(INQUIRY_TAB) || book.insertSheet(INQUIRY_TAB)
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS)
    const lastRow = sheet.getLastRow()
    const existing = lastRow > 1 && sheet.getRange(2, 2, lastRow - 1)
      .createTextFinder(id).matchEntireCell(true).findNext()
    if (existing) return contactResult(true)
    if (reachedDailyCap(sheet, lastRow)) return contactResult(false)

    // A leading apostrophe makes Sheets store visitor input as literal text.
    const fields = [name, email, message, plan].map((value) => value ? "'" + value : "")
    const row = lastRow + 1
    sheet.getRange(row, 1, 1, HEADERS.length)
      .setValues([[new Date(), id, ...fields, "Pending", packageId]])
    SpreadsheetApp.flush()
    notifyContact(sheet, row, settings.getProperty("CONTACT_NOTIFY_EMAIL"))
    return contactResult(true)
  } finally {
    lock.releaseLock()
  }
}

// Rows are added in time order, so the cap is reached when the row DAILY_CAP
// places from the end was received today.
function reachedDailyCap(sheet, lastRow) {
  if (lastRow - 1 < DAILY_CAP) return false
  const zone = Session.getScriptTimeZone()
  const day = (date) => Utilities.formatDate(date, zone, "yyyy-MM-dd")
  const received = sheet.getRange(lastRow - DAILY_CAP + 1, 1).getValue()
  return received instanceof Date && day(received) === day(new Date())
}

function notifyContact(sheet, row, recipient) {
  const [[name, email, message, plan]] = sheet.getRange(row, 3, 1, 4).getValues()
  let status = "Sent"
  try {
    MailApp.sendEmail({
      to: recipient,
      replyTo: email,
      subject: "New Studio Ferns inquiry",
      body: ["Name: " + name, "Email: " + email, "Plan: " + (plan || "None"), "", message].join("\n"),
    })
  } catch {
    status = "Failed"
  }
  sheet.getRange(row, 7).setValue(status)
  SpreadsheetApp.flush()
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Studio Ferns")
    .addItem("Retry selected email alert", "retrySelectedContactEmail").addToUi()
}

function retrySelectedContactEmail() {
  const cell = SpreadsheetApp.getActiveRange()
  const sheet = cell.getSheet()
  const row = cell.getRow()
  if (sheet.getName() !== INQUIRY_TAB || row < 2) return
  const lock = LockService.getScriptLock()
  lock.waitLock(5000)
  try {
    const status = sheet.getRange(row, 7).getValue()
    if (status !== "Failed" && status !== "Pending") return
    const settings = PropertiesService.getScriptProperties()
    notifyContact(sheet, row, settings.getProperty("CONTACT_NOTIFY_EMAIL"))
  } finally {
    lock.releaseLock()
  }
}

function contactResult(saved) {
  return ContentService.createTextOutput(JSON.stringify({ saved }))
    .setMimeType(ContentService.MimeType.JSON)
}
