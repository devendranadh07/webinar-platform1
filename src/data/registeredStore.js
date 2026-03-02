// registeredStore.js
// Reactive registration store tracking { webinar, userId } entries.

let registrations = []
const listeners = new Set()

// load persisted registrations from localStorage
try {
  const stored = JSON.parse(localStorage.getItem("registrations") || "null")
  if (Array.isArray(stored)) registrations = stored
} catch (e) {
  registrations = []
}

const persist = () => {
  try {
    localStorage.setItem("registrations", JSON.stringify(registrations))
  } catch (e) {}
}

const notify = () => {
  for (const cb of listeners) {
    try { cb(registrations.slice()) } catch (e) {}
  }
}

export const getRegistrations = () => registrations.slice()

export const getRegistrationsForUser = (userId) =>
  registrations.filter(r => r.userId === userId)

export const getRegistrationsForWebinar = (webinarId) =>
  registrations.filter(r => r.webinar.id === webinarId)

export const subscribeRegistered = (cb) => {
  listeners.add(cb)
  try { cb(registrations.slice()) } catch (e) {}
  return () => listeners.delete(cb)
}

export const isRegistered = (webinarId, userId) =>
  registrations.some(r => r.userId === userId && r.webinar.id === webinarId)

export const registerWebinar = (webinar, userId) => {
  if (registrations.find(r => r.userId === userId && r.webinar.id === webinar.id)) {
    return "exists"
  }
  // clone and add meeting details if missing
  const storedWebinar = {
    ...webinar,
    meetingLink: webinar.meetingLink || "https://meet.google.com/demo-link",
    meetingId: webinar.meetingId || "MEET-" + webinar.id
  }
  registrations.push({ webinar: storedWebinar, userId })
  persist()
  notify()
  return "added"
}

export const deregisterWebinar = (webinarId, userId) => {
  registrations = registrations.filter(
    r => !(r.userId === userId && r.webinar.id === webinarId)
  )
  persist()
  notify()
  return getRegistrationsForUser(userId)
}

// cross-tab synchronization
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('storage', (e) => {
    if (e.key === 'registrations') {
      try {
        const parsed = JSON.parse(e.newValue || 'null')
        if (Array.isArray(parsed)) {
          registrations = parsed
          notify()
        }
      } catch (err) {}
    }
  })
}
