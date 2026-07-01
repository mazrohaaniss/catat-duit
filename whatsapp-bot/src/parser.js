const parseMessage = (text) => {
  if (!text) return null;
  
  let cleanedText = text.trim();
  
  // 1. Detect if it has a decimal with suffix (e.g., 1.5 juta, 1,5 jt, 2.5k)
  const decimalSuffixRegex = /(?:rp\.?\s*)?(\d+[\.,]\d+)\s*(juta|jt|rb|ribu|k)/i;
  let match = cleanedText.match(decimalSuffixRegex);
  
  let amount = null;
  let matchedPhrase = '';
  
  if (match) {
    matchedPhrase = match[0];
    const numStr = match[1].replace(',', '.'); // convert comma to dot for parseFloat
    const floatVal = parseFloat(numStr);
    const suffix = match[2].toLowerCase();
    
    let multiplier = 1;
    if (suffix === 'juta' || suffix === 'jt') {
      multiplier = 1000000;
    } else if (suffix === 'rb' || suffix === 'ribu' || suffix === 'k') {
      multiplier = 1000;
    }
    
    amount = Math.round(floatVal * multiplier);
  } else {
    // 2. Regular integer match (e.g. 10.000, 15000, 20rb, 15k)
    const intRegex = /(?:rp\.?\s*)?(\d+(?:[\.,]\d{3})*)\s*(juta|jt|rb|ribu|k)?/i;
    match = cleanedText.match(intRegex);
    
    if (match) {
      matchedPhrase = match[0];
      const numStr = match[1].replace(/[\.,]/g, ''); // remove thousands separators
      const intVal = parseInt(numStr, 10);
      const suffix = match[2] ? match[2].toLowerCase() : '';
      
      let multiplier = 1;
      if (suffix === 'juta' || suffix === 'jt') {
        multiplier = 1000000;
      } else if (suffix === 'rb' || suffix === 'ribu' || suffix === 'k') {
        multiplier = 1000;
      }
      
      amount = intVal * multiplier;
    }
  }
  
  if (amount === null || isNaN(amount)) return null;
  
  // Extract description by removing the matched amount phrase
  let description = cleanedText.replace(matchedPhrase, '').trim();
  
  // Clean up leading filler words recursively (e.g. "aku tadi jajan" -> "jajan" -> "")
  let prevLength;
  do {
    prevLength = description.length;
    description = description
      .replace(/^(?:buat|untuk|tadi|aku|beli|jajan|bayar)\s+/i, '')
      .trim();
  } while (description.length < prevLength);
  
  // Clean trailing punctuation
  description = description.replace(/,\s*$/g, '').trim();
  
  if (!description) {
    description = 'Pengeluaran tanpa keterangan';
  }
  
  // Capitalize first letter
  description = description.charAt(0).toUpperCase() + description.slice(1);
  
  return {
    amount,
    description
  };
};

module.exports = parseMessage;
