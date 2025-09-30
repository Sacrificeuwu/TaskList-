const form = document.querySelector('.input--main')
const formInput = document.querySelector('.input')
const taskList = document.querySelector('.task--list')
const emptyList = document.querySelector('.do--output')

let tasks = [];

if (localStorage.getItem('tasks')) {
	tasks = JSON.parse(localStorage.getItem('tasks'))
}

tasks.forEach(element => {
	let cssClass = element.done ? 'do--task antiText' : 'do--task'

	let formHTML = `<li id = "${element.id}" class="${cssClass}">
						<p class="name--task">${element.name}</p>
						<div class="task--button">
							<button class="done" data-action = "done"></button>
							<button class="delete" data-action = "delete"></button>
						</div>
					</li>`
	taskList.insertAdjacentHTML('beforeend', formHTML)
});


CheckEmptyMass ()

form.addEventListener('submit', function (event){
  event.preventDefault()
	let textForm = formInput.value

	let newTasks = {
		id: Date.now(),
		name: textForm,
		done: false,
	}
	let cssClass = newTasks.done ? "do--task antiText" : "do--task"

	let formHTML = `<li id = "${newTasks.id}" class="${cssClass}">
						<p class="name--task">${newTasks.name}</p>
						<div class="task--button">
							<button class="done" data-action = "done"></button>
							<button class="delete" data-action = "delete"></button>
						</div>
					</li>`
	taskList.insertAdjacentHTML('beforeend', formHTML)

	tasks.push(newTasks)
	saveLocal()
  formInput.value = ""
  formInput.focus()

  CheckEmptyMass ()
})

taskList.addEventListener('click', (event)=> {
	if (event.target.dataset.action == 'delete') {
		const parentLi = event.target.closest("li");
		console.log(parentLi)
		const id = Number(parentLi.id)

		const index = tasks.findIndex ((task) => {
			if (task.id == id) {
				return true
			}
		})

		tasks.splice(index,1)
		saveLocal()
		parentLi.remove();
	}
	if (event.target.dataset.action === 'done') {
		const parentLi = event.target.closest('li')
		const liText = parentLi.querySelector('.name--task')

		const id = Number(parentLi.id)

		const index = tasks.findIndex ((task) => {
			if (task.id == id) {
				return true
			}
		})

		if (tasks[index].done == true) {
			tasks[index].done = false
		} else {
			tasks[index].done = true
		}
		saveLocal()
		liText.classList.toggle('antiText')
	}
	CheckEmptyMass ()
})

function CheckEmptyMass () {
	if (tasks.length === 0) {
		emptyListHTML = `<li class = "do--output">
						<div class="">
							<p class="text">Дел нет, можно отдОхнуть</p>
						</div>
					</li>`
		taskList.insertAdjacentHTML('afterbegin', emptyListHTML)
	} else {
		const emptyListEl = document.querySelector('.do--output')
		emptyListEl ? emptyListEl.remove() : null;
	}
} 
function saveLocal () {
	localStorage.setItem('tasks', JSON.stringify(tasks))
}