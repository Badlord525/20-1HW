$(document).ready(function(){

  $("#addTask").click(function(){
    let task = $("#taskInput").val().trim();
    if(task){
      $("#taskList").append(`
        <div class="todo-item">
          <p class="task-text">${task}</p>
          <button class="btn btn-danger btn-sm delete">Видалити</button>
        </div>
      `);
      $("#taskInput").val(""); 
    }
  });

  // Відкриття модального вікна при кліку на текст завдання
  $(document).on("click", ".task-text", function(){
    let text = $(this).text();
    $("#taskText").text(text);
    $("#taskModal").modal("show");
  });

  $(document).on("click", ".delete", function(){
    $(this).parent().remove();
  });

});