const form = document.getElementById('task-form');
const input = document.getElementById('new-task-input');

const taskList = document.getElementById("lista-de-tarefas");

const countSpan = document.getElementById('task-count');
const completedSpan = document.getElementById('completed-count');

form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // ADICIONE ISSO
  addTask();
});

function addTask() {
    const taskText = input.value;
    
    // Criação dos blocos visuais da Tarefa
    const li = document.createElement('li');
    
    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = taskText;
    
    const actionDiv = document.createElement('div');
    actionDiv.className = 'actions';
    
    const editBtn = document.createElement('button');
    editBtn.textContent = '✏️';
    editBtn.className = 'btn-edit';
    
    const delBtn = document.createElement('button');
    delBtn.textContent = '🗑️';
    delBtn.className = 'btn-delete';
    
    // Montando a família DOM da linha
    actionDiv.appendChild(editBtn);
    actionDiv.appendChild(delBtn);
    li.appendChild(textSpan);
    li.appendChild(actionDiv);
    taskList.appendChild(li);
    // Evento para completar
    li.addEventListener("click", function (eventoDeClique) {
      // Evita que clique nos botões dispare este evento
      if (eventoDeClique.target === editBtn || eventoDeClique.target === delBtn)
        return;

      li.classList.toggle("concluded");

      if (li.classList.contains("concluded")) {
        completedSpan.textContent = parseInt(completedSpan.textContent) + 1;
      } else {
        completedSpan.textContent = parseInt(completedSpan.textContent) - 1;
      }
    });

   editBtn.addEventListener("click", function (eventoDeClique) {
     eventoDeClique.stopPropagation();

     const modal = document.getElementById("edit-modal");
     const editInput = document.getElementById("edit-input");
     const saveBtn = document.getElementById("save-edit");
     const cancelBtn = document.getElementById("cancel-edit");

     // Preenche o input com o texto atual
     editInput.value = textSpan.textContent;

     // Mostra o modal
     modal.style.display = "flex";

     // Salvar edição
     saveBtn.onclick = function () {
       if (editInput.value.trim() !== "") {
         textSpan.textContent = editInput.value.trim();
       }
       modal.style.display = "none";
     };

     // Cancelar edição
     cancelBtn.onclick = function () {
       modal.style.display = "none";
     };
   });

    delBtn.addEventListener('click', function(eventoDeClique) {
      eventoDeClique.stopPropagation(); // evita marcar como concluída

      if (li.classList.contains("concluded")) {
        completedSpan.textContent = parseInt(completedSpan.textContent) - 1;
      }

      li.remove();
      countSpan.textContent = parseInt(countSpan.textContent) - 1;
    });

    const currentCount = parseInt(countSpan.textContent);
    const newCount = currentCount + 1;
    countSpan.textContent = newCount;

    
    // Limpa barra de preenchimento
    input.value = '';
}
