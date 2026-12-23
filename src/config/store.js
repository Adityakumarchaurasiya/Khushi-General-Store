const e = import.meta.env;
export const store = {
  name: e.VITE_STORE_NAME || 'Khushi General Store',
  owner: e.VITE_STORE_OWNER || 'Sandeep Chaurasiya',
  phone: e.VITE_STORE_PHONE || '+91 7070371608',
  whatsapp: e.VITE_STORE_WHATSAPP || '917070371608',
  email: e.VITE_STORE_EMAIL || 'adityakumar845@gmail.com',
  address: e.VITE_STORE_ADDRESS || 'Main Market Road, Near Bus Stand, India',
  hours: e.VITE_STORE_HOURS || 'Every day, 8 am to 9 pm',
};
