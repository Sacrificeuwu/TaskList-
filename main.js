const form = document.querySelector('.input--main')
const formInput = document.querySelector('.input')
const taskList = document.querySelector('.task--list')
const emptyList = document.querySelector('.do--output')

form.addEventListener('submit', function (event){
  event.preventDefault()
	let textForm = formInput.value


	let formHTML = `<li class="do--task">
						<p class="name--task">${textForm}</p>
						<div class="task--button">
							<button class="done" data-action = "done"></button>
							<button class="delete" data-action = "delete"></button>
						</div>
					</li>`
	taskList.insertAdjacentHTML('beforeend', formHTML)

  formInput.value = ""
  formInput.focus()

  if(taskList.children.length > 1) {
	emptyList.classList.add('none')
  }
})

taskList.addEventListener('click', (event)=> {
	if (event.target.dataset.action === 'delete') {
		const perentLi = event.target.closest ("li");
		perentLi.remove();
	}
	if (event.target.dataset.action === 'done') {
		const parentLi = event.target.closest('li')
		const liText = parentLi.querySelector('.name--task')
		liText.classList.toggle('antiText')
	}
})