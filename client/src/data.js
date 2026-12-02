export const CATS = ['All', 'Diploma Courses', 'Computer Fundamentals', 'Programming', 'Accounting & Business', 'Modern Technology']
export const GCATS = ['All', 'Computer Lab', 'Classroom', 'Students', 'Practical Training', 'Institute Activities']
export const WHY = [
  ['🌿', 'Peaceful Environment', 'A calm place to focus and learn.'],
  ['🪑', 'Comfortable Chairs', 'Comfortable seating for long practice sessions.'],
  ['💧', 'RO Drinking Water', 'Clean RO drinking water for students.'],
  ['📶', 'Wi-Fi Facility', 'Wi-Fi available for learning and practice.'],
  ['👥', 'Special Attention on Weak Students', 'Extra guidance so no student is left behind.'],
  ['💻', 'Theory to Practical Training', 'Every concept is followed by hands-on practice.'],
  ['📖', 'Course Materials', 'Study materials to support your learning.'],
  ['📝', 'Organized Weekly Tests', 'Regular weekly tests to track progress.'],
]
export const FAQ = [
  ['How can I apply for admission?', 'Fill the admission form on this website, call us, or send an enquiry on WhatsApp.'],
  ['Is there a free trial class?', 'Yes. We offer 3 Days Free Trial Classes.'],
  ['What are the fees and durations?', 'Please contact the institute directly. Call the Director or Managing Director listed on the Contact page.'],
  ['Do you give attention to weak students?', 'Yes. Special attention on weak students is one of our core commitments.'],
  ['Where is the institute located?', 'Ranipur Chauraha, Mariahu, Jaunpur, Uttar Pradesh, India.'],
]
// Home page "Our Courses" groups (links use course slugs)
export const HOME_GROUPS = [
  ['c1', 'Computer Fundamentals', [['adca', 'ADCA'], ['dca', 'DCA'], ['bca', 'BCA'], ['ccc', 'CCC'], ['dfa', 'DFA'], ['dtp', 'DTP'], ['msoffice', 'MS Office'], ['mis', 'MIS'], ['tally', 'Tally']]],
  ['c2', 'Programming & Development', [['python', 'Python'], ['java', 'Java'], ['cpp', 'C++'], ['javascript', 'JavaScript'], ['html', 'HTML'], ['css', 'CSS'], ['oracle', 'Oracle']]],
  ['c3', 'Professional & Business', [['tally', 'Tally'], ['dtp', 'DTP'], ['powerbi', 'Power BI']]],
  ['c4', 'Modern Technology', [['chatgpt', 'ChatGPT'], ['ai', 'Artificial Intelligence (AI)']]],
  ['c5', 'Typing', [['typing', 'Typing']]],
]

// Online (Unsplash) sample photos, used when a gallery item has no uploaded image.
const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=70`
export const DEFAULT_PHOTOS = {
  'Computer Lab': [U('1719159381981-1327b22aff9b'), U('1643199187247-b3b6009bf0bb'), U('1659366647666-6a25b39d3a24')],
  'Classroom': [U('1580582932707-520aed937b7b'), U('1763098844157-d0fffcc966a1'), U('1784989966321-57af9b304271')],
  'Students': [U('1758270705290-62b6294dd044'), U('1569682535081-3e826bee049b'), U('1723987135977-ae935608939e')],
  'Practical Training': [U('1461749280684-dccba630e2f6'), U('1629904853893-c2c8981a1dc5'), U('1772971919691-598c37fe4b81')],
  'Institute Activities': [U('1784989966384-d802a16be6f8'), U('1771054244019-96f9db9720b6'), U('1643199121319-b3b5695e4acb')],
}
export function photoFor(item) {
  if (item.imageUrl) return item.imageUrl
  const list = DEFAULT_PHOTOS[item.category] || DEFAULT_PHOTOS['Computer Lab']
  const n = parseInt(String(item.title).match(/(\d+)\s*$/)?.[1] || '1', 10)
  return list[(n - 1 + list.length) % list.length]
}
