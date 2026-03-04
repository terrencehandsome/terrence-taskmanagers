
var myNodelist = document.getElementsByTagName("LI");
var i;
for (i = 0; i < myNodelist.length; i++) {
  var span = document.createElement("SPAN");
  var txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  myNodelist[i].appendChild(span);
}


var close = document.getElementsByClassName("close");
var i;
for (i = 0; i < close.length; i++) {
  close[i].onclick = function() {
    var div = this.parentElement;
    div.style.display = "none";
    checkTasks();
  }
}


var list = document.querySelector('ul');
list.addEventListener('click', function(ev) {
  if (ev.target.tagName === 'LI') {
    ev.target.classList.toggle('checked');
  }
}, false);

function newElement() {
  var li = document.createElement("li");
  var inputValue = document.getElementById("myInput").value;
  var t = document.createTextNode(inputValue);
  li.appendChild(t);
  if (inputValue === '') {
    alert("You must write something!");
  } else {
    document.getElementById("myUL").appendChild(li);
  }
  document.getElementById("myInput").value = "";

  var span = document.createElement("SPAN");
  var txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  li.appendChild(span);

  for (i = 0; i < close.length; i++) {
    close[i].onclick = function() {
      var div = this.parentElement;
      div.style.display = "none";
      checkTasks();
    }
  }
  
  checkTasks();
}

function checkTasks() {
  var ul = document.getElementById("myUL");
  var liElements = ul.getElementsByTagName("LI");
  var noTasksMsg = document.querySelector(".no-tasks");
  
  var visibleCount = 0;
  
  for (var j = 0; j < liElements.length; j++) {
    if (liElements[j].style.display !== "none") {
      visibleCount++;
    }
  }
  
  if (visibleCount === 0) {
    noTasksMsg.style.display = "block";
  } else {
    noTasksMsg.style.display = "none";
  }
}

checkTasks();


// 1. How does your application manage state?

//We use a global variable currentFilter to track which filter is active.
//We store task status directly in the DOM using classes like .checked and .deleted.

//2. Why is renderTasks() necessary after updating the array?
//It syncs the data with the screen so changes appear immediately.
//It ensures the correct tasks are shown based on the current filter.
//3. What is event delegation and why is it efficient?
//It attaches one listener to the parent <ul> instead of every <li>.
//It saves memory and works automatically for new tasks added later.

//4. What happens if you manipulate the DOM but not the state?

//The app gets out of sync, causing filter glitches.
//Hidden tasks might reappear because the code doesn't know they were deleted.