const form = document.querySelector('.input--main')
const formInput = document.querySelector('.input')
const taskList = document.querySelector('.task--list')

form.addEventListener('submit', function (event){
  event.preventDefault()
	let textForm = formInput.value
  console.log(textForm)

	let formHTML = `<li class="do--task">
						<p class="name--task">${textForm}</p>
						<div class="task--button">
							<button class="agree"></button>
							<button class="disagree"></button>
						</div>
					</li>`
	taskList.insertAdjacentHTML('beforeend', formHTML)

  formInput.value = ""
  formInput.focus()
})
