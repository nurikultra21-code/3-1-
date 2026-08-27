let num = +prompt('Введите число');

const checkNumber = () => {
	if (isNaN(num)) {
		alert('введите только числа');
	} else if (num % 2 === 0) {
		alert('четное');
	} else {
		alert('нечетное');
	}
};

checkNumber();
