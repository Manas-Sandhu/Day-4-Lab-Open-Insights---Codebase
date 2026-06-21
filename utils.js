// utils.js
// helper functions used by app.js
// (id generation, date formatting, html escaping, card body rendering)


function makeId() {
  return 'card_' + Math.random().toString(36).slice(2, 9);
}


// returns a human readable date string for a timestamp
function formatDate(ts) {
    var d = new Date(ts);
  var month = d.getMonth();
   var day = d.getDate();
      var year = d.getFullYear();
  return month + '/' + day + '/' + year;
}


function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}


// builds the inner html for a single card (title + description + date)
function cardBodyHtml(card) {
   var html = '';
      html += '<div class="card-title">' + escapeHtml(card.title) + '</div>';
  if (card.description && card.column === 'todo') {
       html += '<div class="card-desc">' + escapeHtml(card.description) + '</div>';
  }
   html += '<div class="card-date">' + formatDate(card.createdAt) + '</div>';
      return html;
}
