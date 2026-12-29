/* Everything you edit: contact, listings, projects. Text is ["English", "Arabic"]. */
window.FARAH = {
  wa: "96170690213", team: [["+961 70 690 213", ["Farah El Toubeily", "فرح الطبيلي"]], ["+961 70 992 043", ["Ali Ibrahim", "علي إبراهيم"]]], instagram: "faraheltoubeily",
  areas: [
    { id: "beirut", n: ["Beirut", "بيروت"] }, { id: "baabda", n: ["Baabda", "بعبدا"] },
    { id: "yarzeh", n: ["Yarzeh", "اليرزة"] }, { id: "beyond", n: ["And beyond", "وأبعد"] }
  ],
  types: { villa: ["Villa", "فيلا"], apartment: ["Apartment", "شقة"], duplex: ["Duplex", "دوبلكس"], house: ["House", "بيت"], office: ["Office", "مكتب"] },
  // deal: "buy" or "rent" (rent prices are per month). pics: how many photos named id-1, id-2 ...
  // Newest first. The home page picks its photos from here; sections with nothing to show stay hidden.
  listings: [
    { id: "pine", deal: "buy", area: "yarzeh", type: "duplex", pics: 9, price: 1180000, sqm: 330, beds: 4, baths: 5, t: ["Duplex with a panoramic view", "دوبلكس بإطلالة بانورامية"], place: ["Yarzeh", "اليرزة"], s: ["Every room has a panoramic view, over the pines and down to the sea, with a large terrace and a private garden.", "كل الغرف بإطلالة بانورامية، فوق الصنوبر ولحد البحر، مع تراس كبير وجنينة خاصة."], f: [[["Master bedrooms", "غرف ماستر"], ["3, plus 1 bedroom", "3، وغرفة نوم عادية"]], [["Living spaces", "الصالونات"], ["2 salons, dining room, TV room", "صالونين، غرفة سفرة، غرفة تلفزيون"]], [["Terrace", "التراس"], ["120 sqm", "120 م²"]], [["Garden", "الجنينة"], ["50 sqm, private", "50 م²، خاصة"]], [["Floor", "الطابق"], ["-1, duplex", "‎-1‎، دوبلكس"]], [["Maid's room", "غرفة خدم"], ["Yes", "نعم"]], [["Parking", "المواقف"], ["2 underground", "موقفين تحت الأرض"]], [["Commission", "العمولة"], ["2.5%, on top of the price", "2.5%، فوق السعر"]]] }
  ],
  // { id, pics, n: [name], place, when, s: [text], u: [[[type], sqm, price, left], ...] }
  projects: []
};
