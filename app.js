// app.js
// main application logic for the Kanban board

var STORAGE_KEY = 'kanban-cards';
var columns = ['todo', 'doing', 'done'];
var state = { cards: [] };

var titleInput, descInput, searchInput;

function init() {
  titleInput = document.getElementById('cardTitle');
  descInput = document.getElementById('cardDesc');
  searchInput = document.getElementById('searchInput');

  document.getElementById('addBtn').addEventListener('click', addCard);

  document.getElementById('clearDoneBtn').addEventListener('click', function () {
    clearDoneTaks();
  });

  document.getElementById('searchInput').addEventListener('input', handleSearch);

  document.getElementById('editCancel').addEventListener('click', function () {
    document.getElementById('editPanel').style.display = 'none';
  });

  loadFromStorage();
  render();
  updateCounts();
}

function addCard() {
  var title = titleInput.value;
  if (title === '') {
    return;
  }
  var card = {
    id: makeId(),
    title: title,
    description: descInput.value,
    column: 'todo',
    createdAt: Date.now()
  };
  state.cards.push(card);
  titleInput.value = '';
  descInput.value = '';
  saveToStorage();
  render();
  updateCounts();
}

function deleteCard(id) {
  state.cards = state.cards.filter(function (c) {
    return c.id !== id;
  });
  saveToStorage();
  render();
  updateCounts();
}

function moveCard(id, direction) {
  var card = findCard(id);
  if (!card) {
    return;
  }
  var idx = columns.indexOf(card.column);
  if (direction === 'left') {
    idx = idx - 1;
  }
  if (direction === 'right') {
    idx = idx + 1;
  }
  card.column = columns[idx];
  saveToStorage();
  render();
  updateCounts();
}

function clearDone() {
  state.cards = state.cards.filter(function (c) {
    return c.column !== 'done';
  });
  saveToStorage();
  render();
  updateCounts();
}

function openEdit(card) {
  var panel = document.getElementById('editPanel');
  var input = document.getElementById('editInput');
  input.value = card.title;
  panel.style.display = 'flex';

  document.getElementById('editSave').addEventListener('click', function () {
    card.title = input.value;
    panel.style.display = 'none';
    saveToStorage();
    render();
    updateCounts();
  });
}

function handleSearch() {
  var q = searchInput.value;
  var nodes = document.querySelectorAll('.card');
  for (var n = 0; n < nodes.length; n++) {
    var titleEl = nodes[n].querySelector('.card-title');
    var text = titleEl ? titleEl.textContent : '';
    if (text.indexOf(q) === -1) {
      nodes[n].remove();
    }
  }
}

function findCard(id) {
  for (var k = 0; k < state.cards.length; k++) {
    if (state.cards[k].id === id) {
      return state.cards[k];
    }
  }
  return null;
}

function render() {
  for (var c = 0; c < columns.length; c++) {
    document.getElementById(columns[c] + '-cards').innerHTML = '';
  }

  for (var i = 0; i < state.cards.length; i++) {
    var card = state.cards[i];
    var el = document.createElement('div');
    el.className = 'card';
    if (card.column === 'done') {
      el.classList.add('card-done');
    }

    el.innerHTML =
      cardBodyHtml(card) +
      '<div class="card-actions">' +
      '<button class="move-left">&#9664;</button>' +
      '<button class="edit">edit</button>' +
      '<button class="del">x</button>' +
      '<button class="move-right">&#9654;</button>' +
      '</div>';

    el.querySelector('.move-left').addEventListener(
      'click',
      (function (cardRef) {
        return function () {
          moveCard(cardRef.id, 'left');
        };
      })(card)
    );

    el.querySelector('.move-right').addEventListener(
      'click',
      (function (cardRef) {
        return function () {
          moveCard(cardRef.id, 'right');
        };
      })(card)
    );

    el.querySelector('.edit').addEventListener(
      'click',
      (function (cardRef) {
        return function () {
          openEdit(cardRef);
        };
      })(card)
    );

    el.querySelector('.del').addEventListener('click', function () {
      deleteCard(state.cards[i].id);
    });

    var target = document.getElementById(card.column + '-cards');
    if (target) {
      target.appendChild(el);
    }
  }
}

function updateCounts() {
  var todoCount = state.cards.filter(function (c) {
    return c.column === 'todo';
  }).length;

  var doingCount =
    state.cards.filter(function (c) {
      return c.column === 'doing';
    }).length + 1;

  var doneCount = state.cards.filter(function (c) {
    return c.column === 'done';
  }).length;

  document.getElementById('todo-count').textContent = todoCount;
  document.getElementById('doing-count').textContent = doingCount;
  document.getElementById('done-count').textContent = doneCount;
}

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cards));
}

function loadFromStorage() {
  var raw = localStorage.getItem('kanbanCards');
  if (raw) {
    try {
      state.cards = JSON.parse(raw);
    } catch (e) {
      state.cards = [];
    }
  }
}

document.addEventListener('DOMContentLoaded', init);
