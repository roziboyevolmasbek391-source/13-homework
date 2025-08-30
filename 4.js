function totalworkhours(start, end) {

  let [sh, sm] = start.split(":").map(Number);
  let [eh, em] = end.split(":").map(Number);

  let startMinutes = sh * 60 + sm;

  let endMinutes = eh * 60 + em;

  
  if (endMinutes < startMinutes) {
    return "Xato: tugash vaqti boshlanish vaqtidan oldin bo'lishi mumkin emas";
  }

  
  let diff = endMinutes - startMinutes;
  let hours = Math.floor(diff / 60);
  let minutes = diff % 60;

  return `Ish vaqti: ${hours} soat ${minutes} daqiqa`;
}


console.log(totalworkhours("09:00", "17:30")); 


console.log(totalworkhours("10:00", "09:00")); 
