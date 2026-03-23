const menuToggle = document.getElementById('menuToggle')
const navLinks = document.getElementById('navLinks')

menuToggle.addEventListener('click', () => {
	navLinks.classList.toggle('active')
})

document.querySelectorAll('.nav-links a').forEach(link => {
	link.addEventListener('click', () => {
		navLinks.classList.remove('active')
	})
})

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	anchor.addEventListener('click', function (e) {
		const href = this.getAttribute('href')
		if (href === '#' || href === '') return
		const target = document.querySelector(href)
		if (target) {
			e.preventDefault()
			target.scrollIntoView({ behavior: 'smooth' })
		}
	})
})

const form = document.getElementById('contactForm')
form.addEventListener('submit', function (e) {
	e.preventDefault()
	const name = document.getElementById('name').value.trim()
	const email = document.getElementById('email').value.trim()
	const message = document.getElementById('message').value.trim()

	if (!name || !email || !message) {
		alert('Пожалуйста, заполните все поля')
		return
	}

	if (!email.includes('@') || !email.includes('.')) {
		alert('Введите корректный email')
		return
	}

	alert(`Спасибо, ${name}! Ваше сообщение отправлено.`)
	form.reset()
})
